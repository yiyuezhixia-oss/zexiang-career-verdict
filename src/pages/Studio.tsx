import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  FileText,
  Loader2,
  Mail,
  PenLine,
  Plus,
  Sparkles,
  Target,
  Wand2,
} from "lucide-react";
import { useApp } from "../lib/store";
import { portfolioItems } from "../data/profile";

const tabs = [
  { id: "resume", label: "简历", icon: FileText },
  { id: "letter", label: "求职信", icon: Mail },
  { id: "portfolio", label: "作品集", icon: Sparkles },
  { id: "interview", label: "面试稿", icon: PenLine },
  { id: "pivot", label: "转行说明", icon: Target },
] as const;

type TabId = (typeof tabs)[number]["id"];

const interview = [
  {
    q: "你没有计算机背景，为什么觉得自己能做 AI 应用交付？",
    a: "应用交付的核心不是训练模型，而是把模型接进真实业务流程。我在工地做了两年协调：对接 6 家分包、3 个设计专业，把 120 多项变更推动闭环。这套「梳理流程、定义问题、推动跨团队交付」的能力，和 AI 项目落地是同一件事。技术侧我已经补了 Python、RAG 和工作流编排，并且做出了可演示的验收资料核对项目。",
  },
  {
    q: "为什么从建筑行业转出来？",
    a: "不是逃离，是迁移。建筑行业的增量在收缩，继续待下去我的边际成长会越来越低；但我在现场积累的行业知识，恰好是 AI 落地最缺的。我不想再做一个「只会执行」的人，我想参与定义问题。",
  },
  {
    q: "你做过最有成就感的一件事？",
    a: "把项目周会的问题关闭周期从 9 天压到 5 天。做法不复杂：先建台账，再按责任人和卡点分类，最后把周会从「汇报」改成「现场拍板」。这件事让我确认，我喜欢的是「把混乱变有序」，而不是某一个行业。",
  },
  {
    q: "你如何快速学习一个陌生领域？",
    a: "三步：先找 3 个业内人做信息访谈，画出真实流程图；再用最小项目验证一个关键假设；最后复盘，把可复用的部分沉淀成清单。我学 RAG 就是这么做的，先做了一个验收资料核对的最小版本，再根据真实使用反馈迭代。",
  },
  {
    q: "如果客户的需求不合理，你会怎么处理？",
    a: "先接住情绪，再拆解需求。工地上的甲方经常说「我就要这个」，但背后往往是工期或验收压力。我会把他的原话翻译成业务目标，再给两个可行方案和各自的代价。AI 项目也一样，客户要的不是某个模型，而是某个结果。",
  },
  {
    q: "你的缺点是什么？",
    a: "我过去太习惯自己扛。工地上的事，自己能做就做了，导致有时不愿意麻烦别人。现在我在刻意练习「提前暴露风险」：每周主动同步一次卡点，而不是等到截止日。这个习惯在跨团队交付里必须改。",
  },
];

