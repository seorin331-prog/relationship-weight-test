const QUESTIONS = [
  { text: "你已经安排好一件期待很久的事，对方临时希望你陪伴。你会怎样权衡自己的计划和这段相处？", options: ["保留原计划，说明它对我很重要，之后另约时间陪伴对方", "先了解双方的想法，再协商调整时间或安排，找一个彼此都能接受的折中方案", "把两个人都想做的事整合进同一个安排，变成一起完成的活动", "优先取消自己的计划，按对方当下最希望的方式陪伴"], shared: [false, false, true, false] },
  { text: "当你们对一件重要的事看法不同，谈了几轮仍没有一致意见时，你通常会怎么做？", options: ["坚持自己认为重要的原则，即使对方暂时不认同也愿意承担分歧", "继续沟通各自在意的部分，双方各调整一些，寻找都能接受的折中方案", "先说清两个人共同想达成的目标，再一起设计一个新的做法", "为了尽快恢复和气，先接受对方的意见，把自己的想法放到后面"], shared: [false, false, true, false] },
  { text: "对方最近回复变慢、显得有些冷淡，而你还不清楚发生了什么。你更可能怎样回应？", options: ["先照顾好自己的情绪和日常安排，等自己准备好再决定是否联系", "找合适的时机简单问候一次，同时尊重对方需要空间", "坦诚交流彼此最近的感受，一起商量双方都舒服的联系节奏", "主动增加联系和关心，尽量确认对方是否还在意这段关系"], shared: [false, false, true, false] },
  { text: "面对搬家、旅行或长期安排这类会影响双方生活的重要决定，你更习惯怎样参与？", options: ["先独立想清楚自己的选择和底线，再把决定与理由告诉对方", "分别整理想法后讨论彼此的影响，协商一个双方都认可的方案", "把它当作两个人共同规划的生活项目，一起收集信息并作决定", "优先了解对方最想要的结果，并尽可能按照对方的期待来安排"], shared: [false, false, true, false] },
  { text: "当你有一段完整的空闲时间时，怎样分配会让你感觉自在，也能照顾到关系？", options: ["优先留出独处和兴趣时间，再安排与对方见面", "在独处、朋友和伴侣之间协商分配时间，按近期状态灵活调整", "把各自喜欢的活动轮流安排，也创造一起体验新事物的时间", "只要对方有空就尽量待在一起，其他个人安排可以往后挪"], shared: [false, false, true, false] },
  { text: "当你发现自己有一个没有被满足的需要，但担心说出来会让对方为难时，你更可能怎样表达？", options: ["直接而具体地说出自己的需要，不压抑也不要求对方猜测", "挑合适的时机温和表达，同时听听对方的实际困难", "把彼此的期待一起摊开讨论，共同商量两个人都能参与的做法", "先压下自己的需要，尽量不增加对方负担，等对方主动察觉"], shared: [false, false, true, false] },
  { text: "对方正经历低落或压力很大的阶段，你想支持对方，同时也保护自己的状态时，会怎么做？", options: ["表达关心并提供力所能及的帮助，同时明确自己能承担的范围", "耐心陪对方聊一聊，先问对方需要倾听、建议还是一点空间", "和对方一起商量可以共同完成的事，轮流分担支持与休息", "把对方的情绪当作自己的首要任务，尽可能持续安抚和解决问题"], shared: [false, false, true, false] },
  { text: "如果你的长期爱好或重要安排与对方临时提出的需求撞在一起，你通常怎样处理？", options: ["保留对自己重要的安排，解释原因，并寻找之后支持对方的方式", "评估事情的紧急程度，协商调整时间，让双方的需要都得到回应", "看看能否把原本各自的安排改成共同体验，让两个人一起参与", "优先放弃或推迟自己的爱好，先满足对方当前提出的需求"], shared: [false, false, true, false] },
  { text: "回想一段关系里让你感觉幸福的时刻，你觉得什么最能说明这段关系对你是好的？", options: ["我仍能做真实的自己，生活节奏和重要选择没有被关系挤掉", "双方愿意倾听和调整，彼此付出，也能坦诚谈论不舒服的事", "两个人一起参与彼此生活、创造共同回忆，同时尊重各自边界", "对方感到安心和满意，我愿意把很多时间与心力优先留给对方"], shared: [false, false, true, false] },
  { text: "当你发现自己最近被忽略，而对方似乎没有意识到这件事时，你更可能怎样回应？", options: ["先把注意力放回自己的生活，想清楚需要什么，再决定是否沟通", "找个平静的时机说明自己的感受，也听听对方当时的处境", "和对方一起商量具体的相处方式，重新建立彼此的连接感", "暂时不提自己的失落，继续体谅对方，希望对方之后自然注意到"], shared: [false, false, true, false] }
];

