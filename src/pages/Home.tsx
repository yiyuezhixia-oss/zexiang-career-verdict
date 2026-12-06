import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  FileCheck2,
  Scale,
  ShieldCheck,
  Sparkles,
  Swords,
  X,
} from "lucide-react";
import SectionHead from "../components/SectionHead";
import CaseCard from "../components/CaseCard";
import { cases } from "../data/cases";
import { useReveal } from "../lib/useReveal";

const ticker = [
  "24 岁建环，施工岗两年，该考研还是转行？",
  "30 岁产品经理，要不要裸辞 all in AI？",
  "文科硕士，回二线考编还是留深圳？",
  "国企稳定但月薪 5k，要不要跳去创业公司？",
  "工作三年，如何从执行岗转到策略岗？",
];

const steps = [
  {
    n: "01",
    icon: Scale,
    title: "立案",
    en: "INTAKE",
    body: "把你的专业、年限、现金流、家庭约束与风险偏好拆成可计算的变量。不是给你更多选项，而是先明确什么不能选。",
  },
  {
    n: "02",
    icon: ShieldCheck,
    title: "取证",
    en: "EVIDENCE",
    body: "同时检索知乎真实经验与全网公开资料，逐条标注作者、时间、赞同数与利益立场。过期观点会被单独送检。",
  },
  {
    n: "03",
    icon: Swords,
    title: "攻防",
    en: "ADVERSARY",
    body: "让每个选项派出最强反方，逐条质证。我们不合并分歧，也不和稀泥——分歧本身就是判断依据。",
  },
  {
    n: "04",
    icon: FileCheck2,
    title: "裁决",
    en: "VERDICT",
    body: "只输出一个主方向、三条核心依据、一句翻转条件。每个结论都能点回原文，每份材料都能直接投递。",
  },
];

const quotes = [
  {
    text: "2026 年国考报名过审 371.8 万人，报录比 98:1；热门岗位进面分普遍在 135 以上。",
    author: "洪江",
    meta: "知乎回答 · 2026-05 · 1 赞",
    url: "https://www.zhihu.com/question/2039662801778692417/answer/2041247341420826819",
  },
  {
    text: "继续在当前岗位死磕，大概率是青春耗尽、技能单一化，且身体垮掉。",
    author: "剑走偏锋",
    meta: "知乎回答 · 2026-03 · 2 赞",
    url: "https://www.zhihu.com/question/661585345/answer/2012529663717696566",
  },
  {
    text: "转行投简历，很多人卡在同一个地方：拿哪个身份去投。",
    author: "会写文案的老张",
    meta: "知乎文章 · 2026-12 · 1 赞",
    url: "https://zhuanlan.zhihu.com/p/2112459970688110816",
  },
  {
    text: "AI 岗位的薪资确实比同级别传统岗位高 10%—50%，但也更卷。",
    author: "长得像土豆一样的",
    meta: "知乎回答 · 2026-03 · 28 赞",
    url: "https://www.zhihu.com/question/2017237986337580959/answer/2020140474913042600",
  },
  {
    text: "他们卡住的第一个念头，通常是「我没有相关经验」。其实不是没有，是没翻译。",
    author: "阿May",
    meta: "知乎回答 · 2026-12",
    url: "https://www.zhihu.com/question/272146219/answer/2111563630550464406",
  },
  {
    text: "企业不缺「想做 AI」，缺的是「知道怎么做成」。",
    author: "蕤葳",
    meta: "知乎文章 · 2026-04",
    url: "https://zhuanlan.zhihu.com/p/2026052673846223998",
  },
];

