import { levelOrder, storylinePictograms } from "./story-data.js";

const levelLabel = document.getElementById("levelLabel");
const progressLabel = document.getElementById("progressLabel");
const progressBar = document.getElementById("progressBar");
const statusBadge = document.getElementById("statusBadge");
const confettiLayer = document.getElementById("confetti");

const level1Message = document.getElementById("level1Message");
const level2Message = document.getElementById("level2Message");
const level3Message = document.getElementById("level3Message");
const level4Message = document.getElementById("level4Message");

const level2Input = document.getElementById("level2Input");
const level2Button = document.getElementById("level2Button");
const level1HintButton = document.getElementById("level1HintButton");
const pressureSlider = document.getElementById("pressureSlider");
const pressureValue = document.getElementById("pressureValue");
const finalReveal = document.getElementById("finalReveal");

const level1Hints = [
  document.getElementById("level1Tip1"),
  document.getElementById("level1Tip2"),
  document.getElementById("level1Tip3"),
];

let currentLevelIndex = 0;
let sequenceIndex = 0;
let level1HintIndex = 0;
let level1CorrectStreak = 0;
let level1WrongStreak = 0;
let pressureTimer = null;
let activePressure = 0;
let confettiTimer = null;

function setLevel(index) {
  currentLevelIndex = index;
  levelOrder.forEach((id, currentIndex) => {
    document.getElementById(id).classList.toggle("active", currentIndex === index);
  });

  const percent = Math.round(((index + 1) / levelOrder.length) * 100);
  levelLabel.textContent = `Level ${index + 1} von 4`;
  progressLabel.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;
  statusBadge.textContent = ["Start", "Analyse", "Druck", "Finale"][index];
}

function showMessage(element, text, state) {
  element.textContent = text;
  element.classList.remove("ok", "warn");
  if (state) {
    element.classList.add(state);
  }
}

function createConfetti() {
  clearTimeout(confettiTimer);
  confettiLayer.innerHTML = "";
  const pieceCount = 28;

  for (let index = 0; index < pieceCount; index += 1) {
    const piece = document.createElement("span");
    piece.style.setProperty("--x", String(Math.random() * 100));
    piece.style.setProperty("--hue", String(Math.floor(Math.random() * 360)));
    piece.style.setProperty("--rot", `${Math.floor(Math.random() * 360)}deg`);
    piece.style.animationDelay = `${Math.random() * 180}ms`;
    piece.style.left = `${Math.random() * 100}%`;
    confettiLayer.appendChild(piece);
  }

  confettiTimer = setTimeout(() => {
    confettiLayer.innerHTML = "";
  }, 1800);
}

function updateLevel1HintButton() {
  if (level1HintIndex >= level1Hints.length) {
    level1HintButton.disabled = true;
    level1HintButton.textContent = "Keine weiteren Tipps";
    return;
  }

  level1HintButton.disabled = false;
  level1HintButton.textContent = "Weiterer Tipp";
}

function revealNextLevel1Hint() {
  if (level1HintIndex >= level1Hints.length) {
    updateLevel1HintButton();
    return;
  }

  level1Hints[level1HintIndex].classList.remove("hidden");
  level1HintIndex += 1;
  updateLevel1HintButton();
}

function hammingDistance(left, right) {
  const maxLength = Math.max(left.length, right.length);
  let distance = 0;

  for (let index = 0; index < maxLength; index += 1) {
    if (left[index] !== right[index]) {
      distance += 1;
    }
  }

  return distance;
}

function getLevel1Feedback(isCorrect) {
  if (isCorrect) {
    const messages = ["Richtig", "Wieder Richtig", "Jetzt läuft es", "Prima alles Richtig!"];
    const message = messages[Math.min(level1CorrectStreak, messages.length - 1)];
    level1CorrectStreak += 1;
    level1WrongStreak = 0;
    return message;
  }

  const messages = ["Falsch", "Wieder Falsch", "Noch immer Falsch", "Da ist noch Luft nach oben"];
  const message = messages[Math.min(level1WrongStreak, messages.length - 1)];
  level1WrongStreak += 1;
  level1CorrectStreak = 0;
  return message;
}

