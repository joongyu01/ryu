const sections = [...document.querySelectorAll('main section')];
const links = [...document.querySelectorAll('nav a')];
const back = document.querySelector('#back');
const next = document.querySelector('#next');
for (const quote of document.querySelectorAll('blockquote')) {
  const box = document.createElement('div');
  box.className = 'prompt';
  quote.before(box);
  box.append(quote);
  const button = document.createElement('button');
  button.className = 'copy';
  button.textContent = '문장 복사';
  button.setAttribute('aria-live', 'polite');
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(quote.textContent);
      button.textContent = '복사했어요 ✓';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(quote);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = '선택했어요 · Ctrl+C로 복사';
    }
  };
  box.append(button);
}
function showStep() {
  const index = Math.max(0, sections.findIndex(s => '#' + s.id === location.hash));
  sections.forEach((section, i) => {
    section.hidden = i !== index;
    if (i === index) links[i].setAttribute('aria-current', 'step');
    else links[i].removeAttribute('aria-current');
  });
  back.hidden = index === 0;
  back.href = links[Math.max(0, index - 1)].hash;
  const following = links[index + 1];
  next.href = following ? following.hash : '#start';
  next.textContent = following ? following.textContent + ' →' : '처음으로 ↑';
  document.title = links[index].textContent + ' · 나의 첫 AI 작업실';
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', () => {
  showStep();
  document.querySelector('#guide').focus({preventScroll:true});
});
showStep();
