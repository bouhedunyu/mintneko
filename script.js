/**
 * ==========================================================================
 * 个人内容配置区（待会儿你只需要把真实内容填到这里，页面会自动渲染）
 * ==========================================================================
 */
const PROFILE = {
  intro: {
    greeting: "你好",
    hint: "点击空白继续"
  },
  hub: {
    kicker: "INDEX · 请选择浏览板块",
    title: "你想了解哪一部分？",
    items: [
      {
        id: "about",
        index: "01",
        tag: "ABOUT ME",
        title: "我的自介",
        desc: "性格属性、当下审美切片、日常偏好与个人社交坐标。",
        action: "进入档案"
      },
      {
        id: "commissions",
        index: "02",
        tag: "COMMISSIONS",
        title: "稿件相关",
        desc: "接稿排期、擅长风格、约稿流程与合作注意事项。",
        action: "查看详情"
      },
      {
        id: "support",
        index: "03",
        tag: "TECH SUPPORT",
        title: "技术支持",
        desc: "技术栈、可提供的开发/设计支持与沟通方式。",
        action: "了解支持"
      }
    ]
  },
  commissions: {
    title: "稿件相关",
    desc: "关于约稿、创作节奏与合作方式的轻柔说明",
    status: "当前可接稿",
    cards: [
      {
        kicker: "SCOPE · 接稿范围",
        title: "擅长方向与类型",
        items: [
          "擅长清透、留白与空气感较强的视觉或设定向创作",
          "支持头像、半身、封面及氛围感定制稿件",
          "不接超急单与风格跨度过大的临摹向需求"
        ]
      },
      {
        kicker: "PROCESS · 合作流程",
        title: "约稿与排期步骤",
        items: [
          "沟通灵感与参考图，确认排期与报价",
          "确认意向后进入草稿阶段，节点式推进",
          "成稿微调确认并交付高清源文件"
        ]
      },
      {
        kicker: "NOTICE · 约稿须知",
        title: "沟通与版权说明",
        items: [
          "草稿阶段可大改，成稿后仅做微调",
          "默认非商用展示，商用或买断请提前说明"
        ]
      },
      {
        kicker: "CONTACT · 约稿联系",
        title: "如何发起约稿",
        items: [
          "发送设定图与简短需求至邮箱或社交私信",
          "通常在 24 小时内回复确认排期"
        ]
      }
    ],
    // 单主展示空位（后续只需填入 imageUrl 即可显示作品图，留空则显示画框占位）
    showcases: [
      {
        slot: "SLOT · 01",
        client: "单主展示位 01",
        tag: "氛围插画",
        note: "清透海盐色系设定稿件展示位置",
        imageUrl: ""
      },
      {
        slot: "SLOT · 02",
        client: "单主展示位 02",
        tag: "头像定制",
        note: "可展示成稿局部与单主反馈",
        imageUrl: ""
      },
      {
        slot: "SLOT · 03",
        client: "单主展示位 03",
        tag: "视觉设计",
        note: "可随时在配置中追加更多展位",
        imageUrl: ""
      }
    ]
  },
  support: {
    title: "技术支持",
    desc: "写一些干净、带点呼吸感的网页与创意原型",
    status: "随时沟通",
    cards: [
      {
        kicker: "STACK · 擅长领域",
        title: "技术栈与方向",
        items: [
          "前端交互网页设计与动效打磨",
          "轻量工具脚本与创意原型开发"
        ]
      },
      {
        kicker: "SERVICES · 支持方式",
        title: "可提供协助",
        items: [
          "问题排查与设计实现建议",
          "个人主页 / 展示型小站定制"
        ]
      },
      {
        kicker: "REACH · 沟通说明",
        title: "如何联系",
        items: [
          "附带截图或理想中的参考感觉",
          "支持远程异步、轻松的沟通节奏"
        ]
      }
    ],
    // 技术项目展示空位（填入 imageUrl 与 url 即可展示截图并支持点击查看详情）
    projects: [
      {
        slot: "PROJECT · 01",
        title: "项目名称 01",
        tag: "技术栈",
        note: "一句话介绍这个项目解决的问题或核心亮点，点击可展开完整项目详情。",
        detail: "这里放项目的完整背景介绍、设计思路或技术方案说明（待填入你的真实项目详情）。",
        highlights: [
          "核心亮点 / 实现功能一（待补充）",
          "核心亮点 / 性能优化或架构特点二（待补充）"
        ],
        imageUrl: "",
        url: "",
        linkLabel: "访问项目"
      },
      {
        slot: "PROJECT · 02",
        title: "项目名称 02",
        tag: "技术栈",
        note: "一句话介绍这个项目解决的问题或核心亮点，点击可展开完整项目详情。",
        detail: "这里放项目的完整背景介绍、设计思路或技术方案说明（待填入你的真实项目详情）。",
        highlights: [
          "核心亮点 / 实现功能一（待补充）",
          "核心亮点 / 性能优化或架构特点二（待补充）"
        ],
        imageUrl: "",
        url: "",
        linkLabel: "访问项目"
      },
      {
        slot: "PROJECT · 03",
        title: "项目名称 03",
        tag: "技术栈",
        note: "一句话介绍这个项目解决的问题或核心亮点，点击可展开完整项目详情。",
        detail: "这里放项目的完整背景介绍、设计思路或技术方案说明（待填入你的真实项目详情）。",
        highlights: [
          "核心亮点 / 实现功能一（待补充）",
          "核心亮点 / 性能优化或架构特点二（待补充）"
        ],
        imageUrl: "",
        url: "",
        linkLabel: "访问项目"
      }
    ]
  },
  archiveId: "ARCHIVE · NO. 01",
  name: "薄荷猫猫",
  monogram: "薄", // 没有头像图片时，艺术球中间显示的字母或汉字
  avatarUrl: "./assets/avatar.jpg", // 已默认关联你的自设图，留空则显示抽象光影球
  handle: "@wnsh259854",
  subtitle: "？！猫猫？！",
  manifesto: "“像午后加冰的海盐柠檬水，在清透与松弛之间慢慢冒泡。”",

  // 01. 核心属性标签（accent: true 会用强调色高亮）
  traits: [
    { key: "MBTI", label: "ENFP", accent: true },
    { key: "作息", label: "凌晨灵感型" },
    { key: "美学", label: "匮乏中" },
    { key: "状态", label: "较为疲倦" },
    { key: "性格", label: "间歇性热情 · 持续性慵懒" }
  ],

  // 01-B. 趣味属性刻度条（percent: 0~100）
  spectrums: [
    { left: "理性秩序", right: "感性直觉", percent: 68, display: "68% 感性" },
    { left: "独处充电", right: "人群社交", percent: 28, display: "72% I人" },
    { left: "极简留白", right: "信息丰沛", percent: 24, display: "极简派" },
    { left: "白日行动", right: "深夜创作", percent: 84, display: "夜行性" }
  ],

  // 02. 当下切片（审美、音乐、书影、坐标等）
  curations: [
    {
      kicker: "ON REPEAT",
      spinning: true,
      main: "坂本龙一 — Merry Christmas Mr. Lawrence",
      sub: "工作或发呆时的循环背景音"
    },
    {
      kicker: "READING / FILM",
      main: "《阴翳礼赞》· 谷崎润一郎",
      sub: "最近着迷于光影、材质与克制的表达"
    },
    {
      kicker: "CURRENTLY INTO",
      main: "手工书装帧 · 胶片扫描",
      sub: "周末常去独立书店和旧物市集"
    },
    {
      kicker: "BASE & MOOD",
      main: "31.23° N · 多云微风",
      sub: "保持好奇，保持松弛"
    }
  ],

  // 03. 社交与常用链接（type: "copy" 可用于一键复制微信/QQ/邮箱）
  links: [
    {
      title: "微信 · WeChat",
      desc: "bouhedunyu（点击直接复制）",
      type: "copy",
      copyText: "bouhedunyu"
    },
    {
      title: "QQ",
      desc: "3273497804（点击直接复制）",
      type: "copy",
      copyText: "3273497804"
    },
    {
      title: "GitHub / 作品实验室",
      desc: "代码、小工具与开源实验",
      url: "https://github.com"
    },
    {
      title: "Email · 联系我",
      desc: "hello@example.com（点击直接复制）",
      type: "copy",
      copyText: "hello@example.com"
    }
  ],

  footerNote: "Crafted with quiet curiosity",
  footerYear: "© 2026"
};

