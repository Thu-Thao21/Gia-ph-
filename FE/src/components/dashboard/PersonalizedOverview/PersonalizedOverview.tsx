import React from 'react';
import './PersonalizedOverview.css';

export interface PersonalizedOverviewProps {
  userName: string;
  familyBranch?: string;
  generationLevel?: string;
  totalMembers?: number;
  linkedFamiliesCount?: number;
  userRole?: string;
  lineageType?: string | null;
  hasClan?: boolean;
  onRequestRole?: () => void;
  onNavigateTab?: (tabId: string) => void;
}

export const PersonalizedOverview: React.FC<PersonalizedOverviewProps> = ({
  userName,
  familyBranch = 'Chưa tham gia dòng họ',
  generationLevel = 'Đời thứ --',
  totalMembers = 0,
  linkedFamiliesCount = 0,
  userRole = 'Thành viên',
  lineageType,
  hasClan = true,
  onNavigateTab,
}) => {
  const isMaternal = (lineageType || '').toUpperCase() === 'MATERNAL';
  const lineageLabel = lineageType ? (isMaternal ? 'Bên Ngoại' : 'Bên Nội') : null;
  const lineageTag = hasClan ? (lineageType ? (isMaternal ? 'Bên Ngoại' : 'Bên Nội') : 'Chính Tộc') : 'Chưa có';
  const lineageTitle = hasClan
    ? lineageType
      ? isMaternal
        ? 'Dòng họ bên Ngoại'
        : 'Dòng họ bên Nội'
      : 'Dòng họ chính của bạn'
    : 'Dòng họ chính của bạn';
  const lineageSubtext = hasClan
    ? lineageType
      ? isMaternal
        ? 'Chi hệ ngoại tộc'
        : 'Trực hệ nội tộc'
      : 'Trực hệ chính tộc'
    : 'Chưa liên kết dòng họ';

  const metricCards = [
    {
      id: 1,
      title: lineageTitle,
      value: hasClan ? familyBranch : 'Chưa tham gia',
      subtext: lineageSubtext,
      tag: lineageTag,
      tagClass: hasClan ? (isMaternal ? 'maternal' : 'paternal') : 'default',
    },
    {
      id: 2,
      title: 'Thế hệ / Đời thứ',
      value: hasClan ? generationLevel : '--',
      subtext: hasClan ? 'Vị trí trong cây trực hệ' : 'Chưa xác định vị trí',
      tag: 'Hiện tại',
      tagClass: 'default',
    },
    {
      id: 3,
      title: 'Tổng số thành viên',
      value: hasClan ? `${totalMembers} Thành viên` : '0 Thành viên',
      subtext: hasClan ? 'Thống kê theo dữ liệu thực' : 'Chưa có dữ liệu gia phả',
      tag: 'Gia phả',
      tagClass: 'default',
    },
    {
      id: 4,
      title: 'Số dòng họ đã liên kết',
      value: hasClan ? `${linkedFamiliesCount} Dòng họ` : '0 Dòng họ',
      subtext: hasClan ? 'Nội • Ngoại • Thông gia' : 'Chưa có mạng lưới',
      tag: 'Mạng lưới',
      tagClass: 'default',
    },
  ];

  return (
    <div
      style={{
        border: '1.5px solid #2563eb',
        borderRadius: '10px',
        padding: '3px',
        background: '#ffffff',
        marginBottom: '18px',
      }}
    >
    <div
      className="clan-overview-hero"
      style={{
        position: 'relative',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        background: '#ffffff',
        border: '1px solid #60a5fa',
        borderRadius: '7px',
        padding: '16px 20px',
      }}
    >
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: '#b45309', textTransform: 'uppercase' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#b45309" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3c2 3 3 6 3 9a3 3 0 0 1-6 0c0-3 1-6 3-9z" />
            <path d="M5 12c2.5 0 4.5 1.5 5.5 4-2.5.5-5-.5-6.5-2.5-.5-.7 0-1.5 1-1.5z" />
            <path d="M19 12c-2.5 0-4.5 1.5-5.5 4 2.5.5 5-.5 6.5-2.5.5-.7 0-1.5-1-1.5z" />
            <path d="M4 19h16" />
          </svg>
          DÒNG HỌ · {lineageTag}
        </div>
        <h1 style={{ margin: '4px 0 4px', fontSize: '20px', fontWeight: 800, color: '#0f172a' }}>
          {hasClan ? familyBranch : 'Chưa tham gia dòng họ'}
        </h1>
        <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '12px' }}>
          Xin chào <strong style={{ color: '#334155' }}>{userName}</strong> · {userRole}
        </div>
        {onNavigateTab && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <button
              type="button"
              onClick={() => onNavigateTab('tree')}
              style={{
                background: '#2563eb',
                color: '#ffffff',
                border: '1px solid #2563eb',
                borderRadius: '6px',
                padding: '6px 12px',
                fontSize: '12.5px',
                fontWeight: 600,
              }}
            >
              Xem Phả đồ
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('members')}
              style={{
                background: '#ffffff',
                color: '#1e293b',
                border: '1px solid #cbd5e1',
                borderRadius: '6px',
                padding: '6px 12px',
                fontSize: '12.5px',
                fontWeight: 600,
              }}
            >
              Thành viên
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('events')}
              style={{
                background: '#ffffff',
                color: '#1e293b',
                border: '1px solid #cbd5e1',
                borderRadius: '6px',
                padding: '6px 12px',
                fontSize: '12.5px',
                fontWeight: 600,
              }}
            >
              Sự kiện
            </button>
          </div>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          alignItems: 'center',
        }}
      >
        <div style={{ padding: '10px 16px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', textAlign: 'center', minWidth: '105px' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Thế hệ</div>
          <div style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>{hasClan ? generationLevel : '--'}</div>
        </div>
        <div style={{ padding: '10px 16px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', textAlign: 'center', minWidth: '105px' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Thành viên</div>
          <div style={{ fontSize: '16px', fontWeight: 800, color: '#2563eb', marginTop: '2px' }}>{hasClan ? totalMembers : 0}</div>
        </div>
        <div style={{ padding: '10px 16px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', textAlign: 'center', minWidth: '105px' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Liên kết</div>
          <div style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>{hasClan ? `${linkedFamiliesCount} họ` : '0 họ'}</div>
        </div>
      </div>

      <div
        style={{
          background: '#f8fafc',
          border: '1px solid #cbd5e1',
          borderRadius: '8px',
          padding: '12px 18px',
          minWidth: '210px',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Thông tin gia phả
        </div>
        <div style={{ fontSize: '17px', fontWeight: 800, color: '#0f172a', margin: '4px 0' }}>
          {hasClan ? `${totalMembers} Thành viên` : '0 Thành viên'}
        </div>
        <div style={{ fontSize: '12px', color: '#475569' }}>
          {hasClan ? `${generationLevel} • ${linkedFamiliesCount} liên kết` : 'Chưa kết nối'}
        </div>
      </div>
    </div>
    </div>
  );
};

export default PersonalizedOverview;
