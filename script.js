/* =========================================================
   杨勤 · 个人主页  |  script.js
   功能：1. 中英文文案字典  2. 语言切换  3. hash 路由（多页面）
        4. 移动端菜单  5. 滚动渐显
   ========================================================= */

/* ---------- 1. 文案字典 ---------- */
const I18N = {
  zh: {
    "nav.home": "首页",
    "nav.about": "关于",
    "nav.papers": "论文",
    "nav.projects": "项目",
    "nav.gallery": "影像",
    "nav.contact": "联系",

    /* 首页 */
    "home.kicker": "个人主页",
    "home.role": "上海交通大学外国语学院 · 2025 级英语专业本科生",
    "home.bio": "我是上海交通大学外国语学院 2025 级英语专业学生，对语言学习、跨文化交流、数字人文与语言智能等方向感兴趣。我希望在扎实掌握英语语言知识的基础上，探索语言与技术、人文与计算方法的交叉领域，培养跨学科研究能力。",
    "tag.1": "语言学习",
    "tag.2": "跨文化交流",
    "tag.3": "数字人文",
    "tag.4": "语言智能",
    "home.cta1": "了解我的经历",
    "home.cta2": "论文与项目",

    "card.label": "个人档案 / Profile",
    "card.school": "学校",
    "card.schoolVal": "上海交通大学外国语学院",
    "card.major": "专业",
    "card.majorVal": "英语（本科）",
    "card.year": "年级",
    "card.yearVal": "2025 级",
    "card.city": "所在地",
    "card.cityVal": "中国 · 上海",

    "home.focusTitle": "研究方向与兴趣",
    "home.focusSub": "四条彼此交汇的线索，构成我目前的学习版图。",
    "f1.t": "语言学习",
    "f1.d": "关注第二语言习得的过程与机制，尤其是词汇、语音与写作能力如何在输入与输出中逐步形成。",
    "f2.t": "跨文化交流",
    "f2.d": "关注不同文化语境下的语用差异、礼貌策略与身份表达，思考语言如何在交流中被重新塑造。",
    "f3.t": "数字人文",
    "f3.d": "尝试用计算的方法处理文学与语言文本，让远读、词频与关系网络成为细读之外的另一种视角。",
    "f4.t": "语言智能",
    "f4.d": "关注自然语言处理技术与语言教育的结合，思考模型能力如何转化为真实的学习支持。",

    "home.exploreTitle": "继续浏览",
    "ex.papers.t": "论文与写作",
    "ex.papers.d": "课程论文、读书报告与翻译实践。",
    "ex.projects.t": "项目",
    "ex.projects.d": "语料库、术语表与跨文化访谈。",
    "ex.gallery.t": "影像与活动",
    "ex.gallery.d": "校园、城市与正在经历的事。",

    /* 关于 */
    "about.kicker": "关于",
    "about.title": "在语言与计算之间",
    "about.lead": "我是一名英语专业本科生，正在学习如何把语言学的细致观察，与计算方法的规模化视野放在同一张桌子上。",
    "about.eduTitle": "教育经历",
    "about.edu1.time": "2025 — 至今",
    "about.edu1.title": "上海交通大学 · 外国语学院",
    "about.edu1.meta": "英语专业 · 本科在读",
    "about.edu1.desc": "系统学习英语语言与文学的基础课程，同时开始接触语料库、文本分析与数字人文的研究方法。",
    "about.courseTitle": "课程方向",
    "about.c1": "英语语言基础",
    "about.c2": "英美文学",
    "about.c3": "语言学导论",
    "about.c4": "跨文化交际",
    "about.c5": "笔译基础",
    "about.c6": "学术写作",
    "about.skillTitle": "语言与工具",
    "about.s1n": "汉语",
    "about.s1d": "母语",
    "about.s2n": "英语",
    "about.s2d": "专业在读",
    "about.s3n": "语料库与文本分析",
    "about.s3d": "探索中",
    "about.s4n": "Python 基础",
    "about.s4d": "学习中",
    "about.quote": "“先把语言读厚，再用方法把它读薄。”",

    /* 论文 */
    "papers.kicker": "论文与写作",
    "papers.title": "写下来的思考",
    "papers.lead": "课程论文、读书报告与翻译实践。它们大多还很稚嫩，但记录了我在学术写作上的每一次尝试。",
    "papers.note": "以下条目为示例内容，请替换为你的真实论文信息。",
    "papers.read": "阅读全文 →",
    "papers.t1type": "课程论文",
    "papers.t1": "从礼貌原则看中英商务邮件中的请求策略",
    "papers.t1meta": "语用学 · 课程论文 · 独立完成",
    "papers.t1desc": "以 60 封中英文商务邮件为语料，比较直接请求与间接请求的分布差异，并讨论面子理论在跨文化商务沟通中的解释力。",
    "papers.t2type": "读书报告",
    "papers.t2": "数字人文视角下的《红楼梦》人物关系网络",
    "papers.t2meta": "数字人文导论 · 读书报告 · 小组作业",
    "papers.t2desc": "尝试用共现频次构建主要人物的关系网络，比较计算结果与既有红学研究的重合与偏差。",
    "papers.t3type": "翻译实践",
    "papers.t3": "校园导览手册中译英（节选）",
    "papers.t3meta": "笔译基础 · 翻译实践 · 独立完成",
    "papers.t3desc": "处理机构名称、历史沿革与方位描述三类难点，并附译后反思与术语表。",
    "papers.t4type": "课程论文",
    "papers.t4": "《了不起的盖茨比》中的叙事距离与人物塑造",
    "papers.t4meta": "英美文学 · 课程论文 · 独立完成",
    "papers.t4desc": "从叙述者尼克的位置出发，分析叙事距离如何影响读者对盖茨比的理解与同情。",

    /* 项目 */
    "projects.kicker": "项目",
    "projects.title": "把手弄脏的练习",
    "projects.lead": "从语料整理到术语对照，这些项目让我第一次体会到：语言研究也可以是一件需要动手搭建的事。",
    "projects.note": "以下条目为示例内容，请替换为你的真实项目。",
    "projects.s1status": "进行中",
    "projects.s1": "英语学习者语料库检索小工具",
    "projects.s1desc": "整理课程作文语料，建立标注方案，并写一个可以按词频、搭配与错误类型检索的小脚本，用来观察中国英语学习者的高频偏误。",
    "projects.s2status": "持续更新",
    "projects.s2": "语言学术语中英对照表",
    "projects.s2desc": "收录音系、句法、语义与语用四个方向的常用术语，附英文释义与典型例句，作为自己读文献时的随手笔记。",
    "projects.s3status": "筹备中",
    "projects.s3": "校园跨文化访谈计划",
    "projects.s3desc": "邀请校内的国际学生聊一聊他们的语言生活：用哪种语言思考、在什么场合切换、什么时候会觉得“说不清楚”。",

    /* 影像 */
    "gallery.kicker": "影像与活动",
    "gallery.title": "镜头里的日常",
    "gallery.lead": "喜欢的不是拍照本身，而是按下快门那一刻，忽然认真看了一眼平时路过的东西。",
    "gallery.note": "图片位置为占位块，替换为你的照片即可（把图片放进 assets 文件夹，改用 <img> 标签）。",
    "gallery.p1": "校园 · 清晨",
    "gallery.p2": "图书馆 · 靠窗的座位",
    "gallery.p3": "城市 · 傍晚",
    "gallery.p4": "街角 · 光影",
    "gallery.p5": "书桌 · 摊开的笔记",
    "gallery.p6": "旅途 · 站台",
    "gallery.actTitle": "活动经历",
    "gallery.actSub": "示例条目，替换为你的真实经历。",
    "gallery.a1": "入学 · 外国语学院",
    "gallery.a1d": "开始英语专业本科阶段的学习。",
    "gallery.a2": "校园英语角",
    "gallery.a2d": "参与每周的口语交流活动，负责一次话题主持。",
    "gallery.a3": "志愿服务",
    "gallery.a3d": "参与校内活动的接待与引导工作。",

    /* 联系 */
    "contact.kicker": "联系",
    "contact.title": "欢迎写信给我",
    "contact.lead": "如果你也在关注语言学习、数字人文或语言智能，欢迎交流想法，或者只是聊聊最近在读的书。",
    "contact.note": "以下联系方式为占位信息，请替换为你的真实邮箱与账号。",
    "contact.emailLabel": "邮箱 · Email",
    "contact.githubLabel": "代码 · GitHub",
    "contact.socialLabel": "社交 · 豆瓣",
    "contact.socialVal": "待补充",
    "contact.wechatLabel": "微信 · WeChat",
    "contact.wechatVal": "待补充",
    "contact.siteTitle": "关于这个网站",
    "contact.siteText": "这个页面由三个文件组成：index.html 负责内容结构，style.css 负责排版与配色，script.js 负责中英文切换与页面路由。它没有后端、没有数据库，把文件夹拖进浏览器就能打开。",

    "footer.sub": "上海交通大学外国语学院 · 英语专业",
    "footer.top": "回到顶部 ↑"
  },

  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.papers": "Papers",
    "nav.projects": "Projects",
    "nav.gallery": "Gallery",
    "nav.contact": "Contact",

    /* Home */
    "home.kicker": "Personal Site",
    "home.role": "School of Foreign Languages, Shanghai Jiao Tong University · English Major, Class of 2025",
    "home.bio": "I am an English major in the 2025 cohort at the School of Foreign Languages, Shanghai Jiao Tong University. My interests lie in language learning, intercultural communication, digital humanities, and language intelligence. Building on a solid grounding in English language studies, I hope to explore the intersection of language and technology, and of the humanities and computational methods, so as to develop the capacity for interdisciplinary research.",
    "tag.1": "Language Learning",
    "tag.2": "Intercultural Communication",
    "tag.3": "Digital Humanities",
    "tag.4": "Language Intelligence",
    "home.cta1": "My Background",
    "home.cta2": "Papers & Projects",

    "card.label": "Profile / 个人档案",
    "card.school": "School",
    "card.schoolVal": "School of Foreign Languages, SJTU",
    "card.major": "Major",
    "card.majorVal": "English (B.A.)",
    "card.year": "Cohort",
    "card.yearVal": "Class of 2025",
    "card.city": "Location",
    "card.cityVal": "Shanghai, China",

    "home.focusTitle": "Research Interests",
    "home.focusSub": "Four threads that intersect across my current studies.",
    "f1.t": "Language Learning",
    "f1.d": "Second language acquisition as a process: how vocabulary, pronunciation and writing take shape through input and output.",
    "f2.t": "Intercultural Communication",
    "f2.d": "Pragmatic differences, politeness strategies and identity across cultural contexts — and how language is reshaped in use.",
    "f3.t": "Digital Humanities",
    "f3.d": "Computational approaches to literary and linguistic texts, where distant reading and network analysis meet close reading.",
    "f4.t": "Language Intelligence",
    "f4.d": "The meeting point of natural language processing and language education — how model capability becomes real learning support.",

    "home.exploreTitle": "Explore Further",
    "ex.papers.t": "Papers & Writing",
    "ex.papers.d": "Course papers, reading reports and translation practice.",
    "ex.projects.t": "Projects",
    "ex.projects.d": "Corpora, glossaries and intercultural interviews.",
    "ex.gallery.t": "Gallery & Activities",
    "ex.gallery.d": "Campus, city, and things in progress.",

    /* About */
    "about.kicker": "About",
    "about.title": "Between Language and Computation",
    "about.lead": "I am an undergraduate in English studies, learning to place the close attention of linguistics and the wide lens of computational methods on the same desk.",
    "about.eduTitle": "Education",
    "about.edu1.time": "2025 — Present",
    "about.edu1.title": "Shanghai Jiao Tong University · School of Foreign Languages",
    "about.edu1.meta": "English Major · Undergraduate",
    "about.edu1.desc": "Coursework in English language and literature, alongside an early introduction to corpus methods, text analysis and digital humanities.",
    "about.courseTitle": "Coursework",
    "about.c1": "English Language",
    "about.c2": "Anglo-American Literature",
    "about.c3": "Introduction to Linguistics",
    "about.c4": "Intercultural Communication",
    "about.c5": "Translation Practice",
    "about.c6": "Academic Writing",
    "about.skillTitle": "Languages & Tools",
    "about.s1n": "Chinese",
    "about.s1d": "Native",
    "about.s2n": "English",
    "about.s2d": "Major",
    "about.s3n": "Corpus & Text Analysis",
    "about.s3d": "Exploring",
    "about.s4n": "Python Basics",
    "about.s4d": "Learning",
    "about.quote": "“Read the language thick first; then read it thin with method.”",

    /* Papers */
    "papers.kicker": "Papers & Writing",
    "papers.title": "Thinking, Written Down",
    "papers.lead": "Course papers, reading reports and translation practice. Most are still rough, but each one records an attempt at academic writing.",
    "papers.note": "The entries below are samples — replace them with your own papers.",
    "papers.read": "Read more →",
    "papers.t1type": "Course Paper",
    "papers.t1": "Request Strategies in Chinese and English Business Emails: A Politeness Perspective",
    "papers.t1meta": "Pragmatics · Course Paper · Individual",
    "papers.t1desc": "A corpus of 60 business emails comparing the distribution of direct and indirect requests, and discussing the explanatory power of face theory in intercultural business communication.",
    "papers.t2type": "Reading Report",
    "papers.t2": "Character Networks in Dream of the Red Chamber: A Digital Humanities Approach",
    "papers.t2meta": "Intro to Digital Humanities · Reading Report · Group",
    "papers.t2desc": "Building a co-occurrence network of major characters and comparing computational results with established scholarship.",
    "papers.t3type": "Translation",
    "papers.t3": "Campus Guidebook, Chinese to English (Excerpt)",
    "papers.t3meta": "Translation Practice · Individual",
    "papers.t3desc": "Working through institutional names, historical background and spatial description, with a post-translation reflection and glossary.",
    "papers.t4type": "Course Paper",
    "papers.t4": "Narrative Distance and Characterisation in The Great Gatsby",
    "papers.t4meta": "Anglo-American Literature · Course Paper · Individual",
    "papers.t4desc": "Starting from Nick Carraway's position as narrator, examining how narrative distance shapes the reader's understanding of and sympathy for Gatsby.",

    /* Projects */
    "projects.kicker": "Projects",
    "projects.title": "Learning by Building",
    "projects.lead": "From corpus cleaning to glossary building, these projects taught me that language research can also be something you have to build with your hands.",
    "projects.note": "The entries below are samples — replace them with your own projects.",
    "projects.s1status": "Ongoing",
    "projects.s1": "A Small Retrieval Tool for a Learner Corpus",
    "projects.s1desc": "Cleaning course-essay data, designing an annotation scheme, and writing a script that searches by frequency, collocation and error type to observe frequent errors among Chinese learners of English.",
    "projects.s2status": "Continuing",
    "projects.s2": "Chinese–English Glossary of Linguistic Terms",
    "projects.s2desc": "Terms from phonology, syntax, semantics and pragmatics, with English definitions and example sentences — a working notebook for reading the literature.",
    "projects.s3status": "Planned",
    "projects.s3": "Campus Intercultural Interview Project",
    "projects.s3desc": "Inviting international students to talk about their language lives: which language they think in, when they switch, and when they feel they cannot quite say it.",

    /* Gallery */
    "gallery.kicker": "Gallery & Activities",
    "gallery.title": "Everyday, Through a Lens",
    "gallery.lead": "What I like is not the photograph itself, but that moment of suddenly looking properly at something I pass every day.",
    "gallery.note": "These are placeholder blocks — drop in your own photos (put them in an assets folder and use an <img> tag).",
    "gallery.p1": "Campus · Early Morning",
    "gallery.p2": "Library · A Seat by the Window",
    "gallery.p3": "City · Dusk",
    "gallery.p4": "Street Corner · Light and Shadow",
    "gallery.p5": "Desk · Open Notes",
    "gallery.p6": "On the Road · Platform",
    "gallery.actTitle": "Activities",
    "gallery.actSub": "Sample entries — replace with your own experience.",
    "gallery.a1": "Matriculation · School of Foreign Languages",
    "gallery.a1d": "Began undergraduate study as an English major.",
    "gallery.a2": "Campus English Corner",
    "gallery.a2d": "Weekly speaking sessions; hosted one topic discussion.",
    "gallery.a3": "Volunteering",
    "gallery.a3d": "Reception and guiding work for on-campus events.",

    /* Contact */
    "contact.kicker": "Contact",
    "contact.title": "Letters Are Welcome",
    "contact.lead": "If you are also thinking about language learning, digital humanities or language intelligence, I would be glad to exchange ideas — or just talk about what we are reading.",
    "contact.note": "The contact details below are placeholders — replace them with your own email and accounts.",
    "contact.emailLabel": "Email · 邮箱",
    "contact.githubLabel": "Code · GitHub",
    "contact.socialLabel": "Social · Douban",
    "contact.socialVal": "To be added",
    "contact.wechatLabel": "WeChat · 微信",
    "contact.wechatVal": "To be added",
    "contact.siteTitle": "About This Site",
    "contact.siteText": "The site is made of three files: index.html for structure, style.css for typography and colour, and script.js for the language toggle and page routing. No backend, no database — just open the folder in a browser.",

    "footer.sub": "School of Foreign Languages, Shanghai Jiao Tong University · English",
    "footer.top": "Back to top ↑"
  }
};