/* ==========================================================================
 * 页面渲染与交互逻辑
 * ========================================================================== */
function renderProfile() {
  if (PROFILE.intro) {
    document.getElementById("intro-greeting").textContent = PROFILE.intro.greeting;
    document.getElementById("intro-hint").textContent = PROFILE.intro.hint;
  }

  // 目录大厅渲染
  if (PROFILE.hub) {
    document.getElementById("hub-kicker").textContent = PROFILE.hub.kicker;
    document.getElementById("hub-title").textContent = PROFILE.hub.title;
    const hubGrid = document.getElementById("hub-grid");
    hubGrid.innerHTML = PROFILE.hub.items
      .map(
        (item) => `
        <button class="hub-card" type="button" data-target-view="${item.id}">
          <div class="hub-card-top">
            <span class="hub-card-index">${item.index}</span>
            <span>${item.tag}</span>
          </div>
          <div class="hub-card-body">
            <h3 class="hub-card-title">${item.title}</h3>
            <p class="hub-card-desc">${item.desc}</p>
          </div>
          <div class="hub-card-foot">
            <span>${item.action}</span>
            <span class="hub-card-arrow">→</span>
          </div>
        </button>`
      )
      .join("");
  }

  // 稿件相关 / 技术支持卡片渲染
  renderInfoSubpage("comm", PROFILE.commissions);
  renderShowcases(PROFILE.commissions?.showcases);
  renderInfoSubpage("support", PROFILE.support);
  renderProjects(PROFILE.support?.projects);

  document.getElementById("archive-id").textContent = PROFILE.archiveId;
  document.getElementById("display-name").textContent = PROFILE.name;
  document.getElementById("handle-badge").textContent = PROFILE.handle;
  document.getElementById("subtitle").textContent = PROFILE.subtitle;
  document.getElementById("manifesto").textContent = PROFILE.manifesto;
  document.getElementById("footer-note").textContent = PROFILE.footerNote;
  document.getElementById("footer-year").textContent = PROFILE.footerYear;

  // 头像处理
  const avatarArt = document.getElementById("avatar-art");
  const avatarImg = document.getElementById("avatar-img");
  const monogram = document.getElementById("avatar-monogram");
  if (PROFILE.avatarUrl) {
    avatarImg.src = PROFILE.avatarUrl;
    avatarImg.hidden = false;
    avatarArt.hidden = true;
  } else {
    monogram.textContent = PROFILE.monogram || PROFILE.name.slice(0, 1);
  }

  // 属性标签云
  const traitCloud = document.getElementById("trait-cloud");
  traitCloud.innerHTML = PROFILE.traits
    .map(
      (item) => `
      <span class="trait-pill ${item.accent ? "is-accent" : ""}">
        ${item.key ? `<span class="trait-key">${item.key}</span>` : ""}
        <span>${item.label}</span>
      </span>`
    )
    .join("");

  // 属性刻度条
  const spectrumGrid = document.getElementById("spectrum-grid");
  spectrumGrid.innerHTML = PROFILE.spectrums
    .map(
      (item) => `
      <div class="spectrum-card">
        <div class="spectrum-labels">
          <span>${item.left} ↔ ${item.right}</span>
          <span class="spectrum-value">${item.display}</span>
        </div>
        <div class="spectrum-track">
          <div class="spectrum-fill" style="width: ${item.percent}%"></div>
        </div>
      </div>`
    )
    .join("");

  // 当下切片
  const curationGrid = document.getElementById("curation-grid");
  curationGrid.innerHTML = PROFILE.curations
    .map(
      (item) => `
      <article class="curation-card">
        <div class="curation-kicker">
          ${item.spinning ? `<span class="vinyl-spin">◎</span>` : ""}
          <span>${item.kicker}</span>
        </div>
        <div class="curation-main">${item.main}</div>
        <div class="curation-sub">${item.sub}</div>
      </article>`
    )
    .join("");

  // 链接列表
  const linksList = document.getElementById("links-list");
  linksList.innerHTML = PROFILE.links
    .map((item) => {
      if (item.type === "copy") {
        return `
          <button class="link-item" type="button" data-copy="${item.copyText}">
            <div class="link-left">
              <div class="link-meta">
                <span class="link-title">${item.title}</span>
                <span class="link-desc">${item.desc}</span>
              </div>
            </div>
            <span class="link-arrow">⧉</span>
          </button>`;
      }
      return `
        <a class="link-item" href="${item.url}" target="_blank" rel="noopener noreferrer">
          <div class="link-left">
            <div class="link-meta">
              <span class="link-title">${item.title}</span>
              <span class="link-desc">${item.desc}</span>
            </div>
          </div>
          <span class="link-arrow">↗</span>
        </a>`;
    })
    .join("");

  // 绑定复制事件
  linksList.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      try {
        await navigator.clipboard.writeText(text);
        showToast(`已复制：${text}`);
      } catch {
        showToast(`请手动复制：${text}`);
      }
    });
  });
}