export default function Home() {
  useReveal();
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    navigate(`/analyze/${cases[0].id}`, { state: { query: q.trim() || undefined } });
  };

  return (
    <>
      <section className="hero">
        <div className="hero-grid-lines" aria-hidden="true" />
        <div className="shell hero-inner">
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <span className="pulse-dot" />
              知乎黑客松 S3 · AI × 知识与探索
            </div>
            <h1 className="hero-title">
              别急着选。
              <br />
              先把每个选项，
              <br />
              <em>送上审判席。</em>
            </h1>
            <p className="hero-lead">
              择向聚合知乎真实经验与全网证据，经信源体检、观点攻防与反事实检验，
              <strong>只给你一个主方向</strong>——以及为什么不是别的。
            </p>
            <form className="hero-input" onSubmit={submit}>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="描述你正在纠结的选择…"
                aria-label="描述你的职业选择"
              />
              <button className="btn btn-red" type="submit">
                开始裁决 <ArrowRight size={16} />
              </button>
            </form>
            <div className="hero-chips">
              <span>正在被裁决：</span>
              {cases.map((c) => (
                <Link key={c.id} to={`/verdict/${c.id}`}>
                  {c.tags[0]} · {c.tags[1]}
                </Link>
              ))}
            </div>
            <div className="hero-proof">
              <div>
                <strong>16</strong>
                <span>个信源交叉质证</span>
              </div>
              <div>
                <strong>6</strong>
                <span>个维度量化对比</span>
              </div>
              <div>
                <strong>0</strong>
                <span>句模棱两可</span>
              </div>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="dossier">
              <div className="dossier-head">
                <span>裁决书</span>
                <span>ZX-2026-0117</span>
              </div>
              <div className="dossier-body">
                <div className="dossier-label">主方向 / PRIMARY</div>
                <h3>
                  转 AI 应用
                  <br />
                  交付岗
                </h3>
                <p>12 个月内完成第一次跳板，不脱产考研，不脱产考公。</p>
                <div className="confidence-row">
                  <span className="confidence-num">84</span>
                  <span className="confidence-unit">
                    %<br />
                    置信度
                  </span>
                  <div className="confidence-track">
                    <span style={{ width: "84%" }} />
                  </div>
                </div>
              </div>
              <div className="dossier-evidence">
                <div>
                  <span className="dot dot-green" />
                  16 个信源已交叉质证
                </div>
                <div>
                  <span className="dot dot-red" />
                  3 个旧观点已复核
                </div>
                <div>
                  <span className="dot dot-blue" />
                  反方最强意见已回应
                </div>
              </div>
              <div className="dossier-stamp">
                <span>已裁决</span>
                <small>COURSE / 2026</small>
              </div>
            </div>
            <div className="float-card float-a">
              <Swords size={16} /> 反方最强意见
              <strong>「你根本没时间做项目」</strong>
              <span>已回应 · 12 周工作流</span>
            </div>
            <div className="float-card float-b">
              <ShieldCheck size={16} /> 时效体检
              <strong>2024 观点已降权</strong>
              <span>2026 数据重新校验</span>
            </div>
          </div>
        </div>
        <div className="hero-bottom">
          <div className="shell hero-bottom-inner">
            <span className="scroll-hint">
              <ChevronDown size={14} /> 向下滚动，查看裁决方法
            </span>
            <span className="hero-bottom-note">
              所有结论均可溯源 · 不做录用承诺 · 不替你做决定，只替你做排除
            </span>
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i}>
              <em>Q</em> {t}
              <i>·</i>
            </span>
          ))}
        </div>
      </div>

      <section className="section process">
        <div className="shell">
          <SectionHead
            index="01"
            kicker="METHOD / 裁决方法"
            title={
              <>
                不是推荐，是
                <em>一次完整的司法程序。</em>
              </>
            }
            desc="大多数 AI 给你一张选项清单，然后把判断责任还给你。择向把决策拆成四道可检查的工序，每一步都留下证据。"
          />
          <div className="process-grid">
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <article className="process-card reveal" key={s.n}>
                  <div className="process-top">
                    <span className="process-num">{s.n}</span>
                    <Icon size={22} strokeWidth={1.4} />
                  </div>
                  <h3>{s.title}</h3>
                  <span className="process-en">{s.en}</span>
                  <p>{s.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section compare-band">
        <div className="shell">
          <SectionHead
            index="02"
            kicker="THE DIFFERENCE / 差异"
            title={
              <>
                别人给你选项。
                <br />
                <em>我们给你判决。</em>
              </>
            }
            desc="「取决于你的情况」不是答案，是把责任推回给你。真正的专业，是在信息不完整时仍然敢于承担判断。"
          />
          <div className="compare-grid">
            <div className="compare-col compare-old reveal">
              <div className="compare-label">
                <X size={14} /> 常见的 AI 回答
              </div>
              <div className="chat-bubble">
                <p>
                  这个问题<mark>取决于你的个人情况</mark>。考研可以提升学历，考公可以带来稳定，直接就业可以积累经验。
                  建议你<mark>综合考虑</mark>自己的兴趣、家庭条件和职业规划，<mark>没有标准答案</mark>。
                </p>
                <span>—— 一段看似正确、但无法执行的话</span>
              </div>
              <ul className="compare-list">
                <li>
                  <X size={14} /> 罗列选项，不给取舍
                </li>
                <li>
                  <X size={14} /> 引用来源，不核验时效
                </li>
                <li>
                  <X size={14} /> 回避冲突，把责任还给用户
                </li>
              </ul>
            </div>
            <div className="compare-col compare-new reveal">
              <div className="compare-label">
                <Check size={14} /> 择向裁决
              </div>
              <div className="verdict-bubble">
                <p>
                  <strong>转 AI 应用交付岗，12 个月内完成第一次跳板。</strong>
                  不脱产考研，不脱产考公。你的两年施工经验不是沉没成本，而是应用层最缺的行业现场知识；
                  脱产三年读研，违反你「最多 6 个月无收入」的硬约束。
                </p>
                <div className="verdict-tags">
                  <span>
                    <ShieldCheck size={12} /> 16 个信源
                  </span>
                  <span>
                    <Swords size={12} /> 3 轮攻防
                  </span>
                  <span>
                    <Sparkles size={12} /> 84% 置信
                  </span>
                </div>
              </div>
              <ul className="compare-list is-good">
                <li>
                  <Check size={14} /> 只给一个主方向
                </li>
                <li>
                  <Check size={14} /> 每个结论可点回原文
                </li>
                <li>
                  <Check size={14} /> 明确写出「什么情况下会翻转」
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section cases-section">
        <div className="shell">
          <SectionHead
            index="03"
            kicker="CASE FILES / 已裁决案例"
            title={
              <>
                三个真实困境，
                <br />
                <em>三份不留退路的答案。</em>
              </>
            }
            desc="每份裁决都包含：主方向、被否决选项的逐条理由、反方最强意见、翻转条件与 90 天航线。"
            action={
              <Link to="/library" className="text-link">
                查看全部案例 <ArrowUpRight size={14} />
              </Link>
            }
          />
          <div className="case-grid">
            {cases.map((c, i) => (
              <CaseCard key={c.id} item={c} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section quote-wall">
        <div className="shell">
          <SectionHead
            index="04"
            kicker="EVIDENCE WALL / 证据墙"
            title={
              <>
                不是我们说得对，
                <br />
                <em>是这些话经得起交叉质证。</em>
              </>
            }
            desc="以下全部来自知乎公开内容，保留作者、时间与原文链接。赞同数不代表正确，但它是判断可信度的起点之一。"
          />
          <div className="quote-grid">
            {quotes.map((q, i) => (
              <figure className={`quote-card reveal q-${i % 3}`} key={q.author}>
                <a href={q.url} target="_blank" rel="noreferrer">
                  <blockquote>“{q.text}”</blockquote>
                </a>
                <figcaption>
                  <strong>{q.author}</strong>
                  <span>{q.meta}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="quote-foot">
            <ShieldCheck size={16} />
            所有信源在引用前经过「时效 / 立场 / 权威度」三项体检；过期观点会被降权，并在裁决书中单独标注。
          </div>
        </div>
      </section>

      <section className="section materials-section">
        <div className="shell materials-grid">
          <div className="materials-copy">
            <SectionHead
              index="05"
              kicker="MATERIALS / 材料工坊"
              title={
                <>
                  裁决之后，
                  <br />
                  <em>材料已经写好了。</em>
                </>
              }
              desc="从「我该往哪走」到「我怎么走过去」，中间不该再切换五个工具。简历、求职信、作品集、面试稿、转行说明，全部基于同一份档案与同一份裁决生成。"
            />
            <ul className="material-list">
              <li>
                <Check size={15} /> ATS 友好的中文简历，按目标 JD 重写
              </li>
              <li>
                <Check size={15} /> 把施工经历翻译成 AI 交付语言
              </li>
              <li>
                <Check size={15} /> 面试 18 问，含「为什么转行」的标准答案
              </li>
              <li>
                <Check size={15} /> 一键导出 PDF / 复制 Markdown
              </li>
            </ul>
            <Link to="/studio" className="btn btn-ink">
              打开材料工坊 <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="resume-mock reveal" aria-hidden="true">
            <div className="resume-paper">
              <div className="resume-head">
                <div>
                  <strong>李知远</strong>
                  <span>AI 应用交付工程师</span>
                </div>
                <div className="resume-contact">
                  杭州 · 138 **** 6621
                  <br />
                  lizhiyuan@example.com
                </div>
              </div>
              <div className="resume-rule" />
              <div className="resume-block">
                <span>SUMMARY</span>
                <p>
                  2 年大型工程项目管理经验，熟悉施工协调、图纸会审与甲方沟通。正在把现场经验迁移到 AI
                  应用交付。
                </p>
              </div>
              <div className="resume-block">
                <span>EXPERIENCE</span>
                <div className="resume-job">
                  <strong>中建某局 · 施工管理工程师</strong>
                  <em>2024.07 — 至今</em>
                  <i />
                  <i />
                  <i className="short" />
                </div>
                <div className="resume-job">
                  <strong>某建筑科技 · 产品实习生</strong>
                  <em>2023.09 — 2024.03</em>
                  <i />
                  <i className="short" />
                </div>
              </div>
              <div className="resume-score">
                <span>ATS 匹配度</span>
                <strong>92</strong>
                <div>
                  <i style={{ width: "92%" }} />
                </div>
              </div>
            </div>
            <div className="resume-float">已按 3 个目标 JD 重写</div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="shell cta-inner">
          <div>
            <span className="cta-kicker">THE NEXT DECISION IS YOURS</span>
            <h2>
              你不需要更多建议。
              <br />
              你需要一次<em>负责任的判断。</em>
            </h2>
          </div>
          <div className="cta-actions">
            <Link to="/analyze/construction-24" className="btn btn-paper">
              开始我的裁决 <ArrowRight size={16} />
            </Link>
            <Link to="/method" className="cta-secondary">
              先看我们如何判断 <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
