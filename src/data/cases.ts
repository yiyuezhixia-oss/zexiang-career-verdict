import type { DecisionCase, Source } from "./types";

const source = (s: Source): Source => s;

const s1 = source({
  id: "zh-204124",
  title: "毕业在即，考研、考公还是直接就业，我该如何抉择？",
  author: "洪江",
  url: "https://www.zhihu.com/question/2039662801778692417/answer/2041247341420826819",
  date: "2026-05-22",
  votes: 1,
  authority: 3,
  stance: "neutral",
  channel: "知乎回答",
  tag: "考公成本",
  excerpt:
    "2026 年国考报名过审 371.8 万人，报录比 98:1；平均进面分约 124 分，热门岗位普遍在 135 以上，最热岗位竞争比 6225:1。",
  freshness: "fresh",
  verification: "2026 年 5 月发布，引用的是当年度国考数据，可直接作为当前竞争强度证据。",
});

const s2 = source({
  id: "zh-201184",
  title: "2026 年，24 岁换行再就业，还是考研或考公？求建议？",
  author: "网络优化老吴",
  url: "https://www.zhihu.com/question/2011718414167712267/answer/2011841149527148238",
  date: "2026-03-02",
  votes: 0,
  authority: 3,
  stance: "oppose",
  channel: "知乎回答",
  tag: "时间成本",
  excerpt:
    "不建议现在考研或者考公。算一下具体的时间和投入成本：三不限乡镇岗往往附带五年服务期，月薪三千五；对普通人来说，先进入技术岗的投入产出比更高。",
  freshness: "fresh",
  verification: "2026 年 3 月发布，岗位结构与本轮判断一致；具体薪资为个体样本，已降权。",
});

const s3 = source({
  id: "zh-201252",
  title: "土木往届生（当了两年牛马），现在是该考研还是考公？",
  author: "剑走偏锋",
  url: "https://www.zhihu.com/question/661585345/answer/2012529663717696566",
  date: "2026-03-04",
  votes: 2,
  authority: 3,
  stance: "support",
  channel: "知乎回答",
  tag: "行业周期",
  excerpt:
    "继续在当前岗位死磕，大概率是青春耗尽、技能单一化，且身体垮掉。路径选择上，考研可以换赛道，考公是备选，但不能孤注一掷。",
  freshness: "fresh",
  verification: "2026 年 3 月发布，与 2025—2026 年土木岗位收缩的公开趋势一致。",
});

const s4 = source({
  id: "zh-199267",
  title: "土木往届生（当了两年牛马），现在是该考研还是考公？",
  author: "咪咪",
  url: "https://www.zhihu.com/question/661585345/answer/1992671119782717145",
  date: "2026-01-08",
  votes: 5,
  authority: 3,
  stance: "oppose",
  channel: "知乎回答",
  tag: "反方：考研",
  excerpt:
    "我的主观判断非常明确：别犹豫，去考研。你这两年工地经历在考公里是废纸，在考研里是王牌；考公可以作为顺带备选，但不能成为孤注一掷的目标。",
  freshness: "fresh",
  verification: "2026 年 1 月发布。该观点成立的前提是「能接受 3 年机会成本」，与本案约束冲突，标记为条件性反方。",
});

const s5 = source({
  id: "zh-206336",
  title: "建环专业本科毕业生，应该选择直接就业还是继续深造？",
  author: "森哥在此",
  url: "https://www.zhihu.com/question/2015660157758092351/answer/2063368076645642703",
  date: "2026-07-22",
  votes: 4,
  authority: 3,
  stance: "neutral",
  channel: "知乎回答",
  tag: "学历门槛",
  excerpt:
    "目前市面上暖通本科生起薪并不高，薪资和业务比较好的岗位需要研究生学历；如果拿本科生身份走，国家电网等央国企平台更需要全力准备。",
  freshness: "fresh",
  verification: "2026 年 7 月发布，直接对应建环专业就业市场；属于行业个体观察，权威度中等。",
});

const s6 = source({
  id: "zh-209982",
  title: "建环专业大三学生，毕业在即，考研和找工作该怎么选？",
  author: "加藤菊次郎",
  url: "https://www.zhihu.com/question/2098833590956062380/answer/2099829040593032657",
  date: "2026-10-31",
  votes: 1,
  authority: 3,
  stance: "neutral",
  channel: "知乎回答",
  tag: "国企路径",
  excerpt:
    "建环毕业找工作无非建筑行业土建施工、机电、造价，这些建议别碰；可以考数据中心、运营商、金融银行、互联网、中烟、燃气等垄断型国企，或者直接考公考编。",
  freshness: "fresh",
  verification: "2026 年 10 月发布，岗位清单可核验；「别碰」为主观判断，未作为事实引用。",
});