function ResumePaper({
  name,
  target,
  summary,
}: {
  name: string;
  target: string;
  summary: string;
}) {
  return (
    <div className="paper resume-paper" id="print-area">
      <header className="paper-head">
        <div>
          <h2>{name}</h2>
          <p>{target}</p>
        </div>
        <div className="paper-contact">
          <span>杭州 · 可到岗</span>
          <span>138 **** 6621</span>
          <span>lizhiyuan@example.com</span>
        </div>
      </header>
      <div className="paper-rule" />
      <section className="paper-section">
        <h4>个人概述 / SUMMARY</h4>
        <p>{summary}</p>
      </section>
      <section className="paper-section">
        <h4>核心经历 / EXPERIENCE</h4>
        <div className="paper-job">
          <div className="paper-job-head">
            <strong>中建某局 · 华东公司</strong>
            <span>2024.07 — 至今</span>
          </div>
          <em>施工管理工程师 · 机电与暖通</em>
          <ul>
            <li>
              负责 2 个总建筑面积 18 万㎡ 项目的机电与暖通施工协调，对接 6 家分包、3 个设计专业，推动
              <strong>120+ 项设计变更闭环</strong>。
            </li>
            <li>
              搭建项目进度与问题台账，把周例会问题平均关闭周期从 <strong>9 天压缩到 5 天</strong>；
              沉淀 1 套可复用的交付检查清单。
            </li>
            <li>
              牵头梳理验收资料流程，识别 4 个高频返工点，推动资料一次通过率从
              <strong>71% 提升到 92%</strong>。
            </li>
          </ul>
        </div>
        <div className="paper-job">
          <div className="paper-job-head">
            <strong>某建筑科技创业公司</strong>
            <span>2023.09 — 2024.03</span>
          </div>
          <em>产品实习生 · 工地巡检 SaaS</em>
          <ul>
            <li>
              访谈 12 位一线工程师，输出 3 份用户旅程与优先级建议，推动巡检报表改版。
            </li>
            <li>
              独立完成数据看板设计，试点项目周报整理时间减少约 <strong>40%</strong>。
            </li>
          </ul>
        </div>
      </section>
      <section className="paper-section">
        <h4>项目作品 / PROJECTS</h4>
        <div className="paper-project">
          <div>
            <strong>工程验收资料智能核对</strong>
            <span>RAG · 规则引擎 · 个人项目</span>
          </div>
          <p>
            把验收资料与规范条款对齐，自动标记缺失项与矛盾项；2 个真实项目试点，核对时间从 3 小时降到
            25 分钟。
          </p>
        </div>
        <div className="paper-project">
          <div>
            <strong>施工进度风险问答助手</strong>
            <span>知识库 · 内部试用</span>
          </div>
          <p>
            把周报、纪要与进度计划建成知识库，支持自然语言追问风险点；3 位项目经理试用 2 周，周会准备时间减少约一半。
          </p>
        </div>
      </section>
      <section className="paper-section paper-cols">
        <div>
          <h4>技能 / SKILLS</h4>
          <div className="paper-chips">
            <span>需求分析</span>
            <span>流程梳理</span>
            <span>RAG</span>
            <span>工作流编排</span>
            <span>Python</span>
            <span>数据可视化</span>
          </div>
        </div>
        <div>
          <h4>教育 / EDUCATION</h4>
          <p className="paper-edu">
            华东某理工大学
            <br />
            建筑环境与能源应用工程 · 本科
            <br />
            2020.09 — 2024.06
          </p>
        </div>
      </section>
      <footer className="paper-footer">
        <span>由 择向 COURSE 生成</span>
        <span>基于裁决 ZX-2026-0117 · 所有经历可核验</span>
      </footer>
    </div>
  );
}

function LetterPaper({ name, target }: { name: string; target: string }) {
  return (
    <div className="paper letter-paper" id="print-area">
      <div className="letter-head">
        <strong>{name}</strong>
        <span>杭州 · 138 **** 6621 · lizhiyuan@example.com</span>
      </div>
      <div className="letter-date">2026 年 12 月 7 日</div>
      <p className="letter-salute">尊敬的招聘负责人：</p>
      <p>
        我应聘的是贵司的<strong>{target}</strong>岗位。写这封信之前，我认真读完了岗位描述，
        也把自己过去两年的项目重新梳理了一遍——我想说明的不是「我有多想转行」，而是「为什么我做过的事，
        恰好是你们正在找的能力」。
      </p>
      <p>
        我在中建某局负责两个大型项目的机电与暖通施工协调，对接 6 家分包、3 个设计专业。这份工作听起来离
        AI 很远，但它每天解决的问题是：信息分散在图纸、会议纪要和现场口头里，如何把它变成可执行的决策。
        我搭建过一套问题台账，把周例会的平均关闭周期从 9 天压到 5 天；也梳理过验收资料流程，把一次通过率从
        71% 提升到 92%。这些经历让我对「业务落地」有真实的体感，而不是停留在概念层。
      </p>
      <p>
        过去 6 个月，我把这套能力迁移到了 AI 应用：用 RAG 做了一个工程验收资料核对工具，在 2
        个真实项目上试点，核对时间从 3 小时降到 25 分钟；也做过一个施工进度风险问答助手，3
        位项目经理试用后，周会准备时间减少约一半。我知道这些项目还很初级，但它们是我自己从需求、数据、
        提示词到交付完整跑通的。
      </p>
      <p>
        我选择贵司，是因为你们做的不是「炫技的模型」，而是「把模型接进真实流程」。这正是我想长期做的事。
        如果有一个机会，我希望用 30 分钟，向您完整演示这两个项目，并说明我接下来 90 天准备怎么补足短板。
      </p>
      <p>感谢您的时间。</p>
      <div className="letter-sign">
        <strong>{name}</strong>
        <span>2026.12.07</span>
      </div>
      <div className="letter-foot">由 择向 COURSE 生成 · 基于裁决 ZX-2026-0117</div>
    </div>
  );
}

