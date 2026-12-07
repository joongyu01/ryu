const versions = {
  first: {
    number: 1, title: "글을 읽고 따라 하기",
    alt: "실습 안내와 폴더를 여는 방법이 문장과 번호 목록으로 이어진 초판",
  },
  desktop: {
    number: 2, title: "PC 작업을 카드로 나누기",
    alt: "실습 폴더 준비하기와 Antigravity에 폴더 연결하기가 별도 카드로 나뉜 화면",
  },
  scenes: {
    number: 3, title: "한 장면씩 보고 넘기기",
    alt: "장면 9의 전송 시연 아래에 설명과 이전·다음 장면 버튼이 있는 화면",
  },
  checks: {
    number: 4, title: "따라 한 동작에 체크하기",
    alt: "입력한 문장 읽어 보기에는 체크가 있고 Enter를 눌러 보내기는 비어 있는 화면",
  },
  zoom: {
    number: 5, title: "누를 버튼을 크게 보기",
    alt: "파란 전송 화살표가 확대되고 노란 테두리와 클릭 자막이 붙은 장면",
  },
};

const comparisons = [
  { before: "first", after: "zoom", request: "m73" },
  { before: "first", after: "desktop", request: "m30" },
  { before: "desktop", after: "scenes", request: "m50" },
  { before: "scenes", after: "checks", request: "m65" },
  { before: "checks", after: "zoom", request: "m73" },
];
const historySection = document.querySelector(".history");
const controls = historySection.querySelector(".history-controls");
const buttons = [...controls.querySelectorAll("button")];
const panels = historySection.querySelectorAll("figure");

function showVersion(panel, key, side, compareSendButton) {
  const version = versions[key];
  const img = panel.querySelector("img");
  panel.querySelector("small").textContent = side + " · " + version.number + "판";
  panel.querySelector("strong").textContent = compareSendButton ? "입력칸 옆의 작은 전송 버튼" : version.title;
  panel.querySelector("a").href = "assets/history/" + key + ".webp";
  img.alt = compareSendButton ? "전체 입력칸 오른쪽 끝에 작게 보이는 전송 화살표" : version.alt;
  img.src = "assets/history/" + (compareSendButton ? "small-send" : key + "-detail") + ".webp";
}

buttons.forEach((button, index) => {
  button.addEventListener("click", () => {
    const pair = comparisons[index];
    buttons.forEach((option) => option.setAttribute("aria-pressed", String(option === button)));
    showVersion(panels[0], pair.before, "이전", pair.after === "zoom" && pair.before === "checks");
    showVersion(panels[1], pair.after, "이후", false);
    historySection.querySelector(".history-request").href = "#" + pair.request;
  });
});
controls.hidden = false;