const s7 = source({
  id: "zh-201180",
  title: "2026 年，24 岁换行再就业，还是考研或考公？求建议？",
  author: "HR 小米",
  url: "https://www.zhihu.com/question/2011718414167712267/answer/2011809718755148573",
  date: "2026-03-02",
  votes: 3,
  authority: 3,
  stance: "support",
  channel: "知乎回答",
  tag: "并行策略",
  excerpt:
    "24 岁因为年轻，无论做任何选择都来得及。考研要看考完后是否能增加就业几率；考公可以，但竞争力大，我个人更倾向于边就业边考公。",
  freshness: "fresh",
  verification: "2026 年 3 月发布，HR 视角；与「保留现金流、并行备考」策略一致。",
});

const s8 = source({
  id: "zh-262748",
  title: "产品经理到底要不要转行 AGI？",
  author: "悦木Ivy",
  url: "https://www.zhihu.com/question/2495153959/answer/26274823409",
  date: "2024-11-08",
  votes: 49,
  authority: 4,
  stance: "support",
  channel: "知乎回答",
  tag: "旧观点复核",
  excerpt:
    "在做了 3 年 AI 产品之后，我的结论是：大模型跑步落地时期存在很多信息差，非常适合「乱入」。市场需求大，但也要看具体岗位。",
  freshness: "review",
  verification:
    "2024 年 11 月发布，距今约 2 年。2026 年复核：AI 产品岗需求仍增长，但「会写 PRD 就能转」的窗口已关闭，企业更要求可交付案例。原结论「适合乱入」需降权。",
});

const s9 = source({
  id: "zh-202014",
  title: "AI 大模型相关岗位春招如春笋般冒出，作为普通人值得转吗？",
  author: "长得像土豆一样的",
  url: "https://www.zhihu.com/question/2017237986337580959/answer/2020140474913042600",
  date: "2026-03-25",
  votes: 28,
  authority: 4,
  stance: "neutral",
  channel: "知乎回答",
  tag: "薪资溢价",
  excerpt:
    "AI 岗位的薪资确实比同级别传统岗位高 10%—50%，但也更卷。春招里一个 AI 产品经理岗位，有经验的求职者能达到 3 倍供给。",
  freshness: "fresh",
  verification: "2026 年 3 月发布，与 2026 春招岗位数据一致；薪资区间作为参考，不作为承诺。",
});

const s10 = source({
  id: "zh-201026",
  title: "人人都在转 AI，AI 应用开发工程师，真的是最后退路吗？",
  author: "月伴飞鱼",
  url: "https://zhuanlan.zhihu.com/p/2010268447184008095",
  date: "2026-02-26",
  votes: 17,
  authority: 3,
  stance: "support",
  channel: "知乎文章",
  tag: "应用层机会",
  excerpt:
    "如果你有多年后端、架构与软件交付经验，把 AI 应用工程作为 35 岁后的新起点，是一条现实路径；真正稀缺的是能把模型接进业务的人。",
  freshness: "fresh",
  verification: "2026 年 2 月发布；观点针对有工程经验者，本案已做人群适配修正。",
});

const s11 = source({
  id: "zh-201250",
  title: "2026 职场生存指南：给年轻人的五条破局建议",
  author: "风铃",
  url: "https://zhuanlan.zhihu.com/p/2012505003043071436",
  date: "2026-03-04",
  votes: 1,
  authority: 3,
  stance: "neutral",
  channel: "知乎文章",
  tag: "实习杠杆",
  excerpt:
    "有 3 份以上实习经历的毕业生，Offer 获取率 52.8%，远高于无实习经历者的 18.1%。精准内推是最高效的求职路径，简历必须为每个岗位量身定制。",
  freshness: "fresh",
  verification: "2026 年 3 月发布；引用数据未标注原始报告，按「待核验」降权，仅作方向参考。",
});

const s12 = source({
  id: "zh-211245",
  title: "毕业一年内想转行，简历上这四处得改对",
  author: "会写文案的老张",
  url: "https://zhuanlan.zhihu.com/p/2112459970688110816",
  date: "2026-12-05",
  votes: 1,
  authority: 3,
  stance: "support",
  channel: "知乎文章",
  tag: "简历身份",
  excerpt:
    "转行投简历，很多人卡在同一个地方：拿哪个身份去投。毕业两年之内很多公司还按应届生算，实习转正那条路也没关；社招初级岗照样能投。",
  freshness: "fresh",
  verification: "2026 年 12 月发布，时效性最高；属于招聘实操观察。",
});

