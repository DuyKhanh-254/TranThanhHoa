import { Menu, X } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Trang chủ" },
  { to: "/about", label: "Giới thiệu" },
  { to: "/#assignments", label: "Bài tập" },
  { to: "/reflection", label: "Tổng kết" },
];

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="site-frame">
      <header className="site-header">
        <div className="page-shell nav-wrap">
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            <span>TH</span>
            <div>Thanh Hoa<small>Digital Portfolio</small></div>
          </Link>
          <button className="nav-toggle" aria-label="Mở menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
          <nav className={open ? "nav-links is-open" : "nav-links"}>
            {links.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setOpen(false)}
                className={pathname === link.to || (link.label === "Bài tập" && pathname.startsWith("/assignments")) ? "active" : ""}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="page-shell footer-content">
          <div><strong>Trần Thanh Hoa</strong><span>Portfolio môn Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo</span></div>
          <div className="footer-meta"><span>25040082</span><span>VNU1001-E252059</span><span>2026</span></div>
        </div>
      </footer>
    </div>
  );
}