function buildLevel1Cards() {
  const cardsWrap = document.getElementById("level1Cards");
  cardsWrap.innerHTML = "";
  sequenceIndex = 0;
  level1HintIndex = 0;
  level1CorrectStreak = 0;
  level1WrongStreak = 0;

  level1Hints.forEach((hint) => hint.classList.add("hidden"));
  updateLevel1HintButton();

  const shuffled = [...storylinePictograms].sort(() => Math.random() - 0.5);

  shuffled.forEach((pictogram) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "card pictogram-button";
    button.setAttribute("aria-label", pictogram.label);
    button.innerHTML = `<img src="${pictogram.image}" alt="${pictogram.label}" />`;
    button.addEventListener("click", () => {
      if (pictogram.id === storylinePictograms[sequenceIndex].id) {
        button.classList.add("correct");
        button.disabled = true;
        sequenceIndex += 1;

        if (sequenceIndex === storylinePictograms.length) {
          showMessage(level1Message, getLevel1Feedback(true), "ok");
          setTimeout(() => setLevel(1), 650);
        } else {
          showMessage(level1Message, getLevel1Feedback(true), "ok");
        }
      } else {
        button.classList.add("wrong");
        setTimeout(() => button.classList.remove("wrong"), 350);
        showMessage(level1Message, getLevel1Feedback(false), "warn");
        cardsWrap.querySelectorAll("button").forEach((entry) => {
          entry.disabled = false;
          entry.classList.remove("correct");
        });
        sequenceIndex = 0;
      }
    });
    cardsWrap.appendChild(button);
  });
}

function finishLevel2() {
  const value = level2Input.value.trim().toLowerCase();
  const solutions = ["bärber", "baerber"];
  const isCorrect = solutions.includes(value);

  if (isCorrect) {
    showMessage(level2Message, "Fall gelöst. Deine Beobachtungsgabe ist legendär.", "ok");
    setTimeout(() => setLevel(2), 700);
    return;
  }

  const hasNearMatch = solutions.some((solution) => {
    const distance = hammingDistance(value, solution);
    return distance >= 1 && distance <= 2;
  });
  if (hasNearMatch) {
    showMessage(level2Message, "Fast, du hast wahrscheinlich nur einen Rechtschreibfehler.", "warn");
  } else {
    showMessage(level2Message, "Das war nicht das gesuchte Wort. Versuch es nochmal.", "warn");
  }
}

function stopPressureDecay() {
  if (pressureTimer) {
    clearInterval(pressureTimer);
  }
  pressureTimer = setInterval(() => {
    if (currentLevelIndex !== 2) {
      return;
    }

    activePressure = Math.max(0, activePressure - 1);
    pressureSlider.value = String(activePressure);
    pressureValue.textContent = `${activePressure}%`;
    if (activePressure < 85) {
      showMessage(level3Message, "Der Druck fällt wieder ab. Halte nach und bring ihn zurück auf 100%.", "warn");
    }

    if (activePressure === 0) {
      showMessage(level3Message, "Starte nochmal und arbeite dich zurück hoch.", "warn");
    }
  }, 250);
}

function finishPressure() {
  if (activePressure >= 100) {
    showMessage(level3Message, "Effizienz-Test mit Auszeichnung bestanden.", "ok");
    setTimeout(() => setLevel(3), 700);
  }
}

function triggerFinal(choice) {
  showMessage(level4Message, `Entscheidung gespeichert: ${choice}. Das Finale wird freigeschaltet.`, "ok");
  finalReveal.classList.add("show");
  createConfetti();
  if (window.canvasConfetti) {
    window.canvasConfetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.7 },
    });
  }
}

level2Button.addEventListener("click", finishLevel2);
level1HintButton.addEventListener("click", revealNextLevel1Hint);
level2Input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    finishLevel2();
  }
});

pressureSlider.addEventListener("input", () => {
  activePressure = Number(pressureSlider.value);
  pressureValue.textContent = `${activePressure}%`;
  if (activePressure < 100) {
    showMessage(level3Message, "Noch nicht ganz. Zieh weiter Richtung 100%.", "warn");
  }

  if (activePressure >= 100) {
    finishPressure();
  }
});

document.querySelectorAll("[data-final-choice]").forEach((button) => {
  button.addEventListener("click", () => triggerFinal(button.dataset.finalChoice));
});

buildLevel1Cards();
setLevel(0);
stopPressureDecay();

window.canvasConfetti = null;
const confettiScript = document.createElement("script");
confettiScript.src = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";
confettiScript.async = true;
confettiScript.onload = () => {
  window.canvasConfetti = window.confetti;
};
document.head.appendChild(confettiScript);