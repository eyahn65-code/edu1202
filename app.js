// ==========================================================================
// 1. 동화보기 인터랙티브 스토리북
// ==========================================================================
const storyPages = [
  {
    img: "그림1.png",
    alt: "바닷속에서 아기 고래 파랑이와 꼬마 다이버, 거북이 할머니가 만나는 장면",
    title: "1장. 반짝이는 바닷속 친구들",
    body:
      "햇살이 반짝이는 파란 바다에 아기 고래 파랑이와 꼬마 다이버, 거북이 할머니가 살았어요. " +
      "어느 날 물속에 하늘하늘 춤추는 하얀 무언가가 떠다녔어요. " +
      "파랑이는 맛있는 해파리인 줄 알고 입을 크게 벌렸답니다!",
    tip: "💡 생각해보기: 다이버 손에 들린 것은 정말 해파리일까요?"
  },
  {
    img: "그림2.png",
    alt: "비닐봉지와 플라스틱 조각이 배 속에 들어가 아파하는 아기 고래 모습",
    title: "2장. 아야야! 배 속이 너무 아파요",
    body:
      "으악! 그건 해파리가 아니라 사람이 버린 비닐봉지와 플라스틱 조각이었어요. " +
      "파랑이의 배 속에 플라스틱이 가득 쌓이자 파랑이는 눈물을 글썽이며 배가 콕콕 아팠어요. " +
      "게다가 플라스틱은 아주 작게 부서져 온몸으로 퍼질 수도 있대요!",
    tip: "💡 아래 '미세플라스틱 영상보기'에서 배 속 플라스틱이 어떻게 퍼지는지 볼 수 있어요!"
  },
  {
    img: "그림1.png",
    alt: "깨끗한 바다를 지키기 위해 다 함께 힘을 모으는 모습",
    title: "3장. 우리가 지켜주는 초록 바다",
    body:
      "꼬마 다이버와 거북이 할머니, 그리고 어린이 친구들이 힘을 모았어요! " +
      "일회용 비닐 대신 장바구니를 쓰고, 플라스틱 쓰레기를 바르게 버리기로 약속했답니다. " +
      "파랑이도 이제 맑고 깨끗한 바다에서 신나게 헤엄칠 수 있어요!",
    tip: "💡 우리도 '게임하기'에서 바닷속 쓰레기를 직접 건져 파랑이를 도와줄까요?"
  }
];

let currentStoryIdx = 0;

const storyImg = document.getElementById("storyImg");
const storyTitle = document.getElementById("storyTitle");
const storyBody = document.getElementById("storyBody");
const storyTip = document.getElementById("storyTip");
const storyPageBadge = document.getElementById("storyPageBadge");
const storyPrevBtn = document.getElementById("storyPrevBtn");
const storyNextBtn = document.getElementById("storyNextBtn");
const storySpeakBtn = document.getElementById("storySpeakBtn");
const storyDots = document.getElementById("storyDots");

function renderStoryPage(idx) {
  currentStoryIdx = idx;
  const page = storyPages[idx];
  storyImg.src = page.img;
  storyImg.alt = page.alt;
  storyTitle.textContent = page.title;
  storyBody.textContent = page.body;
  storyTip.textContent = page.tip;
  storyPageBadge.textContent = `${idx + 1} / ${storyPages.length} 장면`;

  storyPrevBtn.disabled = idx === 0;
  storyNextBtn.disabled = idx === storyPages.length - 1;

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    storySpeakBtn.textContent = "🔊 읽어주기";
  }

  Array.from(storyDots.children).forEach((dot, i) => {
    dot.classList.toggle("active", i === idx);
  });
}

storyPages.forEach((_, idx) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "story-dot" + (idx === 0 ? " active" : "");
  btn.setAttribute("aria-label", `${idx + 1}번째 장면 보기`);
  btn.addEventListener("click", () => renderStoryPage(idx));
  storyDots.appendChild(btn);
});

storyPrevBtn.addEventListener("click", () => {
  if (currentStoryIdx > 0) renderStoryPage(currentStoryIdx - 1);
});

storyNextBtn.addEventListener("click", () => {
  if (currentStoryIdx < storyPages.length - 1) renderStoryPage(currentStoryIdx + 1);
});

storySpeakBtn.addEventListener("click", () => {
  if (!("speechSynthesis" in window)) {
    storyTip.textContent = "이 브라우저에서는 음성 읽어주기를 지원하지 않아요.";
    return;
  }
  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
    storySpeakBtn.textContent = "🔊 읽어주기";
    return;
  }
  const page = storyPages[currentStoryIdx];
  const utter = new SpeechSynthesisUtterance(`${page.title}. ${page.body}`);
  utter.lang = "ko-KR";
  utter.rate = 0.95;
  utter.onend = () => {
    storySpeakBtn.textContent = "🔊 읽어주기";
  };
  storySpeakBtn.textContent = "⏹ 멈추기";
  window.speechSynthesis.speak(utter);
});

// ==========================================================================
// 2. 게임하기: 바다 쓰레기 쏙쏙 건지기!
// ==========================================================================
const gameArena = document.getElementById("gameArena");
const gameOverlay = document.getElementById("gameOverlay");
const overlayEmoji = document.getElementById("overlayEmoji");
const overlayTitle = document.getElementById("overlayTitle");
const overlayDesc = document.getElementById("overlayDesc");
const overlayPlayBtn = document.getElementById("overlayPlayBtn");
const gameStartBtn = document.getElementById("gameStartBtn");
const gameScoreEl = document.getElementById("gameScore");
const gameTimerEl = document.getElementById("gameTimer");
const gameFeedbackEl = document.getElementById("gameFeedback");