const s13 = source({
  id: "zh-211156",
  title: "大学毕业不到一年，想转行，简历怎么写？",
  author: "阿May",
  url: "https://www.zhihu.com/question/272146219/answer/2111563630550464406",
  date: "2026-12-02",
  votes: 0,
  authority: 3,
  stance: "support",
  channel: "知乎回答",
  tag: "能力翻译",
  excerpt:
    "他们卡住的第一个念头，通常是「我没有相关经验」。其实不是没有，是没翻译。把每天干的事列出来，再翻译成目标岗位的语言。",
  freshness: "fresh",
  verification: "2026 年 12 月发布，招聘官视角；方法可直接用于材料工坊。",
});

const s14 = source({
  id: "zh-210920",
  title: "没有工作经验的应届生怎样写好简历？",
  author: "Zsquirrel",
  url: "https://www.zhihu.com/question/2013571528776770882/answer/2109206264924448288",
  date: "2026-11-26",
  votes: 0,
  authority: 3,
  stance: "support",
  channel: "知乎回答",
  tag: "STAR 法则",
  excerpt:
    "STAR 法则重点落在结果和数据上。没有数据就学会估算规模：服务了多少人、覆盖多少用户、效率提升多少；用「主导」「搭建」「策划」替代「负责」「参与」。",
  freshness: "fresh",
  verification: "2026 年 11 月发布；与主流简历方法论一致。",
});

const s15 = source({
  id: "zh-206514",
  title: "AI 产品运营，还值得入行吗？",
  author: "明野谈电商",
  url: "https://zhuanlan.zhihu.com/p/2065144475807175866",
  date: "2026-07-27",
  votes: 5,
  authority: 3,
  stance: "support",
  channel: "知乎文章",
  tag: "AI 运营",
  excerpt:
    "很多公司正在把传统运营升级为 AI 运营，岗位需求比想象中更大。关键不是会用哪个工具，而是能把 AI 接进内容、客服、转化和知识库的具体流程。",
  freshness: "fresh",
  verification: "2026 年 7 月发布，与招聘平台岗位关键词变化一致。",
});

const s16 = source({
  id: "zh-204254",
  title: "2026 人工智能行业全景拆解，产业链到底怎么分？哪些就业机会真的值得进？",
  author: "中国电信天翼云",
  url: "https://zhuanlan.zhihu.com/p/2042543405599831861",
  date: "2026-05-26",
  votes: 1,
  authority: 4,
  stance: "neutral",
  channel: "知乎文章",
  tag: "产业链分层",
  excerpt:
    "不同背景的人入行建议不同：分数够高、能上头部 985 的可以走基础层；普通一本二本不建议直接扎进模型层，应用层和行业侧更现实。",
  freshness: "fresh",
  verification: "2026 年 5 月发布，机构号；产业链分层判断与岗位供给结构一致。",
});

const s17 = source({
  id: "zh-207227",
  title: "AI 时代 36 岁 B 端 PM 职业发展",
  author: "波澜不惊",
  url: "https://zhuanlan.zhihu.com/p/2072273066659526288",
  date: "2026-08-16",
  votes: 1,
  authority: 3,
  stance: "oppose",
  channel: "知乎文章",
  tag: "PM 风险",
  excerpt:
    "执行型工作的价值正在归零。AI 对 PM 岗位的暴露度将从 2025 年的 57% 上升到 2028 年的 72%，自动化风险从 26% 上升至 36%。",
  freshness: "fresh",
  verification: "2026 年 8 月发布；引用预测数据未标注来源，按「趋势判断」使用，不作为精确数字引用。",
});

const s18 = source({
  id: "zh-202605",
  title: "2026 年 AI 就业市场趋势分析",
  author: "蕤葳",
  url: "https://zhuanlan.zhihu.com/p/2026052673846223998",
  date: "2026-04-10",
  votes: 0,
  authority: 3,
  stance: "support",
  channel: "知乎文章",
  tag: "AI 岗位分层",
  excerpt:
    "懂用户需求、懂业务流程、懂一点模型边界，能把 AI 能力做成产品，这个岗位在 2026 年很热。企业不缺「想做 AI」，缺的是「知道怎么做成」。",
  freshness: "fresh",
  verification: "2026 年 4 月发布；行业观察，未标注数据来源，按观点而非事实使用。",
});

