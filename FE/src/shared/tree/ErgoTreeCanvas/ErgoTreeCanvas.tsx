import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { ErgoTreeNode } from '../../../types/tree';
import type { MyFamilyNetworkResponse, MyFamilyNetworkNode } from '../../../types/network';
import { TreeNodeCard } from '../TreeNodeCard';
import { calculateTreeLayout, type TreeDirection } from '../treeLayoutAlgorithm';
import type { GenealogyChartConfig } from '../GenealogyChartStudio/chartConfigTypes';
import { useIsMobile, useIsTouchDevice } from '../../../hooks/useIsMobile';
import { useTreeTouchGestures } from './useTreeTouchGestures';
import { MobileTreeControls } from './MobileTreeControls';
import './ErgoTreeCanvas.css';
import goldenDragonImg from '../../../assets/golden_dragon.jpg';
import imperialScrollImg from '../../../assets/imperial_scroll.jpg';

export const CARD_WIDTH = 140;
export const CARD_HEIGHT = 172;

export interface ErgoTreeCanvasProps {
  nodes: ErgoTreeNode[];
  onCardClick: (e: React.MouseEvent, node: ErgoTreeNode) => void;
  onContextMenu: (e: React.MouseEvent, node: ErgoTreeNode) => void;
  zoomScale: number;
  onZoomChange?: React.Dispatch<React.SetStateAction<number>> | ((newScale: number | ((prev: number) => number)) => void);
  direction?: TreeDirection;
  onViewInLawTree?: (clanId: string, personId: string) => void;
  inLawNetwork?: MyFamilyNetworkResponse | null;
  expandedInLawPersonId?: string | null;
  onToggleInLawExpand?: (personId: string) => void;
  isBilateralMode?: boolean;
  onBackToClanTree?: () => void;
  onRequestLineageAccess?: (
    ownerClanId: string,
    ownerClanName: string,
    anchorPersonId: string,
    anchorPersonName: string
  ) => void;
  onViewBurial?: (node: ErgoTreeNode) => void;
  chartConfig?: GenealogyChartConfig;
  clanName?: string;
  expandTrigger?: { action: 'expand_all' | 'collapse_all'; timestamp: number } | null;
}

