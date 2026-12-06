import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, Scale, ShieldCheck, Swords, X } from "lucide-react";
import { useReveal } from "../lib/useReveal";

const toc = [
  ["01", "一条原则", "principle"],
  ["02", "四道工序", "process"],
  ["03", "信源评分", "score"],
  ["04", "时效政策", "freshness"],
  ["05", "攻防规则", "debate"],
  ["06", "可证伪性", "falsify"],
  ["07", "能力边界", "limits"],
];

export default function Method() {
  useReveal();
  return (
    <div className="method-page">
      <div className="shell method-hero">
        <div className="page-kicker">METHOD / 方法说明书</div>
        <h1>
          我们把「判断」
          <br />
          拆开给你看。
        </h1>
        <p>
          一个敢下结论的 AI，最怕的不是判断错，而是不告诉你它怎么判断。
          这一页公开择向的全部规则：信源如何评分、旧观点如何降权、反方如何被回应、什么情况下必须推翻结论。
        </p>
        <div className="method-meta">
          <span>版本 1.0</span>
          <span>更新于 2026.12.07</span>
          <span>适用于全部裁决</span>
        </div>
      </div>

      <div className="shell method-layout">
        <aside className="method-toc">
          <span>CONTENTS</span>
          {toc.map(([n, label, id]) => (
            <button
              key={id}
              onClick={() =>
                document
                  .getElementById(id)
                  ?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
            >
              <span>{n}</span>
              {label}
            </button>
          ))}
          <div className="toc-note">
            <Scale size={14} />
            方法本身也会被复盘。如果你发现规则漏洞，欢迎在知乎 @择向 指出。
          </div>
        </aside>

        <article className="method-body">
          <section id="principle">
            <span className="method-num">01</span>
            <h2>一条原则：在约束下做排除，而不是在信息里打转。</h2>
            <p>
              职业选择之所以难，不是因为信息太少，而是因为信息太多、且互相矛盾。
              大多数产品试图「给你更多」，择向反其道而行：先把不能选的排除掉，
              再对剩下的选项做交叉质证，最后只保留一个主方向。
            </p>
            <div className="principle-quote">
              <em>“</em>
              <p>
                如果一份建议不能让你在明天做出一个具体动作，那它就只是情绪安慰，不是决策。
              </p>
            </div>
          </section>

          <section id="process">
            <span className="method-num">02</span>
            <h2>四道工序：立案、取证、攻防、裁决。</h2>
            <div className="method-steps">
              {[
                {
                  n: "01",
                  t: "立案",
                  d: "把你的专业、年限、城市、现金流、家庭约束与风险偏好拆成可计算变量。先明确「什么绝对不能选」。",
                },
                {
                  n: "02",
                  t: "取证",
                  d: "同时检索知乎与全网公开资料，保留作者、时间、赞同数、原文链接与利益立场。",
                },
                {
                  n: "03",
                  t: "攻防",
                  d: "让每个选项派出最强反方，逐条质证。不合并分歧，不和稀泥；分歧本身就是判断依据。",
                },
                {
                  n: "04",
                  t: "裁决",
                  d: "输出一个主方向、三条核心依据、一句翻转条件、一条 90 天航线。每条结论可溯源。",
                },
              ].map((s) => (
                <div className="method-step" key={s.n}>
                  <span>{s.n}</span>
                  <div>
                    <strong>{s.t}</strong>
                    <p>{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="score">
            <span className="method-num">03</span>
            <h2>信源评分：不把「高赞」当成「正确」。</h2>
            <p>
              一个信源的可信度由四个维度决定。赞同数只作为「相关性」的辅助信号，不单独决定权重。
            </p>
            <div className="formula">
              <span>S</span> = 0.30 × 权威 + 0.25 × 时效 + 0.25 × 相关 + 0.20 × 可验证
            </div>
            <div className="score-explain">
              {[
                ["权威", "作者是否有可核验的专业身份、行业经验或机构背书；不迷信头衔。"],
                ["时效", "发布时间与数据年份；超过 18 个月的观点必须重新校验。"],
                ["相关", "是否直接回答本案问题；高赞但跑题的内容会被降权。"],
                ["可验证", "是否包含可查证的数据、案例或原文链接；纯情绪表达权重最低。"],
              ].map(([k, v]) => (
                <div key={k}>
                  <strong>{k}</strong>
                  <p>{v}</p>
                </div>
              ))}
            </div>
            <div className="method-note">
              <ShieldCheck size={16} />
              <p>
                每个信源在裁决书中都会显示「权威度 x/5」与「时效状态」，你可以点开原文自行判断。
                我们不会用「AI 总结」替代原文。
              </p>
            </div>
          </section>

          <section id="freshness">
            <span className="method-num">04</span>
            <h2>时效政策：两年前的正确，可能是今天的错误。</h2>
            <div className="fresh-table">
              <div className="fresh-row fresh-head">
                <span>发布时间</span>
                <span>处理方式</span>
                <span>裁决书标记</span>
              </div>
              {[
                ["0—6 个月", "直接采用，优先引用", "时效有效"],
                ["6—18 个月", "核对关键数据后采用", "时效有效"],
                ["18—24 个月", "必须用 2026 年数据复核", "需复核"],
                ["超过 24 个月", "默认降权，除非为长期规律", "需复核 / 已过时"],
              ].map((r) => (
                <div className="fresh-row" key={r[0]}>
                  <span>{r[0]}</span>
                  <span>{r[1]}</span>
                  <span>{r[2]}</span>
                </div>
              ))}
            </div>
            <p>
              例如「AI 产品经理适合乱入」这一 2024 年的判断，在 2026
              年被复核为「需求仍增长，但窗口已关闭，企业更要求可交付案例」。原结论被降权，而不是直接删除。
            </p>
          </section>

          <section id="debate">
            <span className="method-num">05</span>
            <h2>攻防规则：先替反方说到最强，再回应。</h2>
            <div className="debate-rules">
              {[
                ["钢人原则", "不允许用稻草人。反方必须是最有说服力的版本，否则回应没有意义。"],
                ["举证责任", "谁主张，谁举证。每个结论必须挂至少一个可点开的信源。"],
                ["拒绝虚假平衡", "当证据明显偏向一侧时，不为了「中立」而各打五十大板。"],
                ["允许不确定", "不确定时明确说「不知道」，而不是用模糊语言伪装确定。"],
              ].map(([t, d], i) => (
                <div className="debate-rule" key={t}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{t}</strong>
                    <p>{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="falsify">
            <span className="method-num">06</span>
            <h2>可证伪性：每份裁决，都要写清「什么时候会翻转」。</h2>
            <p>
              没有翻转条件的结论，本质上是信仰。择向要求每份裁决列出 2—4
              条可观察的翻转条件，例如「拿到 985 硕士录取且家庭可覆盖三年现金流」。
              条件一旦发生，旧裁决自动失效，系统会提醒你重新立案。
            </p>
            <div className="falsify-card">
              <Swords size={18} />
              <p>
                这也是我们和「职业规划大师」最大的区别：他们给你一个不可证伪的信念，
                我们给你一套可以被现实推翻的判断。
              </p>
            </div>
          </section>

          <section id="limits">
            <span className="method-num">07</span>
            <h2>能力边界：我们不做什么。</h2>
            <div className="limits-grid">
              {[
                ["不承诺录用", "择向只提供决策与材料辅助，不能替代真实面试与招聘流程。"],
                ["不替代心理咨询", "涉及严重焦虑、抑郁或家庭暴力的决策，应寻求专业心理与法律支持。"],
                ["不伪造经历", "所有材料基于用户真实经历生成；我们拒绝虚构项目、学历与数据。"],
                ["不滥用数据", "知乎授权数据仅用于当前用户自己的材料生成，不对外展示、不用于训练。"],
              ].map(([t, d]) => (
                <div key={t} className="limit-item">
                  <X size={15} />
                  <div>
                    <strong>{t}</strong>
                    <p>{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="method-cta">
            <div>
              <span>现在，轮到你被质证了。</span>
              <h2>带上你的约束，开始一次不回避的判断。</h2>
            </div>
            <Link to="/analyze/construction-24" className="btn btn-paper">
              开始裁决 <ArrowRight size={16} />
            </Link>
          </div>

          <div className="method-source-note">
            <Check size={14} />
            本页方法引用的案例与数据，均来自裁决书中的公开信源；
            <Link to="/verdict/construction-24">
              查看完整证据链 <ArrowUpRight size={12} />
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
