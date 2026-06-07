const screen = document.querySelector("#screen");
const stepText = document.querySelector("#stepText");
const progressBar = document.querySelector("#progressBar");
const backBtn = document.querySelector("#backBtn");
const historyBtn = document.querySelector("#historyBtn");

const state = {
  step: 0,
  need: "",
  intent: null,
  editingIntent: false,
  batch: 0,
  compareOpen: false,
  compareList: [],
  favorites: [],
  detailProduct: "",
  detailOpen: false,
  history: [],
  endFeedback: "",
  endFocus: [],
  otherFocusOpen: false,
  otherFocus: "",
  endMessage: ""
};

const stepLabels = ["说想法", "确认", "推荐", "结束"];

const catalog = [
  {
    id: "trainer",
    name: "简约德训鞋",
    budget: "预算段 500-800",
    index: 92,
    style: "低调耐看",
    visual: "trainer",
    scene: "通勤友好 / 约会不违和",
    reason: "线条干净，放进日常穿搭很自然。",
    reminder: "宽脚先看鞋头空间，别只看侧面图。",
    size: "脚背高或宽脚，优先看前掌和后跟反馈。",
    outfit: "直筒牛仔裤、休闲西裤、纯色上衣都能接住。",
    risk: "存在感偏克制，想要造型重点可看复古方向。",
    feedback: {
      user: "Dewu_阿陈",
      time: "2小时前",
      tags: ["通勤", "低调"],
      quote: "配牛仔裤很顺，鞋型不抢戏，日常穿挺省心。"
    }
  },
  {
    id: "runner",
    name: "复古跑鞋",
    budget: "预算段 600-900",
    index: 88,
    style: "轻微出彩",
    visual: "runner",
    scene: "通勤休闲 / 轻街头",
    reason: "层次更丰富，基础穿搭会多一点精神气。",
    reminder: "厚底和拼接多的方向更挑裤型。",
    size: "不同鞋型脚感差异大，先看前掌空间。",
    outfit: "卫衣、夹克、工装裤和宽松牛仔裤更合拍。",
    risk: "正式通勤场景要避开太亮的配色。",
    feedback: {
      user: "Dewu_小林",
      time: "今天",
      tags: ["复古", "显腿长"],
      quote: "上脚有存在感，但低饱和配色不会太跳。"
    }
  },
  {
    id: "skate",
    name: "基础板鞋",
    budget: "预算段 400-700",
    index: 85,
    style: "日常耐看",
    visual: "skate",
    scene: "日常 / 轻通勤",
    reason: "轮廓简洁，不太挑裤型，适合高频穿。",
    reminder: "久走要看鞋底支撑和后跟磨脚反馈。",
    size: "留意鞋头空间，脚感可能因方向偏硬。",
    outfit: "卫裤、牛仔裤、短外套都比较稳。",
    risk: "如果想要更强风格表达，会显得偏基础。",
    feedback: {
      user: "Dewu_白白",
      time: "昨天",
      tags: ["百搭", "学生党"],
      quote: "不费脑，早八和周末都能穿。"
    }
  },
  {
    id: "loafer",
    name: "极简乐福鞋",
    budget: "预算段 700-1000",
    index: 86,
    style: "干净有质感",
    visual: "loafer",
    scene: "通勤 / 约会",
    reason: "比运动鞋更成熟，但不会显得用力。",
    reminder: "脚背高要谨慎，鞋面压迫感要重点看。",
    size: "优先看脚背高度和后跟贴合。",
    outfit: "休闲西裤、针织衫、短夹克更适合。",
    risk: "雨天和长距离步行不是它的强项。",
    feedback: {
      user: "Dewu_野生穿搭",
      time: "3小时前",
      tags: ["质感", "约会"],
      quote: "不用太正式，也能把整套衣服提起来一点。"
    }
  },
  {
    id: "outdoor",
    name: "轻户外休闲鞋",
    budget: "预算段 600-900",
    index: 84,
    style: "松弛机能",
    visual: "outdoor",
    scene: "周末 / 通勤休闲",
    reason: "有一点机能感，适合想要不撞款的日常。",
    reminder: "鞋底存在感强，裤脚比例要看好。",
    size: "看鞋楦宽度和鞋底重量反馈。",
    outfit: "工装裤、冲锋衣、宽松牛仔更自然。",
    risk: "约会场景里要避开过重的配色。",
    feedback: {
      user: "Dewu_慢慢看",
      time: "今天",
      tags: ["不撞款", "周末"],
      quote: "比普通板鞋更有记忆点，但不会太夸张。"
    }
  },
  {
    id: "canvas",
    name: "低帮帆布鞋",
    budget: "预算段 300-600",
    index: 82,
    style: "清爽日常",
    visual: "canvas",
    scene: "校园 / 日常 / 轻通勤",
    reason: "轻、干净、容易搭，适合想降低试错成本。",
    reminder: "支撑一般，久走前要确认脚感。",
    size: "看鞋头宽度和鞋底软硬。",
    outfit: "牛仔裤、短袖、衬衫和轻外套都适配。",
    risk: "质感上限不高，正式约会要搭配更完整。",
    feedback: {
      user: "Dewu_一只鞋盒",
      time: "昨天",
      tags: ["清爽", "预算友好"],
      quote: "胜在轻松，日常出门不用想太多。"
    }
  }
];

