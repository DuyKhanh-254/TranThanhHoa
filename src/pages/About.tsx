import { BookOpen, GraduationCap, Languages, Target } from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="page-shell inner-page">
      <header className="inner-hero about-hero">
        <div>
          <span className="eyebrow">Trang giới thiệu</span>
          <h1>Xin chào, mình là<br /><em>Trần Thanh Hoa.</em></h1>
          <p>Mình là sinh viên ngành Sư phạm Anh, quan tâm đến cách công nghệ số và trí tuệ nhân tạo có thể hỗ trợ việc dạy, học và sáng tạo nội dung.</p>
        </div>
        <div className="profile-mark"><span>TH</span><small>English Education<br />× Digital Skills</small></div>
      </header>

      <section className="profile-section">
        <div className="profile-table">
          <div><span>Họ và tên</span><strong>Trần Thanh Hoa</strong></div>
          <div><span>Mã sinh viên</span><strong>25040082</strong></div>
          <div><span>Ngành học</span><strong>Sư phạm Anh</strong></div>
          <div><span>Trường</span><strong>Trường Đại học Ngoại ngữ</strong></div>
          <div><span>Học phần</span><strong>VNU1001-E252059</strong></div>
        </div>
      </section>

      <section className="about-content">
        <div className="section-heading"><span className="eyebrow">Định hướng cá nhân</span><h2>Học ngôn ngữ cùng tư duy số.</h2></div>
        <div className="about-cards">
          <article><GraduationCap /><h3>Học tập</h3><p>Phát triển nền tảng chuyên môn Sư phạm Anh và phương pháp học tập chủ động.</p></article>
          <article><Languages /><h3>Ngôn ngữ</h3><p>Sử dụng ngoại ngữ như một cánh cửa để tiếp cận tri thức và kết nối đa văn hóa.</p></article>
          <article><BookOpen /><h3>Công nghệ số</h3><p>Ứng dụng công cụ số có chọn lọc để tổ chức thông tin và nâng cao hiệu quả học tập.</p></article>
          <article><Target /><h3>Mục tiêu</h3><p>Trở thành một giáo viên linh hoạt, sáng tạo và có trách nhiệm trong môi trường giáo dục số.</p></article>
        </div>
      </section>

      <section className="about-quote">
        <blockquote>“Portfolio này là dấu mốc cho quá trình mình học cách biến công nghệ thành một trợ thủ — rõ ràng, hiệu quả và có trách nhiệm.”</blockquote>
        <Link to="/#assignments" className="button button-primary">Xem các bài tập</Link>
      </section>
    </div>
  );
}