function PortfolioPaper() {
  return (
    <div className="paper portfolio-paper" id="print-area">
      <header className="portfolio-head">
        <span>SELECTED WORK / 2024—2026</span>
        <h2>把现场经验，做成可运行的方案。</h2>
        <p>3 个项目 · 2 个真实场景 · 1 条从工地到 AI 应用的迁移路径</p>
      </header>
      {portfolioItems.map((p, i) => (
        <article className="portfolio-item" key={p.id}>
          <div className="portfolio-num">0{i + 1}</div>
          <div className="portfolio-main">
            <span className="portfolio-type">{p.type}</span>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <div className="portfolio-tags">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
          <div className="portfolio-metric">{p.metric}</div>
        </article>
      ))}
      <div className="portfolio-foot">
        每个项目都保留了需求、过程与复盘记录，可在面试中完整拆解。
      </div>
    </div>
  );
}

function InterviewPaper() {
  const [open, setOpen] = useState(0);
  return (
    <div className="paper interview-paper" id="print-area">
      <header className="interview-head">
        <span>INTERVIEW SCRIPT / 18 QUESTIONS</span>
        <h2>转行面试，不背答案，背结构。</h2>
        <p>以下 6 个为高频必问题；完整版 18 问可在右侧导出。</p>
      </header>
      <div className="interview-list">
        {interview.map((item, i) => (
          <div className={`interview-item ${open === i ? "is-open" : ""}`} key={item.q}>
            <button onClick={() => setOpen(open === i ? -1 : i)}>
              <span>Q{String(i + 1).padStart(2, "0")}</span>
              <strong>{item.q}</strong>
              <ChevronDown size={16} />
            </button>
            {open === i && <p>{item.a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

function PivotPaper() {
  return (
    <div className="paper pivot-paper" id="print-area">
      <header className="pivot-head">
        <span>PIVOT STATEMENT / 转行说明</span>
        <h2>我不是逃离建筑，我是把现场经验带到更需要它的地方。</h2>
      </header>
      <div className="pivot-body">
        <p>
          过去两年，我在中建某局做机电与暖通施工管理。很多人听到「工地」，会想到重复、粗放、靠体力；
          但真实的工作是高度复杂的协作：6 家分包、3 个设计专业、上百项变更，任何一处信息断层都会变成工期和成本。
        </p>
        <p>
          我在这份工作里学会的最重要的一件事，是「把混乱翻译成可执行的流程」。建台账、拆卡点、定义责任人、
          用周会拍板——这套方法让问题关闭周期从 9 天降到 5 天，也让验收资料一次通过率从 71% 提升到 92%。
        </p>
        <p>
          转向 AI 应用，不是因为它热，而是因为我发现：企业缺的不是会讲模型的人，而是能把模型接进业务流程的人。
          我的行业经验、现场感和交付能力，恰好可以补上这一块。过去 6 个月，我做了验收资料核对和进度风险问答
          两个项目，在真实场景里跑通了从需求到交付的完整链路。
        </p>
        <p>
          我知道自己起步晚，也知道基础还需要补。但我更清楚：一个能在工地上把复杂问题拆开、推动落地的人，
          同样能在 AI 项目里做到。给我一个项目，我会用结果说话。
        </p>
      </div>
      <div className="pivot-sign">李知远 · 2026.12.07</div>
    </div>
  );
}

export default function Studio() {
  const { profile, setProfile, docs, addDoc } = useApp();
  const [tab, setTab] = useState<TabId>("resume");
  const [target, setTarget] = useState(profile.target);
  const [tone, setTone] = useState("克制");
  const [emphasis, setEmphasis] = useState<string[]>(["行业经验", "项目交付", "学习能力"]);
  const [jd, setJd] = useState(
    "负责 AI 应用在行业客户侧的落地：需求梳理、方案设计、POC 交付与客户成功；要求具备业务流程理解、跨团队协作与至少一种 AI 工具链实践。"
  );
  const [generating, setGenerating] = useState(false);
  const [version, setVersion] = useState(1);
  const [toast, setToast] = useState("");

  const ats = useMemo(() => {
    const keywords = ["需求分析", "交付", "RAG", "流程", "客户", "跨团队", "Python", "数据"];
    const hit = keywords.filter((k) => (jd + profile.summary).includes(k.split(" ")[0]));
    return { score: Math.min(96, 80 + hit.length * 2), keywords: keywords.slice(0, 8), hit };
  }, [jd, profile.summary]);

  const flash = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 2200);
  };

  const generate = () => {
    setGenerating(true);
    window.setTimeout(() => {
      setGenerating(false);
      setVersion((v) => v + 1);
      addDoc({
        id: `doc-${Date.now()}`,
        title: `${target} · ${tabs.find((t) => t.id === tab)?.label}`,
        type: tabs.find((t) => t.id === tab)?.label as never,
        updatedAt: "2026-12-07 03:12",
        target,
      });
      flash("已生成新版本，并保存到「我的档案」");
    }, 1100);
  };

  const copy = async () => {
    const text =
      tab === "resume"
        ? `${profile.name}｜${target}\n\n${profile.summary}\n\n核心经历：\n${profile.experiences
            .map((e) => `${e.company}｜${e.role}｜${e.period}\n${e.points.map((p) => `- ${p}`).join("\n")}`)
            .join("\n\n")}`
        : `由择向生成的${tabs.find((t) => t.id === tab)?.label}，目标岗位：${target}`;
    try {
      await navigator.clipboard.writeText(text);
      flash("已复制 Markdown 到剪贴板");
    } catch {
      flash("复制失败，请使用打印导出");
    }
  };

  return (
    <div className="studio-page">
      <div className="shell studio-hero">
        <div>
          <div className="page-kicker">MATERIALS / 材料工坊</div>
          <h1>
            把裁决，
            <br />
            翻译成一张 <em>Offer</em>。
          </h1>
        </div>
        <div className="studio-hero-right">
          <p>
            不再从零写简历。你的档案、目标 JD 与裁决结论会被编译成一套互相一致的材料：
            简历、求职信、作品集、面试稿与转行说明。
          </p>
          <div className="studio-stats">
            <div>
              <strong>{docs.length}</strong>
              <span>份材料</span>
            </div>
            <div>
              <strong>{ats.score}</strong>
              <span>ATS 匹配</span>
            </div>
            <div>
              <strong>v{version}</strong>
              <span>当前版本</span>
            </div>
          </div>
        </div>
      </div>

      <div className="shell studio-tabs">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              className={tab === t.id ? "is-active" : ""}
              onClick={() => setTab(t.id)}
            >
              <Icon size={15} /> {t.label}
            </button>
          );
        })}
      </div>

      <div className="shell studio-grid">
        <aside className="studio-panel">
          <div className="panel-block">
            <label>目标岗位</label>
            <input value={target} onChange={(e) => setTarget(e.target.value)} />
            <span className="field-hint">来自裁决：AI 应用交付 / 解决方案</span>
          </div>

          <div className="panel-block">
            <label>语气</label>
            <div className="segmented">
              {["克制", "进取", "学术"].map((t) => (
                <button
                  key={t}
                  className={tone === t ? "is-active" : ""}
                  onClick={() => setTone(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="panel-block">
            <label>要强调的能力</label>
            <div className="chips-select">
              {["行业经验", "项目交付", "学习能力", "数据", "客户沟通"].map((e) => {
                const on = emphasis.includes(e);
                return (
                  <button
                    key={e}
                    className={on ? "is-on" : ""}
                    onClick={() =>
                      setEmphasis((prev) => (on ? prev.filter((x) => x !== e) : [...prev, e]))
                    }
                  >
                    {on ? <Check size={12} /> : <Plus size={12} />} {e}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="panel-block">
            <label>目标 JD（用于匹配）</label>
            <textarea value={jd} onChange={(e) => setJd(e.target.value)} rows={5} />
            <span className="field-hint">已识别 {ats.hit.length} 个关键词命中</span>
          </div>

          <button className="btn btn-red btn-block" onClick={generate} disabled={generating}>
            {generating ? (
              <>
                <Loader2 size={16} className="spin" /> 正在重写…
              </>
            ) : (
              <>
                <Wand2 size={16} /> 生成新版本
              </>
            )}
          </button>
          <div className="panel-actions">
            <button className="btn btn-ghost btn-sm" onClick={copy}>
              <Copy size={14} /> 复制 Markdown
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => window.print()}>
              <Download size={14} /> 导出 PDF
            </button>
          </div>

          <div className="panel-block panel-docs">
            <label>最近生成</label>
            {docs.slice(0, 4).map((d) => (
              <div className="doc-row" key={d.id}>
                <FileText size={14} />
                <div>
                  <strong>{d.title}</strong>
                  <span>{d.updatedAt}</span>
                </div>
              </div>
            ))}
          </div>
        </aside>

        <div className="studio-preview">
          <div className="preview-bar">
            <span>
              <span className="dot dot-green" /> 实时预览 · A4
            </span>
            <span>{tone}语气 · v{version}</span>
          </div>
          <div className={`preview-stage ${generating ? "is-generating" : ""}`}>
            {tab === "resume" && (
              <ResumePaper name={profile.name} target={target} summary={profile.summary} />
            )}
            {tab === "letter" && <LetterPaper name={profile.name} target={target} />}
            {tab === "portfolio" && <PortfolioPaper />}
            {tab === "interview" && <InterviewPaper />}
            {tab === "pivot" && <PivotPaper />}
          </div>
        </div>

        <aside className="ats-panel">
          <div className="ats-score">
            <div className="ats-ring" style={{ "--p": `${ats.score}%` } as React.CSSProperties}>
              <strong>{ats.score}</strong>
              <span>ATS</span>
            </div>
            <p>已按目标 JD 重写 3 处经历，补入 5 个关键词。</p>
          </div>
          <div className="ats-block">
            <span className="ats-label">已命中关键词</span>
            <div className="ats-tags">
              {ats.hit.map((k) => (
                <span key={k}>
                  <Check size={11} /> {k}
                </span>
              ))}
            </div>
          </div>
          <div className="ats-block">
            <span className="ats-label">建议补充</span>
            <div className="ats-tags is-warn">
              <span>客户成功</span>
              <span>POC</span>
            </div>
          </div>
          <div className="ats-suggest">
            <Sparkles size={15} />
            <p>
              你的「验收资料一次通过率 71%→92%」很硬，但缺少「客户侧」语境。建议在面试中补充一次
              甲方沟通的具体案例。
            </p>
          </div>
          <div className="ats-note">
            <ShieldCheckIcon />
            <span>所有生成内容均可在「我的档案」中找到原始经历，不虚构、不夸大。</span>
          </div>
        </aside>
      </div>

      <div className="shell studio-foot">
        <div>
          <strong>还缺一份作品集？</strong>
          <span>把项目链接、截图与复盘拖进来，择向会自动排版成可投递的 PDF。</span>
        </div>
        <button className="btn btn-ink btn-sm" onClick={() => flash("演示版本：拖拽上传将在下一版开放")}>
          上传作品 <ArrowUpRight size={14} />
        </button>
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

function ShieldCheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}
