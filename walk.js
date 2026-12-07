const walks = window.walkthroughs;
const stage = document.createElement("div");
stage.className = "walk";
stage.tabIndex = -1;
stage.innerHTML = `
  <div class="walk-bar"><span class="visual-tag"></span><div><button type="button" class="motion"></button><button type="button" class="enlarge" aria-label="실습 크게 보기">크게 보기 ⛶</button></div></div>
  <div class="walk-pic"><img alt=""><div class="keys" aria-hidden="true"></div></div>
  <div class="walk-body"><div class="stepcount"></div><h2></h2><p class="direction"></p><div class="actions"></div><div class="prompt-slot"></div></div>
  <div class="walk-controls"><button type="button" class="prev">← 이전</button><div class="dots" aria-label="장면 선택"></div><button type="button" class="advance"></button></div>`;
const find = (sel) => stage.querySelector(sel);
let paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
let activeId, activeIndex;
const projectDate = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Seoul",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
const depart = new Date(projectDate.format(new Date()) + "T12:00:00Z");
const sinceMonday = (depart.getUTCDay() + 6) % 7;
depart.setUTCDate(depart.getUTCDate() - sinceMonday + 18);
const inbound = new Date(depart);
inbound.setUTCDate(inbound.getUTCDate() + 2);
const flightQuote = document.querySelector("#browser blockquote");
flightQuote.textContent = flightQuote.textContent
  .replace("{가는날}", projectDate.format(depart))
  .replace("{오는날}", projectDate.format(inbound));
function route(id, index) {
  const hash = "#" + id + (index ? "/" + (index + 1) : "");
  if (location.hash !== hash) location.hash = hash;
}
function refreshMotion() {
  const step = walks[activeId][activeIndex];
  const img = find(".walk-pic img");
  img.src = "assets/walk/" + step.file + (paused ? ".webp" : ".gif") + (step.file === "start-1" ? "?v=2" : "");
  img.alt = step.title + " — " + step.tip;
  find(".motion").textContent = paused ? "▶ 움직임 보기" : "Ⅱ 일시 정지";
}
find(".motion").onclick = () => {
  paused = !paused;
  refreshMotion();
};
find(".enlarge").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await stage.requestFullscreen();
  } catch {
    stage.classList.toggle("expanded");
  }
};
document.addEventListener(
  "fullscreenchange",
  () =>
    (find(".enlarge").textContent = document.fullscreenElement
      ? "작게 보기 ⛶"
      : "크게 보기 ⛶"),
);
function renderWalk() {
  const [part, n] = location.hash.slice(1).split("/");
  if (part === "guide" && activeId) return;
  activeId = Object.hasOwn(walks, part) ? part : "start";
  const items = walks[activeId];
  activeIndex = Math.max(
    0,
    Math.min(items.length - 1, Number.parseInt(n, 10) - 1 || 0),
  );
  const item = items[activeIndex],
    section = document.getElementById(activeId);
  if (stage.parentElement !== section)
    section.querySelector("header").after(stage);
  find(".visual-tag").textContent = item.actual
    ? item.file === "start-10"
      ? "실제 응답 화면"
      : item.file === "start-4"
        ? "Windows 파일 탐색기 · 실제 화면"
        : "Antigravity 2.38.0 · 실제 PC 화면"
    : "동작 재현";
  find(".stepcount").textContent =
    "장면 " + (activeIndex + 1) + " / " + items.length;
  find("h2").textContent = item.title;
  find(".direction").textContent = item.tip;
  const keys = find(".keys");
  keys.replaceChildren();
  if (item.keys) {
    const kb = document.createElement("kbd");
    kb.textContent = item.keys;
    keys.append(kb);
  }
  const actions = find(".actions");
  actions.replaceChildren();
  if (item.link) {
    const [label, url] = item.link;
    const a = document.createElement("a");
    a.href = url;
    a.textContent = label;
    if (/\.(xlsx|zip)$/.test(url)) a.download = "";
    else {
      a.target = "_blank";
      a.rel = "noopener";
    }
    actions.append(a);
  }
  if (activeId === "browser" && activeIndex === 0) {
    const a = document.createElement("a");
    a.href = "#browser/3";
    a.textContent = "내장 브라우저예요 · 검색으로 →";
    actions.append(a);
  }
  const slot = find(".prompt-slot");
  slot.replaceChildren();
  if (item.prompt !== undefined) {
    const original = section.querySelectorAll(".transcript blockquote")[
      item.prompt
    ];
    const copy = original.closest(".prompt").cloneNode(true);
    const button = copy.querySelector("button");
    button.textContent = "문장 복사";
    button.onclick = async () => {
      try {
        await navigator.clipboard.writeText(original.textContent.trim());
        button.textContent = "복사했어요 ✓";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(copy.querySelector("blockquote"));
        getSelection().removeAllRanges();
        getSelection().addRange(range);
        button.textContent = "Ctrl+C로 복사";
      }
    };
    slot.append(copy);
  }
  const ids = Object.keys(walks);
  const pos = ids.indexOf(activeId);
  find(".prev").disabled = activeIndex === 0 && pos === 0;
  find(".prev").onclick = () =>
    activeIndex
      ? route(activeId, activeIndex - 1)
      : route(ids[pos - 1], walks[ids[pos - 1]].length - 1);
  const last = activeIndex === items.length - 1;
  find(".advance").textContent = last
    ? pos === ids.length - 1
      ? completed.has(activeId)
        ? "첫 실습으로 ↑"
        : "실습 완료 ✓"
      : "이 실습 완료 · 다음 실습 →"
    : "다음 장면 →";
  find(".advance").onclick = () => {
    if (!last) {
      route(activeId, activeIndex + 1);
      return;
    }
    if (pos === ids.length - 1 && completed.has(activeId)) {
      route("start", 0);
      return;
    }
    completed.add(activeId);
    try {
      localStorage.setItem(key, JSON.stringify([...completed]));
    } catch {}
    if (pos < ids.length - 1) route(ids[pos + 1], 0);
    else {
      displayLesson();
      renderWalk();
    }
  };
  const dots = find(".dots");
  dots.replaceChildren();
  items.forEach((x, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.ariaLabel = i + 1 + "장 " + x.title;
    b.title = b.ariaLabel;
    if (i === activeIndex) b.setAttribute("aria-current", "step");
    b.onclick = () => route(activeId, i);
    dots.append(b);
  });
  refreshMotion();
}
window.addEventListener("hashchange", renderWalk);
stage.addEventListener("keydown", (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === "ArrowRight" && activeIndex < walks[activeId].length - 1) {
    e.preventDefault();
    route(activeId, activeIndex + 1);
  }
  if (e.key === "ArrowLeft" && activeIndex > 0) {
    e.preventDefault();
    route(activeId, activeIndex - 1);
  }
});
renderWalk();
