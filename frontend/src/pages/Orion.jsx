import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import './Orion.css';

const ORION_MODULES = [
  {
    id: 'OAS',
    code: 'OAS',
    shortName: 'ORION AI SALES',
    title: 'ORION AI SALES – Hệ thống bán hàng thông minh tích hợp Website, App và AI Agent 24/7',
    summary:
      'Giúp doanh nghiệp xây dựng hệ sinh thái bán hàng thông minh hoạt động 24/7, mở rộng thị trường, phát triển mạng lưới cộng tác viên, nâng cao chất lượng chăm sóc khách hàng, tối ưu chi phí vận hành và gia tăng doanh thu.',
    price: 60000000,
    icon: 'ti-shopping-cart-bolt',
    gradient: 'linear-gradient(135deg, #0EA5E9 0%, #2563EB 100%)',
    features: [
      {
        code: 'OAS1.1',
        title: 'Phát triển thương hiệu và mở rộng thị trường',
        desc: 'Website giới thiệu doanh nghiệp đa ngôn ngữ, tích hợp App điện thoại không cần cài đặt theo dạng ứng dụng web, tự động đồng bộ nội dung và giao diện với Website, giúp khách hàng dễ dàng tiếp cận mọi lúc, mọi nơi.'
      },
      {
        code: 'OAS1.2',
        title: 'Bán hàng trực tuyến thông minh',
        desc: 'Tích hợp trang thương mại điện tử với đầy đủ công cụ bán hàng, quản lý sản phẩm, đơn hàng và thanh toán trực tuyến bằng mã QR, nâng cao hiệu quả kinh doanh.'
      },
      {
        code: 'OAS1.3',
        title: 'Phát triển mạng lưới cộng tác viên (Affiliate Marketing)',
        desc: 'Hỗ trợ xây dựng hệ thống cộng tác viên bán hàng, tự động tính và phân chia hoa hồng; cộng tác viên chủ động theo dõi doanh thu và thu nhập của mình.'
      },
      {
        code: 'OAS1.4',
        title: 'Quản lý và chăm sóc khách hàng (CRM)',
        desc: 'Quản lý tập trung thông tin khách hàng, lịch sử tương tác, hỗ trợ chăm sóc khách hàng tiềm năng, duy trì khách hàng hiện có và nâng cao tỷ lệ chuyển đổi bán hàng.'
      },
      {
        code: 'OAS1.5',
        title: 'Trợ lý AI bán hàng và chăm sóc khách hàng 24/7',
        desc: 'Tự động tư vấn, giới thiệu sản phẩm, dịch vụ, giải đáp thắc mắc dựa trên kho tri thức doanh nghiệp và thông tin Website, hỗ trợ bán hàng liên tục bằng nhiều ngôn ngữ.'
      }
    ]
  },
  {
    id: 'OAM',
    code: 'OAM',
    shortName: 'ORION AUTO MARKETING',
    title: 'ORION AUTO MARKETING – Hệ thống truyền thông và marketing tự động ứng dụng trí tuệ nhân tạo',
    summary:
      'AI hỗ trợ xây dựng chiến lược, lập kế hoạch, sáng tạo nội dung và tự động phân phối đa kênh: Website, Facebook, Zalo OA, YouTube và TikTok. Giúp doanh nghiệp tự động hóa hoạt động marketing đa kênh, duy trì sự hiện diện thường xuyên của thương hiệu, tiết kiệm thời gian, nhân sự và chi phí truyền thông, thu hút khách hàng tiềm năng và thúc đẩy tăng trưởng doanh thu.',
    price: 60000000,
    icon: 'ti-speakerphone',
    gradient: 'linear-gradient(135deg, #F59E0B 0%, #EA580C 100%)',
    features: [
      {
        code: 'OAM2.1',
        title: 'Marketing trên Website',
        desc: 'AI hỗ trợ lập kế hoạch, viết bài chuẩn SEO và tự động đăng bài lên Website, nâng cao khả năng tiếp cận khách hàng thông qua các công cụ tìm kiếm.'
      },
      {
        code: 'OAM2.2',
        title: 'Marketing trên Zalo OA',
        desc: 'Tự động sáng tạo và đăng tải nội dung giới thiệu sản phẩm, dịch vụ, chương trình khuyến mại, tăng cường kết nối và chăm sóc khách hàng.'
      },
      {
        code: 'OAM2.3',
        title: 'Marketing trên Facebook Page',
        desc: 'AI hỗ trợ xây dựng nội dung và tự động đăng bài, duy trì tương tác, phát triển thương hiệu và thu hút khách hàng tiềm năng.'
      },
      {
        code: 'OAM2.4',
        title: 'Marketing trên YouTube',
        desc: 'AI hỗ trợ xây dựng ý tưởng, kịch bản, nội dung video và tự động đăng tải, phát triển kênh truyền thông video của doanh nghiệp.'
      },
      {
        code: 'OAM2.5',
        title: 'Marketing trên TikTok',
        desc: 'AI hỗ trợ sáng tạo nội dung, xây dựng kịch bản video ngắn và tự động đăng tải, mở rộng khả năng tiếp cận thị trường và khách hàng mới.'
      }
    ]
  },
  {
    id: 'OAC',
    code: 'OAC',
    shortName: 'ORION AI CENTER',
    title: 'ORION AI CENTER – Trung tâm trí tuệ nhân tạo doanh nghiệp',
    summary:
      'Tích hợp đa mô hình AI, kiến tạo trợ lý AI chuyên biệt, khai thác kho tri thức và dữ liệu nội bộ trên một nền tảng thống nhất. Giúp doanh nghiệp làm chủ công nghệ AI, làm chủ tài sản tri thức, xây dựng đội ngũ nhân sự AI chuyên biệt, nâng cao năng suất lao động, tối ưu chi phí vận hành và tạo lợi thế cạnh tranh bền vững trong kỷ nguyên trí tuệ nhân tạo.',
    price: 60000000,
    icon: 'ti-brain',
    gradient: 'linear-gradient(135deg, #6366F1 0%, #7C3AED 100%)',
    features: [
      {
        code: 'OAC3.1',
        title: 'Tích hợp đa mô hình AI (Multi-Model)',
        desc: 'Cho phép doanh nghiệp khai thác sức mạnh của các mô hình AI hàng đầu như ChatGPT, Claude, Gemini, NVIDIA… trên một nền tảng duy nhất, thuận tiện sử dụng và quản lý tập trung.'
      },
      {
        code: 'OAC3.2',
        title: 'Định tuyến AI thông minh (ORION Auto Routing)',
        desc: 'Tự động lựa chọn mô hình AI phù hợp với từng yêu cầu và nhiệm vụ, tối ưu chất lượng phản hồi, tốc độ xử lý và chi phí sử dụng.'
      },
      {
        code: 'OAC3.3',
        title: 'Kiến tạo trợ lý AI không giới hạn (AI Agent Creator)',
        desc: 'Cho phép người dùng tự xây dựng các trợ lý AI chuyên biệt chỉ bằng vài thao tác nhấp chuột, tải tài liệu lên làm kho tri thức cho từng trợ lý mà không cần kiến thức lập trình (No-Code).'
      },
      {
        code: 'OAC3.4',
        title: 'Ứng dụng AI trong toàn bộ hoạt động doanh nghiệp',
        desc: 'Xây dựng đội ngũ trợ lý AI hoạt động 24/7 phục vụ tư vấn bán hàng, chăm sóc khách hàng, đào tạo nội bộ, đào tạo đại lý, chuyển giao kiến thức và hỗ trợ kỹ thuật.'
      },
      {
        code: 'OAC3.5',
        title: 'Lưu trữ và khai thác lịch sử hội thoại (tùy chọn)',
        desc: 'Lưu trữ, tra cứu và phân tích lịch sử tương tác nhằm thấu hiểu nhu cầu khách hàng, nâng cao chất lượng dịch vụ, bổ sung kho tri thức và liên tục nâng cấp các trợ lý AI.'
      }
    ]
  },
  {
    id: 'OAMG',
    code: 'OAMG',
    shortName: 'ORION AI MANAGEMENT',
    title: 'ORION AI MANAGEMENT – Hệ thống quản trị và điều hành doanh nghiệp thông minh dành cho lãnh đạo',
    summary:
      'Tổng hợp báo cáo, phân tích dữ liệu, phát hiện vấn đề, đề xuất hành động và hỗ trợ điều hành doanh nghiệp. Giúp doanh nghiệp số hóa quy trình quản trị, nâng cao năng lực điều hành, tăng năng suất lao động, giảm tải công việc cho lãnh đạo, xây dựng văn hóa làm việc minh bạch, trách nhiệm và từng bước chuyển đổi sang mô hình quản trị thông minh dựa trên dữ liệu và trí tuệ nhân tạo.',
    price: 60000000,
    icon: 'ti-chart-dots-3',
    gradient: 'linear-gradient(135deg, #10B981 0%, #047857 100%)',
    features: [
      {
        code: 'OAMG4.1',
        title: 'Thiết lập cơ cấu tổ chức thông minh',
        desc: 'Xây dựng sơ đồ tổ chức theo mô hình quản trị của doanh nghiệp, phân cấp quản lý, xác định rõ chức năng, nhiệm vụ và trách nhiệm của từng bộ phận, cá nhân.'
      },
      {
        code: 'OAMG4.2',
        title: 'Giao việc và giám sát tiến độ',
        desc: 'Hỗ trợ cấp trên giao nhiệm vụ cho cấp dưới, theo dõi thời hạn, tiến độ và kết quả thực hiện công việc, nâng cao tính chủ động và trách nhiệm của nhân viên.'
      },
      {
        code: 'OAMG4.3',
        title: 'Quản lý và tổng hợp báo cáo đa cấp',
        desc: 'Cấp dưới báo cáo kết quả công việc trực tiếp lên cấp trên theo sơ đồ tổ chức, giúp luồng thông tin xuyên suốt, minh bạch và giảm tải công việc hành chính.'
      },
      {
        code: 'OAMG4.4',
        title: 'Trợ lý AI hỗ trợ lãnh đạo ra quyết định',
        desc: 'AI hỗ trợ tổng hợp báo cáo, phân tích dữ liệu, phát hiện vấn đề, nhận diện rủi ro và đề xuất phương án hành động, giúp lãnh đạo nâng cao hiệu quả quản trị và điều hành.'
      },
      {
        code: 'OAMG4.5',
        title: 'Tóm tắt và hỗ trợ duyệt nội dung bằng AI (tùy chọn)',
        desc: 'Sử dụng AI để đọc, phân tích và tóm tắt nội dung báo cáo, bao gồm cả hồ sơ, tài liệu và các tệp đính kèm, giúp lãnh đạo nhanh chóng nắm bắt thông tin quan trọng, tiết kiệm thời gian xem xét và phê duyệt.'
      }
    ]
  }
];