function setStep(step, record = true) {
  if (record && state.step !== step) state.history.push(state.step);
  state.step = step;
  state.detailOpen = false;
  stepText.textContent = stepLabels[step] || "推荐";
  renderProgress();
  render();
}

function renderProgress() {
  progressBar.innerHTML = stepLabels
    .map((_, index) => `<span class="${index <= state.step ? "active" : ""}"></span>`)
    .join("");
}

function parseNeed(text) {
  const budgetMatch = text.match(/预算\s*([0-9]+)|([0-9]+)\s*以内|([0-9]+)\s*左右/);
  const range = budgetMatch ? `${budgetMatch[1] || budgetMatch[2] || budgetMatch[3]}以内` : "预算待确认";
  const tags = [];
  const occasions = [];

  if (text.includes("男")) tags.push("男生休闲鞋");
  else tags.push("休闲单品");
  if (text.includes("通勤") || text.includes("上班")) occasions.push("通勤友好");
  if (text.includes("约会")) occasions.push("约会不违和");
  if (!occasions.length) occasions.push("日常好搭");
  if (text.includes("低调") || text.includes("不要太夸张") || text.includes("别太浮夸")) tags.push("低调耐看");
  else tags.push("风格自然");

  return {
    range,
    category: tags[0],
    occasion: occasions.join(" / "),
    audience: text.includes("男") ? "自己或男生朋友" : "自己穿",
    feeling: tags[1],
    tags: [range, tags[0], ...occasions, tags[1]]
  };
}

function getIntent() {
  return state.intent || parseNeed(state.need);
}

function currentProducts() {
  const first = state.batch % 2 === 0
    ? ["trainer", "runner", "skate"]
    : ["loafer", "outdoor", "canvas"];
  return first.map((id, index) => ({
    ...catalog.find(item => item.id === id),
    status: state.favorites.includes(id)
      ? "已收藏"
      : state.batch === 0
        ? "初始推荐"
        : index === 0
          ? "新增推荐"
          : "已调整"
  }));
}

function renderHome() {
  screen.innerHTML = `
    <div class="view">
      <section class="hero-card">
        <p class="eyebrow">Beta / 今日潮流灵感</p>
        <h1>AI潮流导购</h1>
        <p>把你的想法慢慢听清楚，再陪你找到更适合的那一件。</p>
      </section>
      <div class="trust-row">
        <span>潮流眼光</span>
        <span>正品安心</span>
        <span>搭配参考</span>
      </div>
      <div class="input-box">
        <textarea id="needInput" placeholder="例如：预算800以内，想买一双适合通勤和约会的男生休闲鞋，风格不要太夸张">${escapeHtml(state.need)}</textarea>
      </div>
      <div class="quick-grid">
        <button type="button" data-prompt="预算800以内，想买一双适合通勤和约会的男生休闲鞋，风格不要太夸张">通勤约会鞋</button>
        <button type="button" data-prompt="预算600左右，想要日常好搭，不容易撞款的休闲鞋">不想撞款</button>
        <button type="button" data-prompt="第一次买球鞋，想要清爽、舒服、好搭">第一双球鞋</button>
        <button type="button" data-prompt="宽脚友好一点，通勤能穿，风格干净">宽脚友好</button>
      </div>
      <button class="primary-btn" id="startBtn" type="button">开始导购</button>
    </div>
  `;

  const input = document.querySelector("#needInput");
  document.querySelectorAll("[data-prompt]").forEach(button => {
    button.addEventListener("click", () => {
      input.value = button.dataset.prompt;
      input.focus();
    });
  });
  document.querySelector("#startBtn").addEventListener("click", () => {
    const value = input.value.trim();
    if (!value) {
      input.focus();
      return;
    }
    state.need = value;
    state.intent = parseNeed(value);
    setStep(1);
  });
}

