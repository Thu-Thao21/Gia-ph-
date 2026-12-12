/**
 * CHỨC NĂNG: Giao diện Cây Gia Phả Trực Hệ & Chế độ Ego-Centric 4 đời
 * Liên hệ sơ đồ: 09_gia_pha.png, 02_lien_ket_va_chia_se.png
 * Mục đích: Gọi API cây gia phả, áp dụng treeLayoutAlgorithm.ts, hỗ trợ Zoom/Pan, lọc thế hệ và xem liên họ.
 */
import React, { useEffect, useState } from 'react';
import { LoadingState } from '../../Feedback/LoadingState';
import { useAuth } from '../../../context/AuthContext';
import { useClanContext } from '../../../context/ClanContext';
import { fetchFamilies } from '../../../services/member.service';
import { buildErgoTreeFromDB } from '../../../services/tree.service';
import type { Family, Member } from '../../../types/member';
import type { ErgoTreeNode, TreeContextMenuState } from '../../../types/tree';
import { ErgoTreeCanvas } from '../ErgoTreeCanvas';
import TraditionalGenealogyCanvas from '../TraditionalGenealogyCanvas';
import { TreeContextMenu } from '../TreeContextMenu';
import { TreeNodeSummarySheet } from '../TreeNodeSummarySheet';
import { useIsMobile } from '../../../hooks/useIsMobile';
import TreeActionModals, { type ModalType } from '../TreeActionModals/TreeActionModals';
import { NotificationModal } from '../../common/NotificationModal';
import { BurialQuickViewModal } from '../../../components/common/BurialModals/BurialQuickViewModal';
import { DualLineageModal } from '../../../components/network/DualLineageModal';
import { fetchMyFamilyNetwork, fetchFamilyNetwork } from '../../../services/network.service';
import type { MyFamilyNetworkResponse } from '../../../types/network';
import { MyFamilyNetworkView } from '../../../components/network/MyFamilyNetwork';
import { LineageAccessRequestModal } from '../../../components/network/LineageAccessRequestModal/LineageAccessRequestModal';
import {
  GenealogyChartModal,
  type GenealogyChartConfig,
  DEFAULT_GENEALOGY_CHART_CONFIG,
} from '../GenealogyChartStudio';
import '../Tree.css';
import './TreeLayout.css';

export interface TreeLayoutProps {
  onSelectMemberProfile?: (memberId: string) => void;
  initialMode?: 'vertical' | 'horizontal' | 'focus';
  familyId?: string;
  initialScope?: 'clan' | 'network';
}

