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
        desc: "关于我的一些碎片",
        action: "进入档案"
      },
      {
        id: "commissions",
        index: "02",
        tag: "COMMISSIONS",
        title: "稿件相关",
        desc: "接 MMD 渲染，随缘接",
        action: "查看详情"
      },
      {
        id: "support",
        index: "03",
        tag: "TECH SUPPORT",
        title: "技术支持",
        desc: "折腾的小东西都在这",
        action: "了解支持"
      }
    ]
  },
  commissions: {
    title: "稿件相关",
    desc: "",
    status: "随缘接稿喵",
    cards: [
      {
        kicker: "SCOPE · 接稿范围",
        title: "PMX 模型 · MMD 视频渲染",
        items: [
          "承接基于 PMX 模型格式的 MMD 视频渲染、光影与镜头调色",
          "需单主自备合规可用的 PMX 模型、动作（VMD）或参考氛围",
          "具体渲染风格与成片规格可先带参考沟通确认"
        ]
      },
      {
        kicker: "PROCESS · 合作流程",
        title: "先做后付 · 轻松推进",
        items: [
          "带模型与需求敲窗确认可行性，沟通好后直接开工",
          "采用「先做后付」模式，完成渲染并预览确认后再结算",
          "确认收款后交付无水印高清成品视频"
        ]
      },
      {
        kicker: "NOTICE · 约稿须知",
        title: "随缘排单 · 友情提示",
        items: [
          "猫猫比较慵懒，排单与工期全凭心情与灵感，不接死线超急单",
          "先做后付基于彼此信任，请勿跑单；模型及素材版权需单主自行确认"
        ]
      },
      {
        kicker: "CONTACT · 约稿联系",
        title: "如何发起约稿",
        items: [
          "微信：bouhedunyu / QQ：3273497804",
          "带上 PMX 模型说明与想要的氛围，看到就会回复"
        ]
      }
    ],
    // 单主展示（填入 imageUrl 即可显示作品图，去掉多余标签与小字）
    showcases: [
      {
        slot: "01",
        client: "单主展示 01",
        imageUrl: "./assets/showcase-1.jpg"
      },
      {
        slot: "02",
        client: "单主展示 02",
        imageUrl: "./assets/showcase-2.jpg"
      },
      {
        slot: "03",
        client: "单主展示 03",
        imageUrl: "./assets/showcase-3.jpg"
      }
    ]
  },
  support: {
    title: "技术支持",
    desc: "平时折腾的小工具与项目 · 交流请联系微信 bouhedunyu / QQ 3273497804",
    status: "随时沟通",
    cards: [],
    customService: {
      title: "定制化服务",
      desc: "想做本地小工具、桌面启动器、自动化脚本或专属个人网页，都可以带想法来聊。",
      contacts: [
        { label: "复制微信 · bouhedunyu", copyText: "bouhedunyu" },
        { label: "复制 QQ · 3273497804", copyText: "3273497804" }
      ]
    },
    // 技术项目展示（填入 imageUrl 与 url 即可展示截图并支持跳转）
    projects: [
      {
        slot: "PROJECT · 01",
        title: "盲水印工作台",
        tag: "Python / Web / Android",
        note: "本地图片盲水印工具，计算全部在本机完成，支持电脑网页端、手机扫码及安卓离线版。",
        detail: "基于 blind_watermark 补全的本地可视化工作台，提供纯标准库 Web 界面、零依赖 numpy 轻内核以及 Kotlin + Compose 安卓原生工程，图片不出设备即可完成盲水印嵌入与提取。",
        highlights: [
          "支持中文与 emoji 水印，嵌入后自动记录并回填 wm_shape",
          "电脑本机运行、局域网手机扫码、安卓离线 APK 三种使用方式",
          "全链路本地处理，图片不上传云端"
        ],
        imageUrl: "./assets/project-bwm.png",
        url: "",
        linkLabel: "访问项目"
      },
      {
        slot: "PROJECT · 02",
        title: "Lv2Shader 控制器",
        tag: "MMD / Shader / Desktop",
        note: "winglayer Lv1 & Lv2 Shader 1.3 参数控制器，可导入 PMX 模型实时预览并导出 .fx 文件。",
        detail: "把原本需要手改代码的 MMD Shader 参数做成了可视化桌面控制器，内置纯 CPU 软光栅预览，支持直接读取 PMX 真实网格与贴图，调节阴影色、光源、明暗带与自阴影后直接导出可用配置。",
        highlights: [
          "支持导入 PMX 模型按真实网格与贴图实时看着色",
          "一键导出可直接放进 MMD + MME 使用的 .fx 变体文件",
          "单文件桌面启动器，开箱即用不依赖额外环境"
        ],
        imageUrl: "./assets/project-lv2.png",
        url: "",
        linkLabel: "访问项目"
      },
      {
        slot: "PROJECT · 03",
        title: "求职快 (JobQuick)",
        tag: "Python / AI / Desktop",
        note: "本地智能求职辅助软件，结合大模型实现岗位筛选、环境调查、简历优化与多端协同。",
        detail: "面向招聘平台的本地辅助工具，通过规则过滤与大模型深度评估自动分流岗位，并在电脑端执行沟通的同时通过手机端接收提醒和审批敏感操作。",
        highlights: [
          "混合筛选与工作环境风险提示，高分自动入队、中等分数待确认",
          "电脑端执行 + 手机端红线审批与人工接管让位机制",
          "支持导入旧简历自动润色，并导出 PDF / Word 与纯文本双格式"
        ],
        imageUrl: "./assets/project-jobquick.png",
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
  manifesto: "“薄荷炖鱼是薄荷猫猫！”",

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
    { left: "理性秩序", right: "感性直觉", percent: 82, display: "82% 感性" },
    { left: "独处充电", right: "人群社交", percent: 78, display: "78% E人" },
    { left: "按部就班", right: "天马行空", percent: 74, display: "脑洞大开" },
    { left: "早睡早起", right: "深夜灵感", percent: 88, display: "夜行猫猫" }
  ],

  // 02-A. 循环音乐配置（支持放入 ./assets/music.mp3 与双语时间轴歌词）
  music: {
    title: "コンパクトミラー",
    sub: "kiwano · 轻柔循环中",
    audioUrl: "./assets/music.mp3",
    defaultVolume: 0.14, // 默认轻柔小音量（14%）
    lyrics: [
      { time: 0, jp: "コンパクトミラー", zh: "kiwano" },
      { time: 9.776, jp: "あいつは相当悪いやつだとわかった", zh: "我早就知道那个人相当糟糕了" },
      { time: 14.115, jp: "「一目惚れだったの?」", zh: "「是一见钟情吗？」" },
      { time: 19.018, jp: "たまたま電車で一緒になるまでは", zh: "直到在电车上偶然相遇之前" },
      { time: 22.571, jp: "だいぶ毛嫌いしてたのよ", zh: "我都不由得有些讨厌他" },
      { time: 27.938, jp: "「クラスの中心にいるようなタイプね」", zh: "「应该是班里中心的那种人吧」" },
      { time: 32.612, jp: "人当たりいいけど", zh: "虽然人缘很好" },
      { time: 36.842, jp: "この先あいつに会う子に忠告よ", zh: "但我想对接下来遇到他的人说" },
      { time: 40.974, jp: "お願い!夢中にならないで!", zh: "拜托了!不要被他迷住!" },
      { time: 45.231, jp: "「好きじゃないんじゃない?」", zh: "「应该不喜欢吧 ?」" },
      { time: 47.712, jp: "やきもちみたいなものです", zh: "有点像嫉妒的感觉" },
      { time: 50.075, jp: "「好きじゃないんじゃない?」", zh: "「应该不喜欢吧 ?」" },
      { time: 52.079, jp: "距離を置く程気になるのよ", zh: "越疏远他心里就越在意。" },
      { time: 54.545, jp: "「好きじゃないんじゃない?」", zh: "「应该不喜欢吧 ?」" },
      { time: 56.756, jp: "って鏡の私が聞くの なんで", zh: "为什么我问着镜子里的自己啊" },
      { time: 60.478, jp: "", zh: "" },
      { time: 73.358, jp: "あいつのだんだん悪いとこが似てきた", zh: "他的缺点也渐渐变得和我相似了" },
      { time: 77.866, jp: "「例えばどんなとこ?」", zh: "「比如哪些地方?」" },
      { time: 82.122, jp: "なんでもだらしなく許すとこなんて", zh: "对什么都很散漫的地方" },
      { time: 86.161, jp: "だいぶ抵抗してたのに", zh: "明明我之前很抵触 这些" },
      { time: 91.051, jp: "「似るべくして", zh: "「注定相似的两个人" },
      { time: 93.058, jp: "似てきた2人に見えるわ」", zh: "看起来越发相似 」" },
      { time: 95.719, jp: "タイムマシーンとかで", zh: "如果能通过时光机什么的" },
      { time: 100.174, jp: "昔の私に会えたら伝えるわ", zh: "见到过去的自己我会告诉她" },
      { time: 104.582, jp: "絶対警戒はほどくなよ", zh: "绝对要时刻保持警惕哦" },
      { time: 109.094, jp: "「好きじゃないんじゃない?」", zh: "「应该不喜欢吧 ?」" },
      { time: 111.111, jp: "これは別れる準備よ", zh: "这是为了分别的准备" },
      { time: 113.530, jp: "「好きじゃないんじゃない?」", zh: "「应该不喜欢吧 ?」" },
      { time: 115.518, jp: "楽な方へと逃げちゃう様な", zh: "像是为了轻松而逃避了一样" },
      { time: 118.162, jp: "「好きじゃないんじゃない?」", zh: "「应该不喜欢吧 ?」" },
      { time: 120.196, jp: "あいつが好きな私が嫌なの", zh: "我讨厌喜欢他的那个我" },
      { time: 124.306, jp: "", zh: "" },
      { time: 144.901, jp: "「好きじゃないんじゃない?」", zh: "「应该不喜欢吧 ?」" },
      { time: 147.554, jp: "しばらくひきづったのよ", zh: "拖了一段时间" },
      { time: 149.617, jp: "「好きじゃないんじゃない?」", zh: "「应该不喜欢吧 ?」" },
      { time: 151.790, jp: "月日が過去を散らかしてくの", zh: "时光让过去都变得混乱不堪" },
      { time: 154.567, jp: "「好きじゃないんじゃない?」", zh: "「应该不喜欢吧 ?」" },
      { time: 156.306, jp: "あいつのそばにいたのは", zh: "在那个人的身边的是" },
      { time: 158.525, jp: "「好きなんじゃない」", zh: "「应该是喜欢的吧 」" },
      { time: 159.973, jp: "鏡にうつった私だけだったの", zh: "镜子里的只有我一个人" },
      { time: 167.616, jp: "", zh: "" },
      { time: 181.624, jp: "「お似合いだったのに", zh: "「明明应该很合适的" },
      { time: 183.795, jp: "寂しくなるね」", zh: "变得有些寂寞了呢」" },
      { time: 186.046, jp: "慰めに傷つく柄じゃないわ", zh: "我并非是会被安慰伤到的类型" },
      { time: 190.465, jp: "「このまま2人は二度と会わなくなるね」", zh: "「这样下去2个人就不会再见面了吧」" }
    ]
  },

  // 02. 当下切片（审美、音乐、书影、坐标等）
  curations: [
    {
      type: "music",
      kicker: "ON REPEAT",
      spinning: true,
      main: "コンパクトミラー",
      sub: "点击播放 · 默认轻柔音量"
    },
    {
      kicker: "CURRENTLY INTO",
      main: "海盐 · 酸甜 · 慵懒",
      sub: "偏爱清透的配色、气泡水和懒洋洋的午后"
    },
    {
      kicker: "ENERGY & STATE",
      main: "间歇性热情 · 充电中",
      sub: "电量较为疲倦，但遇到喜欢的事还是会发光"
    },
    {
      kicker: "VIBE & MOOD",
      main: "猫猫观察站 · 慢悠悠冒泡",
      sub: "不赶时间，按自己的节奏生活"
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
  renderCustomService(PROFILE.support?.customService);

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
    .map((item) => {
      if (item.type === "music") {
        const volPct = Math.round((PROFILE.music?.defaultVolume ?? 0.16) * 100);
        return `
        <article class="curation-card is-music-card">
          <div class="curation-kicker">
            <span class="vinyl-spin" id="music-vinyl">◎</span>
            <span>${item.kicker}</span>
          </div>
          <div class="curation-main">${PROFILE.music?.title || item.main}</div>
          <div class="music-controls">
            <div class="music-bar-row">
              <button class="music-play-btn" id="music-play-btn" type="button" aria-label="播放或暂停">▶</button>
              <div class="music-progress" id="music-progress" title="点击调节进度">
                <div class="music-progress-fill" id="music-progress-fill"></div>
              </div>
            </div>
            <div class="music-meta-row">
              <span id="music-time">00:00 / 00:00</span>
              <div class="music-vol-wrap">
                <span id="music-vol-label">VOL ${volPct}%</span>
                <input class="music-vol-slider" id="music-vol-slider" type="range" min="0" max="100" value="${volPct}" aria-label="音量" />
              </div>
            </div>
          </div>
        </article>`;
      }
      return `
      <article class="curation-card">
        <div class="curation-kicker">
          ${item.spinning ? `<span class="vinyl-spin">◎</span>` : ""}
          <span>${item.kicker}</span>
        </div>
        <div class="curation-main">${item.main}</div>
        <div class="curation-sub">${item.sub}</div>
      </article>`;
    })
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
  const descEl = document.getElementById(`${prefix}-desc`);
  descEl.textContent = data.desc || "";
  descEl.hidden = !data.desc;
  document.getElementById(`${prefix}-status`).textContent = data.status;

  const container = document.getElementById(`${prefix}-cards`);
  if (!container || !Array.isArray(data.cards)) return;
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
              ? `<img src="${item.imageUrl}" alt="${item.client || item.slot}" loading="lazy" />`
              : `<div class="showcase-placeholder">
                  <span class="showcase-slot-id">${item.slot}</span>
                  <span class="showcase-slot-tip">待放入单主作品图</span>
                </div>`
          }
        </div>
        ${
          item.client
            ? `<div class="showcase-meta">
                <h3 class="showcase-client">${item.client}</h3>
              </div>`
            : ""
        }
      </article>`
    )
    .join("");
}

function renderCustomService(data) {
  const container = document.getElementById("support-custom");
  if (!container || !data) return;

  container.innerHTML = `
    <div class="custom-service-info">
      <h3 class="custom-service-title">${data.title}</h3>
      <p class="custom-service-desc">${data.desc}</p>
    </div>
    <div class="custom-service-actions">
      ${(data.contacts || [])
        .map(
          (c) => `
          <button class="custom-copy-btn" type="button" data-copy="${c.copyText}">
            <span>${c.label}</span>
            <span>⧉</span>
          </button>`
        )
        .join("")}
    </div>
  `;

  container.querySelectorAll("[data-copy]").forEach((btn) => {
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
    : `<span class="modal-link-empty">本地工具项目 · 欢迎交流体验</span>`;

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
    window.dispatchEvent(new CustomEvent("enterhome"));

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
initMusicPlayer();

// 轻柔音乐播放器与主背景歌词同步
function initMusicPlayer() {
  const audio = document.getElementById("bg-audio");
  const playBtn = document.getElementById("music-play-btn");
  const vinyl = document.getElementById("music-vinyl");
  const progressBar = document.getElementById("music-progress");
  const progressFill = document.getElementById("music-progress-fill");
  const timeEl = document.getElementById("music-time");
  const volSlider = document.getElementById("music-vol-slider");
  const volLabel = document.getElementById("music-vol-label");
  const lyricWrap = document.getElementById("ambient-lyric-wrap");
  const lyricLine = document.getElementById("ambient-lyric-line");
  const lyricSub = document.getElementById("ambient-lyric-sub");
  const lyricNext = document.getElementById("ambient-lyric-next");
  const lyricWave = document.getElementById("lyric-wave");
  const topMusicBtn = document.getElementById("music-top-toggle");
  const topMusicLabel = document.getElementById("top-music-label");

  if (!audio || !playBtn) return;

  const cfg = PROFILE.music || {};
  const lyrics = Array.isArray(cfg.lyrics) ? cfg.lyrics : [];
  let lastKey = "";

  if (cfg.audioUrl) {
    audio.src = cfg.audioUrl;
  }
  audio.volume = typeof cfg.defaultVolume === "number" ? cfg.defaultVolume : 0.14;

  const formatTime = (sec) => {
    if (!Number.isFinite(sec) || sec < 0) return "00:00";
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(Math.floor(sec % 60)).padStart(2, "0");
    return `${m}:${s}`;
  };

  const setAmbientLyric = (jp, zh = "", nextJp = "") => {
    if (!lyricWrap || !lyricLine) return;
    const key = `${jp}||${zh}||${nextJp}`;
    if (key === lastKey) return;
    lastKey = key;

    lyricWrap.classList.add("is-switching");
    setTimeout(() => {
      if (jp || zh) {
        lyricLine.textContent = jp;
        if (lyricSub) lyricSub.textContent = zh;
      } else {
        lyricLine.textContent = "· · ·";
        if (lyricSub) lyricSub.textContent = "间奏留白中";
      }
      if (lyricNext) {
        lyricNext.textContent = nextJp ? `Next · ${nextJp}` : "";
      }
      lyricWrap.classList.remove("is-switching");
    }, 200);
  };

  // 初始显示歌名与下一句
  if (lyrics.length > 0) {
    setAmbientLyric(lyrics[0].jp || "", lyrics[0].zh || "", lyrics[1]?.jp || "");
  }

  const updateLyricByTime = (currentSec) => {
    if (!lyrics.length) return;
    let activeIdx = 0;
    for (let i = 0; i < lyrics.length; i++) {
      if (currentSec >= lyrics[i].time) {
        activeIdx = i;
      } else {
        break;
      }
    }
    const active = lyrics[activeIdx];
    const nextItem = lyrics.slice(activeIdx + 1).find((item) => item.jp);
    setAmbientLyric(active.jp || "", active.zh || "", nextItem?.jp || "");
  };

  const syncPlayState = (playing) => {
    playBtn.textContent = playing ? "❚❚" : "▶";
    vinyl?.classList.toggle("is-playing", playing);
    lyricWave?.classList.toggle("is-playing", playing);
    topMusicBtn?.classList.toggle("is-playing", playing);
    if (topMusicLabel) {
      topMusicLabel.textContent = playing ? "播放中" : "已暂停";
    }
  };

  const togglePlay = async () => {
    if (audio.paused) {
      try {
        await audio.play();
        syncPlayState(true);
      } catch {
        showToast("音频加载中或暂不可用");
      }
    } else {
      audio.pause();
      syncPlayState(false);
    }
  };

  playBtn.addEventListener("click", togglePlay);
  topMusicBtn?.addEventListener("click", togglePlay);

  // 从开屏「你好」点击进入主页时，自动轻柔起播
  window.addEventListener("enterhome", async () => {
    if (!audio.paused) return;
    try {
      await audio.play();
      syncPlayState(true);
    } catch {
      syncPlayState(false);
    }
  });

  audio.addEventListener("timeupdate", () => {
    const cur = audio.currentTime || 0;
    const dur = audio.duration || 0;
    timeEl.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
    if (dur > 0) {
      progressFill.style.width = `${(cur / dur) * 100}%`;
    }
    updateLyricByTime(cur);
  });

  audio.addEventListener("loadedmetadata", () => {
    timeEl.textContent = `${formatTime(0)} / ${formatTime(audio.duration)}`;
  });

  audio.addEventListener("error", () => {
    // 若默认 ./assets/music.mp3 尚未放置，静默保留 UI 并允许本地选歌
    syncPlayState(false);
  });

  progressBar?.addEventListener("click", (e) => {
    if (!audio.duration) return;
    const rect = progressBar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * audio.duration;
  });

  volSlider?.addEventListener("input", (e) => {
    const val = Number(e.target.value);
    audio.volume = Math.max(0, Math.min(1, val / 100));
    volLabel.textContent = `VOL ${val}%`;
  });
}