/* ---------- 2. 语言切换 ---------- */
const PAGE_TITLES = {
  home:    { zh: "杨勤 · 个人主页",        en: "Yang Qin · Personal Site" },
  about:   { zh: "关于 · 杨勤",            en: "About · Yang Qin" },
  papers:  { zh: "论文 · 杨勤",            en: "Papers · Yang Qin" },
  projects:{ zh: "项目 · 杨勤",            en: "Projects · Yang Qin" },
  gallery: { zh: "影像 · 杨勤",            en: "Gallery · Yang Qin" },
  contact: { zh: "联系 · 杨勤",            en: "Contact · Yang Qin" }
};

const root = document.documentElement;
const langToggle = document.getElementById("langToggle");
const langOpts = document.querySelectorAll("[data-lang-opt]");

let currentLang = "zh";
let currentPage = "home";

function applyLang(lang) {
  currentLang = I18N[lang] ? lang : "zh";
  const dict = I18N[currentLang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const text = dict[key];
    if (typeof text === "string") el.textContent = text;
  });

  root.setAttribute("lang", currentLang === "zh" ? "zh-CN" : "en");
  root.setAttribute("data-lang", currentLang);

  langOpts.forEach((el) => {
    el.classList.toggle("is-on", el.getAttribute("data-lang-opt") === currentLang);
  });

  document.title = (PAGE_TITLES[currentPage] || PAGE_TITLES.home)[currentLang];

  try { localStorage.setItem("yq-site-lang", currentLang); } catch (e) { /* 忽略隐私模式下的写入失败 */ }
}

