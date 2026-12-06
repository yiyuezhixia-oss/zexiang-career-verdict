import { Link } from "react-router-dom";

export function Seal({ size = 34 }: { size?: number }) {
  return (
    <span
      className="brand-seal"
      style={{ width: size, height: size, fontSize: size * 0.56 }}
      aria-hidden="true"
    >
      择
    </span>
  );
}

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className={`brand ${light ? "brand-light" : ""}`} aria-label="择向首页">
      <Seal />
      <span className="brand-text">
        <strong>择向</strong>
        <small>COURSE / 2026</small>
      </span>
    </Link>
  );
}
