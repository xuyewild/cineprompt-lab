"use strict";

const copy = {
  skip: "跳到导演工作台", sections: "页面导航", language: "语言",
  studioNav: "运镜工坊", budgetNav: "算力计算器", partnersNav: "创作者工具栈",
  hero: "把镜头导演好。", intro: "先定构图，再预演运镜，最后为你的 AI 视频模型写好提示词。",
  free: "免费使用 · 无需登录", source: "开源代码 ↗",
  studio: "导演级运镜工坊", setup: "镜头设置", preset: "导演预设", ratio: "画幅", size: "景别",
  move: "运镜", lens: "焦段", light: "光影", subject: "主体与动作",
  subjectPlaceholder: "写下谁或什么在画面中，以及发生了什么。",
  monitor: "实时运镜模拟器", canvas: "包含取景安全框、对焦框与轨迹箭头的运镜预览",
  safeFrame: "取景安全框", replay: "从头播放", timeline: "播放进度", play: "播放", pause: "暂停",
  compiler: "提示词编译", compilerHint: "选择生成模型，再复制该模型的镜头提示词。",
  prompt: "提示词", negative: "负面提示词", settings: "参数建议", copy: "复制提示词",
  videoModel: "视频生成模型", copied: "已复制", copyFail: "已选中文本，请手动复制",
  budget: "AI 视频算力与浪费成本计算器", budgetHint: "估算先预演镜头、减少重复生成可省多少预算。",
  runtime: "成片总时长", shotLength: "平均单镜时长", rerolls: "每条可用镜头的生成次数",
  platform: "生成平台", attemptRate: "单次生成成本（美元）", exchangeRate: "每美元折合人民币",
  rateNote: "默认数值仅为可编辑的算例。请填入你的套餐单次成本和实际汇率。",
  shotCount: "总镜头数", savings: "预计节省预算", blind: "盲抽直接生成", rehearsed: "先做 24 fps 动态分镜预演",
  savingsNote: "本测算假设浪费的生成次数减少 55%–60%。实际节省取决于工作流程。",
  shotdeckHint: "生成视频前，离线制作分镜并以 24 fps 预演。",
  shotdeckCta: "打开 ShotDeck Studio ↗",
  partners: "创作者工具栈", partnersHint: "用于视频、声音、本地化及作品销售的工具。",
  studioCta: "了解 Wild Digital Studio B2B 定制服务 ↗"
};
const english = {
  play: "Play", pause: "Pause", copied: "Copied", copyFail: "Text selected. Copy it manually.",
  prompt: "Prompt", negative: "Negative prompt", settings: "Suggested settings"
};