function renderIntent() {
  const intent = getIntent();
  screen.innerHTML = `
    <div class="view">
      <section class="panel">
        <p class="eyebrow">信息确认</p>
        <h2>我先这样理解</h2>
        <p>如果方向没问题，就开始推荐；想改也可以再调一下。</p>
      </section>
      <section class="intent-tags" aria-label="识别结果">
        ${intent.tags.map(tag => `<span>${escapeHtml(tag)}</span>`).join("")}
      </section>
      ${state.editingIntent ? `
        <section class="intent-form" aria-label="调整条件">
          ${fieldCard("range", "大致范围", intent.range, "例如：800以内")}
          ${fieldCard("category", "想看的方向", intent.category, "例如：男生休闲鞋")}
          ${fieldCard("occasion", "会出现的场合", intent.occasion, "例如：通勤友好 / 约会不违和")}
          ${fieldCard("feeling", "希望保留的感觉", intent.feeling, "例如：低调耐看")}
        </section>
      ` : ""}
      <div class="action-row">
        <button class="primary-btn" id="recommendStartBtn" type="button">开始推荐</button>
        <button class="secondary-btn" id="adjustIntentBtn" type="button">${state.editingIntent ? "收起调整" : "再调一下条件"}</button>
      </div>
    </div>
  `;

  document.querySelector("#adjustIntentBtn").addEventListener("click", () => {
    state.editingIntent = !state.editingIntent;
    renderIntent();
    bindActions();
  });
  document.querySelector("#recommendStartBtn").addEventListener("click", () => {
    if (state.editingIntent) {
      const range = readField("range");
      const category = readField("category");
      const occasion = readField("occasion");
      const feeling = readField("feeling");
      state.intent = {
        ...state.intent,
        range,
        category,
        occasion,
        feeling,
        tags: [range, category, ...occasion.split("/").map(item => item.trim()).filter(Boolean), feeling]
      };
      state.batch += 1;
    }
    state.editingIntent = false;
    setStep(2);
  });
}

function fieldCard(key, label, value, placeholder) {
  return `
    <label class="field-card">
      <span>${label}</span>
      <input id="intent-${key}" type="text" value="${escapeHtml(value)}" placeholder="${placeholder}">
    </label>
  `;
}

function readField(key) {
  return document.querySelector(`#intent-${key}`)?.value.trim() || "";
}

function renderRecommendations() {
  const products = currentProducts();
  screen.innerHTML = `
    <div class="view reveal-view">
      <section class="panel intro-panel">
        <p class="eyebrow">推荐结果</p>
        <h2>这轮先看这几个</h2>
      </section>
      <section class="refine-row" aria-label="调整推荐">
        <button type="button" data-next="1">调整信息</button>
        <button type="button" id="refreshBtn">换一批</button>
      </section>
      <p class="swipe-hint">可左右滑动查看更多</p>
      <section class="recommend-track" aria-label="横向推荐卡片">
        ${products.map(productCard).join("")}
      </section>
      <section class="compare-fold">
        <button type="button" id="compareToggle">
          <span>单品对比</span>
          <b>${state.compareOpen ? "收起" : "展开"}</b>
        </button>
        ${state.compareOpen ? compareCards(products) : ""}
      </section>
      <button class="finish-btn" type="button" data-end>结束导购</button>
      ${state.detailOpen ? detailModal() : ""}
    </div>
  `;
}

function productCard(item) {
  return `
    <article class="result-card ${state.favorites.includes(item.id) ? "is-fav" : ""}">
      <button class="result-image visual-${item.visual}" type="button" data-detail-product="${item.id}" aria-label="查看${item.name}详情">
        <span class="status-pill status-${statusClass(item.status)}">${item.status}</span>
        <span class="detail-ghost">查看单品详情</span>
        <div class="shoe shoe-${item.visual}" aria-hidden="true"><span></span><i></i><b></b></div>
        <div class="image-mask"></div>
      </button>
      <div class="result-info">
        <div>
          <h3>${item.name}</h3>
          <p>${item.budget}</p>
        </div>
        <strong>${item.index}%</strong>
      </div>
      <p class="short-reason">${item.reason}</p>
      <div class="tip-bar">${item.reminder}</div>
      <div class="product-actions">
        <button type="button" data-detail-product="${item.id}">查看详情</button>
        <button type="button" data-favorite="${item.id}">${state.favorites.includes(item.id) ? "已收藏" : "收藏"}</button>
      </div>
    </article>
  `;
}

function statusClass(status) {
  if (status === "新增推荐") return "new";
  if (status === "已调整") return "adjusted";
  if (status === "已收藏") return "saved";
  return "initial";
}

