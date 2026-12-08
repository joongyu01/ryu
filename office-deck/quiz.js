const theoryQuiz = {
  enter() {
    this.index = 0;
    this.render();
  },
  next() {
    const group = document.querySelector(".knowledge.on");
    if (this.index + 1 >= group.querySelectorAll(".quiz-question").length) return false;
    this.index++;
    this.render();
    updateQuizNav();
    return true;
  },
  render() {
    const questions = document.querySelectorAll(".knowledge.on .quiz-question");
    const focusMoved = document.activeElement.closest(".quiz-question");
    questions.forEach((question, i) => { question.hidden = i !== this.index; });
    if (focusMoved) questions[this.index].querySelector("h2").focus({ preventScroll: true });
  },
};

for (const question of document.querySelectorAll(".quiz-question")) {
  const options = question.querySelectorAll(".options button");
  for (const button of options) {
    button.addEventListener("click", () => {
      for (const option of options) {
        option.setAttribute("aria-pressed", String(option === button));
      }
      const feedback = question.querySelector(".explanation");
      const correct = button.dataset.correct === "true";
      feedback.dataset.correct = String(correct);
      feedback.textContent = (correct ? "맞아요. " : "다시 생각해 보세요. ") + feedback.dataset.reason;
    });
  }
}