const ratios = {
  "2.39:1": ["2.39:1 · Scope", "2.39:1 · 宽银幕", 2.39],
  "16:9": ["16:9 · Widescreen", "16:9 · 横屏", 16 / 9],
  "9:16": ["9:16 · Vertical", "9:16 · 竖屏", 9 / 16]
};
const sizes = {
  ECU: ["ECU · Extreme close-up", "ECU · 大特写", 2.6],
  CU: ["CU · Close-up", "CU · 特写", 1.9],
  MCU: ["MCU · Medium close-up", "MCU · 中近景", 1.48],
  MS: ["MS · Medium shot", "MS · 中景", 1.18],
  WS: ["WS · Wide shot", "WS · 全景", 0.94],
  Aerial: ["Aerial · Establishing", "Aerial · 航拍全景", 0.67]
};
const lenses = {
  24: ["24mm Wide", "24mm · 广角", 0.84],
  35: ["35mm Cinema", "35mm · 电影镜头", 1],
  50: ["50mm Prime", "50mm · 定焦", 1.08],
  85: ["85mm Anamorphic", "85mm · 变形宽银幕", 1.20]
};
const lights = {
  chiaroscuro: ["Chiaroscuro", "明暗对照", "#161b2a", "#ac9a73"],
  gold: ["Golden Hour", "黄金时刻", "#38271e", "#eeb263"],
  neon: ["Neon Cyberpunk", "赛博霓虹", "#172c42", "#e8b86d"],
  overcast: ["Soft Overcast", "阴天柔光", "#253441", "#cad4dc"],
  rim: ["Volumetric Rim", "体积轮廓光", "#21343c", "#b7d4ac"]
};
const moves = {
  in: ["Dolly In", "轨道推近",
    "Move steadily toward the subject, starting wide enough to show depth and ending in a tight hold.",
    "沿轨道平稳靠近主体，起幅交代空间纵深，落幅收紧后停住。", 5, "medium"],
  out: ["Dolly Out", "轨道拉远",
    "Begin near the subject and pull straight back to reveal the surrounding space. Hold the wide frame.",
    "从主体近处沿直线后拉，逐步露出周围空间，停在宽阔构图。", 5, "medium"],
  orbit: ["360° Orbit", "360° 环绕",
    "Circle the subject at a steady radius and level height, keeping the subject framed as foreground and background shift. Finish on the starting axis.",
    "以恒定半径和高度环绕主体，前后景发生视差变化，主体保持在框内，最终回到起始轴线。", 10, "medium"],
  crane: ["Crane Up", "升降摇臂上升",
    "Rise smoothly from the starting eyeline while tilting down to retain the subject. Settle on a higher reveal.",
    "从起始视线高度平稳升起，同时俯摇保留主体，落幅交代更高视点下的空间。", 6, "medium"],
  low: ["Low-Angle Push", "低机位推进",
    "Start near floor level, push forward and keep the slight upward angle as the subject fills the frame.",
    "从接近地面的机位向前推进，保持轻微仰角，让主体逐步充满画面。", 5, "medium"],
  dive: ["FPV Dive", "FPV 俯冲",
    "Descend from above on a forward arc, level out before reaching the subject and finish with a readable hold.",
    "从上方沿前向弧线下降，抵达主体前拉平，最后短暂停稳让画面可读。", 6, "high"],
  handheld: ["Handheld Tracking", "手持跟拍",
    "Track alongside the subject with restrained handheld drift and foreground parallax. Keep focus locked and settle at the end.",
    "在主体侧面跟拍，保留克制的手持浮动和前景视差，锁定焦点，结尾收稳。", 6, "medium"],
  whip: ["Whip Pan", "甩镜",
    "Hold briefly, whip horizontally with a short burst of directional blur, then settle on the destination framing.",
    "起幅略停，快速水平甩向目标，只有转动瞬间出现方向性模糊，再在目标构图收稳。", 4, "high"]
};
const presets = {
  cyber: ["Cyber Rain Chase", "赛博雨夜追逐", "2.39:1", "WS", "handheld", "35", "neon",
    "A courier runs through a rain-soaked arcade. A passing column briefly wipes the frame, then the courier emerges through a band of cyan light.",
    "信使跑过被雨浸湿的拱廊，掠过前景立柱时画面短暂被遮挡，随后信使穿入一束青色灯光。"],
  darkroom: ["Suspense Darkroom CU", "悬疑暗房特写", "16:9", "CU", "in", "85", "chiaroscuro",
    "A photographer watches a portrait emerge in a developer tray. Their eyes stop on a figure at the edge of the print.",
    "摄影师看着相纸在显影盘中逐渐显影，目光停在照片边缘出现的人影上。"],
  aerial: ["Epic Aerial Reveal", "史诗航拍开场", "2.39:1", "Aerial", "dive", "24", "gold",
    "Clouds part over a cliffside observatory. The camera descends past the ridge as the isolated building catches first light.",
    "云层从悬崖边的观测站上方散开，摄影机掠过山脊下降，晨光落在孤立建筑上。"],
  product: ["Minimalist Product Macro", "极简商业产品微距", "16:9", "ECU", "orbit", "85", "overcast",
    "A frosted perfume bottle stands on a dark plinth. A slim highlight travels along the glass and reveals its beveled edge.",
    "磨砂香水瓶立在深色台座上，一线高光沿玻璃移动，露出斜切边缘。"],
  vertical: ["Vertical Drama Twist", "竖屏漫剧高能反转", "9:16", "MCU", "whip", "50", "chiaroscuro",
    "A woman checks a locked door. The camera whips to the hallway mirror, where someone appears behind her as her expression goes still.",
    "女人确认门已锁好，镜头甩向走廊的镜子，镜中显出她身后的人，她的表情顿住。"],
  bamboo: ["Wuxia Bamboo Duel", "东方竹林动作调度", "2.39:1", "WS", "crane", "35", "rim",
    "Two performers face each other on a bamboo path, holding a charged pause. Wind bends the bamboo as the rising camera reveals the distance between them.",
    "两名侠客在竹径两端相对而立，短暂停顿积蓄张力。风压弯竹梢，升起的镜头揭示两人之间的距离。"]
};

const models = {
  kling: { name: ["Kling", "可灵"], avoid: ["rubbery motion, drifting face, warped hands", "橡皮质感的动作、面部漂移、手部扭曲"] },
  runway: { name: ["Runway Gen-4", "Runway Gen-4"], avoid: ["frame jitter, cutaways, shifting identity", "画面抖动、插入切镜、身份变化"] },
  veo: { name: ["Google Veo", "Google Veo"], avoid: ["unscripted dialogue, abrupt cuts, logo overlays", "额外对白、突兀切镜、标志叠层"] },
  jimeng: { name: ["Jimeng", "即梦"], avoid: ["texture flicker, extra people, garbled captions", "纹理闪烁、额外人物、乱码字幕"] },
  hailuo: { name: ["Hailuo", "海螺"], avoid: ["teleporting subject, duplicate limbs, background warping", "主体瞬移、重复肢体、背景扭曲"] },
  sora: { name: ["Sora", "Sora"], avoid: ["broken continuity, unmotivated angle changes, drifting props", "连续性断裂、无动机换角、道具漂移"] }
};

