const lessons = [...document.querySelectorAll("main section")];
const menu = [...document.querySelectorAll("nav a")];
const back = document.querySelector("#back");
const finish = document.querySelector("#finish");
const key = "ryu-completed-lessons";
let completed = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(key) || "[]");
  if (Array.isArray(saved))
    completed = new Set(
      saved.filter((id) => lessons.some((lesson) => lesson.id === id)),
    );
} catch {
  /* A private window can still use the guide. */
}

for (const quote of document.querySelectorAll("blockquote")) {
  const box = document.createElement("div");
  box.className = "prompt";
  quote.before(box);
  const head = document.createElement("div");
  head.className = "prompthead";
  head.textContent = "Antigravity에 보낼 문장";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy";
  button.textContent = "문장 복사";
  button.setAttribute("aria-live", "polite");
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(quote.innerText.trim());
      button.textContent = "복사했어요 ✓";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(quote);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = "Ctrl+C로 복사";
    }
  };
  head.append(button);
  box.append(head, quote);
}

function displayLesson() {
  const index = Math.max(
    0,
    lessons.findIndex(
      (lesson) => "#" + lesson.id === location.hash.split("/")[0],
    ),
  );
  const current = lessons[index];
  lessons.forEach((lesson, i) => {
    lesson.hidden = i !== index;
    const link = menu[i];
    const done = completed.has(lesson.id);
    link.classList.toggle("done", done);
    const number = link.querySelector(".number");
    number.textContent = done ? "✓" : String(i + 1).padStart(2, "0");
    link.setAttribute(
      "aria-label",
      lesson.querySelector("h1").textContent + (done ? " (완료)" : ""),
    );
    if (i === index) link.setAttribute("aria-current", "step");
    else link.removeAttribute("aria-current");
  });
  const name = menu[index].lastChild.textContent.trim();
  document.querySelector("#crumb").textContent = name;
  document.querySelector("#counter").textContent =
    completed.size + " / " + lessons.length;
  document.querySelector("progress").value = completed.size;
  document.title = name + " · 예빈과장님의 AI 스파르타식 훈련";
  back.hidden = index === 0;
  back.href = menu[Math.max(0, index - 1)].hash;
  const following = lessons[index + 1];
  finish.textContent = following
    ? "완료하고 다음 실습으로 →"
    : completed.has(current.id)
      ? "실습 목차로 돌아가기 ↑"
      : "배포 실습 완료 ✓";
  finish.onclick = () => {
    const alreadyDone = completed.has(current.id);
    completed.add(current.id);
    try {
      localStorage.setItem(key, JSON.stringify([...completed]));
    } catch {}
    if (following) location.hash = following.id;
    else if (alreadyDone) location.hash = lessons[0].id;
    else displayLesson();
  };
}
window.addEventListener("hashchange", () => {
  if (location.hash === "#guide") return;
  displayLesson();
  document.querySelector("#guide").focus({ preventScroll: true });
  window.scrollTo(0, 0);
});
displayLesson();
