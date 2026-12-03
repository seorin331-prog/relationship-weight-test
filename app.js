const QUESTIONS = [
  { text: "你有一个很想去的计划，对方希望你陪他，你会？", options: ["优先按自己计划来，可以之后再陪对方", "商量折中，找双方都合适的方式", "优先放下自己的安排，尽量一起行动"], shared: [false, false, true] },
  { text: "当你们意见不一样时，通常？", options: ["坚持自己想法，不太愿意妥协", "互相沟通，各退一步", "优先顺着对方，不想争执"], shared: [false, false, false] },
  { text: "对方冷淡、回复慢的时候，你的第一反应？", options: ["先顾好自己，不主动追问", "适当问一句，尊重对方需要空间", "心里慌张，反复想是不是自己哪里不好"], shared: [false, false, false] },
  { text: "做重要决定（安排、选择），你更习惯？", options: ["自己先决定，再告知对方", "和对方一起商量决定", "希望尽量共同商量，一起参与重要选择"], shared: [false, false, true] },
  { text: "空闲时间分配，你更倾向？", options: ["留给自己独处、做自己喜欢的事", "一半独处，一半陪伴对方", "大部分时间想一起安排、共享日常"], shared: [false, false, true] },
  { text: "你表达需求的时候？", options: ["直接说出自己想要的，不压抑", "温和表达，同时顾及对方感受", "很少提自己需求，怕麻烦对方"], shared: [false, false, false] },
  { text: "对方情绪不好的时候？", options: ["安慰一下，但不会承接太多，守住自己情绪", "耐心陪伴，互相分担情绪", "把对方情绪当成自己的责任，拼命哄"], shared: [false, false, false] },
  { text: "如果你的爱好和对方的需求冲突？", options: ["不会放弃自己的爱好", "协调时间，两边兼顾", "试着把爱好变成共同活动，一起参与"], shared: [false, false, true] },
  { text: "一段关系里，你更在意？", options: ["我开不开心、自在不自在", "两个人相处舒服、互相珍惜", "对方开不开心、满不满意"], shared: [false, false, false] },
  { text: "被忽略的时候，你会？", options: ["收回心意，把注意力放回自己身上", "和对方好好沟通感受", "默默忍耐，害怕引起矛盾"], shared: [false, false, false] }
];

