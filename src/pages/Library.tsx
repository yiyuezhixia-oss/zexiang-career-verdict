import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Clock3, FileText, Search, Sparkles } from "lucide-react";
import { cases } from "../data/cases";
import CaseCard from "../components/CaseCard";
import { useApp } from "../lib/store";

const filters = ["全部", "转行", "考研", "考公", "裸辞", "AI"];

export default function Library() {
  const [filter, setFilter] = useState("全部");
  const [q, setQ] = useState("");
  const { saved, docs } = useApp();

  const list = useMemo(() => {
    return cases.filter((c) => {
      const matchFilter =
        filter === "全部" ||
        c.tags.some((t) => t.includes(filter)) ||
        c.question.includes(filter);
      const matchQ =
        !q ||
        c.question.includes(q) ||
        c.persona.includes(q) ||
        c.tags.some((t) => t.includes(q));
      return matchFilter && matchQ;
    });
  }, [filter, q]);

  return (
    <div className="library-page">
      <div className="shell library-hero">
        <div className="page-kicker">CASE LIBRARY / 案例库</div>
        <h1>
          每一个选择，
          <br />
          都值得一份<em>完整的判决。</em>
        </h1>
        <p>
          这里保存着你已经做过的裁决、正在跟踪的翻转条件，以及可以直接改写的材料。
          决策不是一次性事件，而是一条需要复盘的航线。
        </p>
        <div className="library-stats">
          <div>
            <strong>{cases.length}</strong>
            <span>份裁决</span>
          </div>
          <div>
            <strong>{saved.length}</strong>
            <span>份收藏</span>
          </div>
          <div>
            <strong>{docs.length}</strong>
            <span>份材料</span>
          </div>
          <div>
            <strong>3</strong>
            <span>条待观察翻转条件</span>
          </div>
        </div>
      </div>

      <div className="shell library-toolbar">
        <div className="filter-row">
          {filters.map((f) => (
            <button key={f} className={filter === f ? "is-active" : ""} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <div className="search-box">
          <Search size={15} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="搜索案例、标签或人群…"
          />
        </div>
      </div>

      <div className="shell library-grid">
        {list.map((c, i) => (
          <CaseCard key={c.id} item={c} index={i} />
        ))}
        <Link to="/analyze/construction-24" className="case-card case-card-new">
          <div className="new-case-icon">
            <Sparkles size={22} />
          </div>
          <h3>我也有一个选择要做</h3>
          <p>用 3 分钟描述你的约束，择向会生成一份新的裁决。</p>
          <span className="case-go">
            新建裁决 <ArrowUpRight size={14} />
          </span>
        </Link>
      </div>

      <div className="shell library-bottom">
        <section className="revisit-panel">
          <div className="revisit-head">
            <Clock3 size={18} />
            <div>
              <strong>90 天复盘提醒</strong>
              <span>你在 2026.09.08 收藏了「24 岁建环」裁决，今天该回来看看了。</span>
            </div>
            <Link to="/verdict/construction-24" className="btn btn-ghost btn-sm">
              去复盘 <ArrowUpRight size={13} />
            </Link>
          </div>
          <div className="revisit-grid">
            <div>
              <span>当时的判断</span>
              <strong>转 AI 应用交付</strong>
            </div>
            <div>
              <span>现在的进度</span>
              <strong>完成 2 个项目 · 面试中</strong>
            </div>
            <div>
              <span>是否仍成立</span>
              <strong className="is-good">是 · 无需翻转</strong>
            </div>
          </div>
        </section>

        <section className="docs-panel">
          <div className="revisit-head">
            <FileText size={18} />
            <div>
              <strong>最近材料</strong>
              <span>基于裁决生成，可直接投递。</span>
            </div>
            <Link to="/studio" className="text-link">
              全部 <ArrowUpRight size={13} />
            </Link>
          </div>
          {docs.slice(0, 3).map((d) => (
            <div className="doc-line" key={d.id}>
              <span>{d.type}</span>
              <strong>{d.title}</strong>
              <em>{d.updatedAt}</em>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
