import React, { useEffect, useState, useMemo } from 'react';
import './MemberDashboard.css';
import { PersonalizedOverview } from '../../dashboard/PersonalizedOverview';
import { ClanCalendarWidget } from '../../dashboard/ClanCalendarWidget';
import { UpcomingEventsWidget } from '../../dashboard/UpcomingEventsWidget';
import { RecentActivitiesWidget } from '../../dashboard/RecentActivitiesWidget';
import { ClanLeaderDashboardSection } from '../../dashboard/ClanLeaderDashboardSection/ClanLeaderDashboardSection';
import { useAuth } from '../../../context/AuthContext';
import { useClanContext } from '../../../context/ClanContext';
import { fetchMembers } from '../../../services/member.service';
import { fetchInterClanLinks } from '../../../services/network.service';
import { fetchServicePlans } from '../../../services/business.service';

export interface MemberDashboardProps {
  userName: string;
  userRole: string;
  onNavigateTab?: (tabId: string) => void;
}

export const MemberDashboard: React.FC<MemberDashboardProps> = ({
  userName,
  userRole,
  onNavigateTab,
}) => {
  const { account } = useAuth();
  const {
    activeClanId,
    activeClanName,
    activeMembership,
    activeClanRole,
    activeClanRoleLabel,
    clanSwitchCount,
  } = useClanContext();

  const effectiveClanId = activeClanId || account?.clan_id || account?.memberships?.[0]?.clan_id;
  const effectiveClanName =
    activeClanName ||
    activeMembership?.clan_name ||
    account?.clan_name ||
    account?.memberships?.[0]?.clan_name ||
    'Chưa tham gia dòng họ';

  const hasClan = Boolean(effectiveClanId && effectiveClanName && effectiveClanName !== 'Chưa tham gia dòng họ');

  const effectiveRole = activeClanRoleLabel || userRole || 'Thành viên';
  const isFamilyOwner =
    activeClanRole === 'clan_admin' ||
    activeClanRole === 'family_admin' ||
    effectiveRole === 'Chủ dòng họ' ||
    effectiveRole === 'Trưởng tộc' ||
    effectiveRole === 'Clan Admin' ||
    effectiveRole === 'Family Admin';

  const [familyBranch, setFamilyBranch] = useState<string>(effectiveClanName);
  const [generationLevel, setGenerationLevel] = useState<string>('--');
  const [totalMembers, setTotalMembers] = useState<number>(0);
  const [servicePlans, setServicePlans] = useState<any[]>([]);

  useEffect(() => {
    fetchServicePlans()
      .then((res: any) => {
        const list = Array.isArray(res) ? res : (res?.items || res?.data || res?.plans || []);
        setServicePlans(list);
      })
      .catch(() => setServicePlans([]));
  }, []);
  const [linkedFamiliesCount, setLinkedFamiliesCount] = useState<number>(0);
  const [membersList, setMembersList] = useState<any[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    setFamilyBranch(effectiveClanName);
    setLoadError(null);

    if (!effectiveClanId || !hasClan) {
      setMembersList([]);
      setTotalMembers(0);
      setGenerationLevel('--');
      setLinkedFamiliesCount(0);
      return;
    }

    let isCancelled = false;

    // 1. Lấy dữ liệu thành viên thực tế của dòng họ đang chọn từ database
    fetchMembers({ familyId: effectiveClanId, limit: 1000 })
      .then((res) => {
        if (isCancelled) return;
        if (res?.items && res.items.length > 0) {
          setMembersList(res.items);
          setTotalMembers(res.total || res.items.length);

          const myName = (account?.display_name || userName || '').trim().toLowerCase();
          const meInClan = res.items.find(
            (m) =>
              (activeMembership?.person_id && m.id === activeMembership.person_id) ||
              ((m as any).userId &&
                ((m as any).userId === (account as any)?.user_id ||
                  (m as any).userId === account?.id)) ||
              m.fullName.trim().toLowerCase() === myName
          );

          if (meInClan?.generation) {
            setGenerationLevel(`Đời thứ ${meInClan.generation}`);
          } else if (isFamilyOwner) {
            const gens = Array.from(new Set(res.items.map((m: any) => m.generation).filter(Boolean))) as number[];
            const maxGen = gens.length > 0 ? Math.max(...gens) : 0;
            setGenerationLevel(maxGen > 0 ? `${maxGen} thế hệ (Trưởng tộc)` : 'Quản trị Trưởng tộc');
          } else {
            setGenerationLevel('Chưa liên kết');
          }
        } else {
          setMembersList([]);
          setTotalMembers(0);
          setGenerationLevel('Đời thứ --');
        }
      })
      .catch((err) => {
        if (!isCancelled) {
          console.error('Lỗi khi tải thành viên dòng họ:', err);
          setMembersList([]);
          setTotalMembers(0);
          setGenerationLevel('Đời thứ --');
          setLoadError('Không thể tải dữ liệu thành viên dòng họ từ máy chủ. Vui lòng thử lại.');
        }
      });

    // 2. Lấy số lượng liên kết dòng họ thực tế từ database
    fetchInterClanLinks('ACTIVE')
      .then((links) => {
        if (isCancelled) return;
        if (Array.isArray(links)) {
          const curId = String(effectiveClanId).toLowerCase();
          const activeLinks = links.filter((l: any) => {
            const a = String(l.clanAId || l.clan_a_id || '').toLowerCase();
            const b = String(l.clanBId || l.clan_b_id || '').toLowerCase();
            return (a === curId || b === curId) && l.status === 'ACTIVE';
          });
          setLinkedFamiliesCount(activeLinks.length);
        }
      })
      .catch((err) => {
        if (!isCancelled) console.error('Lỗi khi tải liên kết dòng họ:', err);
      });

    return () => {
      isCancelled = true;
    };
  }, [
    effectiveClanId,
    effectiveClanName,
    hasClan,
    clanSwitchCount,
    activeMembership?.person_id,
    account?.id,
    (account as any)?.user_id,
    account?.display_name,
    userName,
  ]);

  // Không tự sinh dữ liệu mẫu giả lập cho Lịch giỗ & Hoạt động gần đây
  const upcomingEvents = useMemo(() => {
    const today = new Date();
    const currentYear = today.getFullYear();
    const list: any[] = [];
    membersList.forEach((m: any) => {
      const rawDeath = m.deathDate || m.death_date;
      if (!rawDeath || m.isAlive) return;
      const d = new Date(rawDeath);
      if (Number.isNaN(d.getTime())) return;
      const nextAnniv = new Date(currentYear, d.getMonth(), d.getDate());
      if (nextAnniv < new Date(today.getFullYear(), today.getMonth(), today.getDate())) {
        nextAnniv.setFullYear(currentYear + 1);
      }
      const diffDays = Math.ceil((nextAnniv.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays >= 0 && diffDays <= 60) {
        list.push({
          id: `anniv-${m.id}`,
          title: `Giỗ: ${m.fullName}`,
          date: `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${nextAnniv.getFullYear()}`,
          location: 'Từ đường dòng họ',
          type: 'anniversary',
          daysLeft: diffDays,
        });
      }
    });
    return list.sort((a, b) => a.daysLeft - b.daysLeft).slice(0, 5);
  }, [membersList]);

  const recentActivities = useMemo(() => {
    return membersList.slice(0, 5).map((m: any, idx: number) => ({
      id: idx + 1,
      user: m.fullName,
      action: `Hồ sơ Đời thứ ${m.generation || '--'} • ${m.branch || 'Chính tộc'}`,
      time: 'Đã đồng bộ',
    }));
  }, [membersList]);

  return (
    <>
      {loadError && (
        <div
          role="alert"
          style={{
            marginBottom: '12px',
            padding: '12px 16px',
            borderRadius: '8px',
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            color: '#991b1b',
            fontSize: '14px',
            fontWeight: 500,
          }}
        >
          {loadError}
        </div>
      )}
      <PersonalizedOverview
        userName={userName}
        userRole={effectiveRole}
        familyBranch={familyBranch}
        generationLevel={generationLevel}
        totalMembers={totalMembers}
        linkedFamiliesCount={linkedFamiliesCount}
        lineageType={activeMembership?.lineage_type}
        hasClan={hasClan}
        onNavigateTab={onNavigateTab}
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '18px',
          alignItems: 'start',
          marginBottom: '20px',
        }}
      >
        <ClanCalendarWidget
          clanId={effectiveClanId}
          clanName={familyBranch}
          membersList={membersList}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <UpcomingEventsWidget events={upcomingEvents} />
          <RecentActivitiesWidget activities={recentActivities} />
        </div>
      </div>

      {/* Gói dịch vụ dòng họ */}
      <div
        style={{
          marginTop: '20px',
          background: '#ffffff',
          border: '1px solid #93c5fd',
          boxShadow: '0 0 0 3px #ffffff, 0 0 0 4.5px #2563eb',
          borderRadius: '8px',
          padding: '18px 20px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#0f172a' }}>Nâng cấp gói dịch vụ</h3>
            <p style={{ margin: '2px 0 0', fontSize: '12.5px', color: '#64748b' }}>Mở rộng quy mô thành viên và lưu trữ tư liệu cho dòng họ.</p>
          </div>
          <a href="/public/business-plans" style={{ fontSize: '13px', fontWeight: 600, color: '#2563eb', textDecoration: 'none' }}>
            Xem tất cả gói →
          </a>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
          {servicePlans.map((plan, idx) => {
            const priceText = plan.price_vnd ? `${Number(plan.price_vnd).toLocaleString('vi-VN')}đ` : 'Miễn phí';
            return (
              <div
                key={plan.plan_id || plan.id || idx}
                style={{
                  position: 'relative',
                  border: '1.5px solid #2563eb',
                  borderRadius: '10px',
                  padding: '20px 18px 16px',
                  background: '#ffffff',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ textAlign: 'center', marginBottom: '10px' }}>
                    <span style={{ display: 'inline-block', fontSize: '10px', fontWeight: 800, color: '#ffffff', background: '#2563eb', padding: '3px 10px', borderRadius: '999px', letterSpacing: '0.04em' }}>
                      KHUYÊN DÙNG CHO DÒNG TỘC
                    </span>
                  </div>
                  <div style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', textAlign: 'center' }}>
                    {plan.name || plan.plan_name}
                  </div>
                  <div style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', textAlign: 'center', margin: '8px 0 12px' }}>
                    {priceText} {plan.price_vnd ? <span style={{ fontSize: '12px', fontWeight: 500, color: '#64748b' }}>/ năm</span> : null}
                  </div>
                  <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px 12px', fontSize: '12.5px', color: '#334155', lineHeight: 1.7, marginBottom: '14px' }}>
                    {plan.max_members ? <div><strong>Quy mô:</strong> Tối đa {plan.max_members} Thành viên</div> : null}
                    {plan.storage_gb ? <div><strong>Dung lượng:</strong> {plan.storage_gb} GB Lưu trữ tư liệu</div> : null}
                  </div>
                </div>
                <a
                  href="/public/business-plans"
                  style={{
                    display: 'block',
                    textAlign: 'center',
                    background: '#2563eb',
                    color: '#ffffff',
                    padding: '9px 14px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    fontWeight: 700,
                    textDecoration: 'none',
                  }}
                >
                  Chọn Gói Này →
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default MemberDashboard;
