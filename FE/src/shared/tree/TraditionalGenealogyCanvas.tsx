import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ErgoTreeNode } from '../../types/tree';
import { GenealogyChartConfig } from './GenealogyChartStudio/chartConfigTypes';
import { calculateTraditionalChartLayout } from './traditionalChartLayout';
import goldenDragonImg from '../../assets/golden_dragon.jpg';
import imperialScrollImg from '../../assets/imperial_scroll.jpg';

export interface TraditionalGenealogyCanvasProps {
  nodes: ErgoTreeNode[];
  clanName?: string;
  chartConfig?: GenealogyChartConfig;
  onCardClick: (e: React.MouseEvent, node: ErgoTreeNode) => void;
  onContextMenu: (e: React.MouseEvent, node: ErgoTreeNode) => void;
}

export const TraditionalGenealogyCanvas: React.FC<TraditionalGenealogyCanvasProps> = ({
  nodes,
  clanName,
  chartConfig,
  onCardClick,
  onContextMenu,
}) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragRef = useRef<{ x: number; y: number; origX: number; origY: number } | null>(null);

  const layout = useMemo(() => calculateTraditionalChartLayout(nodes), [nodes]);

  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const vW = vp.clientWidth || 1200;
    const vH = vp.clientHeight || 720;
    const scaleX = (vW - 24) / layout.canvasWidth;
    const scaleY = (vH - 24) / layout.canvasHeight;
    const fit = Math.min(1, Math.max(0.12, Math.min(scaleX, scaleY)));
    const rounded = Math.round(fit * 1000) / 1000;
    setZoom(rounded);
    const renderedW = layout.canvasWidth * rounded;
    const renderedH = layout.canvasHeight * rounded;
    setPan({
      x: Math.max(0, (vW - renderedW) / 2),
      y: Math.max(8, (vH - renderedH) / 2),
    });
  }, [layout.canvasWidth, layout.canvasHeight]);

  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      setZoom((prev) => Math.min(3.0, Math.max(0.1, Math.round(prev * factor * 1000) / 1000)));
    };
    vp.addEventListener('wheel', onWheel, { passive: false });
    return () => vp.removeEventListener('wheel', onWheel);
  }, []);

  const titleText =
    chartConfig?.chartTitle && chartConfig.chartTitle !== 'PHẢ ĐỒ MAI THẾ TỘC'
      ? chartConfig.chartTitle
      : clanName
        ? `PHẢ ĐỒ ${clanName.toUpperCase()}`
        : 'PHẢ ĐỒ DÒNG HỌ';

  const coupletLeft = chartConfig?.coupletLeft || 'MỘC XUẤT THIÊN CHI DO HỮU BỒN';
  const coupletRight = chartConfig?.coupletRight || 'THỦY LƯU VẠN PHÁI TỔNG ĐỒNG NGUYÊN';

  const { canvasWidth: W, canvasHeight: H } = layout;

  return (
    <div
      ref={viewportRef}
      onMouseDown={(e) => {
        if (e.button !== 0) return;
        if ((e.target as HTMLElement).closest('.trad-card-hit')) return;
        dragRef.current = { x: e.clientX, y: e.clientY, origX: pan.x, origY: pan.y };
      }}
      onMouseMove={(e) => {
        if (!dragRef.current) return;
        setPan({
          x: dragRef.current.origX + (e.clientX - dragRef.current.x),
          y: dragRef.current.origY + (e.clientY - dragRef.current.y),
        });
      }}
      onMouseUp={() => {
        dragRef.current = null;
      }}
      onMouseLeave={() => {
        dragRef.current = null;
      }}
      style={{
        position: 'relative',
        width: '100%',
        height: 'calc(100vh - 110px)',
        minHeight: '560px',
        overflow: 'hidden',
        background: '#f5efe0',
        cursor: dragRef.current ? 'grabbing' : 'grab',
        userSelect: 'none',
      }}
    >
      <svg
        width={W * zoom}
        height={H * zoom}
        viewBox={`0 0 ${W} ${H}`}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          transform: `translate(${pan.x}px, ${pan.y}px)`,
          transformOrigin: 'top left',
          boxShadow: '0 12px 36px rgba(120, 53, 15, 0.16)',
          background: '#fdf8ec',
          textRendering: 'geometricPrecision',
          shapeRendering: 'geometricPrecision',
        }}
      >
        <rect x="0" y="0" width={W} height={H} fill="#fdf8ec" />
        <rect x="10" y="10" width={W - 20} height={H - 20} fill="none" stroke="#92400e" strokeWidth="4" />
        <rect x="20" y="20" width={W - 40} height={H - 40} fill="none" stroke="#d97706" strokeWidth="2" />

        {/* Two traditional temple roofs at top corners */}
        <g transform="translate(14, 14)">
          <path d="M0 0 L180 0 C145 24, 128 46, 118 66 L0 36 Z" fill="#7c2d12" />
          <path d="M0 5 L166 5 C136 26, 122 44, 112 60 L0 32 Z" fill="#b45309" />
          <path d="M112 60 Q135 55 150 38 Q142 60 116 68 Z" fill="#f59e0b" />
          <line x1="18" y1="8" x2="106" y2="56" stroke="#fef08a" strokeWidth="1.8" opacity="0.65" />
          <line x1="52" y1="8" x2="122" y2="48" stroke="#fef08a" strokeWidth="1.8" opacity="0.65" />
          <line x1="86" y1="8" x2="136" y2="38" stroke="#fef08a" strokeWidth="1.8" opacity="0.65" />
        </g>
        <g transform={`translate(${W - 14}, 14) scale(-1, 1)`}>
          <path d="M0 0 L180 0 C145 24, 128 46, 118 66 L0 36 Z" fill="#7c2d12" />
          <path d="M0 5 L166 5 C136 26, 122 44, 112 60 L0 32 Z" fill="#b45309" />
          <path d="M112 60 Q135 55 150 38 Q142 60 116 68 Z" fill="#f59e0b" />
          <line x1="18" y1="8" x2="106" y2="56" stroke="#fef08a" strokeWidth="1.8" opacity="0.65" />
          <line x1="52" y1="8" x2="122" y2="48" stroke="#fef08a" strokeWidth="1.8" opacity="0.65" />
          <line x1="86" y1="8" x2="136" y2="38" stroke="#fef08a" strokeWidth="1.8" opacity="0.65" />
        </g>

        {/* Two symmetrical golden dragons */}
        <image
          href={goldenDragonImg}
          x={W / 2 - 420}
          y={22}
          width={150}
          height={100}
          preserveAspectRatio="xMidYMid meet"
          style={{ mixBlendMode: 'multiply' }}
        />
        <image
          href={goldenDragonImg}
          x={-(W / 2 + 420)}
          y={22}
          width={150}
          height={100}
          transform="scale(-1, 1)"
          preserveAspectRatio="xMidYMid meet"
          style={{ mixBlendMode: 'multiply' }}
        />

        {/* Central Imperial Scroll Header */}
        <image
          href={imperialScrollImg}
          x={W / 2 - 260}
          y={16}
          width={520}
          height={128}
          preserveAspectRatio="none"
          style={{ mixBlendMode: 'multiply' }}
        />
        <text
          x={W / 2}
          y={78}
          textAnchor="middle"
          fill="#7c2d12"
          fontSize="16"
          fontWeight="900"
          style={{ letterSpacing: '0.8px' }}
        >
          {titleText}
        </text>

        {/* Left & Right Red-Gold Couplets */}
        <g transform={`translate(38, ${H * 0.24})`}>
          <rect x="0" y="0" width="44" height={Math.min(480, H * 0.48)} rx="6" fill="#991b1b" stroke="#d97706" strokeWidth="2.5" />
          <text
            x="22"
            y={Math.min(480, H * 0.48) / 2}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#fef08a"
            fontSize="13"
            fontWeight="800"
            style={{ writingMode: 'vertical-rl', letterSpacing: '2px' }}
          >
            {coupletLeft}
          </text>
        </g>
        <g transform={`translate(${W - 82}, ${H * 0.24})`}>
          <rect x="0" y="0" width="44" height={Math.min(480, H * 0.48)} rx="6" fill="#991b1b" stroke="#d97706" strokeWidth="2.5" />
          <text
            x="22"
            y={Math.min(480, H * 0.48) / 2}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#fef08a"
            fontSize="13"
            fontWeight="800"
            style={{ writingMode: 'vertical-rl', letterSpacing: '2px' }}
          >
            {coupletRight}
          </text>
        </g>

        {/* Bottom-left & Bottom-right Lotus + Leaf Clusters */}
        <g transform={`translate(28, ${H - 115})`} opacity="0.92">
          <ellipse cx="48" cy="76" rx="38" ry="12" fill="#15803d" opacity="0.55" />
          <ellipse cx="24" cy="64" rx="20" ry="8" fill="#16a34a" opacity="0.65" />
          <ellipse cx="72" cy="66" rx="18" ry="7" fill="#16a34a" opacity="0.6" />
          <path d="M48 14 C58 32, 62 46, 48 64 C34 46, 38 32, 48 14 Z" fill="#f472b6" stroke="#be185d" strokeWidth="1.4" />
          <path d="M28 28 C40 36, 44 48, 42 64 C28 56, 22 42, 28 28 Z" fill="#ec4899" opacity="0.88" />
          <path d="M68 28 C56 36, 52 48, 54 64 C68 56, 74 42, 68 28 Z" fill="#ec4899" opacity="0.88" />
        </g>
        <g transform={`translate(${W - 124}, ${H - 115})`} opacity="0.92">
          <ellipse cx="48" cy="76" rx="38" ry="12" fill="#15803d" opacity="0.55" />
          <ellipse cx="24" cy="64" rx="20" ry="8" fill="#16a34a" opacity="0.65" />
          <ellipse cx="72" cy="66" rx="18" ry="7" fill="#16a34a" opacity="0.6" />
          <path d="M48 14 C58 32, 62 46, 48 64 C34 46, 38 32, 48 14 Z" fill="#f472b6" stroke="#be185d" strokeWidth="1.4" />
          <path d="M28 28 C40 36, 44 48, 42 64 C28 56, 22 42, 28 28 Z" fill="#ec4899" opacity="0.88" />
          <path d="M68 28 C56 36, 52 48, 54 64 C68 56, 74 42, 68 28 Z" fill="#ec4899" opacity="0.88" />
        </g>

        {/* Orthogonal Genealogy Edges */}
        <g className="trad-edges">
          {layout.edges.map((e) => (
            <path key={e.id} d={e.d} fill="none" stroke="#92400e" strokeWidth="1.6" opacity="0.85" />
          ))}
        </g>

        {/* Traditional Person Cards */}
        <g className="trad-cards">
          {layout.cards.map((c) => {
            const isRoot = c.generation === 1;
            const fill = isRoot ? '#991b1b' : '#fffdf7';
            const stroke = isRoot ? '#d97706' : '#b45309';
            const textColor = isRoot ? '#fef08a' : '#1e293b';
            const subColor = isRoot ? '#fde68a' : '#64748b';

            return (
              <g
                key={c.id}
                className="trad-card-hit"
                transform={`translate(${c.x}, ${c.y})`}
                onClick={(e) => onCardClick(e, c.node)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  onContextMenu(e, c.node);
                }}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x="0"
                  y="0"
                  width={c.width}
                  height={c.height}
                  rx="5"
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isRoot ? 2.2 : 1.4}
                />
                {c.isVertical ? (
                  <text
                    x={c.width / 2}
                    y={c.height / 2}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={textColor}
                    fontSize="11"
                    fontWeight="700"
                    style={{ writingMode: 'vertical-rl' }}
                  >
                    {c.node.fullName}
                  </text>
                ) : (
                  <>
                    <text
                      x={c.width / 2}
                      y={c.spouseText ? 22 : 28}
                      textAnchor="middle"
                      fill={textColor}
                      fontSize="12"
                      fontWeight="800"
                    >
                      {c.node.fullName.length > 22
                        ? `${c.node.fullName.slice(0, 20)}…`
                        : c.node.fullName}
                    </text>
                    <text
                      x={c.width / 2}
                      y={c.spouseText ? 39 : 46}
                      textAnchor="middle"
                      fill={subColor}
                      fontSize="10"
                      fontWeight="600"
                    >
                      Đời {c.generation}
                    </text>
                    {c.spouseText && (
                      <text
                        x={c.width / 2}
                        y={55}
                        textAnchor="middle"
                        fill={subColor}
                        fontSize="9.5"
                      >
                        {c.spouseText.length > 22
                          ? `${c.spouseText.slice(0, 20)}…`
                          : c.spouseText}
                      </text>
                    )}
                  </>
                )}
              </g>
            );
          })}
        </g>
      </svg>

      {/* Floating Zoom Controls */}
      <div
        style={{
          position: 'absolute',
          bottom: '16px',
          right: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          background: 'rgba(255,255,255,0.94)',
          border: '1px solid #cbd5e1',
          borderRadius: '10px',
          padding: '6px 10px',
          boxShadow: '0 4px 14px rgba(15,23,42,0.12)',
          zIndex: 25,
          fontSize: '12px',
          fontWeight: 600,
        }}
      >
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(0.1, Math.round((z - 0.12) * 100) / 100))}
          style={{ border: '1px solid #cbd5e1', background: '#f8fafc', borderRadius: '6px', padding: '3px 8px', cursor: 'pointer' }}
        >
          −
        </button>
        <span style={{ minWidth: '44px', textAlign: 'center' }}>{Math.round(zoom * 100)}%</span>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(3.0, Math.round((z + 0.12) * 100) / 100))}
          style={{ border: '1px solid #cbd5e1', background: '#f8fafc', borderRadius: '6px', padding: '3px 8px', cursor: 'pointer' }}
        >
          +
        </button>
        <button
          type="button"
          onClick={() => {
            setZoom(1);
            const vp = viewportRef.current;
            if (vp) {
              setPan({ x: Math.max(0, (vp.clientWidth - W) / 2), y: 10 });
            }
          }}
          style={{ border: '1px solid #2563eb', background: '#eff6ff', color: '#1d4ed8', borderRadius: '6px', padding: '3px 8px', cursor: 'pointer' }}
        >
          Đọc chi tiết (100%)
        </button>
        <button
          type="button"
          onClick={() => {
            const vp = viewportRef.current;
            if (!vp) return;
            const fit = Math.min(1, Math.max(0.12, Math.min((vp.clientWidth - 24) / W, (vp.clientHeight - 24) / H)));
            setZoom(fit);
            setPan({
              x: Math.max(0, (vp.clientWidth - W * fit) / 2),
              y: Math.max(8, (vp.clientHeight - H * fit) / 2),
            });
          }}
          style={{ border: '1px solid #cbd5e1', background: '#ffffff', color: '#334155', borderRadius: '6px', padding: '3px 8px', cursor: 'pointer' }}
        >
          Tổng thể
        </button>
      </div>
    </div>
  );
};

export default TraditionalGenealogyCanvas;

