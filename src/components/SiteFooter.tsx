import { Link } from "react-router-dom";
import { Seal } from "./Seal";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-top">
          <div className="footer-brand">
            <Seal size={40} />
            <div>
              <strong>择向</strong>
              <p>把人生选择，做成一份可质询的裁决。</p>
            </div>
          </div>
          <div className="footer-cols">
            <div>
              <span className="footer-label">产品</span>
              <Link to="/analyze/construction-24">开始裁决</Link>
              <Link to="/library">案例库</Link>
              <Link to="/studio">材料工坊</Link>
            </div>
            <div>
              <span className="footer-label">透明</span>
              <Link to="/method">证据方法</Link>
              <Link to="/method">评分规则</Link>
              <Link to="/method">能力边界</Link>
            </div>
            <div>
              <span className="footer-label">生态</span>
              <a href="https://www.zhihu.com" target="_blank" rel="noreferrer">
                知乎
              </a>
              <a href="https://developer.zhihu.com" target="_blank" rel="noreferrer">
                开放平台
              </a>
              <a href="https://ojo.art" target="_blank" rel="noreferrer">
                OJO
              </a>
            </div>
          </div>
        </div>
        <div className="footer-wordmark" aria-hidden="true">
          择向
        </div>
        <div className="footer-bottom">
          <span>知乎黑客松 S3 · 湾区共创季 · AI × 知识与探索</span>
          <span>本产品为参赛演示，不构成职业咨询或录用承诺。</span>
          <span>© 2026 COURSE LAB</span>
        </div>
      </div>
    </footer>
  );
}
