// Configuration
const TEXT_SOURCE = "lesmiserables.txt";
const MAX_ERRORS = 6;
const FALLBACK_WORDS = [
  "GAVROCHE",
  "COSETTE",
  "VALJEAN",
  "JAVERT",
  "LIBERTE",
  "REVOLUTION",
  "MISERABLES",
  "BARRICADE",
  "MARIUS",
  "FANTINE",
];

// Game state
let cachedWords = null;
let secretWord = "";
let maskedWord = [];
let errors = 0;
let gameOver = false;
let wins = 0;
let losses = 0;
const keyButtons = new Map();

// DOM references
const wordEl = document.getElementById("mot_a_deviner");
const keyboardEl = document.getElementById("clavier");
const messageEl = document.getElementById("messages");
const replayBtn = document.getElementById("btn_rejouer");
const attemptsEl = document.getElementById("essais_restants");
const winsEl = document.getElementById("score_victoires");
const lossesEl = document.getElementById("score_defaites");
const figureParts = document.querySelectorAll(".figure-part");

document.addEventListener("DOMContentLoaded", startGame);
replayBtn.addEventListener("click", startGame);

// Physical keyboard support (A-Z and Enter to replay)
document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;

  if (gameOver && event.key === "Enter") {
    event.preventDefault();
    startGame();
    return;
  }

  const normalized = normalizeWord(event.key);
  if (/^[A-Z]$/.test(normalized)) {
    const btn = keyButtons.get(normalized);
    if (btn && !btn.disabled) {
      handleGuess(normalized, btn);
    }
  }
});

async function loadDictionary() {
  if (cachedWords && cachedWords.length > 0) {
    return cachedWords;
  }

  const response = await fetch(TEXT_SOURCE);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const rawText = await response.text();
  const matches = rawText.match(/[A-Za-zÀ-ÖØ-öø-ÿ]{5,12}/g) || [];
  const uniqueNormalized = Array.from(
    new Set(
      matches
        .map(normalizeWord)
        .filter((word) => /^[A-Z]{5,12}$/.test(word))
    )
  );

  if (uniqueNormalized.length === 0) {
    throw new Error("Empty dictionary");
  }

  cachedWords = uniqueNormalized;
  return cachedWords;
}

function normalizeWord(str) {
  return str
    .replace(/[œŒ]/g, "OE")
    .replace(/[æÆ]/g, "AE")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase();
}

async function startGame() {
  resetBoardState();

  try {
    const words = await loadDictionary();
    secretWord = words[Math.floor(Math.random() * words.length)];
  } catch {
    secretWord = FALLBACK_WORDS[Math.floor(Math.random() * FALLBACK_WORDS.length)];
  }

  maskedWord = Array(secretWord.length).fill("_");
  renderWord();
  renderKeyboard();
}

function resetBoardState() {
  gameOver = false;
  errors = 0;
  replayBtn.hidden = true;
  messageEl.textContent = "";
  messageEl.className = "";
  updateAttemptsDisplay();
  updateSvgFigure();
}

function renderWord() {
  wordEl.textContent = maskedWord.join(" ");
}

function updateAttemptsDisplay() {
  attemptsEl.textContent = `${MAX_ERRORS - errors} / ${MAX_ERRORS}`;
}

function updateSvgFigure() {
  figureParts.forEach((part) => {
    const stage = Number(part.dataset.stage);
    part.classList.toggle("visible", stage <= errors);
  });
}

function renderKeyboard() {
  keyboardEl.innerHTML = "";
  keyButtons.clear();

  for (const letter of "ABCDEFGHIJKLMNOPQRSTUVWXYZ") {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = letter;
    btn.className = "btn-lettre";
    btn.setAttribute("aria-label", `Lettre ${letter}`);
    btn.addEventListener("click", () => handleGuess(letter, btn));
    keyboardEl.appendChild(btn);
    keyButtons.set(letter, btn);
  }
}

function handleGuess(letter, btn) {
  if (gameOver || btn.disabled) return;
  btn.disabled = true;

  if (secretWord.includes(letter)) {
    btn.classList.add("good");
    for (let i = 0; i < secretWord.length; i += 1) {
      if (secretWord[i] === letter) {
        maskedWord[i] = letter;
      }
    }
    renderWord();

    if (!maskedWord.includes("_")) {
      wins += 1;
      winsEl.textContent = String(wins);
      finishGame(`Bravo ! Le mot était bien ${secretWord}.`, "win");
    }
  } else {
    btn.classList.add("bad");
    errors += 1;
    updateAttemptsDisplay();
    updateSvgFigure();

    if (errors >= MAX_ERRORS) {
      losses += 1;
      lossesEl.textContent = String(losses);
      maskedWord = secretWord.split("");
      renderWord();
      finishGame(`Perdu... Le mot était ${secretWord}.`, "loose");
    }
  }
}

function finishGame(message, statusClass) {
  gameOver = true;
  messageEl.textContent = message;
  messageEl.className = statusClass;

  keyButtons.forEach((btn) => {
    btn.disabled = true;
  });

  replayBtn.hidden = false;
  replayBtn.focus();
}
