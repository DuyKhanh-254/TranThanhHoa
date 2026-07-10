import { ArrowLeft, ArrowRight, Download, FileText } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { assignmentPages, assignments, pageImage } from "../data/assignments";

export default function Assignment() {
  const { slug } = useParams();
  const assignment = assignments.find((item) => item.slug === slug);

  if (!assignment) return <Navigate to="/" replace />;

  const currentIndex = assignments.findIndex((item) => item.slug === assignment.slug);
  const previousAssignment = assignments[currentIndex - 1];
  const nextAssignment = assignments[currentIndex + 1];
  const contentPages = assignmentPages(assignment);

  return (
    <article className="assignment-page">
      <header className="assignment-header page-shell">
        <Link to="/#assignments" className="back-link">
          <ArrowLeft size={17} /> Tất cả bài tập
        </Link>
        <div className="assignment-kicker">Bài tập tuần {assignment.week}</div>
        <h1>{assignment.title}</h1>
        <p>{assignment.description}</p>
        <div className="assignment-meta">
          <span><FileText size={17} /> {contentPages.length} trang nội dung</span>
          <span>PDF gốc · Trần Thanh Hoa</span>
        </div>
      </header>

      <section className="document-section" aria-label={`Nội dung ${assignment.title}`}>
        <div className="document-heading page-shell">
          <span>Nội dung bài làm</span>
          <small>Cuộn xuống để xem đầy đủ {contentPages.length} trang</small>
        </div>
        <div className="document-pages">
          {contentPages.map((sourcePage, index) => (
            <figure className="document-page" key={sourcePage}>
              <img
                src={pageImage(assignment.slug, sourcePage)}
                alt={`${assignment.title} — trang ${index + 1}`}
                loading={index === 0 ? "eager" : "lazy"}
              />
              <figcaption>Trang {index + 1} / {contentPages.length}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="download-panel page-shell">
        <div>
          <span className="eyebrow">Tài liệu đính kèm</span>
          <h2>Tải bài làm đầy đủ</h2>
          <p>Lưu bản PDF gốc để xem ngoại tuyến hoặc phục vụ công tác lưu trữ.</p>
        </div>
        <a className="button button-primary" href={assignment.pdf} download>
          <Download size={19} /> Tải file PDF
        </a>
      </section>

      <nav className="assignment-navigation page-shell" aria-label="Điều hướng giữa các bài tập">
        {previousAssignment ? (
          <Link className="assignment-nav-link previous" to={`/assignments/${previousAssignment.slug}`}>
            <ArrowLeft size={20} />
            <span><small>Bài trước · Tuần {previousAssignment.week}</small><strong>{previousAssignment.shortTitle}</strong></span>
          </Link>
        ) : <span className="assignment-nav-placeholder" />}

        {nextAssignment ? (
          <Link className="assignment-nav-link next" to={`/assignments/${nextAssignment.slug}`}>
            <span><small>Bài tiếp theo · Tuần {nextAssignment.week}</small><strong>{nextAssignment.shortTitle}</strong></span>
            <ArrowRight size={20} />
          </Link>
        ) : (
          <Link className="assignment-nav-link next" to="/reflection">
            <span><small>Đã hoàn thành 6 bài</small><strong>Xem trang tổng kết</strong></span>
            <ArrowRight size={20} />
          </Link>
        )}
      </nav>
    </article>
  );
}