function compareCards(products) {
  return `
    <div class="compare-cards">
      ${products.map(item => `
        <article class="${state.compareList.includes(item.id) ? "compare-card selected" : "compare-card"}">
          <h3>${item.name}</h3>
          <p>${item.budget}</p>
          ${metric("稳", item.id === "trainer" || item.id === "skate" ? 5 : 4)}
          ${metric("风格", item.id === "runner" || item.id === "outdoor" ? 5 : 3)}
          ${metric("预算", item.id === "canvas" || item.id === "skate" ? 5 : 4)}
          ${metric("尺码", item.id === "trainer" || item.id === "outdoor" ? 4 : 3)}
        </article>
      `).join("")}
    </div>
  `;
}

function metric(label, score) {
  return `
    <div class="metric">
      <span>${label}</span>
      <div>${Array.from({ length: 5 }, (_, index) => `<i class="${index < score ? "on" : ""}"></i>`).join("")}</div>
    </div>
  `;
}

function detailModal() {
  const item = catalog.find(product => product.id === state.detailProduct) || currentProducts()[0];
  const saved = state.favorites.includes(item.id);
  return `
    <section class="modal-layer" aria-label="${item.name}详情">
      <div class="detail-drawer">
        <button class="modal-close" type="button" data-close-detail>关闭</button>
        <div class="drawer-image visual-${item.visual}">
          <div class="shoe shoe-${item.visual}" aria-hidden="true"><span></span><i></i><b></b></div>
          <div class="image-mask"></div>
        </div>
        <div class="drawer-main">
          <div class="drawer-title">
            <div>
              <h2>${item.name}</h2>
              <p>${item.budget}</p>
            </div>
            <strong>${item.index}%</strong>
          </div>
          <div class="drawer-tags">
            <span>${item.scene}</span>
            <span>${item.style}</span>
            <span>正品安心</span>
          </div>
          <article class="drawer-section"><span>AI 推荐理由</span><p>${item.reason}</p></article>
          <article class="drawer-section"><span>尺码 / 搭配 / 风险</span><p>${item.size} ${item.outfit} ${item.risk}</p></article>
          <div class="detail-actions">
            <button class="primary-btn" type="button" data-dewu-view="${item.id}">查看得物单品</button>
            <button class="secondary-btn teal" type="button" data-favorite="${item.id}">${saved ? "取消收藏" : "收藏到得物"}</button>
          </div>
          <article class="dewu-feedback">
            <p class="feedback-title">得物用户怎么说</p>
            <header>
              <strong>得物</strong>
              <span>${item.feedback.user} · ${item.feedback.time}</span>
            </header>
            <div>${item.feedback.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
            <p>${item.feedback.quote}</p>
            <button type="button" data-feedback-more>查看更多反馈</button>
          </article>
        </div>
      </div>
    </section>
  `;
}

function renderEnd() {
  screen.innerHTML = `
    <div class="view">
      <section class="end-card">
        <p class="eyebrow">AI潮流导购</p>
        <h1>这轮先帮你选到这里啦</h1>
      </section>
      <section class="panel">
        <h2>这次推荐对你有帮助吗？</h2>
        <div class="quick-grid feedback-choice">
          ${["挺准的", "还可以", "不太对"].map(item => `<button class="${state.endFeedback === item ? "selected" : ""}" type="button" data-end-feedback="${item}">${item}</button>`).join("")}
        </div>
      </section>
      <section class="panel">
        <h2>想让我下次更注意什么？</h2>
        <div class="quick-grid feedback-choice">
          ${["预算", "风格", "场景", "品牌/平台", "尺码舒适度"].map(item => `<button class="${state.endFocus.includes(item) ? "selected" : ""}" type="button" data-end-focus="${item}">${item}</button>`).join("")}
          <button class="${state.otherFocusOpen ? "selected" : ""}" type="button" data-open-other-focus>其他</button>
        </div>
        ${state.otherFocusOpen ? `
          <label class="custom-choice">
            <input id="otherFocusInput" type="text" value="${escapeHtml(state.otherFocus)}" placeholder="写一句就好">
            <button type="button" data-save-other-focus>保存</button>
          </label>
        ` : ""}
      </section>
      <div class="end-actions">
        <button class="primary-btn" type="button" data-reset-flow>再生成一轮</button>
        <button class="secondary-btn teal" type="button" data-submit-end>提交反馈</button>
        <button class="secondary-btn" type="button" data-leave-end>直接离开</button>
      </div>
      <p class="assistant-note" id="endTip">${state.endMessage || "反馈可选，点完就可以离开。"}</p>
    </div>
  `;
}