function renderInfoSubpage(prefix, data) {
  if (!data) return;
  document.getElementById(`${prefix}-title`).textContent = data.title;
  document.getElementById(`${prefix}-desc`).textContent = data.desc;
  document.getElementById(`${prefix}-status`).textContent = data.status;

  const container = document.getElementById(`${prefix}-cards`);
  container.innerHTML = data.cards
    .map(
      (card) => `
      <article class="info-card">
        <span class="info-card-kicker">${card.kicker}</span>
        <h2 class="info-card-title">${card.title}</h2>
        <ul class="info-card-list">
          ${card.items.map((line) => `<li>${line}</li>`).join("")}
        </ul>
      </article>`
    )
    .join("");
}

function renderShowcases(showcases) {
  const container = document.getElementById("comm-showcases");
  if (!container || !Array.isArray(showcases)) return;

  container.innerHTML = showcases
    .map(
      (item) => `
      <article class="showcase-card">
        <div class="showcase-frame ${item.imageUrl ? "has-image" : ""}">
          ${
            item.imageUrl
              ? `<img src="${item.imageUrl}" alt="${item.client}" loading="lazy" />`
              : `<div class="showcase-placeholder">
                  <span class="showcase-slot-id">${item.slot}</span>
                  <span class="showcase-slot-tip">待放入单主作品图</span>
                </div>`
          }
        </div>
        <div class="showcase-meta">
          <div class="showcase-top">
            <h3 class="showcase-client">${item.client}</h3>
            <span class="showcase-tag">${item.tag}</span>
          </div>
          <p class="showcase-note">${item.note}</p>
        </div>
      </article>`
    )
    .join("");
}