const fallbackRows = [
  ["elevenlabs", "ElevenLabs", "AI voice and Foley sound effects", "AI 配音与拟音音效", "https://elevenlabs.io/", "Explore ElevenLabs", "访问 ElevenLabs"],
  ["hailuo", "Hailuo AI", "MiniMax video generation", "MiniMax 视频生成", "https://hailuoai.video/", "Explore Hailuo", "访问海螺"],
  ["runway", "Runway", "Gen-4 video generation", "Gen-4 视频生成", "https://runwayml.com/", "Explore Runway", "访问 Runway"],
  ["heygen", "HeyGen", "AI localization and avatars", "AI 本地化与数字人", "https://www.heygen.com/", "Explore HeyGen", "访问 HeyGen"],
  ["kling", "Kling AI", "AI video with motion and physics controls", "AI 视频动作与物理控制", "https://klingai.com/", "Explore Kling", "访问可灵"],
  ["creem", "Creem", "Merchant of record for global creators", "面向全球创作者的名义商户服务", "https://www.creem.io/", "Explore Creem", "访问 Creem"]
];
const fallbackPartners = fallbackRows.map(([id, name, role_en, role_zh, official_url, cta_en, cta_zh]) => ({
  id, name, role_en, role_zh, commission_note_en: "Official link", commission_note_zh: "官方链接",
  official_url, affiliate_url: "", affiliate_enabled: false, cta_en, cta_zh
}));

const byId = (id) => document.getElementById(id);
const canvas = byId("viewfinder");
const ctx = canvas.getContext("2d");
const presetsInput = byId("preset");
const timeline = byId("timeline");
const fields = { ratio: ratios, size: sizes, move: moves, lens: lenses, light: lights };
const platformIds = ["kling", "runway", "veo", "hailuo", "jimeng"];
const framesPerSecond = 24;
const totalFrames = 144;
let frame = 0;
let playback = null;
let animationId = 0;
let lang = "en";
let scene = "cyber";
let usePresetSubject = true;
let selectedModel = "kling";
let partners = fallbackPartners;
let copyFeedback = "";
let copyTimer;
let ratePlatform = platformIds[0];
const platformRates = new Map();

function local(en, zh) {
  return lang === "en" ? en : zh;
}

function name(entry) {
  return entry[lang === "en" ? 0 : 1];
}

function fillSelect(element, entries, selected) {
  element.replaceChildren(...entries.map(([value, label]) => new Option(label, value)));
  element.value = selected;
}

function choosePreset(id) {
  scene = id;
  usePresetSubject = true;
  const [,, ratio, size, move, lens, light] = presets[id];
  Object.entries({ ratio, size, move, lens, light }).forEach(([key, value]) => {
    byId(key).value = value;
  });
  byId("subject").value = presets[id][lang === "en" ? 7 : 8];
  setFrame(0);
  if (playback) playback = { time: null, from: 0 };
  updateShot();
}

function updateShot() {
  byId("monitor-spec").textContent = byId("ratio").value + " / 24 FPS";
  byId("move-readout").textContent = name(moves[byId("move").value]);
  renderMonitor();
  compilePrompt();
}

function compilePrompt() {
  const subject = byId("subject").value.trim() ||
    local("The subject holds position in the scene.", "主体在场景中保持位置。");
  const ratio = byId("ratio").value;
  const size = name(sizes[byId("size").value]);
  const lens = name(lenses[byId("lens").value]);
  const light = name(lights[byId("light").value]);
  const move = moves[byId("move").value];
  const motion = move[lang === "en" ? 2 : 3];
  const duration = move[4];
  const strength = move[5] === "high" ? local("high", "高") : local("medium", "中");
  const framing = [ratio, size, lens, light].join(" / ");
  const line = (en, zh, value) => local(en + ": ", zh + "：") + value;
  const briefs = {
    kling: [
      line("Subject and motion", "主体动态", subject),
      line("Framing and light", "构图与光影", framing),
      line("Camera path", "摄影机轨迹", name(move) + " · " + motion),
      local("Retain subject identity and grounded motion through the final frame.", "从起幅到落幅保持主体身份一致，动作有真实落点。")
    ],
    runway: [
      subject,
      motion,
      local("Compose as a continuous shot with ", "以单镜头连贯呈现，画面规格为 ") + framing + local(". Keep the movement smooth.", "。运动保持平顺。")
    ],
    veo: [
      line("Scene and action", "场景与动作", subject),
      line("Cinematography", "摄影设计", framing + ". " + motion),
      line("Audio", "声音", local("Natural on-location ambience, no added music or unscripted dialogue.", "保留自然环境声，不加配乐或额外对白。"))
    ],
    jimeng: [
      line("Visual subject", "画面主体", subject),
      line("Shot composition", "景别构图", framing),
      line("Camera and landing", "运镜与落幅", motion),
      local("Maintain stable color and legible framing through the settle.", "收镜时保持色调稳定，构图清楚。")
    ],
    hailuo: [
      line("Opening shot", "起幅", framing),
      line("Action beat", "动作节拍", subject),
      line("Camera movement", "摄影机运动", motion),
      local("Keep a single shot and let the final composition settle.", "全程保持单镜头，让最终构图稳下来。")
    ],
    sora: [
      line("Storyboard beat", "分镜节点", local("One continuous shot over ", "一条持续 ") + duration + local(" seconds.", " 秒的连续镜头。")),
      line("Subject action", "主体动作", subject),
      line("Camera and light", "摄影机与光线", framing + ". " + motion),
      local("Carry costume, props, and light direction into the closing frame.", "服装、道具和光线方向连续保持到最后一帧。")
    ]
  };

  const compatibility = {
    kling: local("Use a separate negative field when your version offers one.", "当前版本有独立负面提示栏时，将负面词单独粘贴。"),
    runway: local("Use the positive prompt alone. Treat the negative list as a review checklist.", "生成时使用正向提示词，负面词清单用于出片检查。"),
    veo: local("Set aspect ratio and the closest available duration in your interface.", "请在生成界面设置画幅，并选用最接近的可用时长。"),
    jimeng: local("Set aspect ratio and duration in the workflow you use.", "请在当前生成工作流里设置画幅和时长。"),
    hailuo: local("Keep the camera action in the prompt, and select the nearest available duration.", "把运镜描述保留在提示词中，并选用最接近的可用时长。"),
    sora: local("Use this as one storyboard beat where storyboard controls are available.", "支持分镜的界面中，可将这段作为一个分镜节点。")
  };
  byId("prompt-text").textContent = briefs[selectedModel].join("\n");
  byId("negative-text").textContent = models[selectedModel].avoid[lang === "en" ? 0 : 1];
  byId("settings-text").textContent = local(
    "Target " + duration + " s / " + strength + " motion / " + ratio + ". ",
    "目标 " + duration + " 秒 / 运镜强度 " + strength + " / " + ratio + "。"
  ) + compatibility[selectedModel];
  setCopyFeedback("");
}