export const TreeLayout: React.FC<TreeLayoutProps> = ({
  onSelectMemberProfile,
  initialMode = 'vertical',
  familyId,
  initialScope,
}) => {
  const { account } = useAuth();
  const { activeClanId, activeClanName, activeMembership, availableClans, selectClan } = useClanContext();
  const roleLower = (account?.primary_role || '').toLowerCase();
  const isAdmin = roleLower === 'admin';

  const effectiveFamilyId = familyId || activeClanId || account?.clan_id || account?.memberships?.[0]?.clan_id;

  // Xác định quyền quản lý cây DỰA TRÊN CHÍNH DÒNG HỌ ĐANG XEM, không dùng vai trò của dòng họ khác:
  const currentMembership = availableClans.find((c) => c.clan_id === (effectiveFamilyId))
    || (activeClanId === effectiveFamilyId ? activeMembership : null);
  const clanRoles = currentMembership?.roles || [];
  const isClanAdmin = clanRoles.includes('BUSINESS_OWNER');
  const isFamilyAdmin = clanRoles.includes('FAMILY_ADMIN');
  const canManageTree = isAdmin || isClanAdmin || isFamilyAdmin;

  const isMobile = useIsMobile();
  const [summaryNode, setSummaryNode] = useState<ErgoTreeNode | null>(null);
  const [viewScope, setViewScope] = useState<'clan' | 'network'>(initialScope || 'clan');
  const [myNetworkData, setMyNetworkData] = useState<MyFamilyNetworkResponse | null>(null);
  const [expandedInLawPersonId, setExpandedInLawPersonId] = useState<string | null>(null);
  const [expandTrigger, setExpandTrigger] = useState<{ action: 'expand_all' | 'collapse_all'; timestamp: number } | null>(null);
  const [isStudioOpen, setIsStudioOpen] = useState(false);
  const [appliedChartConfig, setAppliedChartConfig] = useState<GenealogyChartConfig>(() => {
    try {
      const clanKey = effectiveFamilyId ? `mfgms_clan_chart_config_${effectiveFamilyId}` : '';
      const userKey = effectiveFamilyId ? `mfgms_user_chart_config_${effectiveFamilyId}` : '';
      const savedUser = userKey ? localStorage.getItem(userKey) : null;
      if (savedUser) return JSON.parse(savedUser);
      const savedClan = clanKey ? localStorage.getItem(clanKey) : null;
      if (savedClan) return JSON.parse(savedClan);
    } catch {
      // ignore
    }
    return DEFAULT_GENEALOGY_CHART_CONFIG;
  });

  // Tự động đồng bộ cấu hình phả đồ đã lưu khi chuyển đổi dòng tộc
  useEffect(() => {
    if (!effectiveFamilyId) return;
    try {
      const userKey = `mfgms_user_chart_config_${effectiveFamilyId}`;
      const clanKey = `mfgms_clan_chart_config_${effectiveFamilyId}`;
      const savedUser = localStorage.getItem(userKey);
      if (savedUser) {
        setAppliedChartConfig(JSON.parse(savedUser));
        return;
      }
      const savedClan = localStorage.getItem(clanKey);
      if (savedClan) {
        setAppliedChartConfig(JSON.parse(savedClan));
        return;
      }
      setAppliedChartConfig(DEFAULT_GENEALOGY_CHART_CONFIG);
    } catch {
      // fallback
    }
  }, [effectiveFamilyId]);

  const myPersonId = activeMembership?.person_id || (account as any)?.person_id || myNetworkData?.ego?.id;
  const isBilateralMode = Boolean(
    (viewScope === 'network' || expandedInLawPersonId) &&
    myNetworkData?.hasCrossClanLink &&
    myNetworkData?.nodes &&
    myNetworkData.nodes.length > 0
  );

  useEffect(() => {
    if (initialScope) {
      setViewScope(initialScope);
    }
  }, [initialScope]);

  useEffect(() => {
    if (viewScope === 'network') {
      const egoId = myPersonId || myNetworkData?.ego?.id;
      if (egoId && myNetworkData?.hasCrossClanLink) {
        setExpandedInLawPersonId(egoId);
      } else {
        setExpandedInLawPersonId(null);
        setViewScope('clan');
      }
    } else {
      setExpandedInLawPersonId(null);
    }
  }, [viewScope, myNetworkData, myPersonId]);

  const handleToggleInLawExpand = (personId: string) => {
    if (expandedInLawPersonId === personId || isBilateralMode) {
      setExpandedInLawPersonId(null);
      setViewScope('clan');
    } else {
      if (!myNetworkData?.hasCrossClanLink) {
        setSuccessToastMessage('Tài khoản của bạn chưa có liên kết thông gia / hôn nhân liên họ với dòng họ khác.');
        setTimeout(() => setSuccessToastMessage(null), 4000);
        return;
      }
      setExpandedInLawPersonId(personId);
      setViewScope('network');
    }
  };
  const [networkLoading, setNetworkLoading] = useState<boolean>(false);

  const [families, setFamilies] = useState<(Family & { lineageType?: string | null })[]>([]);
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>(effectiveFamilyId || '');
  const [allMembers, setAllMembers] = useState<Member[]>([]);
  const [treeNodes, setTreeNodes] = useState<ErgoTreeNode[]>([]);
  const [focusMemberId, setFocusMemberId] = useState<string | undefined>(undefined);
  const [treeDirection, setTreeDirection] = useState<'vertical' | 'horizontal'>(
    initialMode === 'horizontal' ? 'horizontal' : 'vertical'
  );
  const [zoomScale, setZoomScale] = useState<number>(1.0);
  const [loading, setLoading] = useState<boolean>(true);
  const [treeError, setTreeError] = useState<string | null>(null);
  const [dualLineagePersonId, setDualLineagePersonId] = useState<string | null>(null);

  // Tải thông tin mạng lưới liên họ cá nhân (Ego Network)
  useEffect(() => {
    let isCancelled = false;
    setNetworkLoading(true);
    fetchMyFamilyNetwork(selectedFamilyId || undefined)
      .then((res) => {
        if (isCancelled) return;
        setMyNetworkData(res);
      })
      .catch((err) => {
        console.warn('[TreeLayout] fetchMyFamilyNetwork error:', err);
      })
      .finally(() => {
        if (!isCancelled) setNetworkLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [selectedFamilyId]);

  // Context menu state
  const [contextMenu, setContextMenu] = useState<TreeContextMenuState>({
    isOpen: false,
    x: 0,
    y: 0,
    member: null,
  });

  // Toast state for action feedback
  const [isToastOpen, setIsToastOpen] = useState(false);

  // Propose Edit Modal state for regular members
  const [proposeModal, setProposeModal] = useState<{
    isOpen: boolean;
    node: ErgoTreeNode | null;
    content: string;
  }>({ isOpen: false, node: null, content: '' });

  // Tree Action Modals State (Edit, Delete, Add Child, Add Spouse, Relocate)
  const [actionModal, setActionModal] = useState<{
    type: ModalType;
    node: ErgoTreeNode | null;
  }>({ type: null, node: null });
  const [successToastMessage, setSuccessToastMessage] = useState<string | null>(null);
  const [burialModalNode, setBurialModalNode] = useState<ErgoTreeNode | null>(null);
  const [lineageModal, setLineageModal] = useState<{
    isOpen: boolean;
    ownerClanId: string;
    ownerClanName: string;
    anchorPersonId: string;
    anchorPersonName: string;
  }>({
    isOpen: false,
    ownerClanId: '',
    ownerClanName: '',
    anchorPersonId: '',
    anchorPersonName: '',
  });

  const [selectedBranch, setSelectedBranch] = useState<string | undefined>(undefined);
  const [selectedGeneration, setSelectedGeneration] = useState<number | undefined>(undefined);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isToolbarCompact, setIsToolbarCompact] = useState<boolean>(true);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(console.error);
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(console.error);
    }
  };

  useEffect(() => {
    Promise.all([
      fetchFamilies(),
      fetchFamilyNetwork('all'),
      fetchMyFamilyNetwork(effectiveFamilyId || undefined).catch(() => null),
    ]).then(([fams, netFams, myNet]) => {
      let allowedFams: (Family & { lineageType?: string | null })[] = [];
      if (isAdmin) {
        allowedFams = fams;
      } else if (availableClans && availableClans.length > 0) {
        // Cho phép người dùng chọn tất cả các dòng họ mà họ tham gia (nội / ngoại)
        const hasMaternal = availableClans.some((c) => c.lineage_type === 'MATERNAL');
        allowedFams = availableClans.map((c) => {
          const matched = fams.find((f) => String(f.id).toLowerCase() === String(c.clan_id).toLowerCase());
          let inferredLineage = c.lineage_type;
          if (!inferredLineage && hasMaternal && availableClans.length > 1) {
            inferredLineage = 'PATERNAL';
          }
          return {
            id: c.clan_id,
            name: c.clan_name,
            code: matched?.code,
            status: c.clan_status || 'ACTIVE',
            memberCount: matched?.memberCount ?? 0,
            lineageType: inferredLineage,
          };
        });
      } else if (effectiveFamilyId) {
        allowedFams = fams.filter((f) => String(f.id).toLowerCase() === String(effectiveFamilyId).toLowerCase());
      } else {
        allowedFams = fams;
      }

      // Bổ sung dòng họ bên phối ngẫu / thông gia đã liên kết (IN_LAW)
      if (myNet?.hasCrossClanLink && myNet.spouseClan) {
        const spId = String(myNet.spouseClan.id).toLowerCase();
        if (!allowedFams.some((f) => String(f.id).toLowerCase() === spId)) {
          const matched = fams.find((f) => String(f.id).toLowerCase() === spId);
          allowedFams.push({
            id: myNet.spouseClan.id,
            name: myNet.spouseClan.name,
            code: matched?.code,
            status: 'ACTIVE',
            memberCount: matched?.memberCount ?? 0,
            lineageType: 'IN_LAW',
          });
        }
      }

      if (Array.isArray(netFams)) {
        netFams.forEach((nf) => {
          if (nf.status === 'connected') {
            const nfId = String(nf.id).toLowerCase();
            if (!allowedFams.some((f) => String(f.id).toLowerCase() === nfId)) {
              const matched = fams.find((f) => String(f.id).toLowerCase() === nfId);
              allowedFams.push({
                id: nf.id,
                name: nf.name,
                code: nf.code || matched?.code,
                status: 'ACTIVE',
                memberCount: nf.memberCount || (matched?.memberCount ?? 0),
                lineageType: 'IN_LAW',
              });
            }
          }
        });
      }

      setFamilies(allowedFams.length > 0 ? allowedFams : fams);

      const targetId = effectiveFamilyId || selectedFamilyId;
      const targetFam = allowedFams.find((f) => String(f.id).toLowerCase() === String(targetId).toLowerCase());
      if (targetFam) {
        setSelectedFamilyId(targetFam.id);
      } else if (targetId) {
        setSelectedFamilyId(targetId);
      } else if (allowedFams[0]) {
        setSelectedFamilyId(allowedFams[0].id);
      }
    });
  }, [effectiveFamilyId, isAdmin, availableClans]);

  // Đồng bộ selectedFamilyId và reset state khi người dùng đổi cây trên TopBar
  const prevEffectiveFamilyIdRef = React.useRef(effectiveFamilyId);
  useEffect(() => {
    if (effectiveFamilyId && effectiveFamilyId !== prevEffectiveFamilyIdRef.current) {
      prevEffectiveFamilyIdRef.current = effectiveFamilyId;
      setSelectedFamilyId(effectiveFamilyId);
      setFocusMemberId(undefined);
      setContextMenu({ isOpen: false, x: 0, y: 0, member: null });
      setActionModal({ type: null, node: null });
    }
  }, [effectiveFamilyId]);

  const requestCounterRef = React.useRef<number>(0);
  const allMembersCacheRef = React.useRef<Member[]>([]);
  const lastFetchedFamilyIdRef = React.useRef<string>('');

  useEffect(() => {
    if (!selectedFamilyId) return;
    let isCancelled = false;

    // Khi đổi sang gia tộc khác, xóa sạch cache thành viên của gia tộc cũ
    const isDifferentFamily = selectedFamilyId !== lastFetchedFamilyIdRef.current;
    if (isDifferentFamily) {
      allMembersCacheRef.current = [];
      lastFetchedFamilyIdRef.current = selectedFamilyId;
    }

    // Chỉ dùng cached khi click vào người trung tâm TRONG CÙNG MỘT GIA TỘC
    const cached = (!isDifferentFamily && allMembersCacheRef.current.length > 0)
      ? allMembersCacheRef.current
      : undefined;

    // Chỉ hiện loading trắng khi đổi hẳn sang gia tộc khác hoặc chưa nạp cây ban đầu
    if (isDifferentFamily || treeNodes.length === 0) {
      setLoading(true);
    }
    setTreeError(null);

    // myPersonId is defined at component level
    const myUserId = account?.id || (account as any)?.user_id;

    buildErgoTreeFromDB(selectedFamilyId, focusMemberId, cached, myPersonId, myUserId)
      .then(({ rootNodes, allMembers: mems }) => {
        // Chống race condition: Chỉ áp dụng kết quả của request mới nhất
        if (!isCancelled) {
          allMembersCacheRef.current = mems;
          setTreeNodes(rootNodes);
          setAllMembers(mems);
          setTreeError(null);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!isCancelled) {
          console.error('[TreeLayout] Focus view tree loading error:', err);
          setTreeNodes([]);
          setAllMembers([]);
          setTreeError('Không thể tải dữ liệu cây gia phả từ máy chủ. Vui lòng thử lại.');
          setLoading(false);
        }
      });
    return () => {
      isCancelled = true;
    };
  }, [selectedFamilyId, focusMemberId]);

  const applyCardClickAction = (node: ErgoTreeNode) => {
    // 1. Kiểm tra xem thẻ vừa bấm có phải là CHÍNH BẢN THÂN MÌNH (Current User / Ego) hay không
    const isSelf = Boolean(
      node.isCurrentUser ||
      (myPersonId && (node.id === myPersonId || String(node.id).toLowerCase() === String(myPersonId).toLowerCase())) ||
      (myNetworkData?.ego?.id && (node.id === myNetworkData.ego.id || String(node.id).toLowerCase() === String(myNetworkData.ego.id).toLowerCase())) ||
      (account?.id && node.userId === account.id) ||
      ((account as any)?.user_id && node.userId === (account as any).user_id)
    );

    const hasCrossSpouse = Boolean(
      node.spouses && node.spouses.some((s) => s.isCrossClan)
    );

    // QUY TẮC 1: Member khi ấn vào CHÍNH MÌNH (hoặc cặp đôi có liên kết liên họ của mình)
    // - Ấn lần 1: Hiện ra mạng lưới thông gia liên họ
    // - Ấn thêm cái nữa: Đóng mạng lưới, hiện ra lại cái cây của tộc mình như cũ
    if (isSelf || (isBilateralMode && hasCrossSpouse)) {
      if (isBilateralMode) {
        setViewScope('clan');
        setExpandedInLawPersonId(null);
        setFocusMemberId(undefined);
      } else {
        if (myNetworkData?.hasCrossClanLink || hasCrossSpouse) {
          setViewScope('network');
          setExpandedInLawPersonId(node.id);
          setFocusMemberId(undefined);
        } else {
          // Nếu tài khoản này chưa có liên kết thông gia, toggle xem 4 đời của chính mình
          if (focusMemberId === node.id) {
            setFocusMemberId(undefined);
            setZoomScale(1.0);
          } else {
            setFocusMemberId(node.id);
            setZoomScale(1.15);
          }
        }
      }
    } else {
      // QUY TẮC 2: Khi ấn vào NGƯỜI KHÁC trong cây
      // - Ấn lần 1: Tự động chuyển sang chế độ lấy người đó làm trung tâm hiện 4 đời (Ego-centric)
      // - Ấn thêm cái nữa vào chính người đó: Bỏ Ego-centric, hiện ra cả cây toàn gia tộc
      if (viewScope !== 'clan') {
        setViewScope('clan');
        setExpandedInLawPersonId(null);
      }

      if (focusMemberId === node.id) {
        setFocusMemberId(undefined);
      } else {
        setFocusMemberId(node.id);
      }
    }

    setContextMenu((prev) => ({ ...prev, isOpen: false }));
  };

  const handleCardClick = (e: React.MouseEvent, node: ErgoTreeNode) => {
    e.stopPropagation();
    console.log('[TreeLayout] handleCardClick on:', node.id, node.fullName);
    if (isMobile) {
      setSummaryNode(node);
      return;
    }
    applyCardClickAction(node);
  };

  const handleContextMenu = (e: React.MouseEvent, node: ErgoTreeNode) => {
    e.stopPropagation();
    setContextMenu({
      isOpen: true,
      x: e.clientX,
      y: e.clientY,
      member: node,
    });
  };

  const handleSelectFocus = (node: ErgoTreeNode) => {
    const isCurrentlyFocused = Boolean(
      node.isFocusPerson ||
      (focusMemberId && (
        focusMemberId === node.id ||
        (node.spouses && node.spouses.some((s) => s.id === focusMemberId))
      ))
    );

    // Ấn lần đầu là chọn làm người trung tâm, ấn lần 2 thì thoát khỏi người trung tâm
    if (isCurrentlyFocused) {
      setFocusMemberId(undefined);
    } else {
      setFocusMemberId(node.id);
    }
    setContextMenu((prev) => ({ ...prev, isOpen: false }));
  };

  const handleViewBio = (node: ErgoTreeNode) => {
    setContextMenu((prev) => ({ ...prev, isOpen: false }));
    if (onSelectMemberProfile) {
      onSelectMemberProfile(node.id);
    }
  };

  const handleActionToast = () => {
    setContextMenu((prev) => ({ ...prev, isOpen: false }));
    setIsToastOpen(true);
  };

  const reloadTree = React.useCallback(() => {
    if (!selectedFamilyId) return;
    let isCancelled = false;
    allMembersCacheRef.current = [];
    buildErgoTreeFromDB(selectedFamilyId, focusMemberId)
      .then(({ rootNodes, allMembers: mems }) => {
        if (!isCancelled) {
          allMembersCacheRef.current = mems;
          setTreeNodes(rootNodes);
          setAllMembers(mems);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error('[TreeLayout] Reload error:', err);
      });
    return () => {
      isCancelled = true;
    };
  }, [selectedFamilyId, focusMemberId]);

  const handleEdit = (node: ErgoTreeNode) => {
    setActionModal({ type: 'edit', node });
  };

  const handleDelete = (node: ErgoTreeNode) => {
    setActionModal({ type: 'delete', node });
  };

  const handleAddChild = (node: ErgoTreeNode) => {
    setActionModal({ type: 'addChild', node });
  };

  const handleAddSpouse = (node: ErgoTreeNode) => {
    setActionModal({ type: 'addSpouse', node });
  };

  const handleRelocate = (node: ErgoTreeNode) => {
    setActionModal({ type: 'relocate', node });
  };

  const handleTogglePrivacy = (node: ErgoTreeNode) => {
    const nextPrivate = !node.isPrivate;
    localStorage.setItem(`privacy_setting_${node.id}`, nextPrivate ? 'private' : 'public');

    // Update local tree nodes
    setTreeNodes((prev) => {
      const updatePrivacyRecursive = (list: ErgoTreeNode[]): ErgoTreeNode[] => {
        return list.map((n) => {
          const updatedChildren = n.children ? updatePrivacyRecursive(n.children) : [];
          if (n.id === node.id) {
            return { ...n, isPrivate: nextPrivate, children: updatedChildren };
          }
          return { ...n, children: updatedChildren };
        });
      };
      return updatePrivacyRecursive(prev);
    });

    const msg = nextPrivate
      ? `Đã chuyển thông tin '${node.fullName}' sang chế độ Riêng tư (Ẩn SĐT/Email với thành viên khác).`
      : `Đã chuyển thông tin '${node.fullName}' sang chế độ Công khai trong dòng họ.`;
    setSuccessToastMessage(msg);
    setTimeout(() => setSuccessToastMessage(null), 4000);
  };

  const handleProposeEdit = (node: ErgoTreeNode) => {
    setProposeModal({
      isOpen: true,
      node,
      content: '',
    });
  };

  const handleProposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!proposeModal.content.trim()) return;
    setSuccessToastMessage(`Đã gửi đề xuất chỉnh sửa thông tin thành viên '${proposeModal.node?.fullName}' tới Trưởng tộc & Ban quản trị!`);
    setProposeModal({ isOpen: false, node: null, content: '' });
    setTimeout(() => setSuccessToastMessage(null), 4000);
  };

  // Quick stats calculation
  const maleCount = allMembers.filter((m) => m.gender === 'male').length;
  const femaleCount = allMembers.filter((m) => m.gender === 'female').length;
  const maxGen = allMembers.length > 0 ? Math.max(...allMembers.map((m) => m.generation || 1)) : 1;

  // Extract unique branches for filtering (FR-BO-44)
  const branches = Array.from(
    new Set(allMembers.map((m) => m.branch).filter((b): b is string => Boolean(b)))
  );

  // Filter nodes according to selected branch / generation
  const filterNodeRecursive = (node: ErgoTreeNode): ErgoTreeNode | null => {
    let match = true;
    if (selectedBranch && node.branch !== selectedBranch) match = false;
    if (selectedGeneration !== undefined && node.generation !== selectedGeneration) match = false;

    const filteredChildren = node.children
      .map(filterNodeRecursive)
      .filter((c): c is ErgoTreeNode => c !== null);

    if (match || filteredChildren.length > 0) {
      return {
        ...node,
        children: filteredChildren,
      };
    }
    return null;
  };

  const myNatalClanId = account?.clan_id || account?.memberships?.[0]?.clan_id || activeClanId;
  const isViewingInLaw = Boolean(
    selectedFamilyId &&
    myNatalClanId &&
    String(selectedFamilyId).toLowerCase() !== String(myNatalClanId).toLowerCase()
  );

  const myClanObj = families.find((f) => String(f.id).toLowerCase() === String(myNatalClanId).toLowerCase());
  const currentClanObj = families.find((f) => String(f.id).toLowerCase() === String(selectedFamilyId).toLowerCase());

  const spouseRelationLabel = (myNetworkData?.ego?.gender === 'female' || (account as any)?.gender === 'female')
    ? 'chồng'
    : 'vợ';

  const handleViewInLawTree = (clanId: string, personId: string) => {
    setSelectedFamilyId(clanId);
    allMembersCacheRef.current = [];
    setFocusMemberId(personId);
    setSelectedBranch(undefined);
    setSelectedGeneration(undefined);
    setLoading(true);
  };

  const handleReturnToMyClan = () => {
    if (myNatalClanId) {
      setSelectedFamilyId(myNatalClanId);
      allMembersCacheRef.current = [];
      // myPersonId is defined at component level
      setFocusMemberId(myPersonId || undefined);
      setSelectedBranch(undefined);
      setSelectedGeneration(undefined);
      setLoading(true);
    }
  };

  const displayedTreeNodes = focusMemberId
    ? treeNodes
    : (selectedBranch || selectedGeneration !== undefined)
      ? treeNodes.map(filterNodeRecursive).filter((n): n is ErgoTreeNode => n !== null)
      : treeNodes;

  return (
    <div className={`tree-page-layout ${isFullscreen ? 'is-fullscreen' : ''}`} ref={containerRef}>
      {/* Top Controls Toolbar */}
      <div className="tree-toolbar-card" style={isToolbarCompact ? { padding: '8px 14px' } : undefined}>
        <div className="tree-toolbar-header-info">
          <div className="tree-toolbar-title-row">
            <h2 className="tree-toolbar-title">
              Cây Gia Phả Trực Hệ
            </h2>
            <div className="tree-stats-pill-group">
              <span className="tree-stat-pill blue">{allMembers.length} Thành viên</span>
              <span className="tree-stat-pill purple">{maxGen} Thế hệ</span>
              <span className="tree-stat-pill teal">{maleCount} Nam</span>
              <span className="tree-stat-pill pink">{femaleCount} Nữ</span>
              {isViewingInLaw && (
                <span className="tree-stat-pill purple fw-600">
                  Nhánh 4 đời bên {spouseRelationLabel}
                </span>
              )}
              {focusMemberId && isToolbarCompact && (
                <button
                  type="button"
                  onClick={() => {
                    setFocusMemberId(undefined);
                    setZoomScale(1.0);
                  }}
                  style={{
                    background: '#dc2626',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '999px',
                    padding: '3px 10px',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                  title="Bấm để quay về xem toàn bộ cây gia phả"
                >
                  ✕ Thoát 4 đời
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsToolbarCompact((v) => !v)}
                style={{
                  background: isToolbarCompact ? '#2563eb' : '#f1f5f9',
                  color: isToolbarCompact ? '#ffffff' : '#334155',
                  border: isToolbarCompact ? '1px solid #2563eb' : '1px solid #cbd5e1',
                  borderRadius: '999px',
                  padding: '3px 12px',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
                title={isToolbarCompact ? 'Mở thanh bộ lọc & điều khiển cây' : 'Thu gọn thanh công cụ để xem cây rộng hơn'}
              >
                {isToolbarCompact ? '▼ Hiện menu điều khiển' : '▲ Thu gọn menu'}
              </button>
            </div>
          </div>
          {!isToolbarCompact && (
            <div className="tree-toolbar-subtitle-row tree-toolbar-subtitle-row-flex">
              <p className="tree-toolbar-subtitle tree-toolbar-subtitle-no-margin">
                {expandedInLawPersonId && myNetworkData?.hasCrossClanLink
                  ? `Đang lấy bạn (${account?.display_name || 'Ego'}) làm trung tâm: Vẫn giữ nguyên toàn bộ nhánh nội tộc và mở rộng nhánh gia phả bên chồng (${myNetworkData.spouseClan?.name || 'Mai Thế Tộc'}) ngay tại node phối ngẫu trong cùng một canvas.`
                  : isViewingInLaw
                    ? `Đang khám phá cây gia phả bên ${spouseRelationLabel}: ${currentClanObj?.name || 'Gia tộc liên kết'} (Phạm vi 4 thế hệ chia sẻ).`
                    : focusMemberId
                      ? `Đang lấy ${allMembers.find((m) => m.id === focusMemberId)?.fullName || 'thành viên'} làm trung tâm: Hiển thị phả hệ 4 thế hệ.`
                      : selectedBranch || selectedGeneration !== undefined
                        ? 'Đang áp dụng bộ lọc chi nhánh và thế hệ gia phả.'
                        : 'Hiển thị sơ đồ trực hệ đa thế hệ. Nhấp vào bất kỳ ai trên cây để lấy làm trung tâm hiện 4 đời.'}
              </p>
              {focusMemberId && (
                <button
                  type="button"
                  className="tree-btn-reset-focus"
                  onClick={() => {
                    setFocusMemberId(undefined);
                    setZoomScale(1.0);
                  }}
                  title="Bấm để quay về xem toàn bộ cây gia phả"
                  style={{
                    background: '#2563eb',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '4px 10px',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  ✕ Thoát chế độ 4 đời (Xem toàn bộ cây)
                </button>
              )}
            </div>
          )}
        </div>

        {!isToolbarCompact && (
          <div className="tree-toolbar-right">
            {/* View Scope Toggle: Cây toàn dòng họ vs Lấy tôi làm trung tâm (Ego) */}
            <div className="tree-view-scope-toggle">
              <button
                type="button"
                className={`tree-scope-btn ${!isBilateralMode ? 'active' : ''}`}
                onClick={() => {
                  setViewScope('clan');
                  setExpandedInLawPersonId(null);
                  setFocusMemberId(undefined);
                }}
                title="Xem sơ đồ cây gia phả toàn dòng họ"
              >
                <span>Cây toàn dòng họ</span>
              </button>
              {myNetworkData?.hasCrossClanLink && (
                <button
                  type="button"
                  className={`tree-scope-btn ${isBilateralMode ? 'active' : ''}`}
                  onClick={() => {
                    const egoId = myPersonId || myNetworkData?.ego?.id;
                    if (egoId) {
                      setViewScope('network');
                      setExpandedInLawPersonId(egoId);
                      setFocusMemberId(egoId);
                    }
                  }}
                  title="Xem sơ đồ gia phả liên họ 4 đời lấy bạn làm trung tâm (Ego)"
                >
                  <span>Lấy tôi làm trung tâm (Ego)</span>
                  <span className="tree-scope-badge-dot" />
                </button>
              )}
            </div>

            {/* Nút Mở Studio Tùy chỉnh Phả đồ & Xuất in */}
            <button
              type="button"
              className="tree-btn-studio-toggle"
              onClick={() => setIsStudioOpen(true)}
              title="Mở không gian Tùy chỉnh Phả đồ truyền thống, Đổi màu sắc, Khung nền và Xuất bản in chất lượng cao"
            >
              <span>Tùy chỉnh Phả đồ & Xuất in</span>
            </button>

            {/* Family Dropdown */}
            <select
              className="tree-control-select tree-clan-select"
              value={selectedFamilyId}
              onChange={(e) => {
                const newFamId = e.target.value;
                setSelectedFamilyId(newFamId);
                allMembersCacheRef.current = [];
                setFocusMemberId(undefined);
                setSelectedBranch(undefined);
                setSelectedGeneration(undefined);
                setLoading(true);
                const isDirectClan = availableClans.some(
                  (c) => String(c.clan_id).toLowerCase() === String(newFamId).toLowerCase()
                );
                if (isDirectClan && selectClan) {
                  selectClan(newFamId);
                }
              }}
              title="Chọn dòng tộc hiển thị cây gia phả"
            >
              {families.map((f: any) => {
                const count = f.memberCount !== undefined
                  ? f.memberCount
                  : f.id === selectedFamilyId
                    ? allMembers.length
                    : 0;

                const mClan = availableClans.find(
                  (c) => String(c.clan_id).toLowerCase() === String(f.id).toLowerCase()
                );
                const hasMaternal = availableClans.some((c) => c.lineage_type === 'MATERNAL');
                let lineage = f.lineageType || mClan?.lineage_type;
                if (!lineage && hasMaternal && availableClans.length > 1) {
                  lineage = 'PATERNAL';
                }

                const lineageTag = lineage === 'PATERNAL'
                  ? ' [Bên nội]'
                  : lineage === 'MATERNAL'
                    ? ' [Bên ngoại]'
                    : lineage === 'IN_LAW'
                      ? ' [Bên chồng / Thông gia]'
                      : '';

                return (
                  <option key={f.id} value={f.id}>
                    {f.name}{lineageTag} ({count} thành viên)
                  </option>
                );
              })}
            </select>

            {branches.length > 0 && (
              <select
                className="tree-control-select"
                value={selectedBranch || ''}
                onChange={(e) => setSelectedBranch(e.target.value || undefined)}
                title="Lọc hiển thị theo chi nhánh dòng họ"
              >
                <option value="">-- Tất cả chi nhánh --</option>
                {branches.map((b) => (
                  <option key={b} value={b}>
                    Chi: {b}
                  </option>
                ))}
              </select>
            )}

            <select
              className="tree-control-select"
              value={selectedGeneration !== undefined ? String(selectedGeneration) : ''}
              onChange={(e) =>
                setSelectedGeneration(e.target.value ? Number(e.target.value) : undefined)
              }
              title="Lọc hiển thị theo thế hệ"
            >
              <option value="">-- Tất cả thế hệ --</option>
              {Array.from({ length: maxGen }, (_, i) => i + 1).map((g) => (
                <option key={g} value={g}>
                  Đời thứ {g}
                </option>
              ))}
            </select>

            <div className="tree-zoom-btn-group">
              <button
                className="tree-control-btn expand-all-btn tree-btn-green-sm"
                onClick={() => setExpandTrigger({ action: 'expand_all', timestamp: Date.now() })}
                title="Mở rộng tất cả các đời và nhánh trong gia phả"
              >
                Mở rộng hết
              </button>
              <button
                className="tree-control-btn collapse-all-btn tree-btn-gray-sm"
                onClick={() => setExpandTrigger({ action: 'collapse_all', timestamp: Date.now() })}
                title="Thu gọn các nhánh về các đời trên"
              >
                Thu gọn
              </button>
              <button
                className="tree-control-btn"
                onClick={() => setZoomScale((z) => Math.max(0.1, Math.round((z - 0.15) * 100) / 100))}
                title="Thu nhỏ (-15%)"
                style={{ minWidth: '30px', padding: '0 8px', fontWeight: 700 }}
              >
                −
              </button>
              <button
                className="tree-control-btn reset tree-zoom-btn-fixed"
                onClick={() => {
                  const viewport = document.querySelector('.tree-canvas-viewport') as HTMLElement;
                  // Nếu đang ở gần 100% (>= 90%) -> Bấm để thu về vừa vặn toàn bộ khung màn hình (Auto-Fit)
                  // Nếu đang ở chế độ thu nhỏ toàn cảnh (< 90%) -> Bấm để phóng to 100% xem chi tiết
                  if (zoomScale >= 0.90 && viewport) {
                    const vW = viewport.clientWidth;
                    const vH = viewport.clientHeight;
                    const outer = viewport.querySelector('.tree-canvas-scaled-box') as HTMLElement;
                    const originalW = outer ? parseFloat(outer.style.width) / zoomScale : 2000;
                    const originalH = outer ? parseFloat(outer.style.height) / zoomScale : 1500;
                    const fit = Math.min(1.0, Math.max(0.04, Math.min((vW - 80) / originalW, (vH - 60) / originalH)));
                    const rounded = Math.round(fit * 100) / 100;
                    setZoomScale(rounded);
                    setTimeout(() => {
                      const maxScrollX = viewport.scrollWidth - viewport.clientWidth;
                      const maxScrollY = viewport.scrollHeight - viewport.clientHeight;
                      viewport.scrollTo({
                        left: Math.max(0, maxScrollX / 2),
                        top: Math.max(0, maxScrollY / 2),
                        behavior: 'smooth',
                      });
                    }, 60);
                  } else {
                    setZoomScale(1.0);
                    if (viewport) {
                      setTimeout(() => {
                        const maxScroll = viewport.scrollWidth - viewport.clientWidth;
                        viewport.scrollTo({ left: Math.max(0, maxScroll / 2), top: 0, behavior: 'smooth' });
                      }, 60);
                    }
                  }
                }}
                title={zoomScale >= 0.90 ? 'Bấm để thu vừa toàn bộ khung màn hình' : 'Bấm để phóng to 100% xem chi tiết'}
              >
                {Math.round(zoomScale * 100)}%
              </button>
              <button
                className="tree-control-btn"
                onClick={() => setZoomScale((z) => Math.min(2.0, Math.round((z + 0.15) * 100) / 100))}
                title="Phóng to (+15%)"
                style={{ minWidth: '30px', padding: '0 8px', fontWeight: 700 }}
              >
                +
              </button>
              <button
                className={`tree-control-btn ${isFullscreen ? 'active' : ''}`}
                onClick={toggleFullscreen}
                title={isFullscreen ? 'Thoát toàn màn hình' : 'Xem toàn màn hình'}
              >
                {isFullscreen ? '✕' : '⛶'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Canvas Area - Always renders ErgoTreeCanvas (Giữ nguyên canvas không bị chớp màn hình) */}
      {loading && treeNodes.length === 0 && !isBilateralMode ? (
        <LoadingState message="Đang tính toán sơ đồ trực hệ gia phả..." />
      ) : treeError && !isBilateralMode ? (
        <div className="tree-canvas-prompt-empty" role="alert">
          <div>
            <p className="tree-empty-clan-title">{treeError}</p>
          </div>
        </div>
      ) : displayedTreeNodes.length === 0 && !isBilateralMode ? (
        <div className="tree-canvas-prompt-empty">
          {allMembers.length === 0 ? (
            <div>
              <p className="tree-empty-clan-title">Dòng họ này hiện chưa có thành viên nào trong cây gia phả (0 thành viên).</p>
              <p className="tree-empty-clan-sub">
                Quý quản trị viên vui lòng chọn dòng họ có thành viên từ danh sách phía trên để xem sơ đồ gia phả.
              </p>
            </div>
          ) : (
            'Chưa có dữ liệu cây gia phả phù hợp với điều kiện lọc chi nhánh hoặc thế hệ.'
          )}
        </div>
      ) : (
        <ErgoTreeCanvas
          nodes={displayedTreeNodes}
          onCardClick={handleCardClick}
          onContextMenu={handleContextMenu}
          zoomScale={zoomScale}
          onZoomChange={setZoomScale}
          direction={treeDirection}
          onViewInLawTree={handleViewInLawTree}
          inLawNetwork={myNetworkData}
          expandedInLawPersonId={expandedInLawPersonId}
          onToggleInLawExpand={handleToggleInLawExpand}
          isBilateralMode={isBilateralMode}
          onRequestLineageAccess={(ownerClanId, ownerClanName, anchorPersonId, anchorPersonName) => {
            setLineageModal({
              isOpen: true,
              ownerClanId,
              ownerClanName,
              anchorPersonId,
              anchorPersonName,
            });
          }}
          onBackToClanTree={() => {
            setViewScope('clan');
            setExpandedInLawPersonId(null);
            setFocusMemberId(undefined);
          }}
          onViewBurial={(node) => setBurialModalNode(node)}
          chartConfig={appliedChartConfig}
          clanName={families.find((f) => f.id === selectedFamilyId)?.name}
          expandTrigger={expandTrigger}
        />
      )}

      {/* Mobile: thẻ tóm tắt khi chạm vào một người */}
      {isMobile && (
        <TreeNodeSummarySheet
          node={summaryNode}
          isFocused={Boolean(summaryNode && focusMemberId === summaryNode.id)}
          onClose={() => setSummaryNode(null)}
          onViewProfile={onSelectMemberProfile ? handleViewBio : undefined}
          onToggleFocus={applyCardClickAction}
          onMoreActions={(node) => {
            // Mở ở tick sau: TreeContextMenu tự đóng khi có click trên window, kể cả chính click này
            window.setTimeout(() => setContextMenu({ isOpen: true, x: 0, y: 0, member: node }), 0);
          }}
        />
      )}

      {/* Popup Context Menu */}
      {(() => {
        const currentContextMenuNode = contextMenu.member as ErgoTreeNode | null;
        const isContextMenuSelf = Boolean(
          currentContextMenuNode && (
            (currentContextMenuNode.userId && currentContextMenuNode.userId === account?.id) ||
            ((account as any)?.person_id && currentContextMenuNode.id === (account as any).person_id) ||
            (account?.display_name && currentContextMenuNode.fullName &&
              currentContextMenuNode.fullName.trim().toLowerCase() === account.display_name.trim().toLowerCase()) ||
            (account?.email && (currentContextMenuNode as any).email &&
              (currentContextMenuNode as any).email.trim().toLowerCase() === account.email.trim().toLowerCase())
          )
        );

        return (
          <TreeContextMenu
            isOpen={contextMenu.isOpen}
            x={contextMenu.x}
            y={contextMenu.y}
            node={contextMenu.member as ErgoTreeNode}
            focusMemberId={focusMemberId}
            canManageTree={canManageTree}
            isSelf={isContextMenuSelf}
            onClose={() => setContextMenu((prev) => ({ ...prev, isOpen: false }))}
            onSelectFocus={handleSelectFocus}
            onViewBio={handleViewBio}
            onViewBurial={(node) => setBurialModalNode(node)}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onAddChild={handleAddChild}
            onAddSpouse={handleAddSpouse}
            onRelocate={handleRelocate}
            onTogglePrivacy={handleTogglePrivacy}
            onProposeEdit={handleProposeEdit}
            onViewInLawTree={handleViewInLawTree}
            onViewMyNetwork={() => setViewScope('network')}
            onActionToast={handleActionToast}
          />
        );
      })()}

      {/* Tree Action Modals (Edit, Delete, Add Child, Add Spouse, Relocate) */}
      {(() => {
        const currentActionNode = actionModal.node;
        const isActionModalSelf = Boolean(
          currentActionNode && (
            (currentActionNode.userId && currentActionNode.userId === account?.id) ||
            ((account as any)?.person_id && currentActionNode.id === (account as any).person_id) ||
            (account?.display_name && currentActionNode.fullName &&
              currentActionNode.fullName.trim().toLowerCase() === account.display_name.trim().toLowerCase()) ||
            (account?.email && (currentActionNode as any).email &&
              (currentActionNode as any).email.trim().toLowerCase() === account.email.trim().toLowerCase())
          )
        );

        return (
          <TreeActionModals
            type={actionModal.type}
            node={actionModal.node}
            familyId={selectedFamilyId}
            familyName={activeClanName || undefined}
            allMembers={allMembers}
            canManageTree={canManageTree}
            isSelf={isActionModalSelf}
            onClose={() => setActionModal({ type: null, node: null })}
            onSuccess={(msg) => {
              setSuccessToastMessage(msg);
              reloadTree();
              setTimeout(() => setSuccessToastMessage(null), 4000);
            }}
          />
        );
      })()}

      {/* Propose Edit Modal for Regular Members */}
      {proposeModal.isOpen && proposeModal.node && (
        <div
          className="tree-action-modal-backdrop"
          onClick={() => setProposeModal({ isOpen: false, node: null, content: '' })}
        >
          <div className="tree-action-modal-card" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleProposeSubmit}>
              <div className="tree-action-modal-header">
                <h3 className="tree-action-modal-title">Gửi đề xuất chỉnh sửa thông tin</h3>
                <button
                  type="button"
                  className="tree-action-modal-close-btn"
                  onClick={() => setProposeModal({ isOpen: false, node: null, content: '' })}
                >
                  ✕
                </button>
              </div>
              <div className="tree-action-modal-body">
                <p className="tree-propose-member-desc">
                  Thành viên: <strong className="tree-propose-member-name">{proposeModal.node.fullName}</strong>
                </p>
                <div className="tree-action-form-group">
                  <label className="tree-action-form-label">Nội dung đề xuất chỉnh sửa *</label>
                  <textarea
                    className="tree-action-form-input tree-textarea-resizable"
                    rows={4}
                    value={proposeModal.content}
                    onChange={(e) => setProposeModal((prev) => ({ ...prev, content: e.target.value }))}
                    placeholder="Mô tả các thông tin cần sửa đổi hoặc đính chính (ví dụ: ngày sinh, nơi an táng, mối quan hệ...)"
                    required
                  />
                </div>
              </div>
              <div className="tree-action-modal-footer">
                <button
                  type="button"
                  className="tree-action-btn-secondary"
                  onClick={() => setProposeModal({ isOpen: false, node: null, content: '' })}
                >
                  Hủy
                </button>
                <button type="submit" className="tree-action-btn-primary">
                  Gửi đề xuất tới Ban quản trị
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Sơ đồ Huyết thống Liên họ 2-3 đời Bên Nội & Bên Ngoại */}
      {dualLineagePersonId && (
        <DualLineageModal
          personId={dualLineagePersonId}
          onClose={() => setDualLineagePersonId(null)}
        />
      )}

      {/* Notification Toast */}
      <NotificationModal
        isOpen={isToastOpen}
        onClose={() => setIsToastOpen(false)}
      />

      {/* Interactive Success Alert Banner */}
      {successToastMessage && (
        <div
          style={{
            position: 'fixed',
            top: '76px',
            right: '24px',
            background: 'linear-gradient(135deg, #15803d, #16a34a)',
            color: '#ffffff',
            padding: '14px 22px',
            borderRadius: '12px',
            boxShadow: '0 10px 25px -5px rgba(22, 163, 74, 0.4)',
            fontSize: '14px',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            zIndex: 10000,
            animation: 'modalScaleUp 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <span>{successToastMessage}</span>
          <button
            onClick={() => setSuccessToastMessage(null)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#ffffff',
              fontSize: '16px',
              cursor: 'pointer',
              marginLeft: '8px',
              padding: 0,
              opacity: 0.8,
            }}
          >
            ✕
          </button>
        </div>
      )}
      {burialModalNode && (
        <BurialQuickViewModal
          isOpen={Boolean(burialModalNode)}
          onClose={() => setBurialModalNode(null)}
          personId={burialModalNode.id}
          personName={burialModalNode.fullName}
          deathDate={burialModalNode.deathDate}
          clanId={familyId}
          onViewFullProfile={() => {
            if (onSelectMemberProfile) onSelectMemberProfile(burialModalNode.id);
          }}
        />
      )}
      {lineageModal.isOpen && (
        <LineageAccessRequestModal
          isOpen={lineageModal.isOpen}
          onClose={() => setLineageModal((prev) => ({ ...prev, isOpen: false }))}
          ownerClanId={lineageModal.ownerClanId}
          ownerClanName={lineageModal.ownerClanName}
          anchorPersonId={lineageModal.anchorPersonId}
          anchorPersonName={lineageModal.anchorPersonName}
          onSuccess={() => {
            setSuccessToastMessage('Yêu cầu xem gia phả liên họ đã được gửi tới Trưởng tộc phê duyệt.');
            fetchMyFamilyNetwork(selectedFamilyId || undefined).then((res) => {
              if (res) setMyNetworkData(res);
            });
          }}
        />
      )}

      {/* Modal Tùy chỉnh Phả đồ & Xuất in trực tiếp trên Cây */}
      {isStudioOpen && (
        <GenealogyChartModal
          nodes={displayedTreeNodes}
          allMembers={allMembers}
          clanId={effectiveFamilyId}
          clanName={currentClanObj?.name || activeClanName || 'Mai Thế Tộc'}
          clanCode={currentClanObj?.clan_code || currentClanObj?.code}
          canManageTree={canManageTree}
          isClanAdmin={isClanAdmin}
          currentConfig={appliedChartConfig}
          onApplyToTree={(newConfig) => {
            setAppliedChartConfig(newConfig);
          }}
          onClose={() => setIsStudioOpen(false)}
        />
      )}
    </div>
  );
};

export default TreeLayout;
