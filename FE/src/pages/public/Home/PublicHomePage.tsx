import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PublicLayout } from '../../../components/guest/PublicLayout';
import { ROUTES } from '../../../config/routes';
import circularEmblemLogo from '../../../assets/logo/logo_circular_emblem.png';
import './PublicHomePage.css';

export const PublicHomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <PublicLayout>
      <div className="pub-home-container">
        {/* Hero Banner Section */}
        <section className="pub-hero-card">
          <div className="pub-hero-grid">
            <div className="pub-hero-info">
              <span className="pub-hero-badge">HỆ THỐNG GIA PHẢ LIÊN HỌ HÀNG ĐẦU VIỆT NAM</span>
              <h1 className="pub-hero-title">
                Số Hóa Gia Phả Dòng Họ Việt
              </h1>
              <div className="pub-hero-subtitle">
                <span className="pub-hero-sub-item">Gắn Kết Dòng Họ</span>
                <span className="pub-hero-sub-sep" aria-hidden="true">–</span>
                <span className="pub-hero-sub-item">Lưu Truyền Thế Hệ</span>
                <span className="pub-hero-sub-sep" aria-hidden="true">–</span>
                <span className="pub-hero-sub-item">Kết Nối Liên Họ</span>
              </div>
              <p className="pub-hero-desc">
                Nền tảng quản lý sơ đồ gia phả đa thế hệ, tra cứu trực hệ, lưu trữ tư liệu cổ, tổ chức ngày giỗ & sự kiện gia tộc chuyên nghiệp.
              </p>

              <div className="pub-hero-buttons">
                <button
                  className="pub-btn-primary"
                  onClick={() => navigate(ROUTES.PUBLIC.FAMILIES)}
                >
                  Tra Cứu Dòng Họ (Public)
                </button>
                <button
                  className="pub-btn-secondary"
                  onClick={() => navigate(ROUTES.PUBLIC.BUSINESS_REGISTER)}
                >
                  Đăng Ký Dòng Họ Business
                </button>
              </div>
            </div>

            <div className="pub-hero-image-box">
              <div className="pub-hero-emblem-wrapper">
                <img src={circularEmblemLogo} alt="Gia Phả Dòng Tộc Emblem Logo" className="pub-hero-emblem-logo" />
              </div>
            </div>
          </div>
        </section>

        {/* Feature Highlights Grid (Static Interface) */}
        {/* Section 1: Vì sao nên số hóa gia phả (4-column flat strip) */}
        <section className="pub-features-section" style={{ paddingBottom: '28px' }}>
          <h2 className="section-heading">Vì Sao Nên Số Hóa Gia Phả?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginTop: '20px' }}>
            {[
              { title: 'Hạn chế nguy cơ thất lạc', desc: 'Lưu trữ tập trung, an toàn trên đám mây, tránh hư hỏng theo thời gian.' },
              { title: 'Kết nối mọi thế hệ ở xa', desc: 'Con cháu ở bất kỳ đâu đều có thể tra cứu nguồn cội và cập nhật thông tin.' },
              { title: 'Lưu giữ tư liệu & ngày giỗ', desc: 'Quản lý lịch giỗ tổ, sự kiện dòng họ và hồ sơ từng thành viên rõ ràng.' },
              { title: 'Phân quyền minh bạch', desc: 'Kiểm soát chặt chẽ quyền xem và chỉnh sửa theo từng chi nhánh, vai trò.' },
            ].map((item, idx) => (
              <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '16px' }}>
                <div style={{ fontWeight: 700, fontSize: '14.5px', color: '#0f172a', marginBottom: '6px' }}>{item.title}</div>
                <div style={{ fontSize: '13px', color: '#475569', lineHeight: 1.5 }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Tính năng nổi bật (3-column structured checklist like Gia Phả Đại Việt) */}
        <section className="pub-features-section" style={{ paddingTop: '12px' }}>
          <h2 className="section-heading">Tính Năng Nổi Bật</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '20px' }}>
            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '20px' }}>
              <h3 style={{ margin: '0 0 12px', fontSize: '16px', fontWeight: 700, color: '#1d4ed8', borderBottom: '1px solid #e2e8f0', paddingBottom: '8px' }}>
                Phả Đồ &amp; Phả Hệ
              </h3>
              <ul style={{ margin: 0, paddingLeft: '18px', color: '#334155', fontSize: '13.5px', lineHeight: 1.8 }}>
                <li>Cây gia phả trực hệ nhiều thế hệ (đứng / ngang)</li>
                <li>Phả đồ truyền thống &amp; xuất ảnh / PDF khổ lớn</li>
                <li>Nhập liệu thông minh từ Excel bằng AI</li>
                <li>Tra cứu &amp; tự động gợi ý xưng hô chuẩn phong tục</li>
              </ul>
            </div>

            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '20px' }}>
              <h3 style={{ margin: '0 0 12px', fontSize: '16px', fontWeight: 700, color: '#1d4ed8', borderBottom: '1px solid #e2e8f0', paddingBottom: '8px' }}>
                Website &amp; Mạng Lưới Dòng Họ
              </h3>
              <ul style={{ margin: 0, paddingLeft: '18px', color: '#334155', fontSize: '13.5px', lineHeight: 1.8 }}>
                <li>Không gian riêng cho từng dòng họ &amp; chi nhánh</li>
                <li>Kết nối liên họ Nội – Ngoại – Thông gia</li>
                <li>Phê duyệt đề xuất chỉnh sửa &amp; gia nhập dòng họ</li>
                <li>Phân quyền chi tiết cho Trưởng tộc &amp; Thành viên</li>
              </ul>
            </div>

            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '20px' }}>
              <h3 style={{ margin: '0 0 12px', fontSize: '16px', fontWeight: 700, color: '#1d4ed8', borderBottom: '1px solid #e2e8f0', paddingBottom: '8px' }}>
                Sự Kiện, Thờ Cúng &amp; Quỹ
              </h3>
              <ul style={{ margin: 0, paddingLeft: '18px', color: '#334155', fontSize: '13.5px', lineHeight: 1.8 }}>
                <li>Lịch dòng họ &amp; thông báo sự kiện tập trung</li>
                <li>Phòng thờ số 3D &amp; dâng hương trực tuyến</li>
                <li>Bản đồ vị trí mộ phần &amp; chỉ đường</li>
                <li>Quản lý quỹ dòng họ &amp; minh bạch đóng góp</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Quick CTA Banner */}
        <section className="pub-cta-card">
          <div>
            <h2 className="cta-title">Bạn Đã Được Cấp Mã Kích Hoạt Gia Nhập Dòng Họ?</h2>
            <p className="cta-desc">Mở link lời mời hoặc nhập mã kích hoạt để bắt đầu truy cập cây gia phả cá nhân.</p>
          </div>
          <button className="pub-btn-light" onClick={() => navigate(ROUTES.ACTIVATION)}>
            Kích Hoạt Mã Lời Mời ➔
          </button>
        </section>
      </div>
    </PublicLayout>
  );
};

export default PublicHomePage;