function setModel(model, focus = false) {
  selectedModel = model;
  byId("model-tabs").querySelectorAll("button").forEach((button) => {
    const selected = button.dataset.model === model;
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
    if (selected && focus) button.focus();
  });
  byId("prompt-panel").setAttribute("aria-labelledby", "model-" + model);
  compilePrompt();
}

function setCopyFeedback(result) {
  clearTimeout(copyTimer);
  copyFeedback = result;
  byId("copy-status").textContent = result ? local(english[result], copy[result]) : "";
  if (result) copyTimer = setTimeout(() => setCopyFeedback(""), 3300);
}

function composedPrompt() {
  return ["prompt", "negative", "settings"].map((key) => {
    return local(english[key] + ":\n", copy[key] + "：\n") + byId(key + "-text").textContent;
  }).join("\n\n");
}

function selectPrompt() {
  const selection = window.getSelection();
  const range = document.createRange();
  range.selectNodeContents(byId("prompt-panel"));
  selection.removeAllRanges();
  selection.addRange(range);
}

async function copyPrompt() {
  const text = composedPrompt();
  try {
    await navigator.clipboard.writeText(text);
    setCopyFeedback("copied");
    return;
  } catch {
    const scratch = document.createElement("textarea");
    scratch.value = text;
    scratch.readOnly = true;
    scratch.style.position = "fixed";
    scratch.style.left = "-9999px";
    document.body.append(scratch);
    scratch.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      // Select the visible brief when the browser blocks both copy APIs.
    } finally {
      scratch.remove();
      byId("copy").focus();
    }
    if (!copied) selectPrompt();
    setCopyFeedback(copied ? "copied" : "copyFail");
  }
}

function formatNumber(value, options = {}) {
  return new Intl.NumberFormat(local("en-US", "zh-CN"), options).format(value);
}

function currency(value, symbol) {
  return symbol + formatNumber(value, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function moneyRange(low, high, symbol) {
  const start = currency(low, symbol);
  const end = currency(high, symbol);
  return start === end ? start : start + " – " + end;
}

function updateBudget() {
  const runtime = byId("runtime").valueAsNumber;
  const shotLength = byId("shot-length").valueAsNumber;
  const rerolls = byId("rerolls").valueAsNumber;
  const price = byId("attempt-rate");
  const exchange = byId("exchange-rate");
  const shots = Math.ceil(runtime / shotLength);
  const total = shots * rerolls;
  const waste = total - shots;
  // Round the avoided attempts down so the scenario never overstates reductions.
  const savedMin = Math.floor(waste * 55 / 100);
  const savedMax = Math.floor(waste * 60 / 100);
  const usd = price.validity.valid && Number.isFinite(price.valueAsNumber) ? price.valueAsNumber : null;
  const fx = exchange.validity.valid && Number.isFinite(exchange.valueAsNumber) ? exchange.valueAsNumber : null;
  const estimable = usd !== null && Number.isFinite(total * usd);
  const convertible = estimable && fx !== null && Number.isFinite(total * usd * fx);
  const shown = (node, available, build) => { byId(node).textContent = available ? build() : "—"; };

  byId("runtime-value").textContent = runtime + local(" s", " 秒");
  byId("shot-length-value").textContent = shotLength + local(" s", " 秒");
  byId("rerolls-value").textContent = rerolls + "×";
  byId("shot-count").textContent = formatNumber(shots);
  shown("savings-usd", estimable, () => moneyRange(savedMin * usd, savedMax * usd, "$"));
  shown("savings-cny", convertible, () => moneyRange(savedMin * usd * fx, savedMax * usd * fx, "¥"));
  shown("blind-cost", estimable, () => currency(total * usd, "$"));
  shown("rehearsed-cost", estimable, () => moneyRange((total - savedMax) * usd, (total - savedMin) * usd, "$"));
  byId("rehearsed-bar").style.width = ((total - savedMin) / total * 100) + "%";

  const range = (a, b) => a === b ? formatNumber(a) : formatNumber(a) + "–" + formatNumber(b);
  const attempts = (count, wasted) => local(
    count + " total attempts / " + wasted + " wasted",
    "生成 " + count + " 次 / 浪费 " + wasted + " 次"
  );
  byId("blind-attempts").textContent = attempts(formatNumber(total), formatNumber(waste));
  byId("rehearsed-attempts").textContent = attempts(range(total - savedMax, total - savedMin), range(waste - savedMax, waste - savedMin));
}

function secureUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
  } catch {
    return "";
  }
}

