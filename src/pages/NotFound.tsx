import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="notfound">
      <div className="shell">
        <span>404 / CASE NOT FOUND</span>
        <h1>这份案卷，暂时找不到。</h1>
        <p>可能是链接过期，或者这份裁决还没有被生成。</p>
        <Link to="/" className="btn btn-ink">
          <ArrowLeft size={15} /> 回到首页
        </Link>
      </div>
    </div>
  );
}