function renderProjects(projects) {
  const container = document.getElementById("support-projects");
  if (!container || !Array.isArray(projects)) return;

  container.innerHTML = projects
    .map(
      (item, idx) => `
      <article class="project-row" role="button" tabindex="0" data-project-index="${idx}">
        <div class="project-row-media ${item.imageUrl ? "has-image" : ""}">
          ${
            item.imageUrl
              ? `<img src="${item.imageUrl}" alt="${item.title}" loading="lazy" />`
              : `<div class="showcase-placeholder">
                  <span class="showcase-slot-id">${item.slot}</span>
                  <span class="showcase-slot-tip">待放入项目图片</span>
                </div>`
          }
        </div>
        <div class="project-row-content">
          <div class="project-row-head">
            <div class="project-row-top">
              <h3 class="project-row-title">${item.title}</h3>
              <span class="showcase-tag">${item.tag}</span>
            </div>
            <p class="project-row-desc">${item.note}</p>
          </div>
          <div class="project-row-foot">
            <span>查看项目详情</span>
            <span class="project-row-arrow">→</span>
          </div>
        </div>
      </article>`
    )
    .join("");

  container.querySelectorAll("[data-project-index]").forEach((btn) => {
    const open = () => {
      const idx = Number(btn.getAttribute("data-project-index"));
      openProjectModal(projects[idx]);
    };
    btn.addEventListener("click", open);
    btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

// 项目详情弹窗控制
let modalCloseTimer = null;
function openProjectModal(project) {
  if (!project) return;
  const modal = document.getElementById("project-modal");
  const cover = document.getElementById("modal-cover");
  const tag = document.getElementById("modal-tag");
  const slot = document.getElementById("modal-slot");
  const title = document.getElementById("modal-title");
  const summary = document.getElementById("modal-summary");
  const detailText = document.getElementById("modal-detail-text");
  const highlights = document.getElementById("modal-highlights");
  const actions = document.getElementById("modal-actions");

  clearTimeout(modalCloseTimer);

  cover.className = `modal-cover ${project.imageUrl ? "has-image" : ""}`;
  cover.innerHTML = project.imageUrl
    ? `<img src="${project.imageUrl}" alt="${project.title}" />`
    : `<div class="showcase-placeholder">
        <span class="showcase-slot-id">${project.slot}</span>
        <span class="showcase-slot-tip">待放入项目详情大图</span>
      </div>`;

  tag.textContent = project.tag;
  slot.textContent = project.slot;
  title.textContent = project.title;
  summary.textContent = project.note;
  detailText.textContent = project.detail || "";
  highlights.innerHTML = (project.highlights || []).map((line) => `<li>${line}</li>`).join("");

  actions.innerHTML = project.url
    ? `<a class="modal-link-btn" href="${project.url}" target="_blank" rel="noopener noreferrer">
        <span>${project.linkLabel || "访问项目"}</span>
        <span>↗</span>
      </a>`
    : `<span class="modal-link-empty">待填入项目链接（支持 GitHub / 在线演示地址）</span>`;

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => {
    modal.classList.add("is-open");
  });
}

function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const backdrop = document.getElementById("modal-backdrop");
  const closeBtn = document.getElementById("modal-close");
  if (!modal) return;

  const closeModal = () => {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    modalCloseTimer = setTimeout(() => {
      modal.hidden = true;
    }, 320);
  };

  backdrop?.addEventListener("click", closeModal);
  closeBtn?.addEventListener("click", closeModal);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

// 多视图导航（目录大厅 <-> 我的自介 / 稿件相关 / 技术支持）
function initNavigation() {
  const views = {
    hub: document.getElementById("view-hub"),
    about: document.getElementById("view-about"),
    commissions: document.getElementById("view-commissions"),
    support: document.getElementById("view-support")
  };

  const backBtn = document.getElementById("back-hub-btn");
  const archiveTag = document.getElementById("archive-tag");

  let currentKey = "hub";
  let transitionTimer = null;
  let activeMorph = null;

  const showView = (targetKey) => {
    Object.entries(views).forEach(([key, el]) => {
      if (!el) return;
      el.classList.remove("is-leaving", "is-entering");
      if (key === targetKey) {
        el.hidden = false;
        void el.offsetWidth;
        el.classList.add("is-entering");
      } else {
        el.hidden = true;
      }
    });

    const isHub = targetKey === "hub";
    backBtn.hidden = isHub;
    archiveTag.hidden = !isHub;

    currentKey = targetKey;
    window.dispatchEvent(new CustomEvent("viewchange", { detail: { view: targetKey } }));
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  // 从被点击的卡片原地 GPU 放大铺满全屏（带运动模糊）
  const expandFromCard = (cardEl, targetKey) => {
    if (targetKey === currentKey) return;
    clearTimeout(transitionTimer);
    if (activeMorph) {
      activeMorph.remove();
      activeMorph = null;
    }

    const rect = cardEl.getBoundingClientRect();
    const vw = window.innerWidth || 1;
    const vh = window.innerHeight || 1;

    const morph = document.createElement("div");
    morph.className = "expand-morph";
    morph.style.setProperty("--tx", `${rect.left}px`);
    morph.style.setProperty("--ty", `${rect.top}px`);
    morph.style.setProperty("--sx", `${rect.width / vw}`);
    morph.style.setProperty("--sy", `${rect.height / vh}`);
    document.body.appendChild(morph);
    activeMorph = morph;

    const currentEl = views[currentKey];
    if (currentEl) {
      currentEl.classList.remove("is-entering");
      currentEl.classList.add("is-leaving");
    }

    // 下一帧直接触发 GPU 动画
    requestAnimationFrame(() => {
      morph.classList.add("is-animating");
    });

    transitionTimer = setTimeout(() => {
      showView(targetKey);
      morph.classList.add("is-fading");
      setTimeout(() => {
        morph.remove();
        if (activeMorph === morph) activeMorph = null;
      }, 240);
    }, 360);
  };

  const switchView = (targetKey) => {
    if (targetKey === currentKey) return;
    clearTimeout(transitionTimer);

    const currentEl = views[currentKey];
    if (currentEl && !currentEl.hidden) {
      currentEl.classList.remove("is-entering");
      currentEl.classList.add("is-leaving");
      transitionTimer = setTimeout(() => {
        showView(targetKey);
      }, 210);
    } else {
      showView(targetKey);
    }
  };

  document.querySelectorAll("[data-target-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetKey = btn.getAttribute("data-target-view");
      expandFromCard(btn, targetKey);
    });
  });

  backBtn.addEventListener("click", () => switchView("hub"));
}