function affiliateUrl(partner) {
  return partner.affiliate_enabled === true && typeof partner.affiliate_url === "string"
    ? secureUrl(partner.affiliate_url.trim()) : "";
}

function renderPartners() {
  const cards = partners.map((partner) => {
    const referral = affiliateUrl(partner);
    const card = document.createElement("article");
    card.className = "partner";
    card.dataset.partner = partner.id;

    const title = document.createElement("h3");
    title.textContent = partner.name;
    const role = document.createElement("p");
    role.textContent = local(partner.role_en, partner.role_zh);
    const note = document.createElement("p");
    note.className = "partner-note";
    note.textContent = referral
      ? local(partner.commission_note_en, partner.commission_note_zh)
      : local("Official link", "官方链接");
    const link = document.createElement("a");
    link.textContent = local(partner.cta_en, partner.cta_zh) + " ↗";
    link.href = referral || secureUrl(partner.official_url);
    if (referral) link.rel = "sponsored";
    card.append(title, role, note, link);
    return card;
  });
  byId("partner-grid").replaceChildren(...cards);
  byId("partner-disclosure").textContent = partners.some(affiliateUrl)
    ? local("Marked affiliate links may earn Wild Digital Studio a commission.", "标注为联盟链接的入口可能为 Wild Digital Studio 带来佣金。")
    : local("These links go directly to provider websites. Wild Digital Studio receives no commission from these links.",
      "当前链接直达厂商官网。Wild Digital Studio 不会从这些链接获得佣金。");
}

async function loadPartners() {
  // Local files already have the full official-link list. Browsers block file:// fetch.
  if (location.protocol === "file:") return;
  try {
    const response = await fetch("./affiliates.json");
    if (!response.ok) return;
    const data = await response.json();
    const keys = ["id", "name", "role_en", "role_zh", "commission_note_en", "commission_note_zh", "cta_en", "cta_zh"];
    if (Array.isArray(data.partners) && data.partners.length > 0 && data.partners.every((partner) =>
      partner && secureUrl(partner.official_url) && keys.every((key) => typeof partner[key] === "string" && partner[key].trim()))) {
      partners = data.partners;
      renderPartners();
    }
  } catch {
    // The bundled links remain available when the configuration cannot be read.
  }
}

const pathPoints = {
  in: [[-.42, .37], [.1, .18], [.55, -.35]],
  out: [[.55, -.35], [.1, .18], [-.42, .37]],
  orbit: [[.57, .18], [.32, -.37], [-.24, -.48], [-.58, -.12], [-.34, .35], [.23, .44], [.57, .18]],
  crane: [[-.38, .38], [-.05, .11], [.11, -.16], [.16, -.48]],
  low: [[-.53, .44], [-.08, .32], [.58, .11]],
  dive: [[-.52, -.44], [-.31, -.2], [.12, .23], [.59, .34]],
  handheld: [[-.58, .17], [-.35, -.04], [-.13, .08], [.11, -.12], [.35, .02], [.56, -.18]],
  whip: [[-.55, .02], [-.15, .07], [.21, .06], [.57, -.06]]
};