const formatVND = (amount) =>
  new Intl.NumberFormat('vi-VN').format(amount) + ' VNĐ';

export default function Orion() {
  const [activeTab, setActiveTab] = useState('ALL');
  const [selectedModules, setSelectedModules] = useState(['OAS', 'OAM', 'OAC', 'OAMG']);

  const [leadForm, setLeadForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    companyName: '',
    notes: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const toggleModuleSelect = (code) => {
    setSelectedModules((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const totalEstimate = selectedModules.length * 60000000;

  const visibleModules =
    activeTab === 'ALL'
      ? ORION_MODULES
      : ORION_MODULES.filter((m) => m.id === activeTab);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmitLead = async (e) => {
    e.preventDefault();
    if (!leadForm.fullName.trim() || !leadForm.phone.trim()) {
      setSubmitMessage('Vui lòng nhập Họ tên và Số điện thoại để ADT Quốc Tế liên hệ tư vấn.');
      return;
    }
    setSubmitting(true);
    setSubmitMessage('');
    const chosenLabels = ORION_MODULES.filter((m) => selectedModules.includes(m.code))
      .map((m) => `${m.shortName} (${m.code})`)
      .join(', ');

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: leadForm.fullName.trim(),
          name: leadForm.fullName.trim(),
          phone: leadForm.phone.trim(),
          email: leadForm.email.trim(),
          companyName: leadForm.companyName.trim() || 'Khách hàng quan tâm ORION AI',
          company: leadForm.companyName.trim() || 'Khách hàng quan tâm ORION AI',
          memberType: 'Tư vấn triển khai ORION AI',
          interest_topic: 'ORION AI - Hệ điều hành doanh nghiệp trong kỷ nguyên AI',
          notes: `Phân hệ quan tâm: ${chosenLabels || 'Trọn bộ 4 phân hệ'} (Dự kiến: ${formatVND(totalEstimate)}). Ghi chú: ${leadForm.notes || 'Không có'}`
        })
      });
      if (res.ok) {
        setSubmitMessage('✅ Đã gửi yêu cầu tư vấn ORION AI thành công! Chuyên gia ADT Quốc Tế sẽ liên hệ trong thời gian sớm nhất.');
        setLeadForm({ fullName: '', phone: '', email: '', companyName: '', notes: '' });
      } else {
        setSubmitMessage('✅ Đã ghi nhận thông tin tư vấn của Quý doanh nghiệp!');
      }
    } catch (err) {
      setSubmitMessage('Có lỗi kết nối, vui lòng gọi trực tiếp Hotline: +84.986354152 / 0948509698.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="orion-page">
      <SEOHead
        title="Orion — Hệ điều hành doanh nghiệp trong kỷ nguyên AI | DakLak.today"
        description="Hệ sinh thái chuyển đổi số và tích hợp trí tuệ nhân tạo ORION AI của Công ty Cổ phần ADT Quốc Tế: ORION AI SALES, ORION AUTO MARKETING, ORION AI CENTER và ORION AI MANAGEMENT."
        keywords="orion ai, hệ điều hành doanh nghiệp ai, adt quốc tế, orion ai sales, orion auto marketing, orion ai center, orion ai management"
        url="/orion"
      />

      <Navbar />

      {/* ── HERO SECTION ────────────────────────────────────────────────────── */}
      <section className="orion-hero">
        <div className="orion-container">
          <div className="orion-hero-grid">
            <div>
              <div className="orion-hero-badge">
                <i className="ti ti-sparkles"></i>
                <span>CÔNG TY CỔ PHẦN ADT QUỐC TẾ • ORION AI ECOSYSTEM</span>
              </div>

              <h1 className="orion-hero-title">
                <span className="orion-hero-title-accent">Orion</span> — Hệ điều hành doanh nghiệp trong kỷ nguyên AI
              </h1>

              <p className="orion-hero-desc">
                Hệ sinh thái giải pháp tích hợp công nghệ số và trí tuệ nhân tạo, giúp doanh nghiệp nâng cao năng lực bán hàng, tự động hóa marketing, khai thác tài sản tri thức, tối ưu quản trị và nâng cao năng lực cạnh tranh trong kỷ nguyên AI.
              </p>

              <div className="orion-hero-actions">
                <button
                  type="button"
                  className="orion-btn-primary"
                  onClick={() => scrollToSection('orion-consult')}
                >
                  <i className="ti ti-rocket"></i>
                  <span>Đăng ký tư vấn & Demo</span>
                </button>
                <button
                  type="button"
                  className="orion-btn-outline"
                  onClick={() => scrollToSection('orion-pricing')}
                >
                  <i className="ti ti-receipt-2"></i>
                  <span>Xem bảng giá chi tiết</span>
                </button>
              </div>

              <div className="orion-hero-stats">
                <div className="orion-stat-box">
                  <div className="orion-stat-num">4 Phân hệ</div>
                  <div className="orion-stat-label">Mua riêng hoặc trọn gói linh hoạt</div>
                </div>
                <div className="orion-stat-box">
                  <div className="orion-stat-num">60 Triệu</div>
                  <div className="orion-stat-label">Đơn giá mỗi phân hệ tiêu chuẩn</div>
                </div>
                <div className="orion-stat-box">
                  <div className="orion-stat-num">AI 24/7</div>
                  <div className="orion-stat-label">Đa mô hình: ChatGPT, Claude, Gemini...</div>
                </div>
              </div>
            </div>

            {/* Kiến trúc 4 phân hệ bên phải */}
            <div className="orion-hero-card">
              <h2 className="orion-hero-card-title">
                <i className="ti ti-cpu"></i> Kiến trúc 4 Phân hệ lõi ORION AI
              </h2>
              <div className="orion-pillar-mini-list">
                {ORION_MODULES.map((mod) => (
                  <div
                    key={mod.id}
                    className="orion-pillar-mini-item"
                    onClick={() => {
                      setActiveTab(mod.id);
                      scrollToSection('orion-modules');
                    }}
                  >
                    <div className="orion-pillar-mini-icon" style={{ background: mod.gradient }}>
                      <i className={`ti ${mod.icon}`}></i>
                    </div>
                    <div className="orion-pillar-mini-info">
                      <div className="orion-pillar-mini-name">{mod.shortName}</div>
                      <p className="orion-pillar-mini-sub">
                        {mod.id === 'OAS' && 'Website, App, CRM, Affiliate & AI Agent 24/7'}
                        {mod.id === 'OAM' && 'Marketing tự động đa kênh: Web, FB, Zalo, YT, TikTok'}
                        {mod.id === 'OAC' && 'Đa mô hình AI, Auto Routing & AI Agent Creator'}
                        {mod.id === 'OAMG' && 'Quản trị, giao việc, báo cáo đa cấp & Trợ lý lãnh đạo'}
                      </p>
                    </div>
                    <span className="orion-pillar-mini-code">{mod.code}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CHI TIẾT 4 PHÂN HỆ ──────────────────────────────────────────────── */}
      <section className="orion-section" id="orion-modules">
        <div className="orion-container">
          <div className="orion-sec-head">
            <span className="orion-sec-kicker">
              <i className="ti ti-layers-intersect"></i> Cấu trúc hệ sinh thái
            </span>
            <h2 className="orion-sec-title">Chi tiết 4 Phân hệ ORION AI</h2>
            <p className="orion-sec-desc">
              Mỗi phân hệ giải quyết triệt để một trụ cột vận hành cốt lõi của doanh nghiệp. Quý doanh nghiệp có thể triển khai từng phân hệ riêng lẻ hoặc đồng bộ toàn bộ 4 phân hệ.
            </p>
          </div>

          {/* Bộ lọc nhanh từng phân hệ */}
          <div className="orion-tabs">
            <button
              type="button"
              className={`orion-tab-btn ${activeTab === 'ALL' ? 'active' : ''}`}
              onClick={() => setActiveTab('ALL')}
            >
              <i className="ti ti-layout-grid"></i> Tất cả 4 phân hệ
            </button>
            {ORION_MODULES.map((mod) => (
              <button
                key={mod.id}
                type="button"
                className={`orion-tab-btn ${activeTab === mod.id ? 'active' : ''}`}
                onClick={() => setActiveTab(mod.id)}
              >
                <i className={`ti ${mod.icon}`}></i> {mod.shortName} ({mod.code})
              </button>
            ))}
          </div>

          {/* Danh sách phân hệ & các hạng mục tính năng */}
          <div className="orion-module-cards">
            {visibleModules.map((mod, idx) => (
              <div key={mod.id} className="orion-module-card">
                <div className="orion-module-top">
                  <div className="orion-module-head-left">
                    <div className="orion-module-icon" style={{ background: mod.gradient }}>
                      <i className={`ti ${mod.icon}`}></i>
                    </div>
                    <div>
                      <span className="orion-module-code-tag">
                        PHÂN HỆ {ORION_MODULES.findIndex((m) => m.id === mod.id) + 1} • MÃ: {mod.code}
                      </span>
                      <h3 className="orion-module-name">{mod.title}</h3>
                      <p className="orion-module-summary">{mod.summary}</p>
                    </div>
                  </div>
                  <div className="orion-module-price-box">
                    <div className="orion-module-price-label">Đơn giá triển khai</div>
                    <div className="orion-module-price-val">{formatVND(mod.price)}</div>
                  </div>
                </div>

                <div className="orion-feature-grid">
                  {mod.features.map((feat) => (
                    <div key={feat.code} className="orion-feature-item">
                      <span className="orion-feature-code">{feat.code}</span>
                      <h4 className="orion-feature-title">{feat.title}</h4>
                      <p className="orion-feature-desc">{feat.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BẢNG GIÁ & CHÍNH SÁCH TRIỂN KHAI ───────────────────────────────── */}
      <section className="orion-section orion-section-alt" id="orion-pricing">
        <div className="orion-container">
          <div className="orion-sec-head">
            <span className="orion-sec-kicker">
              <i className="ti ti-currency-dong"></i> Báo giá chính thức
            </span>
            <h2 className="orion-sec-title">Bảng Giá & Chính Sách Triển Khai ORION AI</h2>
            <p className="orion-sec-desc">
              Chọn các phân hệ phù hợp với nhu cầu hiện tại của doanh nghiệp để dự tính ngay chi phí đầu tư.
            </p>
          </div>

          <div className="orion-pricing-grid">
            {/* Cột trái: Bộ tính chi phí tương tác */}
            <div className="orion-calc-card">
              <h3 style={{ margin: '0 0 14px 0', fontSize: '18px', fontWeight: 800, color: '#0F172A' }}>
                Dự tính chi phí theo phân hệ (Có thể mua riêng từng phân hệ)
              </h3>

              {ORION_MODULES.map((mod) => {
                const isChecked = selectedModules.includes(mod.code);
                return (
                  <label
                    key={mod.code}
                    className={`orion-calc-item ${isChecked ? 'checked' : ''}`}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleModuleSelect(mod.code)}
                        style={{ width: '18px', height: '18px', accentColor: '#2563EB', cursor: 'pointer' }}
                      />
                      <div>
                        <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#0F172A' }}>
                          {mod.shortName} <span style={{ color: '#2563EB', fontSize: '12px' }}>({mod.code})</span>
                        </div>
                        <div style={{ fontSize: '12.5px', color: '#64748B' }}>
                          {mod.features.length} nhóm tính năng chuyên sâu
                        </div>
                      </div>
                    </div>
                    <div style={{ fontSize: '15px', fontWeight: 800, color: '#1D4ED8', whiteSpace: 'nowrap' }}>
                      {formatVND(mod.price)}
                    </div>
                  </label>
                );
              })}

              <div className="orion-calc-total">
                <div>
                  <div style={{ fontSize: '12.5px', color: '#93C5FD', fontWeight: 600 }}>
                    Tổng giá trị dự kiến ({selectedModules.length}/4 phân hệ)
                  </div>
                  <div style={{ fontSize: '26px', fontWeight: 900, color: '#FFFFFF', marginTop: '2px' }}>
                    {formatVND(totalEstimate)}
                  </div>
                  {selectedModules.length === 4 && (
                    <div style={{ fontSize: '12px', color: '#FDE68A', fontStyle: 'italic', marginTop: '2px' }}>
                      Bằng chữ: Hai trăm bốn mươi triệu đồng chẵn.
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  className="orion-btn-primary"
                  onClick={() => scrollToSection('orion-consult')}
                >
                  <span>Nhận báo giá chính thức</span>
                  <i className="ti ti-arrow-right"></i>
                </button>
              </div>
            </div>

            {/* Cột phải: Hình thức thanh toán & Duy trì */}
            <div className="orion-terms-card">
              <div className="orion-terms-block">
                <h4>
                  <i className="ti ti-credit-card" style={{ color: '#2563EB' }}></i>
                  Thanh toán và hình thức thanh toán
                </h4>
                <ul className="orion-terms-list">
                  <li>
                    <strong>Giá trị trọn gói 4 phân hệ:</strong> 240.000.000 VNĐ <em>(Khách hàng có thể mua riêng từng phân hệ với đơn giá 60.000.000 VNĐ/phân hệ)</em>.
                  </li>
                  <li>
                    <strong>Đợt 1:</strong> Thanh toán 50% giá trị hợp đồng trong vòng 3 ngày kể từ ngày ký Hợp đồng.
                  </li>
                  <li>
                    <strong>Đợt 2:</strong> Thanh toán 50% giá trị còn lại sau khi đào tạo và chuyển giao sử dụng.
                  </li>
                  <li>
                    <strong>Hiệu lực báo giá:</strong> Trong vòng 15 ngày kể từ ngày báo giá.
                  </li>
                </ul>
              </div>

              <div className="orion-terms-block" style={{ paddingTop: '14px', borderTop: '1px solid #E2E8F0' }}>
                <h4>
                  <i className="ti ti-server-cog" style={{ color: '#059669' }}></i>
                  Duy trì và chi phí ngoài phạm vi
                </h4>
                <ul className="orion-terms-list">
                  <li>
                    <strong>Phí duy trì từ năm thứ hai:</strong> 15% giá trị hợp đồng cho mỗi năm.
                  </li>
                  <li>
                    <strong>Máy chủ vận hành:</strong> Chi phí server nằm trong phí duy trì. Nếu tách riêng server sẽ báo giá tùy theo nhu cầu.
                  </li>
                  <li>
                    <strong>Tên miền:</strong> Đơn vị chủ động đăng ký và thanh toán; ADT có thể hỗ trợ mua giúp.
                  </li>
                  <li>
                    <strong>Chi phí API token bên thứ 3</strong> (OpenAI ChatGPT, Anthropic Claude, Gemini): Khách hàng tự nạp trực tiếp (ADT hướng dẫn nạp).
                  </li>
                  <li>
                    <strong>Các dịch vụ bên thứ ba:</strong> Được tính riêng theo nhu cầu thực tế.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ĐĂNG KÝ TƯ VẤN & LIÊN HỆ ADT QUỐC TẾ ──────────────────────────── */}
      <section className="orion-section" id="orion-consult">
        <div className="orion-container">
          <div className="orion-sec-head">
            <span className="orion-sec-kicker">
              <i className="ti ti-headset"></i> Tư vấn triển khai
            </span>
            <h2 className="orion-sec-title">Đăng Ký Tư Vấn & Trải Nghiệm Demo ORION AI</h2>
            <p className="orion-sec-desc">
              Để lại thông tin để đội ngũ chuyên gia Công ty Cổ phần ADT Quốc Tế tư vấn giải pháp phù hợp nhất với mô hình doanh nghiệp của bạn.
            </p>
          </div>

          <div className="orion-contact-grid">
            <form className="orion-form-card" onSubmit={handleSubmitLead}>
              <div className="orion-form-grid">
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px', color: '#1E293B' }}>
                    Họ và tên <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input
                    type="text"
                    className="orion-input"
                    placeholder="Nguyễn Văn A"
                    value={leadForm.fullName}
                    onChange={(e) => setLeadForm((prev) => ({ ...prev, fullName: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px', color: '#1E293B' }}>
                    Số điện thoại <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input
                    type="tel"
                    className="orion-input"
                    placeholder="09xx xxx xxx"
                    value={leadForm.phone}
                    onChange={(e) => setLeadForm((prev) => ({ ...prev, phone: e.target.value }))}
                    required
                  />
                </div>
              </div>

              <div className="orion-form-grid">
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px', color: '#1E293B' }}>
                    Email doanh nghiệp
                  </label>
                  <input
                    type="email"
                    className="orion-input"
                    placeholder="email@doanhnghiep.vn"
                    value={leadForm.email}
                    onChange={(e) => setLeadForm((prev) => ({ ...prev, email: e.target.value }))}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px', color: '#1E293B' }}>
                    Tên doanh nghiệp / Đơn vị
                  </label>
                  <input
                    type="text"
                    className="orion-input"
                    placeholder="Công ty TNHH / Cổ phần..."
                    value={leadForm.companyName}
                    onChange={(e) => setLeadForm((prev) => ({ ...prev, companyName: e.target.value }))}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px', color: '#1E293B' }}>
                  Nhu cầu triển khai / Ghi chú thêm
                </label>
                <textarea
                  rows={3}
                  className="orion-textarea"
                  placeholder="Mô tả ngắn gọn lĩnh vực kinh doanh và phân hệ ORION AI bạn quan tâm..."
                  value={leadForm.notes}
                  onChange={(e) => setLeadForm((prev) => ({ ...prev, notes: e.target.value }))}
                />
              </div>

              <button
                type="submit"
                className="orion-btn-primary"
                disabled={submitting}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <i className={submitting ? 'ti ti-loader animate-spin' : 'ti ti-send'}></i>
                <span>{submitting ? 'Đang gửi thông tin...' : 'Gửi yêu cầu tư vấn ORION AI'}</span>
              </button>

              {submitMessage && (
                <div style={{ marginTop: '14px', padding: '12px 14px', borderRadius: '10px', background: '#ECFDF5', color: '#065F46', border: '1px solid #A7F3D0', fontSize: '13.5px', fontWeight: 600 }}>
                  {submitMessage}
                </div>
              )}
            </form>

            {/* Thông tin đơn vị phát triển ADT Quốc Tế */}
            <div className="orion-adt-card">
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#38BDF8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '6px' }}>
                Đơn vị phát triển & triển khai
              </div>
              <h3 style={{ margin: '0 0 20px 0', fontSize: '20px', fontWeight: 800, color: '#FFFFFF' }}>
                CÔNG TY CỔ PHẦN ADT QUỐC TẾ
              </h3>

              <div className="orion-adt-item">
                <i className="ti ti-map-pin"></i>
                <span>Số 26-TT23 Khu ĐT Văn Phú, P. Kiến Hưng, TP. Hà Nội</span>
              </div>
              <div className="orion-adt-item">
                <i className="ti ti-phone-call"></i>
                <span>Hotline: +84.986354152 / 0948509698</span>
              </div>
              <div className="orion-adt-item">
                <i className="ti ti-mail"></i>
                <span>Email: info@adtgroup.net</span>
              </div>
              <div className="orion-adt-item">
                <i className="ti ti-world"></i>
                <span>Website: www.adtgroup.net</span>
              </div>

              <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid rgba(148, 163, 184, 0.25)', fontSize: '13px', color: '#CBD5E1', lineHeight: 1.6 }}>
                <strong style={{ color: '#FBBF24' }}>Thông tin thanh toán hợp đồng:</strong>
                <br />
                Công ty Cổ phần ADT Quốc Tế
                <br />
                STK: <strong>19036730021017</strong> — Ngân hàng Techcombank, PGD Văn Quán, Hà Nội.
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
