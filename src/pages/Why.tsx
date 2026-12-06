import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Minus,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { useReveal } from "../lib/useReveal";

const competitors = [
  "BOSS直聘",
  "猎聘",
  "脉脉",
  "超级简历",
  "牛客",
  "ChatGPT",
  "知乎直答",
  "择向",
];

const rows: { label: string; values: (boolean | "partial")[] }[] = [
  { label: "岗位 / 职位匹配", values: [true, true, "partial", false, true, false, "partial", "partial"] },
  { label: "真实经验与争议观点", values: ["partial", false, true, false, "partial", "partial", true, true] },
  { label: "多信源交叉质证", values: [false, false, false, false, false, "partial", false, true] },
  { label: "信源时效体检", values: [false, false, false, false, false, false, "partial", true] },
  { label: "唯一主方向（不模棱两可）", values: [false, false, false, false, false, false, false, true] },
  { label: "反方最强意见回应", values: [false, false, false, false, false, "partial", false, true] },
  { label: "逐句可溯源", values: [false, false, false, false, false, false, "partial", true] },
  { label: "决策后材料生成", values: [false, false, false, true, "partial", "partial", false, true] },
  { label: "知乎创作资产导入", values: [false, false, false, false, false, false, "partial", true] },
  { label: "90 天行动航线", values: [false, false, false, "partial", false, "partial", false, true] },
];

const diffs = [
  {
    k: "01",
    t: "判决式输出",
    e: "VERDICT",
    d: "不是「考研有考研的好，就业有就业的好」，而是明确告诉你：以你的约束，哪个选项应该被排除，为什么。",
  },
  {
    k: "02",
    t: "观点攻防",
    e: "ADVERSARY",
    d: "每个选项都要派出最强反方，逐条质证。你看到的不只是结论，还有结论如何经受住攻击。",
  },
  {
    k: "03",
    t: "时效体检",
    e: "FRESHNESS",
    d: "两年前的正确可能是今天的错误。旧观点会被重新校验、降权，并明确标注「是否仍适配当前」。",
  },
  {
    k: "04",
    t: "逐句溯源",
    e: "TRACEABLE",
    d: "每个判断都挂回原文：作者、时间、赞同数、立场。你可以不同意，但你能看见我们依据什么。",
  },
  {
    k: "05",
    t: "从决策到材料",
    e: "MATERIALS",
    d: "方向确定后，简历、求职信、作品集、面试稿一次生成。不用在五个工具之间搬运自己。",
  },
  {
    k: "06",
    t: "可复盘",
    e: "REVISIT",
    d: "每份裁决都有翻转条件与复盘提醒。90 天后回来，用真实结果校准下一次判断。",
  },
];

export default function Why() {
  useReveal();
  return (
    <div className="why-page">
      <div className="shell why-hero">
        <div className="page-kicker">WHY US / 为什么不同</div>
        <h1>
          不是又一个
          <br />
          AI 职业顾问。
        </h1>
        <p>
          招聘平台有岗位，社区有经验，简历工具有模板，通用 AI 有语言能力。
          但它们都不负责一件事：在你信息不完整、时间有限、必须做选择的时候，给出一个敢于承担的判断。
        </p>
        <div className="why-hero-tags">
          <span>不是岗位推荐</span>
          <span>不是聊天机器人</span>
          <span>不是简历模板</span>
          <span className="is-accent">是决策基础设施</span>
        </div>
      </div>

      <section className="shell why-matrix">
        <div className="matrix-head">
          <div>
            <span>COMPETITIVE LANDSCAPE</span>
            <h2>能力对比：把「全都有」和「只有我们有」分开看。</h2>
          </div>
          <p>
            我们尊重每个产品的边界。招聘平台解决「岗位在哪」，社区解决「别人怎么看」，
            择向解决「我该选哪个，以及为什么」。
          </p>
        </div>
        <div className="matrix-scroll">
          <table>
            <thead>
              <tr>
                <th>能力</th>
                {competitors.map((c) => (
                  <th key={c} className={c === "择向" ? "is-us" : ""}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label}>
                  <td>{r.label}</td>
                  {r.values.map((v, i) => (
                    <td key={i} className={i === competitors.length - 1 ? "is-us" : ""}>
                      {v === true ? (
                        <Check size={15} className="yes" />
                      ) : v === "partial" ? (
                        <Minus size={15} className="partial" />
                      ) : (
                        <X size={14} className="no" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="matrix-legend">
          <span>
            <Check size={13} /> 完整支持
          </span>
          <span>
            <Minus size={13} /> 部分支持
          </span>
          <span>
            <X size={13} /> 不提供
          </span>
          <em>对比基于 2026 年 12 月公开产品功能，仅供说明差异。</em>
        </div>
      </section>

      <section className="shell why-diffs">
        <div className="section-kicker">
          <span>02</span>
          SIX DIFFERENCES
        </div>
        <h2 className="why-diffs-title">
          六个差异，
          <br />
          指向同一件事：<em>承担判断。</em>
        </h2>
        <div className="diff-grid">
          {diffs.map((d) => (
            <article className="diff-card reveal" key={d.k}>
              <div className="diff-top">
                <span>{d.k}</span>
                <em>{d.e}</em>
              </div>
              <h3>{d.t}</h3>
              <p>{d.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="why-ecosystem">
        <div className="shell ecosystem-grid">
          <div>
            <div className="section-kicker">
              <span>03</span>
              ZHIHU ECOSYSTEM
            </div>
            <h2>
              为什么这件事，
              <br />
              应该长在知乎里？
            </h2>
            <p className="ecosystem-lead">
              职业决策最需要的不是招聘 JD，而是「真实的人后来怎么样了」。
              这正是知乎十四年沉淀的独特资产：有经历、有分歧、有代价、有复盘。
            </p>
            <Link to="/verdict/construction-24" className="text-link">
              看一份完整裁决 <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="ecosystem-cards">
            {[
              ["真实经验", "高赞回答里有大量「我试过」的一手经验，而不是二手建议。"],
              ["观点分歧", "同一问题下的对立答案，是训练攻防与识别偏差的最好语料。"],
              ["时间纵深", "两年前的判断可以被今天的回答检验，形成天然的时效评估。"],
              ["创作资产", "用户的回答、文章与收藏，可以转化为个人作品集与能力证据。"],
            ].map(([t, d], i) => (
              <div className="eco-card" key={t}>
                <span>0{i + 1}</span>
                <strong>{t}</strong>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell why-honest">
        <div className="honest-head">
          <Sparkles size={18} />
          <h2>我们也不做什么</h2>
        </div>
        <div className="honest-grid">
          {[
            "不做「包就业」承诺，也不美化任何一条路。",
            "不虚构经历，不替用户编造项目与学历。",
            "不把高赞等同于正确，不隐藏信源立场。",
            "不替代心理咨询与法律意见。",
          ].map((t) => (
            <div key={t}>
              <ShieldCheck size={15} />
              <span>{t}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="why-cta">
        <div className="shell why-cta-inner">
          <div>
            <span>READY FOR A REAL ANSWER?</span>
            <h2>
              带上你的约束。
              <br />
              我们给你一个<em>敢负责的答案。</em>
            </h2>
          </div>
          <Link to="/analyze/construction-24" className="btn btn-paper">
            开始裁决 <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
