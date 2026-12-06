import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Check,
  Download,
  FileText,
  FolderOpen,
  Pencil,
  Plus,
  Sparkles,
  Upload,
} from "lucide-react";
import { useApp } from "../lib/store";
import { portfolioItems } from "../data/profile";

export default function ProfilePage() {
  const { profile, setProfile, docs } = useApp();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(profile);
  const [imported, setImported] = useState(false);

  const completeness = useMemo(() => {
    let score = 42;
    if (profile.summary.length > 40) score += 12;
    if (profile.experiences.length >= 2) score += 16;
    if (profile.skills.length >= 5) score += 10;
    if (profile.target) score += 8;
    return Math.min(96, score);
  }, [profile]);

  const save = () => {
    setProfile(draft);
    setEditing(false);
  };

  return (
    <div className="profile-page">
      <div className="shell profile-hero">
        <div className="profile-avatar">{profile.name.slice(0, 1)}</div>
        <div className="profile-id">
          <div className="page-kicker">PROFILE / 我的档案</div>
          <h1>
            {profile.name}
            <span>
              <BadgeCheck size={16} /> 已核验
            </span>
          </h1>
          <p>
            {profile.target} · {profile.city} · {profile.years}经验
          </p>
          <div className="profile-tags">
            <span>{profile.school}</span>
            <span>{profile.major}</span>
            <span>目标：12 个月内转岗</span>
          </div>
        </div>
        <div className="profile-ring">
          <div className="ring" style={{ "--p": `${completeness}%` } as React.CSSProperties}>
            <strong>{completeness}</strong>
            <span>完整度</span>
          </div>
          <p>补全「作品集」与「目标 JD」后，材料生成会更准确。</p>
        </div>
      </div>

      <div className="shell profile-grid">
        <aside className="profile-side">
          <section className="panel">
            <div className="panel-head">
              <span>基本档案</span>
              <button onClick={() => (editing ? save() : setDraft(profile))} className="icon-btn">
                {editing ? <Check size={15} /> : <Pencil size={15} />}
              </button>
            </div>
            <div className="field">
              <label>姓名</label>
              {editing ? (
                <input
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                />
              ) : (
                <strong>{profile.name}</strong>
              )}
            </div>
            <div className="field">
              <label>目标岗位</label>
              {editing ? (
                <input
                  value={draft.target}
                  onChange={(e) => setDraft({ ...draft, target: e.target.value })}
                />
              ) : (
                <strong>{profile.target}</strong>
              )}
            </div>
            <div className="field-row">
              <div className="field">
                <label>城市</label>
                {editing ? (
                  <input
                    value={draft.city}
                    onChange={(e) => setDraft({ ...draft, city: e.target.value })}
                  />
                ) : (
                  <strong>{profile.city}</strong>
                )}
              </div>
              <div className="field">
                <label>经验</label>
                {editing ? (
                  <input
                    value={draft.years}
                    onChange={(e) => setDraft({ ...draft, years: e.target.value })}
                  />
                ) : (
                  <strong>{profile.years}</strong>
                )}
              </div>
            </div>
            <div className="field">
              <label>联系方式</label>
              <strong>{profile.phone}</strong>
              <span>{profile.email}</span>
            </div>
            {editing && (
              <button className="btn btn-ink btn-sm btn-block" onClick={save}>
                保存更改
              </button>
            )}
          </section>

          <section className="panel zhihu-panel">
            <div className="panel-head">
              <span>知乎创作资产</span>
              <span className="panel-badge">已授权</span>
            </div>
            <div className="zhihu-stats">
              <div>
                <strong>128</strong>
                <span>回答</span>
              </div>
              <div>
                <strong>2.4w</strong>
                <span>赞同</span>
              </div>
              <div>
                <strong>96</strong>
                <span>收藏</span>
              </div>
            </div>
            <p>
              你的知乎回答里已经有一套「工程转 AI」的原始素材。导入后，择向会自动提取可迁移能力，生成作品集。
            </p>
            <button
              className={`btn btn-sm btn-block ${imported ? "btn-ghost" : "btn-red"}`}
              onClick={() => setImported(true)}
            >
              {imported ? (
                <>
                  <Check size={14} /> 已导入 12 条创作
                </>
              ) : (
                <>
                  <Sparkles size={14} /> 导入知乎创作
                </>
              )}
            </button>
            {imported && (
              <span className="import-note">
                已生成 3 条作品线索，可在「作品集」中查看。
              </span>
            )}
          </section>

          <section className="panel">
            <div className="panel-head">
              <span>文件库</span>
              <span className="panel-count">{docs.length}</span>
            </div>
            {docs.slice(0, 4).map((d) => (
              <div className="file-row" key={d.id}>
                <FileText size={15} />
                <div>
                  <strong>{d.title}</strong>
                  <span>{d.updatedAt}</span>
                </div>
                <Download size={14} />
              </div>
            ))}
            <Link to="/studio" className="panel-link">
              打开材料工坊 <ArrowUpRight size={13} />
            </Link>
          </section>
        </aside>

        <div className="profile-main">
          <section className="panel">
            <div className="panel-head">
              <span>经历库 / EXPERIENCE</span>
              <button className="btn btn-ghost btn-sm">
                <Plus size={13} /> 添加经历
              </button>
            </div>
            <p className="panel-desc">
              每段经历都按「问题—动作—结果」重写。生成材料时，择向会按目标 JD 自动挑选最相关的内容。
            </p>
            {profile.experiences.map((e) => (
              <article className="exp-card" key={e.id}>
                <div className="exp-head">
                  <div>
                    <strong>{e.company}</strong>
                    <span>
                      {e.role} · {e.period}
                    </span>
                  </div>
                  <span className="exp-score">匹配 92%</span>
                </div>
                <ul>
                  {e.points.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
                <div className="exp-foot">
                  <span>
                    <Check size={12} /> 3 个可量化结果
                  </span>
                  <span>
                    <Check size={12} /> 2 个可迁移能力
                  </span>
                </div>
              </article>
            ))}
          </section>

          <section className="panel">
            <div className="panel-head">
              <span>技能图谱 / SKILLS</span>
              <span className="panel-count">6 项</span>
            </div>
            <div className="skills-grid">
              {profile.skills.map((s) => (
                <div className="skill-row" key={s.name}>
                  <div>
                    <span>{s.name}</span>
                    <strong>{s.level}</strong>
                  </div>
                  <div className="skill-track">
                    <span style={{ width: `${s.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <span>作品集 / PORTFOLIO</span>
              <button className="btn btn-ghost btn-sm">
                <Upload size={13} /> 上传作品
              </button>
            </div>
            <div className="portfolio-grid">
              {portfolioItems.map((p) => (
                <article className="portfolio-card" key={p.id}>
                  <div className="portfolio-top">
                    <span>{p.type}</span>
                    <strong>{p.metric}</strong>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <div className="portfolio-tags">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="panel archive-panel">
            <div className="archive-icon">
              <FolderOpen size={22} />
            </div>
            <div>
              <h3>你的裁决档案</h3>
              <p>已收藏 2 份裁决。建议每 90 天回来复盘一次，用结果校准下一次判断。</p>
            </div>
            <Link to="/library" className="btn btn-ink btn-sm">
              查看档案 <BookOpen size={14} />
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
