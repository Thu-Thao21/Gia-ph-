import { ErgoTreeNode } from '../../types/tree';

export interface TraditionalCardLayout {
  id: string;
  node: ErgoTreeNode;
  generation: number;
  x: number; // top-left X
  y: number; // top-left Y
  width: number;
  height: number;
  isVertical: boolean;
  spouseText?: string;
}

export interface TraditionalEdge {
  id: string;
  d: string;
}

export interface TraditionalChartLayoutResult {
  cards: TraditionalCardLayout[];
  edges: TraditionalEdge[];
  canvasWidth: number;
  canvasHeight: number;
  headerHeight: number;
  sideMargin: number;
  bottomMargin: number;
}

export function calculateTraditionalChartLayout(
  rootNodes: ErgoTreeNode[]
): TraditionalChartLayoutResult {
  const CANVAS_WIDTH = 2400;
  const CANVAS_HEIGHT = 1200; // 2:1 aspect ratio
  const HEADER_HEIGHT = 158;
  const SIDE_MARGIN = 115;
  const BOTTOM_MARGIN = 75;

  if (!rootNodes || rootNodes.length === 0) {
    return {
      cards: [],
      edges: [],
      canvasWidth: CANVAS_WIDTH,
      canvasHeight: CANVAS_HEIGHT,
      headerHeight: HEADER_HEIGHT,
      sideMargin: SIDE_MARGIN,
      bottomMargin: BOTTOM_MARGIN,
    };
  }

  // 1. Collect nodes in DFS order grouped by generation (preserving parent-child order)
  const nodesByGen = new Map<number, Array<{ node: ErgoTreeNode; parentId?: string }>>();
  const traverse = (n: ErgoTreeNode, fallbackGen: number, parentId?: string) => {
    const g = n.generation || fallbackGen;
    if (!nodesByGen.has(g)) nodesByGen.set(g, []);
    nodesByGen.get(g)!.push({ node: n, parentId });
    (n.children || []).forEach((c) => traverse(c, g + 1, n.id));
  };
  rootNodes.forEach((r) => traverse(r, 1, undefined));

  const gens = Array.from(nodesByGen.keys()).sort((a, b) => a - b);
  const numGens = Math.max(1, gens.length);
  const innerW = CANVAS_WIDTH - SIDE_MARGIN * 2;
  const innerH = CANVAS_HEIGHT - HEADER_HEIGHT - BOTTOM_MARGIN;

  // 2. Adaptive card dimensions per generation to fit cleanly inside 2:1 canvas
  const getCardSize = (count: number) => {
    if (count <= 6) {
      return { width: 176, height: 64, isVertical: false };
    }
    if (count <= 14) {
      return { width: Math.min(144, Math.floor((innerW - (count - 1) * 14) / count)), height: 62, isVertical: false };
    }
    const maxW = Math.floor((innerW - (count - 1) * 6) / count);
    const w = Math.max(26, Math.min(50, maxW));
    return { width: w, height: Math.min(118, Math.max(82, Math.floor(innerH / Math.max(4, numGens)) - 18)), isVertical: true };
  };

  // 3. Distribute generation Y evenly from HEADER_HEIGHT down to CANVAS_HEIGHT - BOTTOM_MARGIN
  const genY = new Map<number, number>();
  const genH = new Map<number, number>();
  const totalCardsHeight = gens.reduce((acc, g) => {
    const h = getCardSize(nodesByGen.get(g)!.length).height;
    genH.set(g, h);
    return acc + h;
  }, 0);
  const rowGap = numGens > 1 ? Math.max(18, (innerH - totalCardsHeight) / (numGens - 1)) : 0;

  let curY = HEADER_HEIGHT;
  gens.forEach((g) => {
    genY.set(g, curY);
    curY += (genH.get(g) || 64) + rowGap;
  });

  // 4. Position each generation row centered within innerW
  const cards: TraditionalCardLayout[] = [];
  const cardCenterMap = new Map<string, { cx: number; topY: number; bottomY: number }>();

  gens.forEach((g) => {
    const list = nodesByGen.get(g)!;
    const count = list.length;
    const { width, height, isVertical } = getCardSize(count);
    const gap = count > 1 ? Math.min(22, Math.max(5, Math.floor((innerW - count * width) / (count - 1)))) : 0;
    const rowW = count * width + (count - 1) * gap;
    let startX = SIDE_MARGIN + (innerW - rowW) / 2;
    const y = genY.get(g)!;

    list.forEach(({ node }) => {
      const spouseNames = (node.spouses || []).map((s) => s.fullName).filter(Boolean);
      const spouseText = spouseNames.length > 0 ? spouseNames.join(', ') : undefined;

      cards.push({
        id: node.id,
        node,
        generation: g,
        x: startX,
        y,
        width,
        height,
        isVertical,
        spouseText,
      });

      cardCenterMap.set(node.id, {
        cx: startX + width / 2,
        topY: y,
        bottomY: y + height,
      });

      startX += width + gap;
    });
  });

  // 5. Build orthogonal parent-child edges
  const edges: TraditionalEdge[] = [];
  const buildEdges = (n: ErgoTreeNode) => {
    const pPos = cardCenterMap.get(n.id);
    const children = n.children || [];
    if (pPos && children.length > 0) {
      const childPositions = children
        .map((c) => ({ id: c.id, pos: cardCenterMap.get(c.id) }))
        .filter((x): x is { id: string; pos: { cx: number; topY: number; bottomY: number } } => Boolean(x.pos));

      if (childPositions.length > 0) {
        const firstChildTop = Math.min(...childPositions.map((c) => c.pos.topY));
        const midY = pPos.bottomY + (firstChildTop - pPos.bottomY) / 2;

        edges.push({
          id: `p-drop-${n.id}`,
          d: `M ${pPos.cx} ${pPos.bottomY} L ${pPos.cx} ${midY}`,
        });

        childPositions.forEach((c) => {
          edges.push({
            id: `c-drop-${n.id}-${c.id}`,
            d: `M ${c.pos.cx} ${midY} L ${c.pos.cx} ${c.pos.topY}`,
          });
        });

        const minCX = Math.min(pPos.cx, ...childPositions.map((c) => c.pos.cx));
        const maxCX = Math.max(pPos.cx, ...childPositions.map((c) => c.pos.cx));
        if (maxCX > minCX) {
          edges.push({
            id: `bus-${n.id}`,
            d: `M ${minCX} ${midY} L ${maxCX} ${midY}`,
          });
        }
      }
    }
    children.forEach(buildEdges);
  };
  rootNodes.forEach(buildEdges);

  return {
    cards,
    edges,
    canvasWidth: CANVAS_WIDTH,
    canvasHeight: CANVAS_HEIGHT,
    headerHeight: HEADER_HEIGHT,
    sideMargin: SIDE_MARGIN,
    bottomMargin: BOTTOM_MARGIN,
  };
}
