import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Brand } from "./Seal";

const nav = [
  { to: "/", label: "首页", end: true },
  { to: "/library", label: "案例库" },
  { to: "/studio", label: "材料工坊" },
  { to: "/method", label: "方法" },
  { to: "/why", label: "为什么不同" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="shell header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="主导航">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? "nav-link is-active" : "nav-link")}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <Link to="/profile" className="nav-profile" aria-label="我的档案">
            档案
          </Link>
          <Link to="/analyze/construction-24" className="btn btn-ink btn-sm">
            开始裁决 <ArrowUpRight size={14} />
          </Link>
          <button
            className="menu-toggle"
            aria-label={open ? "关闭菜单" : "打开菜单"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="mobile-nav">
          {nav.map((item, i) => (
            <NavLink key={item.to} to={item.to} end={item.end} className="mobile-link">
              <span>{String(i + 1).padStart(2, "0")}</span>
              {item.label}
            </NavLink>
          ))}
          <NavLink to="/profile" className="mobile-link">
            <span>06</span>我的档案
          </NavLink>
        </div>
      )}
    </header>
  );
}