const TYPES = [
  { id: "self-guarded", name: "自守型", range: "自我占比 75%–不足 85%", summary: "有自己的生活节奏，也愿意为关系留出空间。", detail: "重心优先放在自己身上，恋爱是生活的一部分。你通常不会轻易为别人打乱计划，也会留意自己的边界和感受。", strength: "独立、有边界，能在关系中保有自己的生活。", tip: "也可以适度表达需要，让对方知道怎样靠近你。" },
  { id: "measured", name: "有度型", range: "自我占比 60%–不足 75%", summary: "有底线也有体谅，亲近而有分寸。", detail: "你有自己的底线和节奏，也愿意体谅照顾对方，但通常不会无底线迁就，在独立与亲密之间保有松弛感。", strength: "既能照顾自己，也有余力回应对方。", tip: "遇到不舒服的事，及时说出来，比默默积累更轻松。" },
  { id: "equal", name: "对等型", range: "自我占比 45%–不足 60%", summary: "重视双向付出，希望彼此都被看见。", detail: "你期待双向付出与互相体谅：你顾及我，我也顾及你。关系失衡时，你可能更容易感到失落，也会期待双方认真沟通、一起调整。", strength: "有合作意识，重视关系中的公平和回应。", tip: "平衡不一定每件事都一人一半，尝试说清彼此当下的需要。" },
  { id: "giving", name: "偏予型", range: "自我占比 30%–不足 45%", summary: "习惯先照顾对方，也期待付出被回应。", detail: "你习惯优先照顾对方情绪，愿意让步和付出；与此同时，内心也期待自己的心意被看见、被回应。", strength: "体贴、愿意投入，能敏锐察觉对方的感受。", tip: "照顾对方时也问问自己是否愿意，给自己的需要留一个位置。" },
  { id: "dependent", name: "依附型", range: "自我占比低于 30%", summary: "关系容易占据很多心力，自己的节奏可能被挤压。", detail: "你很容易围着对方转，情绪也可能跟着对方的回应起伏，有时会不自觉地放下自己的节奏和想法。", strength: "投入、敏感，重视亲密连接。", tip: "试着重新安排属于自己的时间，并把需求说出来；亲密不必靠牺牲自己来维持。" },
  { id: "distant", name: "疏离型", range: "自我占比 85% 及以上", summary: "习惯保留空间，独立感是你的重要支点。", detail: "你可能很难投入深度亲密，习惯保持距离、不太依赖对方，也较少承接对方的情绪。这个结果只是当前作答呈现的倾向。", strength: "自我稳定，能守住个人空间和生活安排。", tip: "如果希望关系更靠近，可以从分享一件小感受开始。" },
  { id: "tide", name: "潮汐型", range: "A 与 C 各至少选择 3 题", summary: "不同情境下的重心切换明显，像潮汐一样来回。", detail: "你的选择在偏向自己与偏向对方之间来回切换。可能对方热情时你会靠近，感到冷淡时又退缩；不同情境也可能唤起不同的需要。", strength: "能够根据情境调整，也能体会关系里的多种感受。", tip: "留意哪些情境让你特别想靠近或抽离，先看见触发点，再决定如何回应。" },
  { id: "merged", name: "相融型", range: "自我占比低于 30%，且共享倾向明显", summary: "亲密和共同参与对你很重要，喜欢把生活连在一起。", detail: "你倾向于把许多事情变成两个人共同参与，希望一起安排、一起决定、共享日常。深度连接让你安心，也需要留意关系中的个人空间。", strength: "有强烈的共同感，重视陪伴与协作。", tip: "一起之外也保留各自的时间和兴趣，能让亲密更自在。" }
];

const app = document.querySelector("#app");
const toast = document.querySelector("#toast");
const KEY = "relationship-weight-test-v1";
let state = readState();
let toastTimer;