// 轻提示
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
}

// 实时时钟
function startClock() {
  const clockEl = document.getElementById("live-clock");
  const update = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    clockEl.textContent = `${hh}:${mm}`;
  };
  update();
  setInterval(update, 15000);
}

// 昼夜主题切换
function initTheme() {
  const html = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const labelEl = document.getElementById("theme-label");
  const iconEl = document.getElementById("theme-icon");

  const saved = localStorage.getItem("personal-card-theme") || "light";
  applyTheme(saved);

  toggleBtn.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("personal-card-theme", next);
  });

  function applyTheme(theme) {
    html.setAttribute("data-theme", theme);
    if (theme === "dark") {
      labelEl.textContent = "昼览";
      iconEl.textContent = "☀";
    } else {
      labelEl.textContent = "夜览";
      iconEl.textContent = "◐";
    }
  }
}

// 开屏序幕进入主页交互（点击任意位置继续）
function initIntro() {
  const overlay = document.getElementById("intro-overlay");
  const hubView = document.getElementById("view-hub");
  if (!overlay) return;

  let entered = false;
  const enterHome = () => {
    if (entered) return;
    entered = true;
    overlay.classList.add("is-leaving");
    window.removeEventListener("keydown", onKeyDown);

    setTimeout(() => {
      document.body.classList.remove("is-intro-active");
      if (hubView) {
        hubView.classList.remove("is-entering");
        void hubView.offsetWidth;
        hubView.classList.add("is-entering");
      }
    }, 180);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      enterHome();
    }
  };

  overlay.addEventListener("click", enterHome);
  window.addEventListener("keydown", onKeyDown);
}