const TYPES = [
  { id: "self-guarded", name: "自守型", range: "自我占比 75%–不足 85%", summary: "有自己的生活节奏，也愿意为关系留出空间。", detail: "你通常会先确认自己的计划、兴趣和边界，再决定怎样投入关系。恋爱对你很重要，但不会自动覆盖生活的其他部分；你愿意陪伴和沟通，也会在需要时保留自己的时间。", strength: "自我感较稳定，面对分歧时比较容易说清楚底线和可协商之处。", tip: "坚持自我并不需要把需求藏起来。适度邀请对方参与，也能让关系更有亲近感。" },
  { id: "measured", name: "有度型", range: "自我占比 60%–不足 75%", summary: "有底线也有体谅，亲近而有分寸。", detail: "你能意识到自己想要什么，也愿意理解伴侣的处境。多数时候，你会在守住重要边界的同时寻找可行的折中，不急着把每一次让步理解成失去自我，也不要求所有事情都照自己的方式进行。", strength: "既能照顾个人生活，也有余力对关系作出回应，适应变化时比较灵活。", tip: "如果某件事已经让你不舒服，不妨早点讲清楚；及时协商比勉强忍耐更容易保持松弛。" },
  { id: "equal", name: "对等型", range: "自我占比 45%–不足 60%", summary: "重视双向付出，希望彼此都被看见。", detail: "你倾向于把关系看成两个人共同经营的空间：既希望自己的感受被认真对待，也愿意主动理解对方。当付出、回应或决定权长期偏向一方时，你可能会比较敏锐地感到失衡，并期待双方通过沟通重新找到舒服的相处方式。", strength: "有合作意识，重视公平、尊重和双向回应，适合与愿意沟通的伴侣共同成长。", tip: "对等不代表每件事都必须一人一半。可以把注意力放在长期是否互相珍惜，并说清楚当前最需要的支持。" },
  { id: "giving", name: "偏予型", range: "自我占比 30%–不足 45%", summary: "习惯先照顾对方，也期待付出被回应。", detail: "你较容易注意到伴侣的情绪和需要，也愿意主动付出、调整自己的安排。这样的体贴能让关系感到温暖，但如果你经常把自己的愿望放到最后，心里也可能渐渐积累疲惫，期待对方能看见并回应你的用心。", strength: "细腻、体贴、愿意投入，常能在对方还没开口时察觉关系中的变化。", tip: "付出之前可以停一下，问问自己是否真心愿意。把需要说出来，不会削弱你的体贴，反而让关心更可持续。" },
  { id: "dependent", name: "依附型", range: "自我占比低于 30%", summary: "关系容易占据很多心力，自己的节奏可能被挤压。", detail: "你可能很在意伴侣的反应，并容易根据对方的情绪或回应调整自己的计划。有时，为了维持亲近感，你会先答应、先安抚或压下自己的想法；这并不意味着你不够独立，而可能说明这段关系目前牵动了你很多心力。", strength: "重视连接、愿意投入，对亲密关系中的细微变化通常很敏感。", tip: "试着恢复一两件属于自己的日常安排，并练习用具体的话表达需要。亲近可以建立在相互选择上，不必靠持续牺牲自己来换取。" },
  { id: "distant", name: "疏离型", range: "自我占比 85% 及以上", summary: "习惯保留空间，独立感是你的重要支点。", detail: "你的回答显示，你往往更依靠自己的判断和生活安排，也可能不太习惯依赖别人或长时间承接对方的情绪。保持空间对你来说可能是安全感的一部分；这份结果只描述当前的作答倾向，并不说明你不能建立亲密关系。", strength: "独立性强，能在变化和压力中维持自己的节奏，也比较尊重个人边界。", tip: "如果你希望关系更靠近，可以从分享一件小感受或接受一次具体帮助开始，同时保留让你安心的空间。" },
  { id: "tide", name: "潮汐型", range: "A 与 D 各至少选择 3 题", summary: "不同情境下的重心切换明显，像潮汐一样来回。", detail: "你的选择同时出现了多次明显偏向自己和明显偏向对方的回答，说明重心可能会随情境而变化。某些时候你很清楚地守住自己，另一些时候又愿意大幅让步；这可能与议题的重要程度、当下安全感或伴侣的状态有关。", strength: "能从不同角度理解关系，也可能根据情境调整自己的回应。", tip: "回想哪些情境最容易让你靠近或抽离，先辨认背后的需要，再选择回应方式，减少事后才发现自己勉强或退得太远。" },
  { id: "merged", name: "相融型", range: "自我占比低于 30%，且多选共同参与", summary: "亲密和共同参与对你很重要，喜欢把生活连在一起。", detail: "你的回答显示，你在许多情境里都期待通过一起安排、共同决定和共享日常来建立亲密感。共同感可能让你觉得安心、有归属；与此同时，如果两个人总是必须一起行动，个人兴趣和独处空间也可能逐渐变少。", strength: "重视陪伴与协作，愿意把生活纳入共同规划，容易创造深度连接。", tip: "可以把“一起做”与“各自做”都纳入关系安排。保留个人时间并不代表疏远，也能让共同相处更有选择感。" }
];

