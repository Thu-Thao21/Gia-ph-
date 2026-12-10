import { EmptyState } from '../../../shared/Feedback/EmptyState';
import { LoadingState } from '../../../shared/Feedback/LoadingState';
import React, { useEffect, useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useClanContext } from '../../../context/ClanContext';
import { fetchFamilies, fetchMembers } from '../../../services/member.service';
import type { Family, Member } from '../../../types/member';
import { GenderAvatar } from '../../common/GenderAvatar/GenderAvatar';
import './MemberList.css';

export interface MemberListProps {
  onSelectMember: (memberId: string) => void;
  initialFamilyId?: string;
}

export const MemberList: React.FC<MemberListProps> = ({ onSelectMember, initialFamilyId }) => {
  const { account } = useAuth();
  const { activeClanId, availableClans } = useClanContext();
  const isAdmin = account?.primary_role === 'admin';
  const userClanId = initialFamilyId || activeClanId || account?.clan_id || account?.memberships?.[0]?.clan_id;

  const [members, setMembers] = useState<Member[]>([]);
  const [families, setFamilies] = useState<Family[]>([]);
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>(userClanId || '');
  const [searchTerm, setSearchTerm] = useState<string>(() => {
    return new URLSearchParams(window.location.search).get('search') || '';
  });
  const [genderFilter, setGenderFilter] = useState<'all' | 'male' | 'female'>('all');
  const [pageSize, setPageSize] = useState<number>(20);
  const [loading, setLoading] = useState<boolean>(true);

  // Đồng bộ selectedFamilyId khi activeClanId thay đổi từ TopBar
  useEffect(() => {
    if (activeClanId && !isAdmin) {
      setSelectedFamilyId(activeClanId);
    }
  }, [activeClanId, isAdmin]);

  useEffect(() => {
    fetchFamilies().then((data) => {
      const allowedClanIds = availableClans.map((c) => c.clan_id);
      const allowedFams = isAdmin
        ? data
        : data.filter((f) => allowedClanIds.includes(f.id) || f.id === userClanId);
      setFamilies(allowedFams);
      if (userClanId && data.some((f) => f.id === userClanId)) {
        setSelectedFamilyId(userClanId);
      } else if (allowedFams.length > 0) {
        setSelectedFamilyId(allowedFams[0].id);
      }
    });
  }, [isAdmin, userClanId, availableClans]);

  useEffect(() => {
    let isCancelled = false;
    setLoading(true);
    fetchMembers({ familyId: selectedFamilyId || undefined, search: searchTerm })
      .then((res) => {
        if (!isCancelled) {
          setMembers(res.items);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!isCancelled) {
          console.error('Lỗi tải danh sách thành viên:', err);
          setMembers([]);
          setLoading(false);
        }
      });
    return () => {
      isCancelled = true;
    };
  }, [selectedFamilyId, searchTerm]);

  const filteredMembers = members.filter((m) =>
    genderFilter === 'all' ? true : m.gender === genderFilter
  );
  const displayedMembers = filteredMembers.slice(0, pageSize);

  return (
    <div className="member-list-container">
      <div className="member-list-header">
        <div>
          <h2 className="member-list-title">Thành viên</h2>
          <p className="member-list-subtitle">
            Danh sách thành viên theo từng phả đồ. Nhấn vào từng dòng để xem hồ sơ chi tiết.
          </p>
        </div>

        <div className="member-list-controls">
          <select
            className="member-select-filter"
            value={selectedFamilyId}
            onChange={(e) => setSelectedFamilyId(e.target.value)}
          >
            {isAdmin && <option value="">-- Tất cả dòng họ --</option>}
            {families.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name} ({f.memberCount} thành viên)
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="member-table-card">
        <div className="member-table-toolbar">
          <div className="member-toolbar-left">
            <span>Hiển thị</span>
            <select
              className="member-pagesize-select"
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
            >
              <option value={20}>20</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
              <option value={9999}>Tất cả</option>
            </select>
            <span>dòng</span>
          </div>

          <div className="member-toolbar-right">
            <select
              className="member-filter-select"
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value as 'all' | 'male' | 'female')}
            >
              <option value="all">Tất cả giới tính</option>
              <option value="male">Nam</option>
              <option value="female">Nữ</option>
            </select>

            <input
              type="text"
              className="member-search-input"
              placeholder="Tìm theo họ tên..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <LoadingState
            message="Đang đồng bộ danh sách nhân khẩu gia tộc..."
            subMessage="Hệ thống đang truy xuất thông tin thành viên từ cơ sở dữ liệu phả hệ."
          />
        ) : displayedMembers.length === 0 ? (
          <EmptyState
            variant="members"
            title="Không tìm thấy thành viên phù hợp"
            subMessage={searchTerm ? `Không tìm thấy hồ sơ nào khớp với từ khóa "${searchTerm}". Vui lòng thử tìm kiếm bằng từ khóa khác.` : "Dòng họ hiện chưa có hồ sơ thành viên nào được lưu trữ."}
          />
        ) : (
          <table className="member-table">
            <thead>
              <tr>
                <th>HỌ VÀ TÊN</th>
                <th>GIỚI TÍNH</th>
                <th>ĐỜI</th>
                <th>CHI / NHÁNH</th>
                <th>NGHỀ NGHIỆP</th>
                <th>TÌNH TRẠNG</th>
                <th>THAO TÁC</th>
              </tr>
            </thead>
            <tbody>
              {displayedMembers.map((m) => (
                <tr key={m.id} onClick={() => onSelectMember(m.id)} style={{ cursor: 'pointer' }}>
                  <td className="member-name-cell">
                    <GenderAvatar gender={m.gender} avatarUrl={m.avatarUrl} size={36} />
                    <div className="member-name-info">
                      <span className="member-primary-name">{m.fullName}</span>
                      {m.otherName && <span className="member-secondary-name">({m.otherName})</span>}
                    </div>
                  </td>
                  <td>
                    <span className="member-gender-text">
                      {m.gender === 'male' ? 'Nam' : 'Nữ'}
                    </span>
                  </td>
                  <td>
                    <span className="member-badge-generation">
                      Đời {m.generation}
                    </span>
                  </td>
                  <td>{m.branch || 'Chưa xếp chi'}</td>
                  <td>{m.occupation || '—'}</td>
                  <td>
                    <div className="member-status-group">
                      {m.isAlive ? (
                        <span className="member-badge-alive">Còn sống</span>
                      ) : (
                        <span className="member-badge-deceased">Đã mất</span>
                      )}
                      {m.userId ? (
                        <span className="member-badge-account is-linked" title="Đã có tài khoản người dùng liên kết">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                          </svg>
                          Đã liên kết tài khoản
                        </span>
                      ) : (
                        <span className="member-badge-account is-unlinked" title="Hồ sơ phả hệ chưa có tài khoản liên kết (tượng trưng)">
                          Chưa liên kết tài khoản
                        </span>
                      )}
                    </div>
                  </td>
                  <td>
                    <button
                      className="member-btn-view"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectMember(m.id);
                      }}
                    >
                      Chi tiết →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default MemberList;