const s19 = source({
  id: "zh-205889",
  title: "2026 行业景气度完整红黑榜：朝阳、平稳、衰退行业清晰盘点，择业转行必看",
  author: "通俗易懂学IT",
  url: "https://zhuanlan.zhihu.com/p/2058894965368005442",
  date: "2026-07-10",
  votes: 7,
  authority: 3,
  stance: "neutral",
  channel: "知乎文章",
  tag: "行业周期",
  excerpt:
    "普通互联网、传统运营、基础文职已经进入存量博弈：岗位存量、裁员常态化、新人溢价消失。不是行业不行了，是普通人的红利结束了。",
  freshness: "fresh",
  verification: "2026 年 7 月发布；行业观察类内容，结论与岗位数据方向一致，具体断言未逐条核验。",
});

export const cases: DecisionCase[] = [
  {
    id: "construction-24",
    code: "ZX-2026-0117",
    question: "24 岁，建环专业，施工岗两年。该脱产考研、考公，还是转技术岗？",
    persona: "二本 · 建环 · 24 岁 · 二线城市 · 家庭现金流一般",
    constraints: [
      "最多可承受 6 个月无收入",
      "不接受长期异地",
      "希望 12 个月内看到结果",
      "没有编程基础，但能持续学习",
    ],
    readTime: "12 分钟",
    updatedAt: "2026-12-07",
    tags: ["转行", "考研", "考公", "建环", "技术岗"],
    sources: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s16, s18],
    options: [
      {
        id: "ai-delivery",
        name: "AI 应用交付岗",
        short: "AI 应用交付",
        thesis:
          "用 12 个月把「工地经验」翻译成「行业理解 + 交付能力」，先进入 AI 应用层，而不是模型层。",
        score: { salary: 4, growth: 5, barrier: 3, stability: 4, transfer: 5, timeCost: 5 },
        total: 86,
        verdict: "chosen",
        reasons: [
          "你的两年施工经验不是沉没成本，而是 AI 落地最缺的「行业现场知识」。应用层岗位要的正是能把模型接进真实流程的人。",
          "12 个月可验证：3 个月补工具与交付方法，6 个月做出可演示的行业方案，12 个月完成一次内部转岗或跳槽。失败也能退回原行业。",
          "薪资溢价存在但不高：2026 年春招 AI 岗位普遍比同级别传统岗位高 10%—50%，足够覆盖转型成本，又不至于被「高薪神话」绑架。",
        ],
        rebuttals: [
          {
            claim: "没有计算机背景，凭什么转技术岗？",
            response:
              "应用交付不是算法研究。企业缺的是懂业务流程、能梳理需求、能做部署与客户沟通的人；建环的现场协调、图纸沟通、甲方对接，恰好可以迁移。",
            sourceIds: ["zh-201026", "zh-204254"],
          },
          {
            claim: "AI 岗位不是更卷吗？",
            response:
              "是更卷，但卷的是「有经验者」。2026 年春招一个 AI 产品岗能收到 3 倍供给，所以不能裸辞硬闯；正确姿势是带着现岗位的行业项目转，而不是从零开始海投。",
            sourceIds: ["zh-202014"],
          },
        ],
      },
      {
        id: "postgrad",
        name: "脱产考研，跨考计算机 / 暖通",
        short: "脱产考研",
        thesis: "用学历换门槛，三年后再进入就业市场。",
        score: { salary: 4, growth: 4, barrier: 2, stability: 3, transfer: 3, timeCost: 1 },
        total: 61,
        verdict: "rejected",
        reasons: [
          "时间成本被低估：备考 1 年 + 读研 3 年，2029 年毕业时仍要与同届硕士竞争，且目标岗位未必硬卡硕士。",
          "跨考计算机的失败率与复试歧视是真实风险；如果考暖通本专业，学历提升的边际收益又不足以抵消三年机会成本。",
          "你的约束是「12 个月内看到结果、最多 6 个月无收入」，脱产考研直接违反这两条硬约束。",
        ],
        rebuttals: [
          {
            claim: "有人靠考研彻底换了赛道。",
            response:
              "幸存者偏差。考研换赛道成立的前提是：目标岗位硬卡硕士、你能接受三年机会成本、家庭现金流稳定。三条你只满足一条。",
            sourceIds: ["zh-199267", "zh-206336"],
          },
          {
            claim: "本科学历在建环行业不够用。",
            response:
              "这句话对「留在建环」成立，对「转到 AI 应用层」不成立。应用交付岗看的是项目与行业理解，不是科班血统。",
            sourceIds: ["zh-206336", "zh-201026"],
          },
        ],
      },
      {
        id: "civil-service",
        name: "脱产考公 / 考编",
        short: "脱产考公",
        thesis: "用一年时间换一份稳定，接受低薪与长服务期。",
        score: { salary: 2, growth: 2, barrier: 2, stability: 5, transfer: 2, timeCost: 3 },
        total: 58,
        verdict: "rejected",
        reasons: [
          "2026 年国考报录比 98:1，热门岗位 135 分起步，最热岗位 6225:1；脱产备考的期望收益远低于「边工作边考」。",
          "三不限岗位往往附带五年服务期与低薪，和你「12 个月内看到结果」的目标冲突。",
          "考公不是不能做，而是不该作为唯一仓位。正确做法是保留 10%—20% 的精力，等有匹配岗位再下场。",
        ],
        rebuttals: [
          {
            claim: "稳定压倒一切，考上就值了。",
            response:
              "稳定有价格。用一年脱产 + 五年服务期换月薪三千五的岗位，对没有家庭托底的 24 岁来说，风险不是「考不上」，而是「考上后走不了」。",
            sourceIds: ["zh-201184", "zh-204124"],
          },
          {
            claim: "边工作边考根本考不上。",
            response:
              "这是把「投入时间」误当成「投入质量」。HR 视角的建议是边就业边考，先保住现金流，再用晚上和周末做高频真题，而不是用战术勤奋掩盖战略逃避。",
            sourceIds: ["zh-201180"],
          },
        ],
      },
    ],
    verdict: {
      title: "转 AI 应用交付 / 解决方案岗，12 个月内完成第一次跳板。",
      oneLiner:
        "不脱产考研，不脱产考公。先用 90 天做出一个能讲清楚的行业 AI 方案，再用它换一次内部转岗或跳槽。",
      confidence: 84,
      rationale: [
        {
          title: "你的优势在「现场」，不在「分数」",
          body:
            "建环的施工协调、图纸会审、甲方沟通，是 AI 应用落地时的真实摩擦点。把这两年经历翻译成「需求梳理、流程改造、跨团队交付」，比补一张文凭更快形成差异化。",
          sourceIds: ["zh-201026", "zh-211156"],
        },
        {
          title: "12 个月是这条路径的硬约束，也正好是它的优势",
          body:
            "应用层岗位的入门周期普遍在 3—12 个月，且允许「边做边学」。你可以用现岗位做试点，不需要先辞职；这直接满足你「最多 6 个月无收入」的底线。",
          sourceIds: ["zh-202014", "zh-201180"],
        },
        {
          title: "考公和考研都不是错，只是不该现在 all in",
          body:
            "两者都需要长周期投入，且回报高度依赖岗位匹配与家庭托底。把它们降级为「并行小仓位」，你保住了选择权，也保住了现金流。",
          sourceIds: ["zh-204124", "zh-201184"],
        },
      ],
      steelman:
        "反方最强的意见是：既然建环本科在建环行业没有议价权，为什么不趁 24 岁一次性把学历补上？三年后你至少多一张硕士门票，而 AI 应用层的窗口可能已经关闭。",
      response:
        "这个意见成立的前提是「硕士门票能直接兑换目标岗位」。但你的目标不是留在建环，而是进入 AI 应用层；这条路径更看项目与交付，而不是学历。更重要的是，三年后的 AI 应用层不会消失，只会更要求「有行业懂业务的人」。先积累一年可验证的项目，再决定要不要补学历，才是可逆的。",
      flipTriggers: [
        "拿到 985 计算机 / 软件工程硕士录取，且家庭可覆盖三年现金流——此时考研的期权价值上升。",
        "目标城市出现报录比低于 30:1、且与你专业高度匹配的岗位——此时考公从「彩票」变成「可计算的投资」。",
        "连续 6 个月无法在现岗位获得 AI 相关项目——说明内部转岗路径不通，应改为「带项目跳槽」而非继续等待。",
      ],
    },
    timeline: [
      {
        window: "第 1—30 天",
        title: "把经历翻译成岗位语言",
        detail:
          "拆 3 个施工项目，按「问题—动作—结果」重写；补齐 Python 基础与 2 个 AI 工具链（RAG、工作流编排）；约 5 位目标岗位从业者做信息访谈。",
        gate: "产出一份 1 页《行业 AI 落地机会清单》，能讲清 3 个真实痛点。",
      },
      {
        window: "第 31—90 天",
        title: "做一个能被演示的行业方案",
        detail:
          "选一个建环 / 工程场景（如工期风险问答、验收资料核对），用现成模型搭一个可运行 Demo；在现公司争取一次内部试用，拿到真实反馈。",
        gate: "Demo 能跑通，且有 1 个真实用户愿意写 100 字评价。",
      },
      {
        window: "第 91—180 天",
        title: "完成一次内部转岗或外部面试",
        detail:
          "优先内部转岗（数字化、信息化、AI 应用）；同步投递 20 家 AI 应用 / 行业解决方案公司，用项目而非简历开场。",
        gate: "拿到至少 3 个面试，1 个进入终面。",
      },
      {
        window: "第 181—365 天",
        title: "用结果决定是否加仓学历",
        detail:
          "如果已转入 AI 应用岗，放弃脱产考研；如果连续失败且岗位明确卡硕士，再启动在职研究生或申请制硕士。",
        gate: "年度复盘：薪资、成长、可迁移性三项至少两项正向。",
      },
    ],
  },
  {
    id: "pm-30",
    code: "ZX-2026-0203",
    question: "30 岁传统产品经理，做了 5 年执行。要不要裸辞 all in AI 产品？",
    persona: "一本 · 5 年 B 端产品 · 一线城市 · 房贷 8k / 月",
    constraints: ["房贷每月 8k", "最多 4 个月现金储备", "不想离开一线城市", "有 B 端行业经验"],
    readTime: "10 分钟",
    updatedAt: "2026-12-07",
    tags: ["产品经理", "裸辞", "AI 产品", "30 岁"],
    sources: [s8, s9, s10, s15, s17, s18, s11, s12],
    options: [
      {
        id: "internal-ai",
        name: "不裸辞，在现公司做 AI 提效项目后跳槽",
        short: "带项目跳槽",
        thesis: "用现公司的业务场景做出可量化案例，再带着案例跳到 AI 应用公司。",
        score: { salary: 4, growth: 5, barrier: 4, stability: 4, transfer: 5, timeCost: 4 },
        total: 88,
        verdict: "chosen",
        reasons: [
          "你有房贷和 4 个月现金储备，裸辞会把「职业选择」变成「现金流危机」，谈判力反而下降。",
          "AI 产品岗 2026 年更看可交付案例，而不是「我学过提示词」。现公司的业务场景是免费试验田。",
          "执行型 PM 的暴露度在上升（57%→72%），但你的 B 端行业经验是护城河；关键是把「执行」升级为「定义问题」。",
        ],
        rebuttals: [
          {
            claim: "不裸辞就没时间做 AI 项目。",
            response:
              "你不需要 8 小时，你需要一个真实业务问题。每周 10 小时，连续 12 周，足够把一条流程做成可演示的 AI 工作流；裸辞后的 4 个月反而会被焦虑吃掉。",
            sourceIds: ["zh-201026", "zh-206514"],
          },
        ],
      },
      {
        id: "quit-ai",
        name: "裸辞 6 个月，全职转 AI 产品",
        short: "裸辞转行",
        thesis: "用全部时间换一次彻底转身。",
        score: { salary: 3, growth: 4, barrier: 3, stability: 2, transfer: 4, timeCost: 2 },
        total: 55,
        verdict: "rejected",
        reasons: [
          "4 个月现金储备低于一线城市家庭的安全线，任何一次面试失败都会迫使你降薪接单。",
          "AI 产品岗供给在增加，空窗期会被 HR 当成风险信号；你失去的不是时间，是议价权。",
          "「全职学习」缺乏真实反馈，做出来的项目很容易是自嗨演示，面试一追问就露馅。",
        ],
        rebuttals: [
          {
            claim: "破釜沉舟才能逼自己转型。",
            response:
              "破釜沉舟适合没有家庭杠杆的人。你有房贷，正确策略是「保留底仓、逐步加仓」，而不是把全部筹码推上桌。",
            sourceIds: ["zh-202014"],
          },
        ],
      },
      {
        id: "stay",
        name: "留在原岗，等公司转型",
        short: "原地等待",
        thesis: "不动，等组织给出 AI 机会。",
        score: { salary: 2, growth: 2, barrier: 3, stability: 4, transfer: 3, timeCost: 3 },
        total: 48,
        verdict: "rejected",
        reasons: [
          "执行型 PM 的岗位暴露度持续上升，等待不会自动产生新能力。",
          "组织转型的红利只留给已经准备好的人；你没有案例，机会来了也接不住。",
        ],
        rebuttals: [
          {
            claim: "公司已经在做 AI，跟着走就行。",
            response:
              "公司做 AI 不等于你有 AI 作品。判断标准很简单：半年后你的简历上能不能多出一条可量化的 AI 项目。不能，就是在原地消耗。",
            sourceIds: ["zh-207227"],
          },
        ],
      },
    ],
    verdict: {
      title: "不裸辞。用 12 周在现公司做出一个 AI 提效案例，再带着它跳槽。",
      oneLiner:
        "把「转行」拆成「内部试点 → 可量化案例 → 外部跳槽」三步。你的房贷不是障碍，而是必须保留底仓的理由。",
      confidence: 87,
      rationale: [
        {
          title: "先保住议价权，再谈转型",
          body:
            "裸辞会让你的下份薪资谈判从「我能带来什么」变成「我多久没工作了」。4 个月现金储备不足以覆盖一线城市的家庭风险。",
          sourceIds: ["zh-202014"],
        },
        {
          title: "AI 产品岗要的是案例，不是课程证书",
          body:
            "2026 年企业更看重「能不能把模型接进业务流程」。你手上的 B 端流程就是最好的试验田，做出来的指标比任何证书都硬。",
          sourceIds: ["zh-201026", "zh-206514"],
        },
        {
          title: "执行型 PM 必须完成一次能力跃迁",
          body:
            "写文档、追进度、做竞品追踪的暴露度在上升。你要把工作重心转向「定义问题、设计指标、推动落地」，这才是 AI 产品岗的核心。",
          sourceIds: ["zh-207227"],
        },
      ],
      steelman:
        "反方会说：你已经在传统 PM 岗位待了 5 年，思维定型，不裸辞根本转不过去；而且 AI 窗口期只有一两年，晚上学习就是自我安慰。",
      response:
        "窗口期不是「谁先辞职谁赢」，而是「谁先拿出可验证的案例谁赢」。5 年 B 端经验不是包袱，而是你定义问题的素材。真正需要断掉的是「用忙碌代替作品」的习惯，不是收入来源。",
      flipTriggers: [
        "现金储备超过 12 个月，且已有一个可演示的 AI 产品——此时裸辞的期权价值上升。",
        "现公司明确没有 AI 项目，且内部转岗通道关闭——应改为「在职看机会」，而不是继续等待。",
        "连续 3 个月无法每周投入 10 小时——说明问题不是时间，而是意愿，应重新评估目标。",
      ],
    },
    timeline: [
      {
        window: "第 1—2 周",
        title: "选一个可量化的流程",
        detail: "在现公司找一个高频、重复、可衡量的流程（如客户需求整理、竞品监控），定义基线指标。",
        gate: "写出一页问题定义：现状、损耗、目标指标。",
      },
      {
        window: "第 3—8 周",
        title: "做出可运行的 AI 工作流",
        detail: "用现成模型 + 知识库搭一个最小可用版本，让 3 位同事真实使用，记录节省的时间与错误率。",
        gate: "有 3 个真实用户、1 组前后对比数据。",
      },
      {
        window: "第 9—12 周",
        title: "把案例写成面试作品",
        detail: "整理成 8 页以内的案例：问题、方案、取舍、指标、复盘；同步更新简历与作品集。",
        gate: "能在 5 分钟内讲完，且经得起 3 个追问。",
      },
      {
        window: "第 13 周起",
        title: "带着案例跳槽",
        detail: "优先投 AI 应用公司、行业解决方案公司；用案例开场，而不是用「我正在学习」开场。",
        gate: "拿到 3 个面试，1 个 offer。",
      },
    ],
  },
  {
    id: "humanities-26",
    code: "ZX-2026-0311",
    question: "26 岁文科硕士，深圳运营 2 年。回二线考编，还是留下做 AI 增长？",
    persona: "文科硕士 · 深圳 · 2 年内容运营 · 家乡有房",
    constraints: ["父母希望回老家", "可接受降薪 20%", "不想放弃内容能力", "考编只能报不限专业"],
    readTime: "9 分钟",
    updatedAt: "2026-12-07",
    tags: ["文科", "考编", "AI 运营", "深圳", "二线"],
    sources: [s1, s7, s15, s18, s19, s12, s13, s11],
    options: [
      {
        id: "ai-growth",
        name: "留在深圳，转 AI 增长 / 内容运营",
        short: "AI 增长",
        thesis: "把内容能力升级为「内容 + 数据 + AI 工作流」，在一线城市完成一次岗位升级。",
        score: { salary: 4, growth: 5, barrier: 4, stability: 3, transfer: 5, timeCost: 4 },
        total: 82,
        verdict: "chosen",
        reasons: [
          "AI 运营是 2026 年少数「传统经验可迁移」的岗位：内容判断、用户洞察、转化设计仍然稀缺。",
          "深圳的 AI 应用公司密度高，允许你「在职转型」，不需要先辞职。",
          "你的文科背景不是短板，而是差异化：AI 能生成内容，但定义「什么值得被说」的人仍然稀缺。",
        ],
        rebuttals: [
          {
            claim: "回二线考编更稳。",
            response:
              "稳的前提是考得上。2026 年国考报录比 98:1，不限专业岗位竞争更激烈；把两年内容经验丢掉，去和应届生拼分数，是典型的用短板换赛道。",
            sourceIds: ["zh-204124"],
          },
        ],
      },
      {
        id: "exam",
        name: "回二线，脱产考编",
        short: "回二线考编",
        thesis: "用稳定换掉一线的不确定性。",
        score: { salary: 2, growth: 2, barrier: 2, stability: 5, transfer: 2, timeCost: 2 },
        total: 52,
        verdict: "reserve",
        reasons: [
          "不是不能考，而是不该脱产 all in：不限专业岗位的竞争比更高，两年内容经验在考编体系里几乎不复用。",
          "如果家庭能提供托底、且你明确接受低薪与稳定，可以作为并行选项，但不建议作为唯一方向。",
        ],
        rebuttals: [
          {
            claim: "父母希望我稳定。",
            response:
              "稳定是家庭共同目标，不是职业方案。先算清楚：回家考编的机会成本是两年内容积累 + 一线薪资差；如果家庭能覆盖这段成本，再谈稳定。",
            sourceIds: ["zh-201180"],
          },
        ],
      },
      {
        id: "content",
        name: "留在深圳，继续做传统内容运营",
        short: "原地内容",
        thesis: "不转，靠资历涨薪。",
        score: { salary: 2, growth: 2, barrier: 3, stability: 3, transfer: 4, timeCost: 3 },
        total: 47,
        verdict: "rejected",
        reasons: [
          "传统内容岗位的溢价在收缩，AI 正在替代基础生成与剪辑。",
          "不升级工作流，两年经验会变成「两年重复」，而不是「两年资历」。",
        ],
        rebuttals: [
          {
            claim: "内容能力是通用的，不必追 AI。",
            response:
              "通用不等于稀缺。真正稀缺的是「能用 AI 把内容变成增长」的人；只做内容，竞争力会被工具抹平。",
            sourceIds: ["zh-206514"],
          },
        ],
      },
    ],
    verdict: {
      title: "留在深圳，用 6 个月转成「AI 增长运营」，考编只做并行备选。",
      oneLiner:
        "不要用两年内容经验去换一张不限专业的考编彩票。先把内容能力升级成可量化的增长能力，再决定要不要回去。",
      confidence: 79,
      rationale: [
        {
          title: "你的经验在 AI 运营岗位上是复用的",
          body:
            "选题判断、用户洞察、转化设计不会因为 AI 消失，反而会因为生成成本下降而更值钱。你需要补的是数据与工作流。",
          sourceIds: ["zh-206514", "zh-202605"],
        },
        {
          title: "考编的机会成本被低估",
          body:
            "不限专业岗位竞争更激烈，脱产一年意味着放弃两年积累的复利。并行备考可以保留选择权，但不要把全部筹码推上桌。",
          sourceIds: ["zh-204124", "zh-201180"],
        },
        {
          title: "深圳提供「在职转型」的土壤",
          body:
            "AI 应用公司密集，允许你用项目说话。先在公司内部做 AI 内容工作流，再带着数据跳槽，比回二线重新开始更可逆。",
          sourceIds: ["zh-202014"],
        },
      ],
      steelman:
        "反方会说：深圳的 AI 岗位更偏爱技术背景，文科硕士做运营天花板很低；回二线至少有房、有家庭支持，稳定本身就是收益。",
      response:
        "稳定是真实收益，但它的价格是「放弃两年复利」。你不需要在「深圳」和「稳定」之间二选一，可以先在深圳把内容能力升级成增长能力；如果 12 个月后仍看不到回报，再回二线，那时你带回去的是作品和数据，而不是空白。",
      flipTriggers: [
        "家乡出现与你专业高度匹配、报录比低于 30:1 的岗位——考编从彩票变成投资。",
        "连续 6 个月无法接触 AI 项目——说明公司没有转型土壤，应优先换公司而非换城市。",
        "家庭出现需要就近照顾的硬约束——此时城市选择优先于职业选择。",
      ],
    },
    timeline: [
      {
        window: "第 1 个月",
        title: "盘点可迁移能力",
        detail: "把两年内容工作拆成选题、生产、分发、转化四段，找出可量化的指标与 AI 可介入的环节。",
        gate: "产出一张「内容工作流 × AI 介入点」地图。",
      },
      {
        window: "第 2—4 个月",
        title: "做出一个增长案例",
        detail: "用 AI 重做一条内容生产线，记录产能、成本、转化变化；在公司内争取一次真实投放。",
        gate: "至少一个指标提升 20%，且有数据留痕。",
      },
      {
        window: "第 5—6 个月",
        title: "完成岗位切换",
        detail: "优先内部转岗 AI 运营 / 增长；同步投递 10 家 AI 应用公司，用案例开场。",
        gate: "拿到 2 个面试，1 个 offer。",
      },
    ],
  },
];

export const getCase = (id: string | undefined) => cases.find((c) => c.id === id) ?? cases[0];