// 技术支持页：多层视差滚动 + 鼠标景深 + 卡片 3D 悬浮
function initSupportParallax() {
  const supportView = document.getElementById("view-support");
  if (!supportView) return;

  const layers = supportView.querySelectorAll(".px-layer");
  const scrollHero = supportView.querySelector(".px-scroll");
  const infoCards = supportView.querySelectorAll(".info-card");
  const projectRows = supportView.querySelectorAll(".project-row");
  const tiltCards = supportView.querySelectorAll(".info-card, .project-row");

  let active = false;
  let rafId = null;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let currentScroll = 0;

  const tick = () => {
    if (!active) return;

    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    currentScroll += (window.scrollY - currentScroll) * 0.1;

    // 1. 远景与水印层视差滚动
    layers.forEach((layer) => {
      const depth = parseFloat(layer.getAttribute("data-depth") || "0.05");
      const scrollFactor = parseFloat(layer.getAttribute("data-scroll-y") || "0.15");
      const moveX = currentX * depth * 280;
      const moveY = currentY * depth * 220 - currentScroll * scrollFactor;
      if (layer.classList.contains("px-watermark")) {
        layer.style.transform = `translate3d(calc(-50% + ${moveX.toFixed(1)}px), ${moveY.toFixed(1)}px, 0)`;
      } else {
        layer.style.transform = `translate3d(${moveX.toFixed(1)}px, ${moveY.toFixed(1)}px, 0)`;
      }
    });

    // 2. 顶部标题区错速滚动
    if (scrollHero) {
      const speed = parseFloat(scrollHero.getAttribute("data-scroll-speed") || "-0.12");
      scrollHero.style.transform = `translate3d(0, ${(currentScroll * speed).toFixed(1)}px, 0)`;
    }

    // 3. 桌面端：项目横条左图框内视差滚动
    if (window.innerWidth >= 768) {
      projectRows.forEach((row) => {
        const frameImg = row.querySelector(".project-row-media img");
        if (frameImg) {
          const rect = row.getBoundingClientRect();
          const progress = (rect.top + rect.height * 0.5 - window.innerHeight * 0.5) / window.innerHeight;
          const imgShift = Math.max(-18, Math.min(18, progress * 26));
          frameImg.style.transform = `translateY(calc(-9% + ${imgShift.toFixed(1)}px))`;
        }
      });
    }

    rafId = requestAnimationFrame(tick);
  };

  window.addEventListener("mousemove", (e) => {
    if (!active) return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    targetX = nx;
    targetY = ny;
  });

  // 卡片 3D 倾斜跟手视差
  tiltCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      if (!active || window.innerWidth < 768) return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rx = (-py * 5.5).toFixed(2);
      const ry = (px * 5.5).toFixed(2);
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  window.addEventListener("viewchange", (e) => {
    const isSupport = e.detail?.view === "support";
    active = isSupport;
    if (active) {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(rafId);
      tiltCards.forEach((c) => {
        c.style.transform = "";
      });
    }
  });
}

renderProfile();
startClock();
initTheme();
initIntro();
initNavigation();
initSupportParallax();
initProjectModal();
