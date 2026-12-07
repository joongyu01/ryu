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
  {
    before: "first", after: "desktop", request: "m30",
    obstacle: "예빈님은 PC에서 Antigravity를 쓸 건데, 초판은 ChatGPT 앱부터 설치하라고 해요.",
    check: "Antigravity에 폴더를 연결하는 카드는 생겼어요. 처음 쓰는 사람이 버튼 위치까지 짚을 수 있을까요?",
  },
  {
    before: "desktop", after: "scenes", request: "m50",
    obstacle: "설명을 읽고 앱으로 돌아가니, 어느 버튼을 누를 차례였는지 다시 찾아야 해요.",
    check: "한 번에 한 장면을 보고 직접 넘길 수 있어요. 중간에 멈췄다가 돌아오면 어떤 동작까지 했는지도 알 수 있을까요?",
  },
  {
    before: "scenes", after: "checks", request: "m65",
    obstacle: "‘입력한 문장 읽기’와 ‘보내기’가 한 장면에 있어요. 하나만 끝냈을 때 표시할 곳이 없어요.",
    check: "읽기를 체크해 보세요. ‘보내기’만 남아요. 이제 입력칸 오른쪽의 작은 전송 버튼도 눈에 잘 들어오나요?",
  },
  {
    before: "checks", after: "zoom", request: "m73",
    obstacle: "다음 할 일은 알겠는데, 캡처에서는 눌러야 할 화살표가 입력칸 끝에 너무 작게 보여요.",
    check: "실습을 열고 재생 버튼에서 손을 떼 보세요. 움짤이 저절로 움직이고 파란 화살표가 확대되면 두 가지 요청을 모두 확인한 거예요.",
  },
  {
    before: "first", after: "zoom", request: "m73",
    obstacle: "초판을 다시 보면 폴더를 열고 문장을 보내는 일을 대부분 글로 설명해요.",
    check: "두 화면을 처음 쓰는 사람에게 보여주고 ‘다음에 어디를 누르겠어요?’라고 물어보세요. 망설이는 부분이 다음 수정 요청이 돼요.",
  },
];
const historySection = document.querySelector(".history");
const controls = historySection.querySelector(".history-controls");
const buttons = [...controls.querySelectorAll("button")];
const panels = historySection.querySelectorAll(".history-pair figure");
const nextRevision = historySection.querySelector(".next-revision");
let activeIndex = 0;

function showVersion(panel, key, side, compareSendButton) {
  const version = versions[key];
  const img = panel.querySelector("img");
  panel.querySelector("small").textContent = side + " · " + version.number + "판";
  panel.querySelector("strong").textContent = compareSendButton ? "입력칸 옆의 작은 전송 버튼" : version.title;
  panel.querySelector("a").href = "assets/history/" + key + ".webp";
  img.alt = compareSendButton ? "전체 입력칸 오른쪽 끝에 작게 보이는 전송 화살표" : version.alt;
  img.src = "assets/history/" + (compareSendButton ? "small-send" : key + "-detail") + ".webp";
}

function selectRevision(index) {
  activeIndex = index;
  const pair = comparisons[index];
  buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
  showVersion(panels[0], pair.before, "이전", pair.after === "zoom" && pair.before === "checks");
  showVersion(panels[1], pair.after, "이후", false);
  historySection.querySelector(".history-request").href = "#" + pair.request;
  historySection.querySelector(".obstacle").textContent = pair.obstacle;
  historySection.querySelector(".revision-quote").textContent = document.querySelector("#" + pair.request + " .verbatim").textContent;
  historySection.querySelector(".revision-check span").textContent = pair.check;
  historySection.querySelector(".try-revision").href = index === 0 ? "./#start/5" : "./#start/9";
  nextRevision.textContent = ["다음 수정 보기 →", "다음 수정 보기 →", "다음 수정 보기 →", "처음과 마지막 비교 →", "첫 수정 다시 보기 ↺"][index];
}
buttons.forEach((button, index) => {
  button.addEventListener("click", () => selectRevision(index));
});
nextRevision.addEventListener("click", () => {
  selectRevision((activeIndex + 1) % comparisons.length);
  buttons[activeIndex].focus({ preventScroll: true });
  controls.scrollIntoView({ block: "start" });
});
controls.hidden = false;
nextRevision.hidden = false;