function drawLine(points, color, weight = 1) {
  ctx.beginPath();
  points.forEach(([x, y], index) => {
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = color;
  ctx.lineWidth = weight;
  ctx.stroke();
}

function cameraPose(move, t) {
  const smooth = t * t * (3 - 2 * t);
  const pan = Math.max(0, Math.min(1, (t - .3) / .22));
  const poses = {
    in: [.79 + smooth * .5, 0, 0, 0, .02],
    out: [1.26 - smooth * .54, 0, 0, 0, .02],
    orbit: [1, t * Math.PI * 2 + .28, 0, 0, .04],
    crane: [1.02 - smooth * .14, -.2, 0, -.17 + smooth * .29, -.15 + smooth * .6],
    low: [.82 + smooth * .54, -.18, 0, .12, -.4 + smooth * .09],
    dive: [.54 + smooth * .64, .36 - smooth * .45, -.16 * (1 - smooth), smooth * .16, .64 * (1 - smooth)],
    handheld: [.97 + Math.sin(t * 18) * .018, -.12 + smooth * .33, -.15 + smooth * .29 + Math.sin(t * 30) * .016, Math.sin(t * 27) * .019, .03],
    whip: [1, -.21 + pan * .62, -.27 + pan * .54, 0, .01]
  };
  return poses[move];
}

function strokeWorld(points, project, color, width) {
  drawLine(points.map(project), color, width);
}

function wireBox(project, x, z, width, depth, bottom, top, color, weight = 1) {
  const xs = [x - width / 2, x + width / 2];
  const zs = [z - depth / 2, z + depth / 2];
  const loop = (y) => [[xs[0], y, zs[0]], [xs[1], y, zs[0]], [xs[1], y, zs[1]], [xs[0], y, zs[1]], [xs[0], y, zs[0]]];
  const low = loop(bottom);
  const high = loop(top);
  strokeWorld(low, project, color, weight);
  strokeWorld(high, project, color, weight);
  low.slice(0, 4).forEach((point, index) => strokeWorld([point, high[index]], project, color, weight));
}

function figure(project, x, z, color, time) {
  const head = [];
  for (let i = 0; i <= 8; i++) {
    const angle = i / 8 * Math.PI * 2;
    head.push([x + Math.cos(angle) * .21, 1.58 + Math.sin(angle) * .26, z]);
  }
  strokeWorld(head, project, color, 1.45);
  strokeWorld(head.map(([hx, y]) => [x, y, z + (hx - x) * .73]), project, color);
  strokeWorld([[x, 1.32, z], [x, 1.2, z]], project, color);
  strokeWorld([[x - .45, 1.09, z], [x - .22, 1.22, z], [x + .22, 1.22, z], [x + .45, 1.09, z],
    [x + .25, .56, z], [x - .24, .56, z], [x - .45, 1.09, z]], project, color, 1.4);
  const stride = scene === "cyber" ? Math.sin(time * Math.PI * 6) * .41 : .06;
  strokeWorld([[x - .15, .56, z], [x - .24, .26, z + stride], [x - .3, 0, z + stride * 1.5]], project, color, 1.35);
  strokeWorld([[x + .15, .56, z], [x + .24, .26, z - stride], [x + .3, 0, z - stride * 1.5]], project, color, 1.35);
  strokeWorld([[x - .45, 1.09, z], [x - .56, .77, z - stride], [x - .48, .61, z - stride * 1.5]], project, color);
  strokeWorld([[x + .45, 1.09, z], [x + .56, .77, z + stride], [x + .48, .61, z + stride * 1.5]], project, color);
}

function drawSet(project, color, t) {
  const ground = "#3a60755c";
  for (let i = -7; i <= 7; i++) {
    strokeWorld([[i, 0, -7], [i, 0, 7]], project, ground);
    strokeWorld([[-7, 0, i], [7, 0, i]], project, ground);
  }
  if (scene === "product") {
    wireBox(project, 0, 0, 1.3, 1.05, 0, .27, "#6eb1c88d");
    wireBox(project, 0, 0, .59, .41, .27, 1.18, color, 1.5);
    wireBox(project, 0, 0, .30, .25, 1.18, 1.4, color, 1.35);
    return [0, 1, 0];
  }
  if (scene === "aerial") {
    strokeWorld([[-6, .15, -2], [-3, .76, -1], [-1, .38, 0], [1, .28, 1], [3, .08, 2], [6, -.62, 3]], project, color);
    wireBox(project, 0, 0, 1.7, 1.2, 0, 1, color, 1.5);
    strokeWorld([[-.85, 1, -.6], [0, 1.72, 0], [.85, 1, .6]], project, color, 1.4);
    strokeWorld([[-.85, 1, .6], [0, 1.72, 0], [.85, 1, -.6]], project, color);
    return [0, 1, 0];
  }
  if (scene === "bamboo") {
    for (let i = 0; i < 7; i++) {
      const x = (i % 2 === 0 ? -1 : 1) * (2.5 + (i % 3) * .35);
      const z = i - 3;
      strokeWorld([[x, 0, z], [x + .17, 1.9, z], [x + .36, 3.5, z]], project, "#8cb29e90", 1.4);
      strokeWorld([[x + .1, 1.25, z], [x + .75, 1.63, z - .25]], project, "#8cb29e70");
    }
    figure(project, -.85, 0, color, t);
    figure(project, .85, .23, "#8ec6b1", t);
    return [0, 1.32, 0];
  }
  if (scene === "cyber") {
    for (let z = -6; z <= 4; z += 2) {
      strokeWorld([[-2.9, 0, z], [-2.9, 2.5, z], [2.9, 2.5, z], [2.9, 0, z]], project, "#549cb176");
      strokeWorld([[-2.9, 2.48, z], [2.9, 2.48, z]], project, "#56cce386", 1.35);
      strokeWorld([[-2.9, .06, z], [2.9, .06, z]], project, "#78b6cf54");
    }
    strokeWorld([[-2.9, 2.45, -7], [-2.9, 2.45, 6]], project, "#549cb176");
    strokeWorld([[2.9, 2.45, -7], [2.9, 2.45, 6]], project, "#549cb176");
  }
  if (scene === "darkroom") wireBox(project, .7, -.42, 2.8, 1.1, 0, .71, "#8f74637a");
  if (scene === "vertical") {
    strokeWorld([[.86, 0, -1], [.86, 2.23, -1], [1.65, 2.23, -1], [1.65, 0, -1]], project, "#63a2b9a1", 1.5);
    figure(project, 1.26, -1.13, "#7ea2b166", t);
  }
  figure(project, 0, 0, color, t);
  return [0, 1.55, 0];
}

function drawPath(move, left, top, width, height, t) {
  const scale = Math.min(width * .24, height * .31);
  const cx = left + width - scale * .79;
  const cy = top + height - scale * .72;
  const points = pathPoints[move].map(([x, y]) => [cx + x * scale, cy + y * scale]);
  drawLine(points, "#51cef6d0", 1.25);
  const [px, py] = points.at(-2);
  const [x, y] = points.at(-1);
  const angle = Math.atan2(y - py, x - px);
  const tip = (offset) => [x - Math.cos(angle + offset) * 6, y - Math.sin(angle + offset) * 6];
  drawLine([tip(.56), [x, y], tip(-.56)], "#80e1ff", 1.35);

  const progress = t * (points.length - 1);
  const index = Math.min(Math.floor(progress), points.length - 2);
  const along = progress - index;
  const [ax, ay] = points[index];
  const [bx, by] = points[index + 1];
  ctx.beginPath();
  ctx.arc(ax + (bx - ax) * along, ay + (by - ay) * along, 2.6, 0, Math.PI * 2);
  ctx.fillStyle = "#d0f4ff";
  ctx.fill();
}

function drawGuides(left, top, width, height) {
  const right = left + width;
  const bottom = top + height;
  ctx.strokeStyle = "#38bdf89c";
  ctx.lineWidth = 1;
  ctx.strokeRect(left, top, width, height);
  const inset = Math.min(width, height) * .045;
  ctx.setLineDash([3, 4]);
  ctx.strokeStyle = "#71d0fa71";
  ctx.strokeRect(left + inset, top + inset, width - inset * 2, height - inset * 2);
  ctx.setLineDash([]);

  for (const fraction of [1 / 3, 2 / 3]) {
    drawLine([[left + width * fraction, top], [left + width * fraction, bottom]], "#82bdd33e");
    drawLine([[left, top + height * fraction], [right, top + height * fraction]], "#82bdd33e");
  }
  const centerX = left + width / 2;
  const centerY = top + height / 2;
  drawLine([[centerX - 7, centerY], [centerX + 7, centerY]], "#89d6f686");
  drawLine([[centerX, centerY - 7], [centerX, centerY + 7]], "#89d6f686");
  for (const [x, y, dx, dy] of [[left, top, 1, 1], [right, top, -1, 1], [left, bottom, 1, -1], [right, bottom, -1, -1]]) {
    drawLine([[x, y + dy * 11], [x, y], [x + dx * 11, y]], "#5ed4ff", 1.65);
  }
}

function renderMonitor() {
  if (!ctx) return;
  const { width, height } = canvas.getBoundingClientRect();
  if (width < 1 || height < 1) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const pixelWidth = Math.round(width * dpr);
  const pixelHeight = Math.round(height * dpr);
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = "#080c13";
  ctx.fillRect(0, 0, width, height);

  const ratio = ratios[byId("ratio").value][2];
  const frameWidth = Math.min(width - 28, (height - 54) * ratio);
  const frameHeight = frameWidth / ratio;
  const left = (width - frameWidth) / 2;
  const top = (height - frameHeight) / 2 - 5;
  const middleX = left + frameWidth / 2;
  const middleY = top + frameHeight / 2;
  const [, , tint, subjectColor] = lights[byId("light").value];
  const glow = ctx.createRadialGradient(middleX, middleY, 0, middleX, middleY, Math.max(frameWidth, frameHeight) * .56);
  glow.addColorStop(0, tint);
  glow.addColorStop(.56, "#0e1925");
  glow.addColorStop(1, "#090e17");
  ctx.fillStyle = glow;
  ctx.fillRect(left, top, frameWidth, frameHeight);

  const move = byId("move").value;
  const t = frame / (totalFrames - 1);
  const [zoom, yaw, shiftX, shiftY, pitch] = cameraPose(move, t);
  const visualScale = frameHeight * .285 * zoom *
    sizes[byId("size").value][2] * lenses[byId("lens").value][2];
  const sin = Math.sin(yaw);
  const cos = Math.cos(yaw);
  const project = ([x, y, z]) => {
    const depth = z * cos + x * sin;
    const lateral = x * cos - z * sin;
    const perspective = 1 / Math.max(.41, 1 - depth * .085);
    return [
      middleX + shiftX * frameWidth + lateral * visualScale * perspective,
      middleY + shiftY * frameHeight - (y - 1.18 + depth * (.21 + pitch * .39)) * visualScale * perspective
    ];
  };

  ctx.save();
  ctx.beginPath();
  ctx.rect(left, top, frameWidth, frameHeight);
  ctx.clip();
  const center = drawSet(project, subjectColor, t);
  if (scene === "cyber") {
    for (let i = 0; i < 47; i++) {
      const x = left + ((i * 79 + frame * 1.8) % frameWidth);
      const y = top + ((i * 43 + frame * 7) % frameHeight);
      drawLine([[x, y], [x - 3, y + 10 + i % 9]], "#7fc9e331");
    }
  }
  drawGuides(left, top, frameWidth, frameHeight);
  const [fx, fy] = project(center);
  const box = Math.max(9, Math.min(22, visualScale * .27));
  ctx.strokeStyle = "#ffd28bb0";
  ctx.lineWidth = 1.1;
  ctx.strokeRect(fx - box, fy - box, box * 2, box * 2);
  drawPath(move, left, top, frameWidth, frameHeight, t);
  ctx.restore();
  // Keep the framing stroke crisp on both sides of the crop boundary.
  ctx.strokeStyle = "#38bdf88c";
  ctx.lineWidth = 1;
  ctx.strokeRect(left, top, frameWidth, frameHeight);
}

function setFrame(value) {
  frame = value;
  timeline.value = String(frame);
  const two = (number) => String(number).padStart(2, "0");
  const code = "00:00:" + two(Math.floor(frame / framesPerSecond)) + ":" + two(frame % framesPerSecond);
  byId("timecode").textContent = code;
  timeline.setAttribute("aria-valuetext", code);
  renderMonitor();
}

function drawPlayback(now) {
  if (!playback) return;
  playback.time ??= now;
  const next = Math.min(totalFrames - 1, playback.from + Math.floor((now - playback.time) * framesPerSecond / 1000));
  if (next !== frame) setFrame(next);
  if (next < totalFrames - 1) animationId = requestAnimationFrame(drawPlayback);
  else stopPlayback();
}

function renderTransport() {
  byId("play-icon").textContent = playback ? "❚❚" : "▶";
  byId("play-label").textContent = playback ? local(english.pause, copy.pause) : local(english.play, copy.play);
}

function stopPlayback() {
  cancelAnimationFrame(animationId);
  playback = null;
  renderTransport();
}

function startPlayback(from) {
  cancelAnimationFrame(animationId);
  setFrame(from);
  playback = { time: null, from };
  renderTransport();
  animationId = requestAnimationFrame(drawPlayback);
}

const englishDefaults = new Map(
  [...document.querySelectorAll("[data-i], [data-aria], [data-placeholder], [data-title]")].map((node) => [
    node, {
      text: node.textContent,
      aria: node.getAttribute("aria-label"),
      placeholder: node.getAttribute("placeholder"),
      title: node.getAttribute("title")
    }
  ])
);

function renderLanguage() {
  document.documentElement.lang = local("en", "zh-CN");
  englishDefaults.forEach((initial, node) => {
    if (node.dataset.i) node.textContent = local(initial.text, copy[node.dataset.i]);
    if (node.dataset.aria) node.setAttribute("aria-label", local(initial.aria, copy[node.dataset.aria]));
    if (node.dataset.placeholder) node.placeholder = local(initial.placeholder, copy[node.dataset.placeholder]);
    if (node.dataset.title) node.title = local(initial.title, copy[node.dataset.title]);
  });
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.setAttribute("aria-pressed", String(lang === button.dataset.lang));
  });
  fillSelect(presetsInput, Object.entries(presets).map(([key, value]) => [key, name(value)]), presetsInput.value || scene);
  Object.entries(fields).forEach(([id, entries]) => {
    const el = byId(id);
    fillSelect(el, Object.entries(entries).map(([key, value]) => [key, name(value)]), el.value || Object.keys(entries)[0]);
  });
  fillSelect(byId("platform"), platformIds.map((id) => [id, name(models[id].name)]), byId("platform").value || ratePlatform);
  byId("model-tabs").querySelectorAll("[data-model]").forEach((tab) => {
    tab.textContent = name(models[tab.dataset.model].name);
  });
  if (usePresetSubject) byId("subject").value = presets[scene][lang === "en" ? 7 : 8];
  const feedback = copyFeedback;
  updateShot();
  setCopyFeedback(feedback);
  updateBudget();
  renderTransport();
  renderPartners();
}

