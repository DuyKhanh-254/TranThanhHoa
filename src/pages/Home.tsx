import { ArrowDown, ArrowRight, BookOpen, CheckCircle2, FolderOpen, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { assignmentPages, assignments, pageImage } from "../data/assignments";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="page-shell hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span /> Digital Portfolio · 2026</div>
            <h1>Hành trình học tập<br /><em>trong kỷ nguyên số.</em></h1>
            <p>Xin chào, mình là <strong>Trần Thanh Hoa</strong> — sinh viên ngành Sư phạm Anh tại Trường Đại học Ngoại ngữ. Đây là nơi mình hệ thống hóa kiến thức, kỹ năng và các sản phẩm đã hoàn thành qua 6 tuần học.</p>
            <div className="hero-actions">
              <a href="#assignments" className="button button-primary">Khám phá bài tập <ArrowDown size={18} /></a>
              <Link to="/about" className="text-link">Thông tin cá nhân <ArrowRight size={17} /></Link>
            </div>
          </div>
          <div className="hero-visual" aria-label="Thông tin sinh viên">
            <div className="paper-card paper-main">
              <span className="paper-number">06</span>
              <p>tuần học<br />được lưu giữ</p>
              <Sparkles size={30} />
            </div>
            <div className="paper-card paper-note"><span>VNU</span><strong>25040082</strong><small>Sư phạm Anh</small></div>
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          </div>
        </div>
      </section>

      <section className="intro-strip">
        <div className="page-shell stats-grid">
          <div><strong>06</strong><span>Bài tập hoàn thành</span></div>
          <div><strong>36</strong><span>Trang nội dung</span></div>
          <div><strong>01</strong><span>Portfolio thống nhất</span></div>
        </div>
      </section>

      <section className="page-shell purpose-section">
        <div className="section-heading split-heading">
          <div><span className="eyebrow">Mục tiêu</span><h2>Một không gian để học,<br />lưu trữ và nhìn lại.</h2></div>
          <p>Portfolio không chỉ là tập hợp các file bài tập. Mỗi sản phẩm đánh dấu một kỹ năng số đã được thực hành — từ quản lý tệp tin đến sử dụng AI một cách có trách nhiệm.</p>
        </div>
        <div className="purpose-grid">
          <article><FolderOpen /><h3>Hệ thống hóa</h3><p>Sắp xếp toàn bộ bài tập theo trình tự tuần học, rõ ràng và dễ truy cập.</p></article>
          <article><BookOpen /><h3>Trình bày</h3><p>Giữ nguyên nội dung từng trang tài liệu để người xem đọc trực tiếp trên website.</p></article>
          <article><CheckCircle2 /><h3>Phản tư</h3><p>Nhìn lại tiến trình, kỹ năng đã đạt được và hướng phát triển tiếp theo.</p></article>
        </div>
      </section>

      <section id="assignments" className="assignments-section">
        <div className="page-shell">
          <div className="section-heading assignment-title-row">
            <div><span className="eyebrow">Trang dự án</span><h2>Danh mục bài tập</h2></div>
            <p>6 bài tập · 36 trang nội dung</p>
          </div>
          <div className="assignment-grid">
            {assignments.map((item) => (
              <Link to={`/assignments/${item.slug}`} className="assignment-card" key={item.slug}>
                <div className="card-preview" style={{ backgroundColor: `${item.accent}16` }}>
                  <img src={pageImage(item.slug, assignmentPages(item)[0])} alt={`Trang đầu ${item.title}`} loading="lazy" />
                  <span style={{ backgroundColor: item.accent }}>Tuần {item.week}</span>
                </div>
                <div className="card-body">
                  <small>Bài tập {item.week} · {assignmentPages(item).length} trang nội dung</small>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="card-link">Xem bài làm <ArrowRight size={17} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell reflection-cta">
        <div><span className="eyebrow">Chặng cuối</span><h2>Tổng kết hành trình</h2><p>Những điều mình đã học được, những thử thách đã gặp và mục tiêu sau khi hoàn thành dự án.</p></div>
        <Link to="/reflection" className="button button-light">Đọc bài tổng kết <ArrowRight size={18} /></Link>
      </section>
    </>
  );
}