export const ErgoTreeCanvas: React.FC<ErgoTreeCanvasProps> = ({
  nodes,
  onCardClick,
  onContextMenu,
  zoomScale,
  onZoomChange,
  direction = 'vertical',
  onViewInLawTree,
  inLawNetwork,
  expandedInLawPersonId,
  onToggleInLawExpand,
  isBilateralMode = false,
  onBackToClanTree,
  onRequestLineageAccess,
  onViewBurial,
  chartConfig,
  clanName,
  expandTrigger,
}) => {
  // Set of explicitly expanded node IDs (all expanded by default in clan mode)
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const prevSignatureRef = useRef<string>('');
  const isInitialCenteredRef = useRef<boolean>(false);
  const lastToggledNodeRef = useRef<{
    nodeId: string;
    rawId: string;
    isExpanding: boolean;
    screenX: number;
    screenY: number;
  } | null>(null);

  // Khi nạp danh sách nút mới (đổi dòng họ / lọc), cho phép căn giữa lại một lần
  useEffect(() => {
    isInitialCenteredRef.current = false;
  }, [nodes]);

  // Canvas viewport drag-to-pan state (high performance refs with zero React re-render delay)
  const viewportRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0, scrollLeft: 0, scrollTop: 0 });
  const [isPanning, setIsPanning] = useState(false);

  // Cảm ứng (mobile / máy tính bảng): pan 1 ngón, pinch-zoom 2 ngón, nhấn giữ = menu ngữ cảnh
  const isMobile = useIsMobile();
  const isTouchDevice = useIsTouchDevice();
  const touchGesturesEnabled = isMobile || isTouchDevice;
  const innerRef = useRef<HTMLDivElement>(null);
  const innerCanvasRef = useRef<HTMLDivElement>(null);
  const zoomScaleRef = useRef<number>(zoomScale);
  const zoomDebounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevPropZoomRef = useRef<number>(zoomScale);

  const touch = useTreeTouchGestures({
    viewportRef,
    innerRef,
    zoomScale,
    onZoomChange: onZoomChange as ((next: number) => void) | undefined,
    enabled: touchGesturesEnabled,
  });

  const handleFindMe = (): boolean => {
    const card = viewportRef.current?.querySelector('.tree-person-card.is-current-user') as HTMLElement | null;
    if (!card) return false;
    card.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
    return true;
  };

  useEffect(() => {
    // Tự động mở rộng các tầng ban đầu khi nạp cây dòng họ:
    // Dùng chữ ký (signature) để chỉ khởi tạo 1 lần khi chuyển cây, không tự ý ghi đè khi người dùng đang bấm sổ/gọn thẻ.
    const currentSignature = nodes.map((n) => String(n.id).toLowerCase().trim()).sort().join(',') +
      '_' + (isBilateralMode ? 'bi' : 'clan') + '_' + direction;

    if (currentSignature === prevSignatureRef.current && expandedIds.size > 0) {
      return;
    }
    prevSignatureRef.current = currentSignature;
    isInitialCenteredRef.current = false;

    let totalNodeCount = 0;
    const countRecursive = (n: ErgoTreeNode) => {
      totalNodeCount++;
      if (n.children && n.children.length > 0) {
        n.children.forEach(countRecursive);
      }
    };
    nodes.forEach(countRecursive);

    // Mặc định luôn mở rộng TOÀN BỘ các thế hệ trong dòng họ để người dùng xem được trọn vẹn gia phả
    const maxAutoExpandGen = 99;
    const initialExpanded = new Set<string>();

    const expandRecursive = (n: ErgoTreeNode) => {
      const nid = String(n.id).toLowerCase().trim();
      const rawId = String(n.id);
      if ((n.generation || 1) <= maxAutoExpandGen) {
        initialExpanded.add(nid);
        initialExpanded.add(rawId);
        if (n.spouses && n.spouses.length > 0) {
          n.spouses.forEach((sp) => {
            initialExpanded.add(String(sp.id).toLowerCase().trim());
            initialExpanded.add(String(sp.id));
          });
        }
      }
      if (n.children && n.children.length > 0) {
        n.children.forEach(expandRecursive);
      }
    };
    nodes.forEach(expandRecursive);
    setExpandedIds(initialExpanded);
  }, [nodes, isBilateralMode, direction]);

  // Hỗ trợ nút mở rộng tất cả / thu gọn từ Toolbar bên ngoài
  useEffect(() => {
    if (!expandTrigger) return;
    if (expandTrigger.action === 'expand_all') {
      const allExpanded = new Set<string>();
      const expandAllRecursive = (n: ErgoTreeNode) => {
        allExpanded.add(String(n.id).toLowerCase().trim());
        allExpanded.add(String(n.id));
        if (n.spouses && n.spouses.length > 0) {
          n.spouses.forEach((sp) => {
            allExpanded.add(String(sp.id).toLowerCase().trim());
            allExpanded.add(String(sp.id));
          });
        }
        if (n.children && n.children.length > 0) {
          n.children.forEach(expandAllRecursive);
        }
      };
      nodes.forEach(expandAllRecursive);
      setExpandedIds(allExpanded);
    } else if (expandTrigger.action === 'collapse_all') {
      // Chỉ giữ lại thế hệ tổ tiên ban đầu
      const rootExpanded = new Set<string>();
      nodes.forEach((r) => {
        rootExpanded.add(String(r.id).toLowerCase().trim());
        rootExpanded.add(String(r.id));
      });
      setExpandedIds(rootExpanded);
    }
  }, [expandTrigger, nodes]);

  const toggleNodeExpansion = (nodeId: string, node?: ErgoTreeNode) => {
    const rawId = String(nodeId);
    const cleanId = rawId.toLowerCase().trim();

    // Ghi nhớ tọa độ chính xác của thẻ vừa bấm trước khi thay đổi trạng thái
    const cardEl = viewportRef.current?.querySelector(
      `[data-person-card-id="${cleanId}"], [data-person-card-id="${rawId}"]`
    ) as HTMLElement;

    let isExpanding = false;

    setExpandedIds((prev) => {
      const next = new Set(prev);
      const isCurrentlyExpanded =
        next.has(cleanId) ||
        next.has(rawId) ||
        Boolean(
          node?.spouses &&
          node.spouses.some(
            (s) => next.has(String(s.id).toLowerCase().trim()) || next.has(String(s.id))
          )
        );

      if (isCurrentlyExpanded) {
        isExpanding = false;
        next.delete(cleanId);
        next.delete(rawId);
        if (node?.spouses) {
          node.spouses.forEach((s) => {
            next.delete(String(s.id).toLowerCase().trim());
            next.delete(String(s.id));
          });
        }
      } else {
        isExpanding = true;
        next.add(cleanId);
        next.add(rawId);
        if (node?.spouses) {
          node.spouses.forEach((s) => {
            next.add(String(s.id).toLowerCase().trim());
            next.add(String(s.id));
          });
        }
      }
      return next;
    });

    if (cardEl && viewportRef.current) {
      const cardRect = cardEl.getBoundingClientRect();
      const viewportRect = viewportRef.current.getBoundingClientRect();
      lastToggledNodeRef.current = {
        nodeId: cleanId,
        rawId,
        isExpanding,
        screenX: cardRect.left - viewportRect.left,
        screenY: cardRect.top - viewportRect.top,
      };
    }
  };



  // 1. STANDARD CLAN TREE LAYOUT (Bố cục toán học toàn dòng họ)
  const clanLayout = useMemo(() => {
    if (isBilateralMode) {
      return {
        units: [],
        flatUnits: [],
        busGroups: [],
        totalWidth: 1700,
        totalHeight: 1350,
        minX: 0,
        minY: 0,
        direction,
      };
    }
    const layoutDirection = chartConfig?.direction || direction;
    const layoutOptions = {
      siblingGap: chartConfig?.siblingSpacing ?? 10,
      rowGap: chartConfig?.generationSpacing ?? 235,
      showSpouse: chartConfig?.showSpouses !== false,
      zigzagCompact: true,
      maxGeneration: chartConfig?.maxGenerations,
    };
    return calculateTreeLayout(nodes, expandedIds, layoutDirection, layoutOptions);
  }, [nodes, expandedIds, direction, isBilateralMode, chartConfig]);

  // 2. BILATERAL TREE NETWORK LAYOUT (Mạng lưới liên họ lấy Ego làm trung tâm)
  const bilateralLayout = useMemo(() => {
    if (!isBilateralMode || !inLawNetwork || !inLawNetwork.nodes || inLawNetwork.nodes.length === 0) {
      return null;
    }

    // Tọa độ Y các thế hệ: chừa khoảng trống phía trên cho tiêu đề dòng họ (top 24px, cao 60px)
    // LEVEL_Y[-2] = 230px -> Card top tại 230 - 86 = 144px -> Cách đáy tiêu đề đúng 60px khoảng trống rõ ràng
    const LEVEL_Y: Record<number, number> = {
      [-2]: 230, // Ông bà (Grandparents)
      [-1]: 490, // Cha mẹ (Parents)
      [0]: 750,  // Ego, Phối ngẫu, Anh chị em (Generation 0)
      [1]: 1010, // Con cái (Children)
    };

    const CX = 850;            // Global Center
    const EGO_X = CX - 270;    // 580 (Tâm nhánh dòng họ của bạn)
    const SPOUSE_X = CX + 270; // 1120 (Tâm nhánh dòng họ bên phối ngẫu)

    const positions: Record<string, { x: number; y: number }> = {};
    const natalByLevel: Record<number, MyFamilyNetworkNode[]> = { [-2]: [], [-1]: [], [0]: [], [1]: [] };
    const spouseByLevel: Record<number, MyFamilyNetworkNode[]> = { [-2]: [], [-1]: [], [0]: [], [1]: [] };
    const sharedChildren: MyFamilyNetworkNode[] = [];

    inLawNetwork.nodes.forEach((n) => {
      const lvl = n.relativeLevel;
      if (lvl === 1) {
        sharedChildren.push(n);
      } else if (n.isCrossClan) {
        if (!spouseByLevel[lvl]) spouseByLevel[lvl] = [];
        spouseByLevel[lvl].push(n);
      } else {
        if (!natalByLevel[lvl]) natalByLevel[lvl] = [];
        natalByLevel[lvl].push(n);
      }
    });

    // 2.1. Level 0: Ego (Left) & Spouse (Right)
    const egoNode = inLawNetwork.nodes.find((n) => n.isEgo) || natalByLevel[0].find((n) => n.isEgo);
    const spouseNode = inLawNetwork.nodes.find((n) => n.isSpouse) || spouseByLevel[0].find((n) => n.isSpouse);
    const egoSiblings = (natalByLevel[0] || []).filter((n) => !n.isEgo && !n.isSpouse);
    const spouseSiblings = (spouseByLevel[0] || []).filter((n) => !n.isEgo && !n.isSpouse);

    if (egoNode) {
      positions[egoNode.id] = { x: EGO_X, y: LEVEL_Y[0] };
    }
    if (spouseNode) {
      positions[spouseNode.id] = { x: SPOUSE_X, y: LEVEL_Y[0] };
    }

    // Siblings đặt dịch chuyển ra ngoài
    egoSiblings.forEach((s, idx) => {
      positions[s.id] = { x: EGO_X - (idx + 1) * 220, y: LEVEL_Y[0] };
    });
    spouseSiblings.forEach((s, idx) => {
      positions[s.id] = { x: SPOUSE_X + (idx + 1) * 220, y: LEVEL_Y[0] };
    });

    // 2.2. Level -1: Parents
    const natalParents = natalByLevel[-1] || [];
    if (natalParents.length === 1) {
      positions[natalParents[0].id] = { x: EGO_X, y: LEVEL_Y[-1] };
    } else if (natalParents.length >= 2) {
      const sorted = [...natalParents].sort((a, b) => (a.gender === 'MALE' ? -1 : 1));
      positions[sorted[0].id] = { x: EGO_X - 110, y: LEVEL_Y[-1] };
      positions[sorted[1].id] = { x: EGO_X + 110, y: LEVEL_Y[-1] };
    }

    const spouseParents = spouseByLevel[-1] || [];
    if (spouseParents.length === 1) {
      positions[spouseParents[0].id] = { x: SPOUSE_X, y: LEVEL_Y[-1] };
    } else if (spouseParents.length >= 2) {
      const sorted = [...spouseParents].sort((a, b) => (a.gender === 'MALE' ? -1 : 1));
      positions[sorted[0].id] = { x: SPOUSE_X - 110, y: LEVEL_Y[-1] };
      positions[sorted[1].id] = { x: SPOUSE_X + 110, y: LEVEL_Y[-1] };
    }

    // 2.3. Level -2: Grandparents
    const natalGPs = natalByLevel[-2] || [];
    if (natalGPs.length === 1) {
      positions[natalGPs[0].id] = { x: EGO_X, y: LEVEL_Y[-2] };
    } else if (natalGPs.length >= 2) {
      const sorted = [...natalGPs].sort((a, b) => (a.gender === 'MALE' ? -1 : 1));
      positions[sorted[0].id] = { x: EGO_X - 110, y: LEVEL_Y[-2] };
      positions[sorted[1].id] = { x: EGO_X + 110, y: LEVEL_Y[-2] };
    }

    const spouseGPs = spouseByLevel[-2] || [];
    if (spouseGPs.length === 1) {
      positions[spouseGPs[0].id] = { x: SPOUSE_X, y: LEVEL_Y[-2] };
    } else if (spouseGPs.length >= 2) {
      const sorted = [...spouseGPs].sort((a, b) => (a.gender === 'MALE' ? -1 : 1));
      positions[sorted[0].id] = { x: SPOUSE_X - 110, y: LEVEL_Y[-2] };
      positions[sorted[1].id] = { x: SPOUSE_X + 110, y: LEVEL_Y[-2] };
    }

    // 2.4. Level 1: Shared Children
    if (sharedChildren.length === 1) {
      positions[sharedChildren[0].id] = { x: CX, y: LEVEL_Y[1] };
    } else if (sharedChildren.length > 1) {
      const totalW = (sharedChildren.length - 1) * 220;
      const startX = CX - totalW / 2;
      sharedChildren.forEach((ch, idx) => {
        positions[ch.id] = { x: startX + idx * 220, y: LEVEL_Y[1] };
      });
    }

    // Chuyển đổi từng node sang chuẩn ErgoTreeNode
    const renderedNodes = inLawNetwork.nodes.map((n) => {
      const pos = positions[n.id] || { x: CX, y: LEVEL_Y[0] };
      let roleTag = 'Thành viên';
      if (n.isEgo) roleTag = 'Bản thân (Ego)';
      else if (n.isSpouse) roleTag = n.gender === 'MALE' ? 'Chồng (Phối ngẫu)' : 'Vợ (Phối ngẫu)';
      else if (n.relativeRole === 'FATHER') roleTag = 'Thân phụ (Cha)';
      else if (n.relativeRole === 'MOTHER') roleTag = 'Thân mẫu (Mẹ)';
      else if (n.relativeRole === 'GRANDFATHER') roleTag = 'Ông nội / ngoại';
      else if (n.relativeRole === 'GRANDMOTHER') roleTag = 'Bà nội / ngoại';
      else if (n.relativeRole === 'SIBLING') roleTag = n.gender === 'MALE' ? 'Anh / Em trai' : 'Chị / Em gái';
      else if (n.relativeRole === 'CHILD') roleTag = n.gender === 'MALE' ? 'Con trai' : 'Con gái';

      const ergoNode: ErgoTreeNode = {
        id: n.id,
        fullName: n.fullName,
        gender: n.gender.toLowerCase(),
        generation: n.generation || (n.relativeLevel === -2 ? 3 : n.relativeLevel === -1 ? 4 : n.relativeLevel === 0 ? 5 : 6),
        isAlive: n.isLiving,
        avatarUrl: n.avatarUrl || undefined,
        birthDate: n.birthDate || undefined,
        deathDate: n.deathDate || undefined,
        occupation: n.occupation || undefined,
        focusRole: roleTag,
        isFocusPerson: n.isEgo || n.isSpouse,
        isCurrentUser: n.isCurrentUser || n.isEgo,
        userId: n.userId || undefined,
        spouses: [],
        children: [],
      };
      return {
        node: ergoNode,
        networkNode: n,
        x: pos.x,
        y: pos.y,
      };
    });

    // Nhóm các cặp vợ chồng cha mẹ và con cái để vẽ đường nối gia phả chính xác
    // Quy tắc: Nếu có vợ chồng thì nối từ GIỮA 2 vợ chồng chĩa xuống; nếu chưa có vợ thì nối 1 từ đáy thẻ
    const marriageEdges = (inLawNetwork.edges || []).filter((e) => e.type === 'MARRIAGE');
    const spouseMap = new Map<string, string>();
    marriageEdges.forEach((e) => {
      spouseMap.set(e.source, e.target);
      spouseMap.set(e.target, e.source);
    });

    const bloodEdges = (inLawNetwork.edges || []).filter((e) => e.type === 'BLOODLINE');
    const parentsOfChild = new Map<string, Set<string>>();
    bloodEdges.forEach((e) => {
      const cur = parentsOfChild.get(e.target) || new Set<string>();
      cur.add(e.source);
      parentsOfChild.set(e.target, cur);
    });

    interface BilateralFamilyUnit {
      id: string;
      level: number;
      stemX: number;
      stemY: number;
      parentBracket?: {
        leftX: number;
        rightX: number;
        bracketY: number;
        parentBottomY: number;
      };
      children: Array<{
        id: string;
        targetX: number;
        targetY: number;
        hasSpouse?: boolean;
        childBracket?: {
          leftX: number;
          rightX: number;
          forkY: number;
          childTopY: number;
        };
      }>;
    }

    const familyUnits: BilateralFamilyUnit[] = [];
    const processedParents = new Set<string>();

    [-2, -1].forEach((lvl) => {
      const nodesAtLevel = inLawNetwork.nodes.filter((n) => n.relativeLevel === lvl);
      nodesAtLevel.forEach((p) => {
        if (processedParents.has(p.id)) return;

        const pPos = positions[p.id];
        if (!pPos) return;

        const spouseId = spouseMap.get(p.id);
        const spouseNode = spouseId ? inLawNetwork.nodes.find((n) => n.id === spouseId) : undefined;
        const sPos = spouseNode ? positions[spouseNode.id] : undefined;

        let stemX: number;
        let stemY: number;
        let parentBracket: BilateralFamilyUnit['parentBracket'] = undefined;

        const parentBottomY = pPos.y + CARD_HEIGHT / 2;
        const bracketY = parentBottomY + 20;

        if (spouseNode && sPos) {
          // Bố mẹ là cặp vợ chồng -> Nối ở chính giữa 2 vợ chồng
          processedParents.add(p.id);
          processedParents.add(spouseNode.id);
          const leftX = Math.min(pPos.x, sPos.x);
          const rightX = Math.max(pPos.x, sPos.x);
          stemX = (pPos.x + sPos.x) / 2;
          stemY = bracketY;
          parentBracket = {
            leftX,
            rightX,
            bracketY,
            parentBottomY,
          };
        } else {
          // Bố hoặc mẹ độc thân (chưa có vợ) -> Nối 1 từ đáy thẻ
          processedParents.add(p.id);
          stemX = pPos.x;
          stemY = parentBottomY;
        }

        const parentIds = spouseNode ? [p.id, spouseNode.id] : [p.id];
        const childrenNodes = inLawNetwork.nodes.filter((n) => {
          if (n.relativeLevel !== lvl + 1) return false;
          const pars = parentsOfChild.get(n.id);
          return pars ? parentIds.some((pid) => pars.has(pid)) : false;
        });

        if (childrenNodes.length === 0) return;

        const processedChildrenInGroup = new Set<string>();
        const childrenTargets: BilateralFamilyUnit['children'] = [];

        childrenNodes.forEach((ch) => {
          if (processedChildrenInGroup.has(ch.id)) return;
          processedChildrenInGroup.add(ch.id);

          const chPos = positions[ch.id];
          if (!chPos) return;

          const chSpouseId = spouseMap.get(ch.id);
          const chSpouseNode = chSpouseId ? inLawNetwork.nodes.find((n) => n.id === chSpouseId) : undefined;
          const chSpousePos = chSpouseNode ? positions[chSpouseNode.id] : undefined;

          const childTopY = chPos.y - CARD_HEIGHT / 2;
          const forkY = childTopY - 20;

          if (chSpouseNode && chSpousePos) {
            // Con đã có vợ/chồng -> Nối ở chính giữa 2 vợ chồng con và chỉa xuống 2 vợ chồng
            processedChildrenInGroup.add(chSpouseNode.id);
            const leftX = Math.min(chPos.x, chSpousePos.x);
            const rightX = Math.max(chPos.x, chSpousePos.x);
            const targetX = (chPos.x + chSpousePos.x) / 2;
            childrenTargets.push({
              id: ch.id,
              targetX,
              targetY: forkY,
              hasSpouse: true,
              childBracket: {
                leftX,
                rightX,
                forkY,
                childTopY,
              },
            });
          } else {
            // Con chưa có vợ/chồng -> Nối 1 thẳng vào đỉnh thẻ con
            childrenTargets.push({
              id: ch.id,
              targetX: chPos.x,
              targetY: childTopY,
              hasSpouse: false,
            });
          }
        });

        familyUnits.push({
          id: `unit_${p.id}`,
          level: lvl,
          stemX,
          stemY,
          parentBracket,
          children: childrenTargets,
        });
      });
    });

    const allX = Object.values(positions).map((p) => p.x);
    const minX = allX.length > 0 ? Math.min(...allX) - 180 : 0;
    const maxX = allX.length > 0 ? Math.max(...allX) + 180 : 1700;
    const canvasWidth = Math.max(1700, maxX - minX + 300);
    const canvasHeight = 1350;

    return {
      positions,
      renderedNodes,
      edges: inLawNetwork.edges || [],
      familyUnits,
      sharedChildren,
      canvasWidth,
      canvasHeight,
      CX,
      EGO_X,
      SPOUSE_X,
      LEVEL_Y,
      egoNode,
      spouseNode,
      natalClan: inLawNetwork.natalClan,
      spouseClan: inLawNetwork.spouseClan,
    };
  }, [isBilateralMode, inLawNetwork]);

  // Kích thước canvas thực tế
  const totalCanvasWidth = isBilateralMode && bilateralLayout
    ? bilateralLayout.canvasWidth
    : clanLayout.totalWidth;
  const totalCanvasHeight = isBilateralMode && bilateralLayout
    ? bilateralLayout.canvasHeight
    : clanLayout.totalHeight;

  // Giữ zoomScaleRef luôn đồng bộ với prop zoomScale từ cha
  useEffect(() => {
    zoomScaleRef.current = zoomScale;
  }, [zoomScale]);

  // Hiệu ứng slowmotion êm dịu khi zoom thay đổi từ bên ngoài (Click nút trên Toolbar / Auto-fit)
  useEffect(() => {
    if (Math.abs(zoomScale - prevPropZoomRef.current) > 0.001) {
      prevPropZoomRef.current = zoomScale;
      zoomScaleRef.current = zoomScale;

      if (innerRef.current) {
        innerRef.current.style.transition = 'width 0.28s cubic-bezier(0.16, 1, 0.3, 1), height 0.28s cubic-bezier(0.16, 1, 0.3, 1)';
        innerRef.current.style.width = `${totalCanvasWidth * zoomScale}px`;
        innerRef.current.style.height = `${totalCanvasHeight * zoomScale}px`;
      }
      if (innerCanvasRef.current) {
        innerCanvasRef.current.style.transition = 'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)';
        innerCanvasRef.current.style.transform = `scale(${zoomScale})`;
      }

      const t = setTimeout(() => {
        if (innerRef.current) innerRef.current.style.transition = 'none';
        if (innerCanvasRef.current) innerCanvasRef.current.style.transition = 'none';
      }, 300);
      return () => clearTimeout(t);
    }
  }, [zoomScale, totalCanvasWidth, totalCanvasHeight]);

  // Xử lý sự kiện lăn chuột siêu mượt mà (120 FPS Buttery Smooth GPU Wheel Zoom)
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();

      // Giữ phím Shift + lăn chuột: Cuộn ngang sơ đồ
      if (e.shiftKey) {
        viewport.scrollLeft += (e.deltaY || e.deltaX) * 1.2;
        return;
      }

      if (!onZoomChange) return;

      const rect = viewport.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      // Chuẩn hóa deltaY trên mọi loại chuột (chuột có khấc, Apple Magic Mouse, Trackpad)
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 24; // DOM_DELTA_LINE
      else if (e.deltaMode === 2) delta *= 240; // DOM_DELTA_PAGE

      // Giới hạn biên độ gia số delta mỗi lần lăn để phóng to/thu nhỏ đều đặn, không giật nảy
      delta = Math.max(-120, Math.min(120, delta));

      // Dùng hàm mũ nhạy bén tự nhiên: lăn chậm zoom mịn, lăn nhanh zoom lướt
      const zoomFactor = Math.exp(-delta * 0.0016);
      const prev = zoomScaleRef.current;
      const next = Math.min(2.5, Math.max(0.04, Math.round(prev * zoomFactor * 1000) / 1000));
      if (Math.abs(next - prev) < 0.0005) return;

      const scaleRatio = next / prev;
      zoomScaleRef.current = next;

      // 1. Cập nhật TRỰC TIẾP lên phần tử DOM ngay lập tức ở 120 FPS (Tắt transition để không bị trễ)
      if (innerRef.current) {
        innerRef.current.style.transition = 'none';
        innerRef.current.style.width = `${totalCanvasWidth * next}px`;
        innerRef.current.style.height = `${totalCanvasHeight * next}px`;
      }
      if (innerCanvasRef.current) {
        innerCanvasRef.current.style.transition = 'none';
        innerCanvasRef.current.style.transform = `scale(${next})`;
      }

      // 2. Đồng bộ vị trí cuộn: scrollWidth đã cập nhật tức thì nên không bao giờ bị browser clamp
      viewport.scrollLeft = (viewport.scrollLeft + mouseX) * scaleRatio - mouseX;
      viewport.scrollTop = (viewport.scrollTop + mouseY) * scaleRatio - mouseY;

      // 3. Debounce thông báo cập nhật lên Toolbar bên ngoài sau khi ngừng lăn 50ms để không nghẽn render React
      if (zoomDebounceTimerRef.current) {
        clearTimeout(zoomDebounceTimerRef.current);
      }
      zoomDebounceTimerRef.current = setTimeout(() => {
        onZoomChange(Math.round(next * 100) / 100);
      }, 50);
    };

    viewport.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      viewport.removeEventListener('wheel', handleWheel);
    };
  }, [onZoomChange, totalCanvasWidth, totalCanvasHeight]);

  // Giữ nguyên vị trí thẻ vừa bấm sổ con (▲/▼) trên màn hình, không để cây bị nhảy giật
  React.useLayoutEffect(() => {
    if (!lastToggledNodeRef.current || !viewportRef.current) return;
    const { nodeId, rawId, isExpanding, screenX, screenY } = lastToggledNodeRef.current;
    lastToggledNodeRef.current = null;

    const cardEl = viewportRef.current.querySelector(
      `[data-person-card-id="${nodeId}"], [data-person-card-id="${rawId}"]`
    ) as HTMLElement;

    if (cardEl && viewportRef.current) {
      const cardRect = cardEl.getBoundingClientRect();
      const viewportRect = viewportRef.current.getBoundingClientRect();
      const currentScreenX = cardRect.left - viewportRect.left;
      const currentScreenY = cardRect.top - viewportRect.top;

      const deltaX = currentScreenX - screenX;
      let deltaY = currentScreenY - screenY;

      // Bù trừ khoảng dịch chuyển ngang để thẻ cố định ngay tại tầm mắt người dùng
      viewportRef.current.scrollLeft += deltaX;

      // Nếu người dùng vừa bấm mở nhánh con và vị trí các con bị lọt xuống dưới tầm màn hình:
      // Tự động cuộn nhẹ xuống một chút để người dùng nhìn thấy các con vừa mở ra ngay trước mắt
      if (isExpanding) {
        const expectedBottom = currentScreenY + (CARD_HEIGHT + 140) * zoomScale;
        if (expectedBottom > viewportRect.height) {
          deltaY += (expectedBottom - viewportRect.height + 40);
        }
      }

      viewportRef.current.scrollTop += deltaY;
    }
  }, [clanLayout, zoomScale]);

  // Tự động co vừa vặn toàn bộ cây gia phả trên khung màn hình (Auto-Fit to Viewport) dù dòng họ to hay nhỏ
  useLayoutEffect(() => {
    if (!viewportRef.current) return;
    if (nodes.length === 0 && (!isBilateralMode || !bilateralLayout)) return;
    // Auto-fit mỗi khi dữ liệu cây hoặc chế độ xem thay đổi

    const performAutoFit = () => {
      const vp = viewportRef.current;
      if (!vp) return;

      const vW = vp.clientWidth;
      const vH = vp.clientHeight;
      if (vW < 120 || vH < 120) return;

      const width = isBilateralMode && bilateralLayout ? bilateralLayout.canvasWidth : clanLayout.totalWidth;
      const height = isBilateralMode && bilateralLayout ? bilateralLayout.canvasHeight : clanLayout.totalHeight;

      if (width > 0 && height > 0 && onZoomChange) {
        // Khoảng đệm an toàn để toàn bộ cây nằm gọn trong khung phông bạt, không chạm câu đối & tiêu đề
        const paddingX = 140; // 70px mỗi bên trái/phải
        const paddingY = 160; // chừa khoảng trống cho cuốn thư tiêu đề trên & viền dưới
        const availW = Math.max(100, vW - paddingX);
        const availH = Math.max(100, vH - paddingY);

        const scaleX = availW / width;
        const scaleY = availH / height;

        // Auto-Fit: Co vừa toàn bộ cây vào khung nhìn cho cây nhỏ/vừa; với cây quá lớn, giữ mức tối thiểu 0.38 (38%)
        // để tên thành viên vẫn đọc được và người dùng có thể kéo/cuộn khám phá từng nhánh.
        const rawFit = Math.min(1.0, Math.max(0.04, Math.min(scaleX, scaleY)));
        const countNodes = (list: ErgoTreeNode[]): number =>
          list.reduce((acc, n) => acc + 1 + (n.children ? countNodes(n.children) : 0), 0);
        const visibleCount = countNodes(nodes);
        const isSmallFocus = visibleCount > 0 && visibleCount <= 45;
        const fitScale = rawFit;
        const roundedFit = Math.round(fitScale * 100) / 100;

        onZoomChange(roundedFit);
        isInitialCenteredRef.current = true;

        // Căn giữa mượt mà sơ đồ trong khung nhìn
        requestAnimationFrame(() => {
          if (viewportRef.current) {
            const maxScrollX = viewportRef.current.scrollWidth - viewportRef.current.clientWidth;
            const maxScrollY = viewportRef.current.scrollHeight - viewportRef.current.clientHeight;
            viewportRef.current.scrollTo({
              left: Math.max(0, maxScrollX / 2),
              top: 0,
              behavior: 'auto',
            });
          }
        });
      }
    };

    performAutoFit();
    return undefined;
  }, [nodes, isBilateralMode, direction, clanLayout.totalWidth, clanLayout.totalHeight, bilateralLayout, onZoomChange]);

  const handleNodeClick = (e: React.MouseEvent, node: ErgoTreeNode) => {
    onCardClick(e, node);
  };

  // Drag to pan viewport handlers (Pointer Events with Pointer Capture for buttery 120 FPS panning)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only accept primary left click (0) or middle wheel click (1)
    if (e.button !== 0 && e.button !== 1) return;

    const el = e.target as HTMLElement;
    if (
      el.closest('.tree-person-card') ||
      el.closest('.tree-node-toggle-btn') ||
      el.closest('.tree-toggle-inlaw-btn') ||
      el.closest('button') ||
      el.closest('a') ||
      el.closest('input') ||
      el.closest('select') ||
      el.closest('.tree-canvas-nav-overlay')
    ) {
      return;
    }

    if (!viewportRef.current) return;

    isDraggingRef.current = true;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      scrollLeft: viewportRef.current.scrollLeft,
      scrollTop: viewportRef.current.scrollTop,
    };
    setIsPanning(true);

    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !viewportRef.current) return;
    e.preventDefault();
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    viewportRef.current.scrollLeft = dragStartRef.current.scrollLeft - dx;
    viewportRef.current.scrollTop = dragStartRef.current.scrollTop - dy;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsPanning(false);
    try {
      if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }
  };

  const handlePointerCancel = () => {
    isDraggingRef.current = false;
    setIsPanning(false);
  };

  const handlePanStep = (dx: number, dy: number) => {
    if (!viewportRef.current) return;
    viewportRef.current.scrollBy({ left: dx, top: dy, behavior: 'smooth' });
  };

  const handleCenterView = () => {
    if (!viewportRef.current) return;
    const maxScrollX = viewportRef.current.scrollWidth - viewportRef.current.clientWidth;
    viewportRef.current.scrollTo({
      left: Math.max(0, maxScrollX / 2),
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <div className="tree-canvas-container">
      <div
        ref={viewportRef}
        className={`tree-canvas-viewport ${isPanning ? 'is-panning' : ''} ${touchGesturesEnabled ? 'is-touch' : ''}`}
        style={{
          backgroundColor: chartConfig?.backgroundColor || undefined,
          transition: 'background-color 0.25s ease',
          ...(touchGesturesEnabled ? { touchAction: 'none' } : {}),
        }}
        {...touch.handlers}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        <div
          className="tree-canvas-outer-wrapper"
          style={{
            minWidth: '100%',
            width: 'max-content',
            minHeight: '100%',
            height: 'max-content',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            paddingTop: '125px',
            padding: '30px 40px',
            boxSizing: 'border-box',
            position: 'relative',
            backgroundColor: chartConfig?.backgroundColor || undefined,
          }}
        >
          <div
            ref={innerRef}
            className="tree-canvas-scaled-box"
            style={{
              width: `${totalCanvasWidth * zoomScale}px`,
              height: `${totalCanvasHeight * zoomScale}px`,
              position: 'relative',
              flexShrink: 0,
            }}
          >
            <div
              ref={innerCanvasRef}
              className={`tree-canvas-inner direction-${direction} ${isBilateralMode ? 'is-bilateral-mode' : ''}`}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: `${totalCanvasWidth}px`,
                height: `${totalCanvasHeight}px`,
                transform: Math.abs(zoomScale - 1) < 0.005 ? 'none' : `scale(${zoomScale})`,
                transformOrigin: 'top left',
                transition: isDraggingRef.current ? 'none' : 'transform 0.32s cubic-bezier(0.22, 1, 0.36, 1)',
                marginTop: '56px',
                WebkitFontSmoothing: 'antialiased',
                filter: 'contrast(1.04)',
                textRendering: 'geometricPrecision',
              }}
            >
              {/* ========================================================================= */}
              {/* CASE A: BILATERAL NETWORK CANVAS (MẠNG LƯỚI LIÊN HỌ THỐNG NHẤT 4 ĐỜI)     */}
              {/* ========================================================================= */}
              {isBilateralMode && bilateralLayout ? (
                <>
                  {/* 1. Dual Lineage Header Banners at Top (Chừa khoảng trống 60px trên nhánh) */}
                  <div
                    className="tree-bilateral-column-header natal"
                    style={{
                      position: 'absolute',
                      left: `${bilateralLayout.EGO_X - 180}px`,
                      top: '24px',
                      width: '360px',
                      textAlign: 'center',
                      padding: '10px 18px',
                      background: '#eff6ff',
                      border: '1.5px solid #93c5fd',
                      borderRadius: '16px',
                      boxShadow: '0 4px 14px rgba(37, 99, 235, 0.08)',
                      zIndex: 3,
                    }}
                  >
                    <div style={{ fontSize: '11px', fontWeight: 700, color: '#2563eb', letterSpacing: '0.6px', textTransform: 'uppercase' }}>
                      Dòng họ của bạn (Nội tộc)
                

    </div>
                    <div style={{ fontSize: '16px', fontWeight: 800, color: '#1e3a8a', marginTop: '2px' }}>
                      {bilateralLayout.natalClan?.name?.toUpperCase() || 'DÒNG HỌ DƯƠNG'}
                

    </div>
              

    </div>

                  {bilateralLayout.spouseClan && bilateralLayout.spouseNode && (
                    <div
                      className="tree-bilateral-column-header spouse"
                      style={{
                        position: 'absolute',
                        left: `${bilateralLayout.SPOUSE_X - 180}px`,
                        top: '24px',
                        width: '360px',
                        textAlign: 'center',
                        padding: '10px 18px',
                        background: '#f5f3ff',
                        border: '1.5px solid #c4b5fd',
                        borderRadius: '16px',
                        boxShadow: '0 4px 14px rgba(124, 58, 237, 0.08)',
                        zIndex: 3,
                      }}
                    >
                      <div style={{ fontSize: '11px', fontWeight: 700, color: '#7c3aed', letterSpacing: '0.6px', textTransform: 'uppercase' }}>
                        Dòng họ bên phối ngẫu (Thông gia)
                  

    </div>
                      <div style={{ fontSize: '16px', fontWeight: 800, color: '#5b21b6', marginTop: '2px' }}>
                        {bilateralLayout.spouseClan?.name?.toUpperCase()} [4 ĐỜI CHIA SẺ]
                  

    </div>
                

    </div>
                  )}

                  {/* 2. SVG Connectors Layer */}
                  <svg
                    className="tree-svg-connector-canvas bilateral"
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: `${totalCanvasWidth}px`,
                      height: `${totalCanvasHeight}px`,
                      pointerEvents: 'none',
                      zIndex: 1,
                      overflow: 'visible',
                    }}
                  >
                    <defs>
                      <linearGradient id="bilateralBridgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#2563eb" />
                        <stop offset="50%" stopColor="#7c3aed" />
                        <stop offset="100%" stopColor="#9333ea" />
                      </linearGradient>
                    </defs>

                    {/* Render edges */}
                    {bilateralLayout.edges.map((edge) => {
                      const src = bilateralLayout.positions[edge.source];
                      const tgt = bilateralLayout.positions[edge.target];
                      if (!src || !tgt) return null;

                      if (edge.type === 'INTER_CLAN_BRIDGE') {
                        const x1 = Math.min(src.x, tgt.x) + CARD_WIDTH / 2;
                        const x2 = Math.max(src.x, tgt.x) - CARD_WIDTH / 2;
                        const y = src.y;

                        return (
                          <g key={edge.id} className="mfn-bridge-connector">
                            <line x1={x1} y1={y} x2={x2} y2={y} stroke="#c4b5fd" strokeWidth="8" strokeOpacity="0.4" />
                            <line x1={x1} y1={y} x2={x2} y2={y} stroke="url(#bilateralBridgeGrad)" strokeWidth="3.5" />
                            {/* Marriage Ring Badge */}
                            <g transform={`translate(${bilateralLayout.CX}, ${y})`}>
                              <rect
                                x="-88"
                                y="-16"
                                width="176"
                                height="32"
                                rx="16"
                                fill="#ffffff"
                                stroke="#7c3aed"
                                strokeWidth="2"
                                filter="drop-shadow(0 3px 8px rgba(124, 58, 237, 0.22))"
                              />
                              <circle cx="-62" cy="0" r="5.5" fill="none" stroke="#7c3aed" strokeWidth="2.2" />
                              <circle cx="-56" cy="0" r="5.5" fill="none" stroke="#db2777" strokeWidth="2.2" />
                              <text x="10" y="4.5" textAnchor="middle" fontSize="11" fontWeight="800" fill="#6d28d9">
                                HÔN PHỐI LIÊN TỘC
                              </text>
                            </g>
                          </g>
                        );
                      }

                      if (edge.type === 'MARRIAGE') {
                        const x1 = Math.min(src.x, tgt.x) + CARD_WIDTH / 2;
                        const x2 = Math.max(src.x, tgt.x) - CARD_WIDTH / 2;
                        const y = src.y;
                        const midX = (x1 + x2) / 2;

                        return (
                          <g key={edge.id} className="mfn-marriage-connector">
                            <line x1={x1} y1={y} x2={x2} y2={y} stroke="#e2e8f0" strokeWidth="5" />
                            <line x1={x1} y1={y} x2={x2} y2={y} stroke="#db2777" strokeWidth="2.5" />
                            <g transform={`translate(${midX}, ${y})`}>
                              <circle cx="0" cy="0" r="12" fill="#fdf2f8" stroke="#db2777" strokeWidth="1.5" />
                              <text x="0" y="3.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#be185d">
                                Vợ
                              </text>
                            </g>
                          </g>
                        );
                      }

                      return null;
                    })}

                    {/* 3. Đường nối thế hệ: Nối từ giữa 2 vợ chồng chĩa xuống con/cặp vợ chồng con */}
                    {bilateralLayout.familyUnits.map((unit) => {
                      const chCount = unit.children.length;
                      if (chCount === 0) return null;

                      const minTargetY = Math.min(...unit.children.map((c) => c.targetY));
                      const midY = (unit.stemY + minTargetY) / 2;
                      const minX = Math.min(...unit.children.map((c) => c.targetX), unit.stemX);
                      const maxX = Math.max(...unit.children.map((c) => c.targetX), unit.stemX);

                      return (
                        <g key={unit.id} className="mfn-family-unit-connector">
                          {/* 1. Parent Bracket: Bố mẹ có vợ chồng thì nối từ đáy 2 vợ chồng vào thanh ngang, nút giao ở chính giữa */}
                          {unit.parentBracket && (
                            <>
                              <line
                                x1={unit.parentBracket.leftX}
                                y1={unit.parentBracket.parentBottomY}
                                x2={unit.parentBracket.leftX}
                                y2={unit.parentBracket.bracketY}
                                stroke="#ffffff"
                                strokeWidth="5"
                                strokeLinecap="round"
                              />
                              <line
                                x1={unit.parentBracket.leftX}
                                y1={unit.parentBracket.parentBottomY}
                                x2={unit.parentBracket.leftX}
                                y2={unit.parentBracket.bracketY}
                                stroke="#2563eb"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                              />
                              <line
                                x1={unit.parentBracket.rightX}
                                y1={unit.parentBracket.parentBottomY}
                                x2={unit.parentBracket.rightX}
                                y2={unit.parentBracket.bracketY}
                                stroke="#ffffff"
                                strokeWidth="5"
                                strokeLinecap="round"
                              />
                              <line
                                x1={unit.parentBracket.rightX}
                                y1={unit.parentBracket.parentBottomY}
                                x2={unit.parentBracket.rightX}
                                y2={unit.parentBracket.bracketY}
                                stroke="#2563eb"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                              />
                              <line
                                x1={unit.parentBracket.leftX}
                                y1={unit.parentBracket.bracketY}
                                x2={unit.parentBracket.rightX}
                                y2={unit.parentBracket.bracketY}
                                stroke="#ffffff"
                                strokeWidth="5"
                                strokeLinecap="round"
                              />
                              <line
                                x1={unit.parentBracket.leftX}
                                y1={unit.parentBracket.bracketY}
                                x2={unit.parentBracket.rightX}
                                y2={unit.parentBracket.bracketY}
                                stroke="#2563eb"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                              />
                              <circle
                                cx={unit.stemX}
                                cy={unit.stemY}
                                r="3.5"
                                fill="#2563eb"
                                stroke="#ffffff"
                                strokeWidth="1.5"
                              />
                            </>
                          )}

                          {/* 2. Đường thả từ giữa 2 vợ chồng xuống con */}
                          {chCount === 1 && Math.abs(unit.stemX - unit.children[0].targetX) < 3 ? (
                            <>
                              <line
                                x1={unit.stemX}
                                y1={unit.stemY}
                                x2={unit.stemX}
                                y2={unit.children[0].targetY}
                                stroke="#ffffff"
                                strokeWidth="5"
                                strokeLinecap="round"
                              />
                              <line
                                x1={unit.stemX}
                                y1={unit.stemY}
                                x2={unit.stemX}
                                y2={unit.children[0].targetY}
                                stroke="#2563eb"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                              />
                            </>
                          ) : chCount === 1 ? (
                            <>
                              <path
                                d={`M ${unit.stemX} ${unit.stemY} L ${unit.stemX} ${midY} L ${unit.children[0].targetX} ${midY} L ${unit.children[0].targetX} ${unit.children[0].targetY}`}
                                fill="none"
                                stroke="#ffffff"
                                strokeWidth="5"
                                strokeLinecap="round"
                              />
                              <path
                                d={`M ${unit.stemX} ${unit.stemY} L ${unit.stemX} ${midY} L ${unit.children[0].targetX} ${midY} L ${unit.children[0].targetX} ${unit.children[0].targetY}`}
                                fill="none"
                                stroke="#2563eb"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                              />
                            </>
                          ) : (
                            <>
                              <line
                                x1={unit.stemX}
                                y1={unit.stemY}
                                x2={unit.stemX}
                                y2={midY}
                                stroke="#ffffff"
                                strokeWidth="5"
                                strokeLinecap="round"
                              />
                              <line
                                x1={unit.stemX}
                                y1={unit.stemY}
                                x2={unit.stemX}
                                y2={midY}
                                stroke="#2563eb"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                              />
                              <circle cx={unit.stemX} cy={midY} r="3.5" fill="#2563eb" stroke="#ffffff" strokeWidth="1.5" />
                              <line
                                x1={minX}
                                y1={midY}
                                x2={maxX}
                                y2={midY}
                                stroke="#ffffff"
                                strokeWidth="5"
                                strokeLinecap="round"
                              />
                              <line
                                x1={minX}
                                y1={midY}
                                x2={maxX}
                                y2={midY}
                                stroke="#2563eb"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                              />
                              {unit.children.map((ch) => (
                                <React.Fragment key={`drop-${ch.id}`}>
                                  <line
                                    x1={ch.targetX}
                                    y1={midY}
                                    x2={ch.targetX}
                                    y2={ch.targetY}
                                    stroke="#ffffff"
                                    strokeWidth="5"
                                    strokeLinecap="round"
                                  />
                                  <line
                                    x1={ch.targetX}
                                    y1={midY}
                                    x2={ch.targetX}
                                    y2={ch.targetY}
                                    stroke="#2563eb"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                  />
                                </React.Fragment>
                              ))}
                            </>
                          )}

                          {/* 3. Child Bracket: Nếu con đã có vợ chồng thì chỉa xuống cả 2 vợ chồng con */}
                          {unit.children.map((ch) => {
                            if (!ch.childBracket) {
                              return (
                                <circle
                                  key={`dot-${ch.id}`}
                                  cx={ch.targetX}
                                  cy={ch.targetY}
                                  r="3.5"
                                  fill="#2563eb"
                                  stroke="#ffffff"
                                  strokeWidth="1.5"
                                />
                              );
                            }

                            return (
                              <g key={`bracket-${ch.id}`} className="mfn-child-bracket">
                                <line
                                  x1={ch.childBracket.leftX}
                                  y1={ch.childBracket.forkY}
                                  x2={ch.childBracket.rightX}
                                  y2={ch.childBracket.forkY}
                                  stroke="#ffffff"
                                  strokeWidth="5"
                                  strokeLinecap="round"
                                />
                                <line
                                  x1={ch.childBracket.leftX}
                                  y1={ch.childBracket.forkY}
                                  x2={ch.childBracket.rightX}
                                  y2={ch.childBracket.forkY}
                                  stroke="#2563eb"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                />
                                <line
                                  x1={ch.childBracket.leftX}
                                  y1={ch.childBracket.forkY}
                                  x2={ch.childBracket.leftX}
                                  y2={ch.childBracket.childTopY}
                                  stroke="#ffffff"
                                  strokeWidth="5"
                                  strokeLinecap="round"
                                />
                                <line
                                  x1={ch.childBracket.leftX}
                                  y1={ch.childBracket.forkY}
                                  x2={ch.childBracket.leftX}
                                  y2={ch.childBracket.childTopY}
                                  stroke="#2563eb"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                />
                                <line
                                  x1={ch.childBracket.rightX}
                                  y1={ch.childBracket.forkY}
                                  x2={ch.childBracket.rightX}
                                  y2={ch.childBracket.childTopY}
                                  stroke="#ffffff"
                                  strokeWidth="5"
                                  strokeLinecap="round"
                                />
                                <line
                                  x1={ch.childBracket.rightX}
                                  y1={ch.childBracket.forkY}
                                  x2={ch.childBracket.rightX}
                                  y2={ch.childBracket.childTopY}
                                  stroke="#2563eb"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                />
                                <circle
                                  cx={ch.targetX}
                                  cy={ch.targetY}
                                  r="3.5"
                                  fill="#2563eb"
                                  stroke="#ffffff"
                                  strokeWidth="1.5"
                                />
                                <circle
                                  cx={ch.childBracket.leftX}
                                  cy={ch.childBracket.childTopY}
                                  r="3"
                                  fill="#2563eb"
                                  stroke="#ffffff"
                                  strokeWidth="1.2"
                                />
                                <circle
                                  cx={ch.childBracket.rightX}
                                  cy={ch.childBracket.childTopY}
                                  r="3"
                                  fill="#2563eb"
                                  stroke="#ffffff"
                                  strokeWidth="1.2"
                                />
                              </g>
                            );
                          })}
                        </g>
                      );
                    })}

                    {/* Children stem from Ego-Spouse marriage bridge */}
                    {bilateralLayout.sharedChildren.length > 0 && (
                      <g className="mfn-children-stem">
                        <line
                          x1={bilateralLayout.CX}
                          y1={bilateralLayout.LEVEL_Y[0] + 16}
                          x2={bilateralLayout.CX}
                          y2={880}
                          stroke="#ffffff"
                          strokeWidth="5"
                          strokeLinecap="round"
                        />
                        <line
                          x1={bilateralLayout.CX}
                          y1={bilateralLayout.LEVEL_Y[0] + 16}
                          x2={bilateralLayout.CX}
                          y2={880}
                          stroke="#7c3aed"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        {bilateralLayout.sharedChildren.length === 1 ? (
                          <>
                            <line
                              x1={bilateralLayout.CX}
                              y1={880}
                              x2={bilateralLayout.CX}
                              y2={bilateralLayout.LEVEL_Y[1] - CARD_HEIGHT / 2}
                              stroke="#ffffff"
                              strokeWidth="5"
                              strokeLinecap="round"
                            />
                            <line
                              x1={bilateralLayout.CX}
                              y1={880}
                              x2={bilateralLayout.CX}
                              y2={bilateralLayout.LEVEL_Y[1] - CARD_HEIGHT / 2}
                              stroke="#7c3aed"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                            />
                            <circle
                              cx={bilateralLayout.CX}
                              cy={bilateralLayout.LEVEL_Y[1] - CARD_HEIGHT / 2}
                              r="3.5"
                              fill="#7c3aed"
                              stroke="#ffffff"
                              strokeWidth="1.5"
                            />
                          </>
                        ) : (
                          <>
                            <line
                              x1={bilateralLayout.positions[bilateralLayout.sharedChildren[0].id]?.x || bilateralLayout.CX}
                              y1={880}
                              x2={bilateralLayout.positions[bilateralLayout.sharedChildren[bilateralLayout.sharedChildren.length - 1].id]?.x || bilateralLayout.CX}
                              y2={880}
                              stroke="#ffffff"
                              strokeWidth="5"
                              strokeLinecap="round"
                            />
                            <line
                              x1={bilateralLayout.positions[bilateralLayout.sharedChildren[0].id]?.x || bilateralLayout.CX}
                              y1={880}
                              x2={bilateralLayout.positions[bilateralLayout.sharedChildren[bilateralLayout.sharedChildren.length - 1].id]?.x || bilateralLayout.CX}
                              y2={880}
                              stroke="#7c3aed"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                            />
                            {bilateralLayout.sharedChildren.map((ch) => {
                              const chPos = bilateralLayout.positions[ch.id];
                              if (!chPos) return null;
                              return (
                                <React.Fragment key={`ch-line-${ch.id}`}>
                                  <line
                                    x1={chPos.x}
                                    y1={880}
                                    x2={chPos.x}
                                    y2={bilateralLayout.LEVEL_Y[1] - CARD_HEIGHT / 2}
                                    stroke="#ffffff"
                                    strokeWidth="5"
                                    strokeLinecap="round"
                                  />
                                  <line
                                    x1={chPos.x}
                                    y1={880}
                                    x2={chPos.x}
                                    y2={bilateralLayout.LEVEL_Y[1] - CARD_HEIGHT / 2}
                                    stroke="#7c3aed"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                  />
                                  <circle
                                    cx={chPos.x}
                                    cy={bilateralLayout.LEVEL_Y[1] - CARD_HEIGHT / 2}
                                    r="3.5"
                                    fill="#7c3aed"
                                    stroke="#ffffff"
                                    strokeWidth="1.5"
                                  />
                                </React.Fragment>
                              );
                            })}
                          </>
                        )}
                      </g>
                    )}
                  </svg>

                  {/* 3. Render Person Cards (Chừa khoảng trống 60px so với tiêu đề, tuyệt đối không đè) */}
                  {bilateralLayout.renderedNodes.map((item) => (
                    <div
                      key={item.node.id}
                      className="tree-layout-unit-wrapper bilateral-unit"
                      style={{
                        position: 'absolute',
                        left: `${item.x - CARD_WIDTH / 2}px`,
                        top: `${item.y - CARD_HEIGHT / 2}px`,
                        width: `${CARD_WIDTH}px`,
                        minHeight: `${CARD_HEIGHT}px`,
                        zIndex: 2,
                      }}
                    >
                      <TreeNodeCard
                        node={item.node}
                        onCardClick={handleNodeClick}
                        onContextMenu={onContextMenu}
                        hasChildren={
                          item.networkNode.relativeLevel === -2 ||
                          item.networkNode.relativeLevel === -1 ||
                          (item.networkNode.relativeLevel === 0 && Boolean(bilateralLayout.sharedChildren.length))
                        }
                        isExpanded={true}
                        onViewInLawTree={onViewInLawTree}
                        onViewBurial={onViewBurial}
                      />

                      {/* Badge trạng thái quyền xem phả hệ bên phối ngẫu */}
                      {item.networkNode.isSpouse && (
                        <div
                          style={{
                            marginTop: '6px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
            paddingTop: '125px',
                            gap: '4px',
                          }}
                        >
                          {item.networkNode.grantStatus === 'AWAITING_SPOUSE' ? (
                            <span
                              style={{
                                fontSize: '9.5px',
                                background: '#fffbeb',
                                color: '#b45309',
                                border: '1px solid #fde68a',
                                padding: '3px 6px',
                                borderRadius: '4px',
                                fontWeight: 700,
                                textAlign: 'center',
                                display: 'inline-block',
                              }}
                            >
                              Chờ phối ngẫu xác nhận
                            </span>
                          ) : item.networkNode.grantStatus === 'PENDING_ADMIN_VERIFICATION' ? (
                            <span
                              style={{
                                fontSize: '9.5px',
                                background: '#eff6ff',
                                color: '#1d4ed8',
                                border: '1px solid #bfdbfe',
                                padding: '3px 6px',
                                borderRadius: '4px',
                                fontWeight: 700,
                                textAlign: 'center',
                                display: 'inline-block',
                              }}
                            >
                              Chờ Trưởng tộc xác minh
                            </span>
                          ) : item.networkNode.grantStatus === 'MARRIAGE_REJECTED' ? (
                            <span
                              style={{
                                fontSize: '9.5px',
                                background: '#fef2f2',
                                color: '#b91c1c',
                                border: '1px solid #fecaca',
                                padding: '3px 6px',
                                borderRadius: '4px',
                                fontWeight: 700,
                                textAlign: 'center',
                                display: 'inline-block',
                              }}
                            >
                              Hôn phối chưa xác minh
                            </span>
                          ) : item.networkNode.grantStatus === 'APPROVED' ? (
                            <span
                              style={{
                                fontSize: '10px',
                                background: '#ecfdf5',
                                color: '#047857',
                                border: '1px solid #a7f3d0',
                                padding: '2px 6px',
                                borderRadius: '4px',
                                fontWeight: 700,
                                textAlign: 'center',
                                display: 'inline-block',
                              }}
                            >
                              ✓ Đã cấp quyền 4 đời
                            </span>
                          ) : item.networkNode.grantStatus === 'PENDING' ? (
                            <span
                              style={{
                                fontSize: '10px',
                                background: '#eff6ff',
                                color: '#1d4ed8',
                                border: '1px solid #bfdbfe',
                                padding: '3px 6px',
                                borderRadius: '4px',
                                fontWeight: 700,
                                textAlign: 'center',
                                display: 'inline-block',
                              }}
                            >
                              Đang chờ duyệt xem gia phả
                            </span>
                          ) : item.networkNode.grantStatus === 'REJECTED' ? (
                            <>
                              <span
                                style={{
                                  fontSize: '9.5px',
                                  background: '#fef2f2',
                                  color: '#b91c1c',
                                  border: '1px solid #fecaca',
                                  padding: '2px 4px',
                                  borderRadius: '4px',
                                  fontWeight: 700,
                                  textAlign: 'center',
                                  maxWidth: '136px',
                                  whiteSpace: 'nowrap',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                }}
                                title={`Từ chối: ${item.networkNode.rejectionReason || 'Chưa đủ điều kiện'}`}
                              >
                                Từ chối: {item.networkNode.rejectionReason || 'Chưa duyệt'}
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onRequestLineageAccess?.(
                                    item.networkNode.clanId,
                                    item.networkNode.clanName,
                                    item.networkNode.id,
                                    item.networkNode.fullName
                                  );
                                }}
                                style={{
                                  background: '#dc2626',
                                  color: '#ffffff',
                                  border: 'none',
                                  borderRadius: '4px',
                                  padding: '3px 8px',
                                  fontSize: '10.5px',
                                  fontWeight: 700,
                                  cursor: 'pointer',
                                }}
                              >
                                Gửi lại yêu cầu
                              </button>
                            </>
                          ) : item.networkNode.grantStatus === 'REVOKED' ? (
                            <>
                              <span
                                style={{
                                  fontSize: '9.5px',
                                  background: '#fef2f2',
                                  color: '#b91c1c',
                                  border: '1px solid #fecaca',
                                  padding: '2px 4px',
                                  borderRadius: '4px',
                                  fontWeight: 700,
                                  textAlign: 'center',
                                  maxWidth: '136px',
                                  whiteSpace: 'nowrap',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                }}
                                title={`Đã thu hồi: ${item.networkNode.revocationReason || 'Trưởng tộc thu hồi'}`}
                              >
                                Đã thu hồi quyền xem
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onRequestLineageAccess?.(
                                    item.networkNode.clanId,
                                    item.networkNode.clanName,
                                    item.networkNode.id,
                                    item.networkNode.fullName
                                  );
                                }}
                                style={{
                                  background: '#4f46e5',
                                  color: '#ffffff',
                                  border: 'none',
                                  borderRadius: '4px',
                                  padding: '3px 8px',
                                  fontSize: '10.5px',
                                  fontWeight: 700,
                                  cursor: 'pointer',
                                }}
                              >
                                Xin cấp lại quyền
                              </button>
                            </>
                          ) : (
                            <>
                              <span
                                style={{
                                  fontSize: '9.5px',
                                  background: '#fef3c7',
                                  color: '#b45309',
                                  border: '1px solid #fde68a',
                                  padding: '2px 4px',
                                  borderRadius: '4px',
                                  fontWeight: 700,
                                  textAlign: 'center',
                                }}
                              >
                                Chưa cấp quyền xem phả hệ
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onRequestLineageAccess?.(
                                    item.networkNode.clanId,
                                    item.networkNode.clanName,
                                    item.networkNode.id,
                                    item.networkNode.fullName
                                  );
                                }}
                                style={{
                                  background: '#4f46e5',
                                  color: '#ffffff',
                                  border: 'none',
                                  borderRadius: '4px',
                                  padding: '4px 8px',
                                  fontSize: '10.5px',
                                  fontWeight: 700,
                                  cursor: 'pointer',
                                  boxShadow: '0 2px 4px rgba(79, 70, 229, 0.2)',
                                }}
                              >
                                Xin cấp quyền 4 đời
                              </button>
                            </>
                          )}
                    

    </div>
                      )}
                

    </div>
                  ))}
                </>
              ) : (
                /* ========================================================================= */
                /* CASE B: STANDARD CLAN TREE CANVAS (CÂY PHẢ HỆ TOÀN DÒNG HỌ NỘI TỘC)       */
                /* ========================================================================= */
                <>
                  {/* SVG Connector Layer */}
                  <svg
                    className="tree-svg-connector-canvas"
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: `${totalCanvasWidth}px`,
                      height: `${totalCanvasHeight}px`,
                      pointerEvents: 'none',
                      zIndex: 1,
                      overflow: 'visible',
                    }}
                  >
                    <defs>
                      <filter id="junctionShadow" x="-50%" y="-50%" width="200%" height="200%">
                        <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodColor="#1e3a8a" floodOpacity="0.28" />
                      </filter>
                    </defs>

                    {/* Watermark trống đồng Đông Sơn khi kích hoạt */}
                    {chartConfig?.showWatermark && (
                      <g className="tree-watermark-dong-son" opacity="0.12" pointerEvents="none">
                        <circle cx={totalCanvasWidth / 2} cy={totalCanvasHeight / 2} r="380" fill="none" stroke={chartConfig.lineColor || '#b45309'} strokeWidth="3" />
                        <circle cx={totalCanvasWidth / 2} cy={totalCanvasHeight / 2} r="320" fill="none" stroke={chartConfig.lineColor || '#b45309'} strokeWidth="1.5" />
                        <circle cx={totalCanvasWidth / 2} cy={totalCanvasHeight / 2} r="250" fill="none" stroke={chartConfig.lineColor || '#b45309'} strokeWidth="2" />
                        <circle cx={totalCanvasWidth / 2} cy={totalCanvasHeight / 2} r="180" fill="none" stroke={chartConfig.lineColor || '#b45309'} strokeWidth="1.5" />
                        <circle cx={totalCanvasWidth / 2} cy={totalCanvasHeight / 2} r="100" fill="none" stroke={chartConfig.lineColor || '#b45309'} strokeWidth="2" />
                      </g>
                    )}

                    {clanLayout.busGroups.map((bus) => {
                      const connectorColor = chartConfig?.lineColor || '#2563eb';
                      const connectorWidth = chartConfig?.lineWidth || 2.5;
                      const connectorDash = chartConfig?.lineStyle === 'dashed' ? '6,4' : undefined;

                      return (
                        <g key={bus.id} className="tree-bus-group">
                          {/* Trunk Line */}
                          {bus.trunkPath && (
                            <>
                              <path
                                d={bus.trunkPath}
                                stroke="#ffffff"
                                strokeWidth={connectorWidth + 2.5}
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                d={bus.trunkPath}
                                stroke={connectorColor}
                                strokeWidth={connectorWidth}
                                strokeDasharray={connectorDash}
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </>
                          )}

                          {/* Bus Bar */}
                          {bus.busBarPath && (
                            <>
                              <path
                                d={bus.busBarPath}
                                stroke="#ffffff"
                                strokeWidth={connectorWidth + 2.5}
                                fill="none"
                                strokeLinecap="round"
                              />
                              <path
                                d={bus.busBarPath}
                                stroke={connectorColor}
                                strokeWidth={connectorWidth}
                                strokeDasharray={connectorDash}
                                fill="none"
                                strokeLinecap="round"
                              />
                              <circle
                                cx={bus.trunkJunction.x}
                                cy={bus.trunkJunction.y}
                                r="4"
                                fill={connectorColor}
                                stroke="#ffffff"
                                strokeWidth="1.5"
                                filter="url(#junctionShadow)"
                              />
                            </>
                          )}

                          {/* Drop Lines */}
                          {bus.dropPaths.map((dp, dpIdx) => (
                            <React.Fragment key={dpIdx}>
                              <path
                                d={dp}
                                stroke="#ffffff"
                                strokeWidth={connectorWidth + 2.5}
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                d={dp}
                                stroke={connectorColor}
                                strokeWidth={connectorWidth}
                                strokeDasharray={connectorDash}
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </React.Fragment>
                          ))}

                          {/* Drop Junction Dots */}
                          {bus.dropJunctions.map((dj, djIdx) => (
                            <circle
                              key={djIdx}
                              cx={dj.x}
                              cy={dj.y}
                              r="3.5"
                              fill={connectorColor}
                              stroke="#ffffff"
                              strokeWidth="1.5"
                              filter="url(#junctionShadow)"
                            />
                          ))}
                        </g>
                      );
                    })}
                  </svg>

                  {/* Main Clan Flat Layout Units */}
                  {clanLayout.flatUnits.map((unit) => (
                    <div
                      key={unit.id}
                      className="tree-layout-unit-wrapper"
                      style={{
                        position: 'absolute',
                        left: `${unit.x}px`,
                        top: `${unit.y}px`,
                        width: `${unit.width}px`,
                        height: `${unit.height}px`,
                        zIndex: 2,
                      }}
                    >
                      <TreeNodeCard
                        node={unit.node}
                        onCardClick={handleNodeClick}
                        onContextMenu={onContextMenu}
                        hasChildren={unit.hasChildren}
                        isExpanded={unit.isExpanded}
                        onToggleExpand={(_e, targetNode) => toggleNodeExpansion(targetNode.id, targetNode)}
                        onViewInLawTree={onViewInLawTree}
                        isInLawExpanded={Boolean(
                          expandedInLawPersonId &&
                          (unit.node.id === expandedInLawPersonId ||
                            (unit.node.spouses && unit.node.spouses.some((s) => s.id === expandedInLawPersonId)))
                        )}
                        onToggleInLawExpand={onToggleInLawExpand}
                        onViewBurial={onViewBurial}
                        chartConfig={chartConfig}
                      />
                

    </div>
                  ))}
                </>
              )}
        

    </div>
      

    </div>
    

    </div>
  

    </div>

      {/* Khung viền chữ Triện truyền thống bao quanh phả đồ */}
      <div
        style={{
          position: 'absolute',
          inset: '6px',
          border: '3px solid #92400e',
          outline: '2px solid #d97706',
          outlineOffset: '-7px',
          borderRadius: '8px',
          pointerEvents: 'none',
          zIndex: 12,
        }}
      />

      {/* Hai mái đình cổ truyền ở hai góc trên hướng vào trung tâm */}
      <svg
        width="135"
        height="85"
        viewBox="0 0 140 90"
        style={{ position: 'absolute', top: '6px', left: '6px', pointerEvents: 'none', zIndex: 14 }}
      >
        <path d="M0 0 L130 0 C105 18, 92 34, 86 48 L0 26 Z" fill="#7c2d12" />
        <path d="M0 4 L120 4 C98 20, 88 32, 82 44 L0 24 Z" fill="#b45309" />
        <path d="M82 44 Q98 40 108 28 Q102 44 84 50 Z" fill="#f59e0b" />
        <line x1="12" y1="6" x2="78" y2="42" stroke="#fef08a" strokeWidth="1.5" opacity="0.6" />
        <line x1="36" y1="6" x2="88" y2="36" stroke="#fef08a" strokeWidth="1.5" opacity="0.6" />
        <line x1="60" y1="6" x2="98" y2="28" stroke="#fef08a" strokeWidth="1.5" opacity="0.6" />
        <circle cx="98" cy="48" r="3" fill="#d97706" />
        <path d="M95 51 L101 51 L103 60 L93 60 Z" fill="#92400e" />
      </svg>
      <svg
        width="135"
        height="85"
        viewBox="0 0 140 90"
        style={{ position: 'absolute', top: '6px', right: '6px', transform: 'scaleX(-1)', pointerEvents: 'none', zIndex: 14 }}
      >
        <path d="M0 0 L130 0 C105 18, 92 34, 86 48 L0 26 Z" fill="#7c2d12" />
        <path d="M0 4 L120 4 C98 20, 88 32, 82 44 L0 24 Z" fill="#b45309" />
        <path d="M82 44 Q98 40 108 28 Q102 44 84 50 Z" fill="#f59e0b" />
        <line x1="12" y1="6" x2="78" y2="42" stroke="#fef08a" strokeWidth="1.5" opacity="0.6" />
        <line x1="36" y1="6" x2="88" y2="36" stroke="#fef08a" strokeWidth="1.5" opacity="0.6" />
        <line x1="60" y1="6" x2="98" y2="28" stroke="#fef08a" strokeWidth="1.5" opacity="0.6" />
        <circle cx="98" cy="48" r="3" fill="#d97706" />
        <path d="M95 51 L101 51 L103 60 L93 60 Z" fill="#92400e" />
      </svg>

      {/* Hai con rồng vàng đối xứng hai bên tiêu đề */}
      <img
        src={goldenDragonImg}
        alt="Rồng vàng trái"
        style={{
          position: 'absolute',
          top: '14px',
          left: 'calc(50% - 335px)',
          width: '105px',
          height: 'auto',
          pointerEvents: 'none',
          zIndex: 16,
          mixBlendMode: 'multiply',
        }}
      />
      <img
        src={goldenDragonImg}
        alt="Rồng vàng phải"
        style={{
          position: 'absolute',
          top: '14px',
          right: 'calc(50% - 335px)',
          width: '105px',
          height: 'auto',
          transform: 'scaleX(-1)',
          pointerEvents: 'none',
          zIndex: 16,
          mixBlendMode: 'multiply',
        }}
      />

      {/* Cụm hoa sen đầy đủ hoa và lá sen ở hai góc dưới */}
      <svg
        width="88"
        height="76"
        viewBox="0 0 96 84"
        style={{ position: 'absolute', bottom: '12px', left: '14px', pointerEvents: 'none', zIndex: 13, opacity: 0.9 }}
      >
        <ellipse cx="48" cy="68" rx="34" ry="10" fill="#15803d" opacity="0.55" />
        <ellipse cx="26" cy="58" rx="18" ry="7" fill="#16a34a" opacity="0.65" />
        <ellipse cx="70" cy="60" rx="16" ry="6" fill="#16a34a" opacity="0.6" />
        <path d="M48 16 C56 32, 60 44, 48 58 C36 44, 40 32, 48 16 Z" fill="#f472b6" stroke="#be185d" strokeWidth="1.2" />
        <path d="M30 28 C40 34, 44 44, 42 58 C30 52, 24 40, 30 28 Z" fill="#ec4899" opacity="0.85" />
        <path d="M66 28 C56 34, 52 44, 54 58 C66 52, 72 40, 66 28 Z" fill="#ec4899" opacity="0.85" />
        <path d="M20 40 C28 42, 34 50, 36 60 C24 58, 18 50, 20 40 Z" fill="#f9a8d4" opacity="0.8" />
        <path d="M76 40 C68 42, 62 50, 60 60 C72 58, 78 50, 76 40 Z" fill="#f9a8d4" opacity="0.8" />
      </svg>
      <svg
        width="88"
        height="76"
        viewBox="0 0 96 84"
        style={{ position: 'absolute', bottom: '12px', right: '14px', pointerEvents: 'none', zIndex: 13, opacity: 0.9 }}
      >
        <ellipse cx="48" cy="68" rx="34" ry="10" fill="#15803d" opacity="0.55" />
        <ellipse cx="26" cy="58" rx="18" ry="7" fill="#16a34a" opacity="0.65" />
        <ellipse cx="70" cy="60" rx="16" ry="6" fill="#16a34a" opacity="0.6" />
        <path d="M48 16 C56 32, 60 44, 48 58 C36 44, 40 32, 48 16 Z" fill="#f472b6" stroke="#be185d" strokeWidth="1.2" />
        <path d="M30 28 C40 34, 44 44, 42 58 C30 52, 24 40, 30 28 Z" fill="#ec4899" opacity="0.85" />
        <path d="M66 28 C56 34, 52 44, 54 58 C66 52, 72 40, 66 28 Z" fill="#ec4899" opacity="0.85" />
        <path d="M20 40 C28 42, 34 50, 36 60 C24 58, 18 50, 20 40 Z" fill="#f9a8d4" opacity="0.8" />
        <path d="M76 40 C68 42, 62 50, 60 60 C72 58, 78 50, 76 40 Z" fill="#f9a8d4" opacity="0.8" />
      </svg>

      {/* Tiêu đề Cuốn thư cổ truyền gắn cố định theo khung phổ */}
      {chartConfig && (chartConfig.showClanHeader ?? Boolean(chartConfig.chartTitle)) && (
        <div
          className="tree-canvas-imperial-header"
          style={{
            position: 'absolute',
            top: '8px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '480px',
            height: '115px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            zIndex: 15,
            userSelect: 'none',
            pointerEvents: 'none',
          }}
        >
          <img
            src={imperialScrollImg}
            alt="Cuốn thư gia phả"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              mixBlendMode: 'multiply',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              maxWidth: '230px',
              fontSize: '11px',
              fontWeight: 900,
              lineHeight: '1.25',
              color: '#7c2d12',
              textTransform: 'uppercase',
              textShadow: '0 1px 0 rgba(255,255,255,0.65)',
              marginTop: '2px',
            }}
          >
            {chartConfig.chartTitle && chartConfig.chartTitle !== 'PHẢ ĐỒ MAI THẾ TỘC'
              ? chartConfig.chartTitle
              : clanName
              ? `PHẢ ĐỒ ${clanName.toUpperCase()}`
              : 'PHẢ ĐỒ DÒNG HỌ'}
      

    </div>
          {(chartConfig.founderTitle || chartConfig.progenitorTitle) &&
            chartConfig.founderTitle !== 'Khởi tổ: Mai An Tiêm' && (
            <div style={{ position: 'relative', zIndex: 2, fontSize: '10px', fontWeight: 700, color: '#991b1b', marginTop: '1px' }}>
              {chartConfig.founderTitle || chartConfig.progenitorTitle}
        

    </div>
          )}
    

    </div>
      )}

      {chartConfig?.showCouplets && (
        <>
          <div
            className="tree-canvas-couplet-banner left"
            style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '62px',
              padding: '16px 8px',
              background: 'linear-gradient(180deg, #b91c1c, #7f1d1d)',
              borderTop: '5px solid #450a0a',
              borderBottom: '5px solid #450a0a',
              borderLeft: '2px solid #d97706',
              borderRight: '2px solid #d97706',
              borderRadius: '4px',
              boxShadow: '0 8px 24px rgba(153, 27, 27, 0.28)',
              color: '#fef08a',
              fontWeight: 800,
              fontSize: '11px',
              lineHeight: '1.85',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              zIndex: 15,
              userSelect: 'none',
              pointerEvents: 'none',
            }}
          >
            {(chartConfig.coupletLeft || 'MỘC XUẤT THIÊN CHI DO HỮU BỒN')
              .split(/\s+/)
              .map((word, idx) => (
                <span key={idx}>{word}</span>
              ))}
      

    </div>
          <div
            className="tree-canvas-couplet-banner right"
            style={{
              position: 'absolute',
              right: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '62px',
              padding: '16px 8px',
              background: 'linear-gradient(180deg, #b91c1c, #7f1d1d)',
              borderTop: '5px solid #450a0a',
              borderBottom: '5px solid #450a0a',
              borderLeft: '2px solid #d97706',
              borderRight: '2px solid #d97706',
              borderRadius: '4px',
              boxShadow: '0 8px 24px rgba(153, 27, 27, 0.28)',
              color: '#fef08a',
              fontWeight: 800,
              fontSize: '11px',
              lineHeight: '1.85',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              zIndex: 15,
              userSelect: 'none',
              pointerEvents: 'none',
            }}
          >
            {(chartConfig.coupletRight || 'THỦY LƯU VẠN PHÁI TỔNG ĐỒNG NGUYÊN')
              .split(/\s+/)
              .map((word, idx) => (
                <span key={idx}>{word}</span>
              ))}
      

    </div>
        </>
      )}



      {/* Nút Toàn màn hình (Icon) góc trên bên phải phông bạt */}
      <button
        type="button"
        onClick={() => {
          const el = viewportRef.current?.parentElement || viewportRef.current;
          if (!el) return;
          if (!document.fullscreenElement) {
            el.requestFullscreen?.().catch(() => {});
          } else {
            document.exitFullscreen?.().catch(() => {});
          }
        }}
        title="Toàn màn hình phả đồ"
        style={{
          position: 'absolute',
          top: '16px',
          right: '16px',
          width: '36px',
          height: '36px',
          borderRadius: '8px',
          border: '1px solid #d97706',
          background: 'rgba(255, 251, 235, 0.92)',
          color: '#7c2d12',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 25,
          boxShadow: '0 2px 8px rgba(120, 53, 15, 0.15)',
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
        </svg>
      </button>    </div>

    {isMobile && (
      <MobileTreeControls
        zoomPercent={Math.round(zoomScale * 100)}
        onZoomIn={() => touch.zoomBy(0.15)}
        onZoomOut={() => touch.zoomBy(-0.15)}
        onCenter={handleCenterView}
        onFindMe={handleFindMe}
      />
    )}
    </>
  );
};

export default ErgoTreeCanvas;