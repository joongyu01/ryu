for (const slide of document.querySelectorAll(".knowledge")) {
  const options = slide.querySelectorAll(".options button");
  for (const button of options) {
    button.addEventListener("click", () => {
      for (const option of options) {
        option.setAttribute("aria-pressed", String(option === button));
      }
      const feedback = slide.querySelector(".explanation");
      feedback.dataset.correct = button.dataset.correct;
      feedback.textContent = button.dataset.explain;
    });
  }
}