function render() {
  const views = [renderHome, renderIntent, renderRecommendations, renderEnd];
  views[state.step]();
  bindActions();
}

function bindActions() {
  document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => setStep(Number(button.dataset.next)));
  });
  document.querySelectorAll("[data-detail-product]").forEach(button => {
    button.addEventListener("click", () => {
      state.detailProduct = button.dataset.detailProduct;
      state.detailOpen = true;
      render();
    });
  });
  document.querySelectorAll("[data-favorite]").forEach(button => {
    button.addEventListener("click", () => toggleFavorite(button.dataset.favorite));
  });
  const refreshBtn = document.querySelector("#refreshBtn");
  if (refreshBtn) refreshBtn.addEventListener("click", () => {
    state.batch += 1;
    state.compareList = [];
    render();
  });
  const compareToggle = document.querySelector("#compareToggle");
  if (compareToggle) compareToggle.addEventListener("click", () => {
    state.compareOpen = !state.compareOpen;
    render();
  });
  document.querySelectorAll("[data-close-detail]").forEach(button => {
    button.addEventListener("click", () => {
      state.detailOpen = false;
      render();
    });
  });
  document.querySelectorAll("[data-dewu-view]").forEach(button => {
    button.addEventListener("click", () => {
      const tip = document.querySelector(".drawer-section p");
      if (tip) tip.textContent = "这里是静态演示：正式版本会进入得物对应单品页。";
    });
  });
  document.querySelectorAll("[data-feedback-more]").forEach(button => {
    button.addEventListener("click", () => {
      button.textContent = "正式版查看更多";
    });
  });
  document.querySelectorAll("[data-end]").forEach(button => {
    button.addEventListener("click", () => setStep(3));
  });
  document.querySelectorAll("[data-end-feedback]").forEach(button => {
    button.addEventListener("click", () => {
      state.endFeedback = button.dataset.endFeedback;
      renderEnd();
      bindActions();
    });
  });
  document.querySelectorAll("[data-end-focus]").forEach(button => {
    button.addEventListener("click", () => {
      const value = button.dataset.endFocus;
      state.endFocus = state.endFocus.includes(value)
        ? state.endFocus.filter(item => item !== value)
        : [...state.endFocus, value];
      renderEnd();
      bindActions();
    });
  });
  document.querySelectorAll("[data-open-other-focus]").forEach(button => {
    button.addEventListener("click", () => {
      state.otherFocusOpen = true;
      renderEnd();
      bindActions();
    });
  });
  document.querySelectorAll("[data-save-other-focus]").forEach(button => {
    button.addEventListener("click", () => {
      const input = document.querySelector("#otherFocusInput");
      state.otherFocus = input?.value.trim() || "";
      if (state.otherFocus && !state.endFocus.includes(state.otherFocus)) state.endFocus.push(state.otherFocus);
      renderEnd();
      bindActions();
    });
  });
  document.querySelectorAll("[data-reset-flow]").forEach(button => {
    button.addEventListener("click", resetFlow);
  });
  document.querySelectorAll("[data-submit-end]").forEach(button => {
    button.addEventListener("click", () => {
      state.endMessage = "感谢您，我会记住这个方向，下次帮你选得更准！";
      renderEnd();
      bindActions();
    });
  });
  document.querySelectorAll("[data-leave-end]").forEach(button => {
    button.addEventListener("click", () => {
      state.endMessage = "感谢您的参与，欢迎您下次再来！";
      renderEnd();
      bindActions();
    });
  });
}

function toggleFavorite(id) {
  state.favorites = state.favorites.includes(id)
    ? state.favorites.filter(item => item !== id)
    : [...state.favorites, id];
  render();
}

function resetFlow() {
  state.step = 0;
  state.need = "";
  state.intent = null;
  state.editingIntent = false;
  state.batch = 0;
  state.compareOpen = false;
  state.compareList = [];
  state.detailProduct = "";
  state.detailOpen = false;
  state.history = [];
  state.endFeedback = "";
  state.endFocus = [];
  state.otherFocusOpen = false;
  state.otherFocus = "";
  state.endMessage = "";
  renderProgress();
  render();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

backBtn.addEventListener("click", () => {
  const previous = state.history.pop();
  if (previous !== undefined) {
    state.step = previous;
    state.detailOpen = false;
    stepText.textContent = stepLabels[state.step] || "推荐";
    renderProgress();
    render();
  }
});

historyBtn.addEventListener("click", () => {
  const label = state.history.length ? `历史：${state.history.map(step => stepLabels[step]).join(" / ")}` : "还没有历史记录";
  stepText.textContent = label;
});

setStep(0, false);