const TRASH_ICONS = ["🛍️", "🥤", "🧴", "🧃"];
const FRIEND_ICONS = ["🐠", "🪼", "🐚", "🦀"];

let gameRunning = false;
let gameScore = 0;
let gameTimeLeft = 30;
let spawnIntervalId = null;
let countdownIntervalId = null;
let activeItems = [];
let rafId = null;

function clearArenaItems() {
  activeItems.forEach((it) => it.el.remove());
  activeItems = [];
}

function showPopNote(x, y, text, color) {
  const note = document.createElement("span");
  note.className = "pop-note";
  note.textContent = text;
  note.style.left = `${x}px`;
  note.style.top = `${y}px`;
  note.style.color = color;
  gameArena.appendChild(note);
  setTimeout(() => note.remove(), 850);
}

function spawnSwimItem() {
  if (!gameRunning) return;
  const arenaW = gameArena.clientWidth;
  const arenaH = gameArena.clientHeight;
  const isTrash = Math.random() < 0.65;
  const iconPool = isTrash ? TRASH_ICONS : FRIEND_ICONS;
  const emoji = iconPool[Math.floor(Math.random() * iconPool.length)];

  const el = document.createElement("button");
  el.type = "button";
  el.className = `swim-item ${isTrash ? "is-trash" : "is-friend"}`;
  el.textContent = emoji;
  el.setAttribute("aria-label", isTrash ? "플라스틱 쓰레기 치우기" : "바다 친구");

  const fromLeft = Math.random() < 0.5;
  const startX = fromLeft ? -72 : arenaW + 12;
  const y = 24 + Math.random() * Math.max(80, arenaH - 125);
  const speed = (fromLeft ? 1 : -1) * (1.4 + Math.random() * 1.9);

  el.style.left = `${startX}px`;
  el.style.top = `${y}px`;

  const item = { el, x: startX, y, baseY: y, speed, phase: Math.random() * Math.PI * 2, isTrash, removed: false };

  el.addEventListener("click", () => {
    if (!gameRunning || item.removed) return;
    item.removed = true;
    el.remove();
    if (isTrash) {
      gameScore += 10;
      gameScoreEl.textContent = `${gameScore}점`;
      gameFeedbackEl.textContent = "와! 플라스틱을 쏙 건졌어요! (+10점)";
      showPopNote(item.x, item.y, "+10점! ✨", "#2E271D");
    } else {
      gameScore = Math.max(0, gameScore - 5);
      gameScoreEl.textContent = `${gameScore}점`;
      gameFeedbackEl.textContent = "앗! 바다 친구는 조심조심 지켜주세요! (-5점)";
      showPopNote(item.x, item.y, "바다 친구야 미안! 🐠", "#B63A3A");
    }
  });

  gameArena.appendChild(el);
  activeItems.push(item);
}

function stepGame(now) {
  if (!gameRunning) return;
  const arenaW = gameArena.clientWidth;
  activeItems = activeItems.filter((item) => {
    if (item.removed) return false;
    item.x += item.speed;
    item.y = item.baseY + Math.sin(now * 0.004 + item.phase) * 14;
    item.el.style.left = `${item.x}px`;
    item.el.style.top = `${item.y}px`;
    if (item.x < -90 || item.x > arenaW + 90) {
      item.el.remove();
      return false;
    }
    return true;
  });
  rafId = requestAnimationFrame(stepGame);
}

function endGame() {
  gameRunning = false;
  clearInterval(spawnIntervalId);
  clearInterval(countdownIntervalId);
  cancelAnimationFrame(rafId);
  clearArenaItems();

  let badge = "🌊 멋진 바다 지킴이!";
  if (gameScore >= 120) badge = "🏆 전설의 바다 영웅!";
  else if (gameScore >= 70) badge = "🌟 반짝이는 바다 수호대!";

  overlayEmoji.textContent = gameScore >= 70 ? "🐋🎉" : "🐋💙";
  overlayTitle.textContent = `${badge} (${gameScore}점)`;
  overlayDesc.innerHTML =
    `바닷속 쓰레기를 ${Math.floor(gameScore / 10)}번이나 치웠어요!<br/>파랑이와 바다 친구들이 정말 고마워하고 있어요.`;
  overlayPlayBtn.textContent = "한 번 더 하기!";
  gameOverlay.classList.remove("hidden");
  gameStartBtn.textContent = "▶ 다시 시작!";
}

function startGame() {
  clearInterval(spawnIntervalId);
  clearInterval(countdownIntervalId);
  cancelAnimationFrame(rafId);
  clearArenaItems();

  gameRunning = true;
  gameScore = 0;
  gameTimeLeft = 30;
  gameScoreEl.textContent = "0점";
  gameTimerEl.textContent = "30초";
  gameFeedbackEl.textContent = "플라스틱 쓰레기만 콕콕 눌러 주세요!";
  gameOverlay.classList.add("hidden");
  gameStartBtn.textContent = "🔄 새로 시작";

  for (let i = 0; i < 4; i++) spawnSwimItem();

  spawnIntervalId = setInterval(spawnSwimItem, 750);
  countdownIntervalId = setInterval(() => {
    gameTimeLeft -= 1;
    gameTimerEl.textContent = `${gameTimeLeft}초`;
    if (gameTimeLeft <= 0) {
      endGame();
    }
  }, 1000);

  rafId = requestAnimationFrame(stepGame);
}

gameStartBtn.addEventListener("click", startGame);
overlayPlayBtn.addEventListener("click", startGame);