function readState() {
  try { return JSON.parse(localStorage.getItem(KEY)) || { view: "home", answers: Array(10).fill(null), result: null }; }
  catch { return { view: "home", answers: Array(10).fill(null), result: null }; }
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} }
function setView(view) { state.view = view; save(); render(); window.scrollTo({ top: 0, behavior: "smooth" }); }
function showToast(text) { toast.textContent = text; toast.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2300); }
function escapeHtml(str) { return String(str).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function button(label, action, cls = "button") { return `<button class="${cls}" data-action="${action}">${label}</button>`; }
function render() {
  if (!Array.isArray(state.answers) || state.answers.length !== 10) state.answers = Array(10).fill(null);
  const views = { home: renderHome, quiz: renderQuiz, calculating: renderCalculating, result: renderResult, share: renderShare, types: renderTypes, about: renderAbout };
  (views[state.view] || renderHome)();
  document.querySelectorAll("[data-view]").forEach(el => el.addEventListener("click", () => setView(el.dataset.view)));
}
function renderHome() {
  app.innerHTML = `<section class="hero"><div class="hero-copy"><div class="eyebrow">A LITTLE TEST ABOUT LOVE</div><h1>在爱里，<br />你的重心<em>在哪里？</em></h1><p>用 10 道小问题，看看你在亲密关系中如何平衡自我需求与对方需求。不是评判，只是一次温柔的自我观察。</p><div class="hero-actions">${button(`开始测试 <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`, "start")}<span class="hero-note">10 道题 · 无对错 · 结果仅供参考</span></div></div><div class="hero-art" aria-hidden="true"><div class="art-orbit"><div class="art-center">关系的重心</div><span class="art-dot dot-one"></span><span class="art-dot dot-two"></span><span class="art-dot dot-three"></span><span class="art-label label-self">自我</span><span class="art-label label-other">对方</span></div><div class="hero-stamp">认识自己<br />也靠近彼此</div></div></section>`;
  app.querySelector('[data-action="start"]').addEventListener("click", () => { if (!state.answers.some(x => x !== null)) state.answers = Array(10).fill(null); setView("quiz"); });
}
function renderQuiz() {
  let index = Math.max(0, Math.min(9, Number(state.current) || 0)); state.current = index;
  const q = QUESTIONS[index], selected = state.answers[index];
  app.innerHTML = `<section class="section-wrap"><div class="quiz-top"><span class="eyebrow">YOUR RELATIONSHIP RHYTHM</span><span class="quiz-count"><strong>${index + 1}</strong> / 10</span></div><div class="quiz-track"><div class="quiz-fill" style="width:${(index + 1) * 10}%"></div></div><div class="question-card"><div class="question-kicker">QUESTION ${String(index + 1).padStart(2, "0")}</div><h1 class="question-title">${escapeHtml(q.text)}</h1><div class="options">${q.options.map((option, i) => `<button class="option ${selected === i ? "selected" : ""}" data-option="${i}" aria-pressed="${selected === i}"><span class="option-key">${"ABC"[i]}</span><span class="option-copy">${escapeHtml(option)}</span><span class="option-mark" aria-hidden="true">✓</span></button>`).join("")}</div><div class="quiz-controls">${button("← 上一题", "prev", "button button-outline")}<button class="button" data-action="next" ${selected === null ? "disabled" : ""}>${index === 9 ? "查看结果 →" : "下一题 →"}</button></div></div></section>`;
  app.querySelectorAll("[data-option]").forEach(el => el.addEventListener("click", () => { state.answers[index] = Number(el.dataset.option); save(); renderQuiz(); }));
  app.querySelector('[data-action="prev"]').addEventListener("click", () => { if (index === 0) setView("home"); else { state.current--; save(); renderQuiz(); } });
  app.querySelector('[data-action="next"]').addEventListener("click", () => { if (state.answers[index] === null) return; if (index < 9) { state.current++; save(); renderQuiz(); } else { state.result = calculate(); save(); setView("calculating"); setTimeout(() => { if (state.view === "calculating") setView("result"); }, 850); } });
}
function calculate() {
  const picks = state.answers; let s = 0, o = 0, aCount = 0, cCount = 0, shared = 0;
  picks.forEach((v, i) => { if (v === 0) { s += 2; aCount++; } else if (v === 1) { s++; o++; } else if (v === 2) { o += 2; cCount++; if (QUESTIONS[i].shared[2]) shared++; } });
  const selfPercent = Math.round(s / (s + o) * 100); let type;
  if (selfPercent < 30) type = shared >= 3 ? TYPES[7] : TYPES[4];
  else if (aCount >= 3 && cCount >= 3) type = TYPES[6];
  else if (selfPercent >= 85) type = TYPES[5];
  else if (selfPercent >= 75) type = TYPES[0];
  else if (selfPercent >= 60) type = TYPES[1];
  else if (selfPercent >= 45) type = TYPES[2];
  else type = TYPES[3];
  return { s, o, selfPercent, otherPercent: 100 - selfPercent, aCount, cCount, shared, typeId: type.id, completedAt: new Date().toISOString() };
}
function getResult() { if (!state.result) state.result = calculate(); return { ...state.result, type: TYPES.find(t => t.id === state.result.typeId) || TYPES[2] }; }
function renderCalculating() { app.innerHTML = `<section class="loading-view"><div><div class="loading-ring"></div><div class="eyebrow">A MOMENT FOR YOURSELF</div><p>正在计算你的关系权重…</p></div></section>`; }
function renderResult() {
  const r = getResult(), t = r.type;
  app.innerHTML = `<section class="section-wrap"><button class="back-link" data-action="home">← 返回首页</button><div class="result-layout"><div class="result-identity"><div class="eyebrow">YOUR RESULT</div><h1 class="result-name">${t.name}</h1><p class="result-tagline">${t.summary}</p><div class="score-row"><span>自我需求</span><span>${r.selfPercent}%</span></div><div class="score-track"><div class="score-self" style="width:${r.selfPercent}%"></div><div class="score-other"></div></div><div class="score-row"><span>对方需求</span><span>${r.otherPercent}%</span></div><p class="hero-note" style="margin-top:20px">S ${r.s} 分　·　O ${r.o} 分</p></div><div class="result-copy"><div class="eyebrow">A GENTLE REFLECTION</div><h3>你在关系中的样子</h3><p>${t.detail}</p><div class="insight-grid"><div class="insight"><strong>你的优势</strong><p>${t.strength}</p></div><div class="insight"><strong>可以留意</strong><p>${t.tip}</p></div></div><p class="hero-note">这次结果来自你的选择，只是一个观察角度，不定义完整的你。</p><div class="result-actions">${button("分享我的结果", "share")}${button("全部类型", "types", "button button-outline")}${button("重新测试", "restart", "button button-outline")}</div></div></div></section>`;
  app.querySelector('[data-action="home"]').addEventListener("click", () => setView("home")); app.querySelector('[data-action="share"]').addEventListener("click", () => setView("share")); app.querySelector('[data-action="types"]').addEventListener("click", () => setView("types")); app.querySelector('[data-action="restart"]').addEventListener("click", restart);
}
function restart() { state = { view: "quiz", current: 0, answers: Array(10).fill(null), result: null }; save(); render(); window.scrollTo({ top: 0, behavior: "smooth" }); }
function renderShare() {
  const { type: t, selfPercent, otherPercent } = getResult();
  app.innerHTML = `<section class="section-wrap"><button class="back-link" data-action="result">← 返回结果</button><div class="eyebrow">A LITTLE CARD TO KEEP</div><h1 class="page-heading">把这份观察，<br />留给自己或分享给别人。</h1><div class="share-stage"><article class="poster" id="poster"><div><div class="poster-brand">关系的重心 · 自我观察</div><div class="poster-type">${t.name}</div><div class="poster-tag">${t.summary}</div><div class="poster-score"><div class="score-row"><span>自我</span><span>${selfPercent}%</span></div><div class="score-track"><div class="score-self" style="width:${selfPercent}%"></div><div class="score-other"></div></div><div class="score-row"><span>对方</span><span>${otherPercent}%</span></div></div></div><div class="poster-footer">有能力爱别人，也有能力守住自己。<br />本结果仅供自我观察参考</div></article></div><div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap">${button("保存结果海报", "download")}${button("分享链接", "native-share", "button button-outline")}</div></section>`;
  app.querySelector('[data-action="result"]').addEventListener("click", () => setView("result")); app.querySelector('[data-action="download"]').addEventListener("click", downloadPoster); app.querySelector('[data-action="native-share"]').addEventListener("click", shareLink);
}
async function downloadPoster() {
  const { type: t, selfPercent, otherPercent } = getResult();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200"><rect width="900" height="1200" fill="#ecf0e9"/><rect x="100" y="80" width="700" height="1040" fill="#fffefa" stroke="#dfe3db"/><text x="160" y="180" fill="#315c4b" font-size="24" font-family="sans-serif">关系的重心 · 自我观察</text><text x="160" y="350" fill="#242a27" font-size="92" font-family="sans-serif">${t.name}</text><text x="160" y="425" fill="#7b817b" font-size="28" font-family="sans-serif">${t.summary}</text><text x="160" y="590" fill="#315c4b" font-size="28" font-family="sans-serif">自我需求　${selfPercent}%</text><rect x="160" y="620" width="580" height="18" rx="9" fill="#c77962"/><rect x="160" y="620" width="${580 * selfPercent / 100}" height="18" rx="9" fill="#315c4b"/><text x="160" y="690" fill="#c77962" font-size="28" font-family="sans-serif">对方需求　${otherPercent}%</text><line x1="160" y1="970" x2="740" y2="970" stroke="#e7e5dd"/><text x="160" y="1030" fill="#999b94" font-size="22" font-family="sans-serif">有能力爱别人，也有能力守住自己。</text><text x="160" y="1070" fill="#999b94" font-size="18" font-family="sans-serif">本结果仅供自我观察参考</text></svg>`;
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" }), url = URL.createObjectURL(blob), img = new Image();
  img.onload = () => { const canvas = document.createElement("canvas"); canvas.width = 900; canvas.height = 1200; canvas.getContext("2d").drawImage(img, 0, 0); URL.revokeObjectURL(url); canvas.toBlob(b => { const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "关系的重心-测试结果.png"; a.click(); URL.revokeObjectURL(a.href); }); };
  img.onerror = () => { URL.revokeObjectURL(url); showToast("海报生成失败，请重试。"); }; img.src = url;
}
async function shareLink() { const data = { title: "关系的重心 · 我的测试结果", text: "我完成了感情自我与他人权重测试，来看看你的关系重心吧。", url: location.href }; try { if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(location.href); showToast("链接已复制，可以分享给朋友了。"); } } catch (e) { if (e.name !== "AbortError") showToast("暂时无法分享，请复制浏览器地址。 "); } }
function renderTypes() {
  app.innerHTML = `<section class="section-wrap"><div class="eyebrow">EIGHT WAYS OF RELATING</div><h1 class="page-heading">八种关系重心</h1><p class="page-intro">每种模式都包含自己的需要与力量。类型只是方便理解的称呼，不是好坏评价。</p><div class="type-list">${TYPES.map(t => `<article class="type-card"><div class="type-card-head"><h3>${t.name}</h3><small>${t.range}</small></div><p>${t.summary}</p></article>`).join("")}</div><div style="margin-top:27px">${button("开始测试", "start", "button button-outline")}</div></section>`;
  app.querySelector('[data-action="start"]').addEventListener("click", () => setView("quiz"));
}
function renderAbout() {
  app.innerHTML = `<section class="section-wrap"><div class="eyebrow">ABOUT THIS TEST</div><h1 class="page-heading">关于这份小测试</h1><div class="about-card"><h3>它是什么</h3><p>这是一份帮助你观察亲密关系中自我需求与对方需求的轻量测试。它仅供娱乐与自我观察，不是专业心理测评、诊断或治疗建议。</p></div><div class="about-card"><h3>计分方式</h3><p>一共 10 道单选题。A 代表偏向自我（S +2），B 代表中立对等（S +1、O +1），C 代表偏向对方（O +2）。总分为 S 与 O 之和，分别换算为百分比。</p></div><div class="about-card"><h3>类型判定顺序</h3><ul><li>自我占比低于 30%：若至少选中 3 个标记为共同参与的 C 选项，则为相融型；否则为依附型。</li><li>其次，A 与 C 各至少 3 题为潮汐型；再判断疏离型（≥85%）与自守型（≥75%）。</li><li>其余按比例判断：有度型（60%–75%）、对等型（45%–60%）、偏予型（低于 45%）。区间上限均不含。</li></ul></div><div class="about-card"><h3>隐私与答题记录</h3><p>答案和结果只保存在当前设备的浏览器本地存储中，不需要创建账号，也不会提交到测试网站服务器。清除浏览器网站数据后，本地记录也会一并清除。</p></div><div style="margin-top:24px">${button("开始测试", "start")}</div></section>`;
  app.querySelector('[data-action="start"]').addEventListener("click", () => setView("quiz"));
}
document.querySelector(".brand").addEventListener("click", e => { e.preventDefault(); setView("home"); });
const appreciationDialog = document.querySelector("#appreciation-dialog");
document.querySelector("#support-open").addEventListener("click", () => appreciationDialog.showModal());
render();