const app = document.querySelector("#app");
const toast = document.querySelector("#toast");
const KEY = "relationship-weight-test-v2";
let state = readState();
let toastTimer;

function readState() {
  const empty = { view: "home", current: 0, answers: Array(10).fill(null), result: null, history: [] };
  try {
    const stored = JSON.parse(localStorage.getItem(KEY));
    return stored && typeof stored === "object" ? { ...empty, ...stored, view: "home", history: Array.isArray(stored.history) ? stored.history.slice(0, 2) : [] } : empty;
  } catch { return empty; }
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
  app.innerHTML = `<section class="hero"><div class="hero-copy"><div class="eyebrow">A LITTLE TEST ABOUT LOVE</div><h1>在爱里，<br />你的重心<em>在哪里？</em></h1><p>通过 10 个更贴近日常相处的情境，观察你如何安排自己的需要、理解伴侣的感受，并在独立与亲密之间寻找适合自己的位置。结果不是好坏评判，也不是给你贴标签，而是一份帮助你开始自我觉察的小参考。</p><div class="hero-actions">${button(`开始测试 <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`, "start")}<span class="hero-note">10 道题 · 每题 4 个选择 · 无对错 · 结果仅供参考</span></div></div><div class="hero-art" aria-hidden="true"><div class="art-orbit"><div class="art-center">关系的重心</div><span class="art-dot dot-one"></span><span class="art-dot dot-two"></span><span class="art-dot dot-three"></span><span class="art-label label-self">自我</span><span class="art-label label-other">对方</span></div><div class="hero-stamp">认识自己<br />也靠近彼此</div></div></section>${renderHistory()}`;
  app.querySelector('[data-action="start"]').addEventListener("click", startTest);
  bindHistoryButtons();
}
function startTest() {
  if (state.result || state.answers.every(x => x !== null)) { state.answers = Array(10).fill(null); state.result = null; state.current = 0; }
  else if (state.answers.some(x => x !== null)) state.current = Math.max(0, state.answers.findIndex(x => x === null));
  else state.current = 0;
  setView("quiz");
}
function renderQuiz() {
  let index = Math.max(0, Math.min(9, Number(state.current) || 0)); state.current = index;
  const q = QUESTIONS[index], selected = state.answers[index];
  app.innerHTML = `<section class="section-wrap"><div class="quiz-top"><span class="eyebrow">YOUR RELATIONSHIP RHYTHM</span><span class="quiz-count"><strong>${index + 1}</strong> / 10</span></div><div class="quiz-track"><div class="quiz-fill" style="width:${(index + 1) * 10}%"></div></div><div class="question-card"><div class="question-kicker">QUESTION ${String(index + 1).padStart(2, "0")}</div><h1 class="question-title">${escapeHtml(q.text)}</h1><div class="options">${q.options.map((option, i) => `<button class="option ${selected === i ? "selected" : ""}" data-option="${i}" aria-pressed="${selected === i}"><span class="option-key">${"ABCD"[i]}</span><span class="option-copy">${escapeHtml(option)}</span><span class="option-mark" aria-hidden="true">✓</span></button>`).join("")}</div><div class="quiz-controls">${button("← 上一题", "prev", "button button-outline")}<span class="quiz-auto-note">选择后自动进入${index === 9 ? "结果页" : "下一题"}</span></div></div></section>`;
  app.querySelectorAll("[data-option]").forEach(el => el.addEventListener("click", () => {
    const answer = Number(el.dataset.option);
    state.answers[index] = answer;
    save();
    app.querySelectorAll(".option.selected").forEach(option => option.classList.remove("selected"));
    el.classList.add("selected");
    el.setAttribute("aria-pressed", "true");
    window.setTimeout(() => { if (state.view === "quiz" && state.current === index && state.answers[index] === answer) advanceQuiz(index); }, 180);
  }));
  app.querySelector('[data-action="prev"]').addEventListener("click", () => { if (index === 0) setView("home"); else { state.current--; save(); renderQuiz(); } });
}
function advanceQuiz(index) {
  if (index < 9) { state.current = index + 1; state.answers[state.current] = null; save(); renderQuiz(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
  const completed = calculate();
  const record = { ...completed, id: `${Date.now()}`, answers: [...state.answers] };
  state.history = [record, ...(state.history || []).filter(item => item.id !== record.id)].slice(0, 2);
  state.result = record;
  save();
  setView("calculating");
  setTimeout(() => { if (state.view === "calculating") setView("result"); }, 700);
}
function renderHistory() {
  const records = (state.history || []).slice(0, 2);
  if (!records.length) return "";
  return `<section class="history-panel"><div class="history-heading"><div><div class="eyebrow">YOUR RECENT RESULTS</div><h2>最近答题记录</h2></div><span>保留最近 2 条</span></div><div class="history-list">${records.map(record => { const type = TYPES.find(item => item.id === record.typeId) || TYPES[2]; return `<article class="history-item"><div><strong>${type.name}</strong><span>${new Date(record.completedAt).toLocaleDateString("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit" })} · 自我 ${record.selfPercent}% / 对方 ${record.otherPercent}%</span></div><button class="history-open" data-record-id="${escapeHtml(record.id)}">查看结果 →</button></article>`; }).join("")}</div></section>`;
}
function bindHistoryButtons() {
  app.querySelectorAll("[data-record-id]").forEach(el => el.addEventListener("click", () => {
    const record = (state.history || []).find(item => item.id === el.dataset.recordId);
    if (!record) return;
    state.result = record;
    if (Array.isArray(record.answers)) state.answers = [...record.answers];
    state.view = "result";
    save(); render(); window.scrollTo({ top: 0, behavior: "smooth" });
  }));
}
function calculate() {
  const picks = state.answers; let s = 0, o = 0;
  const counts = countAnswerTypes(picks);
  picks.forEach(v => { if (v === 0) s += 2; else if (v === 1 || v === 2) { s++; o++; } else if (v === 3) o += 2; });
  const { aCount, dCount, cCount } = counts;
  const selfPercent = Math.round(s / (s + o) * 100); let type;
  if (selfPercent < 30) type = cCount >= 3 ? TYPES[7] : TYPES[4];
  else if (aCount >= 3 && dCount >= 3) type = TYPES[6];
  else if (selfPercent >= 85) type = TYPES[5];
  else if (selfPercent >= 75) type = TYPES[0];
  else if (selfPercent >= 60) type = TYPES[1];
  else if (selfPercent >= 45) type = TYPES[2];
  else type = TYPES[3];
  return { s, o, selfPercent, otherPercent: 100 - selfPercent, ...counts, shared: cCount, typeId: type.id, completedAt: new Date().toISOString() };
}
function countAnswerTypes(picks) {
  return picks.reduce((counts, answer) => {
    if (answer === 0) counts.aCount++;
    else if (answer === 1) counts.bCount++;
    else if (answer === 2) counts.cCount++;
    else if (answer === 3) counts.dCount++;
    return counts;
  }, { aCount: 0, bCount: 0, cCount: 0, dCount: 0 });
}
function getResult() {
  if (!state.result) state.result = calculate();
  const result = state.result;
  const derivedCounts = countAnswerTypes(Array.isArray(result.answers) ? result.answers : state.answers);
  return { ...result, ...Object.fromEntries(Object.entries(derivedCounts).map(([key, value]) => [key, result[key] ?? value])), shared: result.shared ?? derivedCounts.cCount, type: TYPES.find(t => t.id === result.typeId) || TYPES[2] };
}
function getClassificationReason(r) {
  if (r.selfPercent < 30) return r.cCount >= 3
    ? `自我占比低于 30%，且共同参与 C 选项有 ${r.cCount} 题（达到 3 题），判定为相融型。`
    : `自我占比低于 30%，共同参与 C 选项为 ${r.cCount} 题（未达到 3 题），判定为依附型。`;
  if (r.aCount >= 3 && r.dCount >= 3) return `自我优先 A 与优先对方 D 各有至少 3 题（A ${r.aCount} 题、D ${r.dCount} 题），判定为潮汐型。`;
  return `自我占比 ${r.selfPercent}% 落在“${r.type.range}”区间，因此判定为${r.type.name}。`;
}
function renderCalculating() { app.innerHTML = `<section class="loading-view"><div><div class="loading-ring"></div><div class="eyebrow">A MOMENT FOR YOURSELF</div><p>正在计算你的关系权重…</p></div></section>`; }
function renderResult() {
  const r = getResult(), t = r.type;
  app.innerHTML = `<section class="section-wrap"><button class="back-link" data-action="home">← 返回首页</button><div class="result-layout"><div class="result-identity"><div class="eyebrow">YOUR RESULT</div><h1 class="result-name">${t.name}</h1><p class="result-tagline">${t.summary}</p><div class="score-row"><span>自我需求</span><span>${r.selfPercent}%</span></div><div class="score-track"><div class="score-self" style="width:${r.selfPercent}%"></div><div class="score-other"></div></div><div class="score-row"><span>对方需求</span><span>${r.otherPercent}%</span></div><p class="hero-note" style="margin-top:20px">S ${r.s} 分　·　O ${r.o} 分</p><div class="score-detail"><h2>计分明细</h2><div class="answer-counts"><div><span>A · 自我优先</span><strong>${r.aCount} 题</strong></div><div><span>B · 协商折中</span><strong>${r.bCount} 题</strong></div><div><span>C · 共同参与</span><strong>${r.cCount} 题</strong></div><div><span>D · 优先对方</span><strong>${r.dCount} 题</strong></div></div><div class="score-equation"><p>S = A×2 + B + C = ${r.aCount}×2 + ${r.bCount} + ${r.cCount} = ${r.s} 分</p><p>O = D×2 + B + C = ${r.dCount}×2 + ${r.bCount} + ${r.cCount} = ${r.o} 分</p><small>总分 ${r.s + r.o} 分；自我占比 S÷总分，对方占比 O÷总分。</small></div><p class="classification-reason"><strong>类型判定</strong>${getClassificationReason(r)}</p></div></div><div class="result-copy"><div class="eyebrow">A GENTLE REFLECTION</div><h3>你在关系中的样子</h3><p>${t.detail}</p><div class="insight-grid"><div class="insight"><strong>你的优势</strong><p>${t.strength}</p></div><div class="insight"><strong>可以留意</strong><p>${t.tip}</p></div></div><p class="hero-note">这次结果来自你的选择，只是一个观察角度，不定义完整的你。</p><div class="result-actions">${button("分享我的结果", "share")}${button("全部类型", "types", "button button-outline")}${button("重新测试", "restart", "button button-outline")}</div></div></div>${renderHistory()}</section>`;
  app.querySelector('[data-action="home"]').addEventListener("click", () => setView("home")); app.querySelector('[data-action="share"]').addEventListener("click", () => setView("share")); app.querySelector('[data-action="types"]').addEventListener("click", () => setView("types")); app.querySelector('[data-action="restart"]').addEventListener("click", restart);
  bindHistoryButtons();
}
function restart() { state = { ...state, view: "quiz", current: 0, answers: Array(10).fill(null), result: null }; save(); render(); window.scrollTo({ top: 0, behavior: "smooth" }); }
function renderShare() {
  const { type: t, selfPercent, otherPercent } = getResult();
  app.innerHTML = `<section class="section-wrap"><button class="back-link" data-action="result">← 返回结果</button><div class="eyebrow">A LITTLE CARD TO KEEP</div><h1 class="page-heading">把这份观察，<br />留给自己或分享给别人。</h1><div class="share-stage"><article class="poster" id="poster"><div><div class="poster-brand">关系的重心 · 自我观察</div><div class="poster-type">${t.name}</div><div class="poster-tag">${t.summary}</div><div class="poster-score"><div class="score-row"><span>自我</span><span>${selfPercent}%</span></div><div class="score-track"><div class="score-self" style="width:${selfPercent}%"></div><div class="score-other"></div></div><div class="score-row"><span>对方</span><span>${otherPercent}%</span></div></div></div><div class="poster-footer">有能力爱别人，也有能力守住自己。<br />本结果仅供自我观察参考</div></article></div><div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap">${button("保存结果海报", "download")}${button("分享链接", "native-share", "button button-outline")}</div></section>`;
  app.querySelector('[data-action="result"]').addEventListener("click", () => setView("result")); app.querySelector('[data-action="download"]').addEventListener("click", downloadPoster); app.querySelector('[data-action="native-share"]').addEventListener("click", shareLink);
}
async function downloadPoster() {
  const { type: t, selfPercent, otherPercent } = getResult();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200"><rect width="900" height="1200" fill="#e9f0f8"/><rect x="100" y="80" width="700" height="1040" fill="#ffffff" stroke="#dbe4ef"/><text x="160" y="180" fill="#315b91" font-size="24" font-family="sans-serif">关系的重心 · 自我观察</text><text x="160" y="350" fill="#202b39" font-size="92" font-family="sans-serif">${t.name}</text><text x="160" y="425" fill="#718096" font-size="28" font-family="sans-serif">${t.summary}</text><text x="160" y="590" fill="#315b91" font-size="28" font-family="sans-serif">自我需求　${selfPercent}%</text><rect x="160" y="620" width="580" height="18" rx="9" fill="#6c8fc4"/><rect x="160" y="620" width="${580 * selfPercent / 100}" height="18" rx="9" fill="#315b91"/><text x="160" y="690" fill="#6c8fc4" font-size="28" font-family="sans-serif">对方需求　${otherPercent}%</text><line x1="160" y1="970" x2="740" y2="970" stroke="#e2e9f2"/><text x="160" y="1030" fill="#919daf" font-size="22" font-family="sans-serif">有能力爱别人，也有能力守住自己。</text><text x="160" y="1070" fill="#919daf" font-size="18" font-family="sans-serif">本结果仅供自我观察参考</text></svg>`;
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" }), url = URL.createObjectURL(blob), img = new Image();
  img.onload = () => { const canvas = document.createElement("canvas"); canvas.width = 900; canvas.height = 1200; canvas.getContext("2d").drawImage(img, 0, 0); URL.revokeObjectURL(url); canvas.toBlob(b => { const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "关系的重心-测试结果.png"; a.click(); URL.revokeObjectURL(a.href); }); };
  img.onerror = () => { URL.revokeObjectURL(url); showToast("海报生成失败，请重试。"); }; img.src = url;
}
async function shareLink() { const data = { title: "关系的重心 · 我的测试结果", text: "我完成了感情自我与他人权重测试，来看看你的关系重心吧。", url: location.href }; try { if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(location.href); showToast("链接已复制，可以分享给朋友了。"); } } catch (e) { if (e.name !== "AbortError") showToast("暂时无法分享，请复制浏览器地址。 "); } }
function renderTypes() {
  app.innerHTML = `<section class="section-wrap"><div class="eyebrow">EIGHT WAYS OF RELATING</div><h1 class="page-heading">八种关系重心</h1><p class="page-intro">以下介绍每种关系重心的典型特点，帮助你快速了解不同相处模式。</p><div class="type-list">${TYPES.map(t => `<article class="type-card"><div class="type-card-head"><h3>${t.name}</h3><small>${t.range}</small></div><p class="type-summary">${t.summary}</p><p>${t.detail}</p></article>`).join("")}</div><div style="margin-top:27px">${button("开始测试", "start", "button button-outline")}</div></section>`;
  app.querySelector('[data-action="start"]').addEventListener("click", startTest);
}
function renderAbout() {
  app.innerHTML = `<section class="section-wrap"><div class="eyebrow">ABOUT THIS TEST</div><h1 class="page-heading">关于这份小测试</h1><div class="about-card"><h3>它是什么</h3><p>这是一份帮助你观察亲密关系中自我需求与对方需求的轻量测试，共 10 道日常情境题。请按自己通常会做的选择作答，而不是选择“看起来最正确”的答案。它仅供娱乐与自我观察，不是专业心理测评、诊断或治疗建议。</p></div><div class="about-card"><h3>四种回答与计分</h3><p>每题有四种相处倾向：A 自我优先（S +2）；B 协商折中（S +1、O +1）；C 共同参与（S +1、O +1，并记录共享倾向）；D 优先对方（O +2）。每题计入 2 分，完成 10 题后分别计算 S、O 总分和占比。B 与 C 的分数相同，但表达的相处方式不同。</p></div><div class="about-card"><h3>类型判定顺序</h3><ul><li>自我占比低于 30%：至少选择 3 次 C（共同参与）为相融型，否则为依附型。</li><li>其后，A 与 D 各至少 3 题为潮汐型；再判断疏离型（≥85%）与自守型（75%–不足 85%）。</li><li>其余按比例判断：有度型（60%–不足 75%）、对等型（45%–不足 60%）、偏予型（低于 45%）。</li></ul></div><div class="about-card"><h3>隐私与答题记录</h3><p>答案和结果只保存在当前设备的浏览器本地存储中，不需要创建账号，也不会提交到测试网站服务器。最近两次完成结果会保存在本机，之后的新记录会替换更早的记录。清除浏览器网站数据后，本地记录也会一并清除。</p></div><div style="margin-top:24px">${button("开始测试", "start")}</div></section>`;
  app.querySelector('[data-action="start"]').addEventListener("click", startTest);
}
document.querySelector(".brand").addEventListener("click", e => { e.preventDefault(); setView("home"); });
const appreciationDialog = document.querySelector("#appreciation-dialog");
document.querySelectorAll("[data-open-appreciation]").forEach(el => el.addEventListener("click", () => appreciationDialog.showModal()));
render();

