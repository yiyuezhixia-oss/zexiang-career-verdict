import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Loader2,
  Scale,
  Search,
  ShieldCheck,
  Swords,
  FileCheck2,
} from "lucide-react";
import { getCase } from "../data/cases";

const stages = [
  { id: "intake", label: "立案", en: "INTAKE", icon: Scale, at: 0.4 },
  { id: "evidence", label: "取证", en: "EVIDENCE", icon: Search, at: 2.1 },
  { id: "audit", label: "信源体检", en: "AUDIT", icon: ShieldCheck, at: 4.0 },
  { id: "debate", label: "观点攻防", en: "ADVERSARY", icon: Swords, at: 5.8 },
  { id: "verdict", label: "形成裁决", en: "VERDICT", icon: FileCheck2, at: 7.6 },
];

const logTemplates = [
  { at: 0.2, text: "解析约束：城市 / 年限 / 现金流 / 风险偏好" },
  { at: 1.0, text: "识别核心冲突：学历门槛 × 时间成本 × 家庭托底" },
  { at: 2.0, text: "检索知乎：相关回答 128 条，按权威度与时效排序" },
  { at: 2.8, text: "检索全网：国考报录比、AI 岗位供需、行业薪资" },
  { at: 3.6, text: "去重：合并 41 条同源转载，保留 16 个独立信源" },
  { at: 4.3, text: "时效体检：1 条 2024 年观点标记为「需复核」" },
  { at: 5.0, text: "立场识别：支持 6 / 反对 5 / 中立 5" },
  { at: 5.9, text: "观点攻防：考研派 vs 转行派，进行 3 轮质证" },
  { at: 6.7, text: "反事实检验：若家庭可覆盖 3 年现金流，结论是否翻转？" },
  { at: 7.5, text: "收敛：排除 2 个选项，保留 1 个主方向 + 1 个并行仓位" },
  { at: 8.2, text: "生成裁决书：结论 / 依据 / 反方 / 翻转条件 / 90 天航线" },
];

export default function Analyze() {
  const { id } = useParams();
  const item = getCase(id);
  const navigate = useNavigate();
  const location = useLocation();
  const query = (location.state as { query?: string } | null)?.query;
  const [elapsed, setElapsed] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const timer = window.setInterval(() => {
      const next = (performance.now() - start) / 1000;
      setElapsed(next);
      if (next >= 9.4) {
        window.clearInterval(timer);
        setDone(true);
        window.setTimeout(
          () => navigate(`/verdict/${item.id}`, { state: { query } }),
          450
        );
      }
    }, 80);
    return () => window.clearInterval(timer);
  }, [navigate, item.id, query]);

  const activeIndex = stages.reduce(
    (acc, s, i) => (elapsed >= s.at ? i : acc),
    0
  );
  const progress = Math.min(100, Math.round((elapsed / 9.4) * 100));
  const logs = useMemo(
    () => logTemplates.filter((l) => elapsed >= l.at).slice(-6),
    [elapsed]
  );
  const visibleSources = item.sources.slice(0, Math.min(6, Math.max(1, Math.floor(elapsed / 1.4))));

  return (
    <div className="analyze-page">
      <div className="analyze-bg" aria-hidden="true" />
      <div className="shell analyze-shell">
        <div className="analyze-top">
          <Link to="/" className="analyze-back">
            ← 退出裁决
          </Link>
          <span className="analyze-code">CASE {item.code}</span>
          <span className="analyze-live">
            <span className="pulse-dot" /> LIVE SESSION
          </span>
        </div>

        <div className="analyze-head">
          <span className="analyze-kicker">正在审理 / IN SESSION</span>
          <h1>
            {query ? `「${query}」` : item.question}
          </h1>
          <p>
            你的约束已被拆成 6 个变量。接下来 9 秒，择向会完成检索、体检、攻防与收敛——每一条判断都会留下证据。
          </p>
        </div>

        <div className="analyze-grid">
          <aside className="analyze-stages">
            {stages.map((s, i) => {
              const Icon = s.icon;
              const state = i < activeIndex ? "done" : i === activeIndex ? "active" : "wait";
              return (
                <div className={`stage ${state}`} key={s.id}>
                  <div className="stage-icon">
                    {state === "done" ? (
                      <Check size={16} />
                    ) : state === "active" ? (
                      <Loader2 size={16} className="spin" />
                    ) : (
                      <Icon size={16} />
                    )}
                  </div>
                  <div>
                    <strong>{s.label}</strong>
                    <span>{s.en}</span>
                  </div>
                  <em>{state === "done" ? "完成" : state === "active" ? "进行中" : "等待"}</em>
                </div>
              );
            })}
            <div className="stage-progress">
              <div>
                <span>整体进度</span>
                <strong>{progress}%</strong>
              </div>
              <div className="stage-track">
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>
          </aside>

          <div className="analyze-main">
            <div className="console">
              <div className="console-head">
                <span>裁决日志 / VERDICT LOG</span>
                <span>{elapsed.toFixed(1)}s</span>
              </div>
              <div className="console-body">
                {logs.map((l, i) => (
                  <div className={`log-line ${i === logs.length - 1 ? "is-last" : ""}`} key={l.text}>
                    <span className="log-time">{(l.at + 0.1).toFixed(1)}s</span>
                    <span className="log-mark">{i === logs.length - 1 && !done ? "▍" : "✓"}</span>
                    {l.text}
                  </div>
                ))}
              </div>
            </div>

            <div className="evidence-stream">
              <div className="evidence-head">
                <span>正在质证的信源</span>
                <span>{visibleSources.length} / 16</span>
              </div>
              <div className="evidence-cards">
                {visibleSources.map((s, i) => (
                  <div className="evidence-mini" key={s.id} style={{ animationDelay: `${i * 60}ms` }}>
                    <div className="evidence-mini-top">
                      <span className="evidence-rank">#{String(i + 1).padStart(2, "0")}</span>
                      <span className={`stance stance-${s.stance}`}>
                        {s.stance === "support" ? "支持" : s.stance === "oppose" ? "反对" : "中立"}
                      </span>
                      <span className="evidence-date">{s.date}</span>
                    </div>
                    <strong>{s.title}</strong>
                    <p>{s.excerpt}</p>
                    <span className="evidence-author">
                      {s.author} · {s.votes} 赞 · 权威度 {s.authority}/5
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="analyze-foot">
          <span>
            <ShieldCheck size={14} /> 所有信源均保留原文链接
          </span>
          <Link to={`/verdict/${item.id}`} className="analyze-skip">
            跳过演示，直接看裁决 <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
