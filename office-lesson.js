const cells = document.querySelectorAll(".cells button");
const feedback = document.getElementById("feedback");
const request = document.getElementById("request");
const hint = document.getElementById("hint");
const answer = document.getElementById("answer");
for (const cell of cells) {
  cell.setAttribute("aria-pressed", "false");
  cell.addEventListener("click", () => {
    for (const item of cells) item.setAttribute("aria-pressed", String(item === cell));
    const field = cell.dataset.field;
    document.getElementById("revise").hidden = field !== "date";
    feedback.textContent = {
      date: "찾았어요. 원본에는 날짜가 없는데 초안에는 12월 4일이 적혀 있어요.",
      store: "원본 둘째 줄에서 새봄 베이커리를 찾을 수 있어요. 다른 칸도 대조해 보세요.",
      amount: "소금빵 2개 × 2,500원은 5,000원이에요. 다른 칸도 대조해 보세요.",
    }[field];
  });
}
document.getElementById("compare-request").addEventListener("click", () => {
  answer.hidden = !request.value.trim();
  hint.textContent = answer.hidden ? "수정 요청을 한 줄 써 보세요." : "내 문장에 근거가 되는 파일, 고칠 칸, 고친 뒤 확인할 내용이 있는지 비교해 보세요.";
  if (answer.hidden) request.focus();
});