Object.keys(models).forEach((model) => {
  const tab = document.createElement("button");
  tab.type = "button";
  tab.role = "tab";
  tab.dataset.model = model;
  tab.id = "model-" + model;
  tab.setAttribute("aria-controls", "prompt-panel");
  tab.addEventListener("click", () => setModel(model));
  byId("model-tabs").append(tab);
});
byId("model-tabs").addEventListener("keydown", (event) => {
  const keys = Object.keys(models);
  const index = keys.indexOf(selectedModel);
  const next = {
    ArrowRight: keys[(index + 1) % keys.length],
    ArrowLeft: keys[(index + keys.length - 1) % keys.length],
    Home: keys[0],
    End: keys.at(-1)
  }[event.key];
  if (next) {
    event.preventDefault();
    setModel(next, true);
  }
});

presetsInput.addEventListener("change", () => choosePreset(presetsInput.value));
Object.keys(fields).forEach((id) => byId(id).addEventListener("change", updateShot));
byId("subject").addEventListener("input", () => {
  usePresetSubject = false;
  compilePrompt();
});
document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => {
    if (lang === button.dataset.lang) return;
    lang = button.dataset.lang;
    renderLanguage();
  });
});
byId("play").addEventListener("click", () => {
  if (playback) stopPlayback();
  else startPlayback(frame === totalFrames - 1 ? 0 : frame);
});
byId("replay").addEventListener("click", () => startPlayback(0));
timeline.addEventListener("input", () => {
  stopPlayback();
  setFrame(timeline.valueAsNumber);
});
byId("timecode").setAttribute("aria-live", "off");
byId("copy").addEventListener("click", copyPrompt);
["runtime", "shot-length", "rerolls", "attempt-rate", "exchange-rate"].forEach((id) => {
  byId(id).addEventListener("input", updateBudget);
});
byId("platform").addEventListener("change", () => {
  const price = byId("attempt-rate");
  platformRates.set(ratePlatform, price.value);
  ratePlatform = byId("platform").value;
  price.value = platformRates.get(ratePlatform) ?? price.defaultValue;
  updateBudget();
});

renderLanguage();
choosePreset(scene);
setModel(selectedModel);
new ResizeObserver(renderMonitor).observe(canvas);
loadPartners();
