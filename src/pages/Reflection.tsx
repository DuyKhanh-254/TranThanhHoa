import { ArrowRight, Brain, Lightbulb, ShieldCheck, Users } from "lucide-react";
import { Link } from "react-router-dom";

export default function Reflection() {
  return (
    <div className="page-shell inner-page reflection-page">
      <header className="inner-hero reflection-hero">
        <div><span className="eyebrow">Trang tổng kết</span><h1>Nhìn lại một<br /><em>hành trình số.</em></h1></div>
        <p>Sáu bài tập đã giúp mình đi từ những thao tác nền tảng đến tư duy sử dụng AI chủ động, minh bạch và có trách nhiệm.</p>
      </header>

      <section className="reflection-story">
        <span className="story-index">01</span>
        <div><span className="eyebrow">Trải nghiệm</span><h2>Điều mình đã học được</h2><p>Điều quan trọng nhất không phải là biết thật nhiều công cụ, mà là hiểu mình đang giải quyết vấn đề gì. Khi mục tiêu rõ ràng, việc quản lý tệp, tìm kiếm nguồn, viết prompt hay cộng tác trực tuyến đều trở thành những mắt xích của cùng một quy trình học tập hiệu quả.</p></div>
      </section>

      <section className="skills-learned">
        <article><Brain /><span>01</span><h3>Tư duy thông tin</h3><p>Tìm kiếm, kiểm chứng và lựa chọn nguồn học thuật thay vì tiếp nhận thông tin một cách thụ động.</p></article>
        <article><Users /><span>02</span><h3>Làm việc cộng tác</h3><p>Phân chia công việc, theo dõi tiến độ và giao tiếp rõ ràng trong môi trường trực tuyến.</p></article>
        <article><Lightbulb /><span>03</span><h3>Sáng tạo cùng AI</h3><p>Viết yêu cầu có cấu trúc, đánh giá kết quả và giữ vai trò chủ động trong quá trình sáng tạo.</p></article>
        <article><ShieldCheck /><span>04</span><h3>Trách nhiệm số</h3><p>Tôn trọng liêm chính học thuật, xác minh nội dung và minh bạch về sự hỗ trợ của AI.</p></article>
      </section>

      <section className="reflection-story challenge-story">
        <span className="story-index">02</span>
        <div><span className="eyebrow">Thử thách</span><h2>Từ “biết dùng” đến “dùng đúng”</h2><p>Khó khăn lớn nhất là không phụ thuộc vào kết quả có sẵn. Mình đã phải học cách đặt câu hỏi kỹ hơn, đối chiếu nhiều nguồn và tự chịu trách nhiệm với sản phẩm cuối cùng. Chính quá trình điều chỉnh đó giúp mình hiểu công nghệ sâu hơn.</p></div>
      </section>

      <section className="future-panel">
        <span className="eyebrow">Định hướng tiếp theo</span>
        <h2>Tiếp tục ứng dụng công nghệ vào dạy và học ngoại ngữ.</h2>
        <p>Mình muốn phát triển thêm kỹ năng thiết kế học liệu số, xây dựng hoạt động học tương tác và sử dụng AI để cá nhân hóa việc học mà vẫn đảm bảo tính nhân văn trong giáo dục.</p>
        <Link to="/#assignments" className="button button-light">Quay lại danh mục <ArrowRight size={18} /></Link>
      </section>
    </div>
  );
}
