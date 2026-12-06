import { useMemo, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronRight,
  Clock3,
  FileText,
  Layers3,
  Printer,
  Quote,
  ShieldCheck,
  Sparkles,
  Swords,
  X,
} from "lucide-react";
import { getCase } from "../data/cases";
import type { CareerOption, Source } from "../data/types";
import Freshness from "../components/Freshness";
import { useApp } from "../lib/store";
import { useReveal } from "../lib/useReveal";

const dims: { key: keyof CareerOption["score"]; label: string; invert?: boolean }[] = [
  { key: "salary", label: "薪资回报" },
  { key: "growth", label: "成长斜率" },
  { key: "barrier", label: "进入门槛" },
  { key: "stability", label: "稳定性" },
  { key: "transfer", label: "能力迁移" },
  { key: "timeCost", label: "时间效率" },
];

function Radar({ options }: { options: CareerOption[] }) {
  const size = 340;
  const c = size / 2;
  const r = 118;
  const colors = ["#B4371F", "#1F4FD8", "#1E6B52"];
  const pt = (i: number, value: number) => {
    const angle = (Math.PI * 2 * i) / dims.length - Math.PI / 2;
    const radius = (value / 5) * r;
    return [c + Math.cos(angle) * radius, c + Math.sin(angle) * radius];
  };
  return (
    <div className="radar-wrap">
      <svg viewBox={`0 0 ${size} ${size}`} className="radar" role="img" aria-label="六维对比雷达图">
        {[1, 2, 3, 4, 5].map((v) => (
          <polygon
            key={v}
            points={dims.map((_, i) => pt(i, v).join(",")).join(" ")}
            fill="none"
            stroke="rgba(24,22,19,.12)"
            strokeWidth="1"
          />
        ))}
        {dims.map((d, i) => {
          const [x, y] = pt(i, 5);
          return (
            <g key={d.key}>
              <line x1={c} y1={c} x2={x} y2={y} stroke="rgba(24,22,19,.12)" />
              <text
                x={pt(i, 5.72)[0]}
                y={pt(i, 5.72)[1] + 3}
                textAnchor="middle"
                className="radar-label"
              >
                {d.label}
              </text>
            </g>
          );
        })}
        {options.map((o, oi) => (
          <polygon
            key={o.id}
            points={dims.map((d, i) => pt(i, o.score[d.key]).join(",")).join(" ")}
            fill={`${colors[oi]}18`}
            stroke={colors[oi]}
            strokeWidth={o.verdict === "chosen" ? 2.2 : 1.3}
            strokeDasharray={o.verdict === "rejected" ? "5 4" : undefined}
          />
        ))}
      </svg>
      <div className="radar-legend">
        {options.map((o, i) => (
          <span key={o.id}>
            <i style={{ background: colors[i] }} />
            {o.short}
            {o.verdict === "chosen" && <em>主方向</em>}
          </span>
        ))}
      </div>
    </div>
  );
}

function SourceRow({ source, index }: { source: Source; index: number }) {
  return (
    <article className="source-row">
      <div className="source-index">[{String(index + 1).padStart(2, "0")}]</div>
      <div className="source-main">
        <div className="source-top">
          <span className={`stance stance-${source.stance}`}>
            {source.stance === "support" ? "支持" : source.stance === "oppose" ? "反对" : "中立"}
          </span>
          <Freshness value={source.freshness} />
          <span className="source-channel">{source.channel}</span>
          <span className="source-date">{source.date}</span>
          <span className="source-votes">赞同 {source.votes}</span>
          <span className="source-auth">权威度 {source.authority}/5</span>
        </div>
        <a href={source.url} target="_blank" rel="noreferrer" className="source-title">
          {source.title} <ArrowUpRight size={13} />
        </a>
        <blockquote>{source.excerpt}</blockquote>
        {source.verification && (
          <div className="source-verify">
            <ShieldCheck size={13} />
            <span>
              <strong>体检意见：</strong>
              {source.verification}
            </span>
          </div>
        )}
        <div className="source-author">— {source.author}</div>
      </div>
    </article>
  );
}