langToggle.addEventListener("click", () => {
  applyLang(currentLang === "zh" ? "en" : "zh");
});

/* ---------- 3. hash 路由（多页面切换） ---------- */
const pages = document.querySelectorAll(".page");
const navAnchors = document.querySelectorAll(".nav-links a");
const navLinks = document.getElementById("navLinks");
const menuBtn = document.getElementById("menuBtn");

function parseRoute() {
  const raw = (location.hash || "").replace(/^#\/?/, "").trim();
  const name = raw.split("?")[0];
  return document.getElementById("page-" + name) ? name : "home";
}

function showPage(name, opts) {
  const options = opts || {};
  currentPage = name;

  pages.forEach((page) => {
    const isTarget = page.getAttribute("data-page") === name;
    page.hidden = !isTarget;
    page.classList.toggle("is-active", isTarget);
  });

  navAnchors.forEach((a) => {
    a.classList.toggle("is-active", a.getAttribute("href") === "#/" + name);
  });

  document.title = (PAGE_TITLES[name] || PAGE_TITLES.home)[currentLang];

  if (options.scroll !== false) {
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  closeMenu();
  observeReveals();
}

function closeMenu() {
  navLinks.classList.remove("is-open");
  menuBtn.setAttribute("aria-expanded", "false");
}

function onRouteChange() {
  showPage(parseRoute());
}

window.addEventListener("hashchange", onRouteChange);

/* 移动端菜单 */
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});

/* ---------- 4. 滚动渐显 ---------- */
const revealItems = document.querySelectorAll(".reveal");
let observer = null;

if ("IntersectionObserver" in window) {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
}

function observeReveals() {
  revealItems.forEach((el) => {
    if (!el.classList.contains("is-in")) {
      if (observer) observer.observe(el);
      else el.classList.add("is-in");
    }
  });
}

/* 兜底：若用户未滚动（如整页预览、打印），2.5 秒后直接显示全部内容，避免出现空白 */
setTimeout(() => {
  if (window.scrollY < 10) {
    revealItems.forEach((el) => el.classList.add("is-in"));
  }
}, 2500);

/* ---------- 5. 初始化 ---------- */
(function init() {
  const saved = (() => {
    try { return localStorage.getItem("yq-site-lang"); } catch (e) { return null; }
  })();

  const initialLang = saved === "en" || saved === "zh" ? saved : "zh";
  currentPage = parseRoute();

  applyLang(initialLang);
  showPage(currentPage, { scroll: false });
  observeReveals();

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
//（注：内容由AI生成）