export default function Verdict() {
  useReveal();
  const { id } = useParams();
  const item = getCase(id);
  const { saved, toggleSave } = useApp();
  const location = useLocation();
  const query = (location.state as { query?: string } | null)?.query;
  const [filter, setFilter] = useState<"all" | "support" | "oppose" | "review">("all");
  const [openOption, setOpenOption] = useState<string>("postgrad");

  const isSaved = saved.includes(item.id);
  const chosen = item.options.find((o) => o.verdict === "chosen")!;
  const rejected = item.options.filter((o) => o.verdict !== "chosen");
  const reviewSources = item.sources.filter((s) => s.freshness !== "fresh");

  const filtered = useMemo(() => {
    if (filter === "all") return item.sources;
    if (filter === "review") return item.sources.filter((s) => s.freshness !== "fresh");
    return item.sources.filter((s) => s.stance === filter);
  }, [filter, item.sources]);

  return (
    <div className="verdict-page">
      <div className="shell verdict-topbar">
        <div className="verdict-crumbs">
          <Link to="/library">案例库</Link>
          <ChevronRight size={12} />
          <span>{item.code}</span>
        </div>
        <div className="verdict-actions">
          <span className="verdict-updated">
            <Clock3 size={13} /> 最后核验 {item.updatedAt}
          </span>
          <button className="btn btn-ghost btn-sm" onClick={() => toggleSave(item.id)}>
            {isSaved ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
            {isSaved ? "已收藏" : "收藏裁决"}
          </button>
          <button className="btn btn-ink btn-sm" onClick={() => window.print()}>
            <Printer size={14} /> 导出 PDF
          </button>
        </div>
      </div>

      <div className="shell verdict-layout">
        <aside className="verdict-rail">
          <span className="rail-label">CONTENTS</span>
          {[
            ["01", "主方向", "verdict-hero"],
            ["02", "核心依据", "rationale"],
            ["03", "为什么不是别的", "options"],
            ["04", "反方意见", "steelman"],
            ["05", "六维对比", "radar"],
            ["06", "90 天航线", "timeline"],
            ["07", "证据链", "evidence"],
          ].map(([n, label, anchor]) => (
            <button
              key={n}
              onClick={() =>
                document
                  .getElementById(anchor)
                  ?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
            >
              <span>{n}</span>
              {label}
            </button>
          ))}
          <div className="rail-note">
            <ShieldCheck size={14} />
            本裁决基于 {item.sources.length} 个信源，结论可逐条溯源。
          </div>
        </aside>

        <div className="verdict-content">
          <section className="verdict-hero" id="verdict-hero">
            <div className="verdict-hero-meta">
              <span>裁决书 / VERDICT</span>
              <span>{item.code}</span>
            </div>
            <h1>{query ? `「${query}」` : item.question}</h1>
            <div className="verdict-persona">
              {item.constraints.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>

            <div className="verdict-sheet">
              <div className="verdict-sheet-main">
                <span className="verdict-label">唯一主方向 / THE CALL</span>
                <h2>{chosen.name}</h2>
                <p>{item.verdict.oneLiner}</p>
                <div className="verdict-confidence">
                  <span className="confidence-big">{item.verdict.confidence}</span>
                  <span className="confidence-pct">%</span>
                  <div>
                    <strong>置信度</strong>
                    <small>基于 {item.sources.length} 个信源 · 3 轮攻防</small>
                  </div>
                </div>
              </div>
              <div className="verdict-stamp" aria-hidden="true">
                <span>主方向</span>
                <strong>已裁决</strong>
                <small>2026.12.07</small>
              </div>
            </div>

            <div className="verdict-summary">
              <div>
                <Swords size={18} />
                <span>反方已回应</span>
                <strong>1 个最强异议</strong>
              </div>
              <div>
                <Layers3 size={18} />
                <span>信源交叉质证</span>
                <strong>{item.sources.length} 个来源</strong>
              </div>
              <div>
                <AlertTriangle size={18} />
                <span>时效复核</span>
                <strong>{reviewSources.length} 个旧观点降权</strong>
              </div>
              <div>
                <Sparkles size={18} />
                <span>翻转条件</span>
                <strong>{item.verdict.flipTriggers.length} 条</strong>
              </div>
            </div>
          </section>

          <section className="v-section" id="rationale">
            <div className="v-section-head">
              <span className="v-num">02</span>
              <div>
                <h2>为什么是它</h2>
                <p>三条核心依据，全部可点回原文。</p>
              </div>
            </div>
            <div className="rationale-grid">
              {item.verdict.rationale.map((r, i) => (
                <article className="rationale-card reveal" key={r.title}>
                  <span className="rationale-index">0{i + 1}</span>
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                  <div className="rationale-sources">
                    {r.sourceIds.map((sid) => {
                      const s = item.sources.find((x) => x.id === sid);
                      if (!s) return null;
                      return (
                        <a key={sid} href={s.url} target="_blank" rel="noreferrer">
                          <Quote size={11} /> {s.author}
                        </a>
                      );
                    })}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="v-section" id="options">
            <div className="v-section-head">
              <span className="v-num">03</span>
              <div>
                <h2>为什么不是别的</h2>
                <p>被否决的选项，必须逐条给出死因。没有「各有优劣」。</p>
              </div>
            </div>
            <div className="option-list">
              {rejected.map((o, i) => {
                const open = openOption === o.id;
                return (
                  <article className={`option-card ${open ? "is-open" : ""}`} key={o.id}>
                    <button className="option-head" onClick={() => setOpenOption(open ? "" : o.id)}>
                      <span className="option-status">
                        {o.verdict === "reserve" ? "备用仓位" : "已否决"}
                      </span>
                      <span className="option-name">{o.name}</span>
                      <span className="option-score">{o.total} 分</span>
                      <ChevronRight size={18} className="option-chev" />
                    </button>
                    {open && (
                      <div className="option-body">
                        <p className="option-thesis">{o.thesis}</p>
                        <div className="option-reasons">
                          {o.reasons.map((r, ri) => (
                            <div key={ri}>
                              <span>{String(ri + 1).padStart(2, "0")}</span>
                              <p>{r}</p>
                            </div>
                          ))}
                        </div>
                        <div className="rebuttal-list">
                          <span className="rebuttal-label">如果支持者反驳 / CROSS-EXAM</span>
                          {o.rebuttals.map((r, ri) => (
                            <div className="rebuttal" key={ri}>
                              <p className="rebuttal-claim">
                                <Quote size={14} /> {r.claim}
                              </p>
                              <p className="rebuttal-response">{r.response}</p>
                              <div className="rebuttal-src">
                                {r.sourceIds.map((sid) => {
                                  const s = item.sources.find((x) => x.id === sid);
                                  if (!s) return null;
                                  return (
                                    <a key={sid} href={s.url} target="_blank" rel="noreferrer">
                                      [{s.author}] <ArrowUpRight size={11} />
                                    </a>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {!open && <span className="option-hint">展开逐条死因与反方质证</span>}
                  </article>
                );
              })}
            </div>
          </section>

          <section className="v-section steelman-section" id="steelman">
            <div className="v-section-head">
              <span className="v-num">04</span>
              <div>
                <h2>反方最强意见</h2>
                <p>先把对方说到最强，再回应。否则不叫判断，叫自说自话。</p>
              </div>
            </div>
            <div className="steelman-grid">
              <div className="steelman-card">
                <span className="steelman-label">
                  <Swords size={14} /> 反方 / THE STRONGEST OBJECTION
                </span>
                <blockquote>{item.verdict.steelman}</blockquote>
              </div>
              <div className="response-card">
                <span className="response-label">
                  <Check size={14} /> 裁决回应 / THE RULING
                </span>
                <p>{item.verdict.response}</p>
              </div>
            </div>
            <div className="flip-card">
              <div className="flip-head">
                <AlertTriangle size={16} />
                <span>什么情况下，这个判决会翻转？</span>
                <em>可证伪性，是判断值得信任的前提。</em>
              </div>
              <ol>
                {item.verdict.flipTriggers.map((t, i) => (
                  <li key={i}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {t}
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="v-section" id="radar">
            <div className="v-section-head">
              <span className="v-num">05</span>
              <div>
                <h2>六维对比</h2>
                <p>不是「都很好」，而是把每个选项放上同一把尺子。</p>
              </div>
            </div>
            <div className="radar-grid">
              <Radar options={item.options} />
              <div className="radar-table">
                <div className="radar-row radar-head">
                  <span>维度</span>
                  {item.options.map((o) => (
                    <span key={o.id}>{o.short}</span>
                  ))}
                </div>
                {dims.map((d) => (
                  <div className="radar-row" key={d.key}>
                    <span>{d.label}</span>
                    {item.options.map((o) => (
                      <span key={o.id} className={`cell-score s-${o.score[d.key]}`}>
                        {o.score[d.key]}
                      </span>
                    ))}
                  </div>
                ))}
                <div className="radar-row radar-total">
                  <span>综合</span>
                  {item.options.map((o) => (
                    <span key={o.id} className={o.verdict === "chosen" ? "is-chosen" : ""}>
                      {o.total}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="v-section" id="timeline">
            <div className="v-section-head">
              <span className="v-num">06</span>
              <div>
                <h2>90 天航线</h2>
                <p>裁决不是终点。每一步都有验收门槛，达不到就切换路线。</p>
              </div>
            </div>
            <div className="timeline">
              {item.timeline.map((t, i) => (
                <div className="timeline-item reveal" key={t.title}>
                  <div className="timeline-marker">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="timeline-body">
                    <span className="timeline-window">{t.window}</span>
                    <h3>{t.title}</h3>
                    <p>{t.detail}</p>
                    <div className="timeline-gate">
                      <Check size={13} /> 验收门槛：{t.gate}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="v-section" id="evidence">
            <div className="v-section-head">
              <span className="v-num">07</span>
              <div>
                <h2>证据链</h2>
                <p>
                  {item.sources.length} 个独立信源，逐条保留作者、时间、赞同数与原文链接。赞同不是真理，但它是判断可信度的起点。
                </p>
              </div>
            </div>
            <div className="evidence-filters">
              {[
                ["all", `全部 ${item.sources.length}`],
                ["support", "支持"],
                ["oppose", "反对"],
                ["review", `待复核 ${reviewSources.length}`],
              ].map(([key, label]) => (
                <button
                  key={key}
                  className={filter === key ? "is-active" : ""}
                  onClick={() => setFilter(key as typeof filter)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="source-list">
              {filtered.map((s, i) => (
                <SourceRow key={s.id} source={s} index={i} />
              ))}
            </div>
            {reviewSources.length > 0 && (
              <div className="freshness-callout">
                <Clock3 size={18} />
                <div>
                  <strong>时效体检：不是所有旧观点都还成立。</strong>
                  <p>
                    本裁决中有 {reviewSources.length} 条 2024 年观点被标记为「需复核」。择向会用 2026
                    年的岗位数据重新校验，并在裁决中降权；如果旧结论仍然成立，才保留引用。
                  </p>
                </div>
              </div>
            )}
          </section>

          <section className="verdict-cta">
            <div>
              <span>NEXT STEP / 下一步</span>
              <h2>方向定了。材料，现在开始写。</h2>
              <p>基于这份裁决，材料工坊已经生成一版针对 AI 应用交付岗的简历、求职信与面试稿。</p>
            </div>
            <Link to="/studio" className="btn btn-paper">
              打开材料工坊 <ArrowRight size={16} />
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
