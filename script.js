// ===========================================
// ANU'S BIRTHDAY SURPRISE
// Birthday: 15 December 2026
// Countdown display: 00 days, 00 hours, 00 minutes, 00 seconds
// ===========================================

const birthday = new Date(2026, 11, 15, 0, 0, 0);
const previewMode = true;

// Screens
const invitationScreen = document.getElementById("invitationScreen");
const countdownScreen = document.getElementById("countdownScreen");
const countdownOverlay = document.getElementById("countdownOverlay");
const celebrationScreen = document.getElementById("celebrationScreen");
const memoryScreen = document.getElementById("memoryScreen");
const letterScreen = document.getElementById("letterScreen");
const cakeScreen = document.getElementById("cakeScreen");

// Buttons
const openInvitationButton = document.getElementById("openInvitationButton");
const startCelebrationButton = document.getElementById("startCelebrationButton");
const memoriesButton = document.getElementById("memoriesButton");
const letterButton = document.getElementById("letterButton");
const finalSurpriseButton = document.getElementById("finalSurpriseButton");
const blowCandlesButton = document.getElementById("blowCandlesButton");
const replayButton = document.getElementById("replayButton");

// Countdown display
const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const countdownMessage = document.getElementById("countdownMessage");
const previewHint = document.getElementById("previewHint");

// ===========================================
// SCREEN NAVIGATION
// ===========================================

function showScreen(screenToShow) {
  const screens = [
    invitationScreen,
    countdownScreen,
    celebrationScreen,
    memoryScreen,
    letterScreen,
    cakeScreen
  ];

  screens.forEach(screen => {
    screen.hidden = screen !== screenToShow;
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===========================================
// FLOATING PETALS
// ===========================================

const petalLayer = document.getElementById("petalLayer");
const petalSymbols = ["🌸", "✿", "♡", "✨", "🌷"];

function createPetal() {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.textContent = petalSymbols[
    Math.floor(Math.random() * petalSymbols.length)
  ];

  petal.style.left = Math.random() * 100 + "vw";
  petal.style.fontSize = (12 + Math.random() * 17) + "px";
  petal.style.animationDuration = (7 + Math.random() * 8) + "s";
  petal.style.setProperty("--drift", (Math.random() * 180 - 90) + "px");

  petalLayer.appendChild(petal);

  setTimeout(() => petal.remove(), 16000);
}

setInterval(createPetal, 850);

// ===========================================
// COUNTDOWN
// ===========================================

function updateCountdown() {
  if (previewMode) {
    daysElement.textContent = "00";
    hoursElement.textContent = "00";
    minutesElement.textContent = "00";
    secondsElement.textContent = "00";

    countdownMessage.textContent =
      "Your birthday surprise is ready! Let the celebration begin.";

    startCelebrationButton.hidden = false;
    previewHint.hidden = false;
    return;
  }

  const now = new Date();
  const difference = birthday.getTime() - now.getTime();

  if (difference <= 0) {
    daysElement.textContent = "00";
    hoursElement.textContent = "00";
    minutesElement.textContent = "00";
    secondsElement.textContent = "00";

    countdownMessage.textContent =
      "The day we've been waiting for is finally here!";

    startCelebrationButton.hidden = false;
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  daysElement.textContent = String(days).padStart(2, "0");
  hoursElement.textContent = String(hours).padStart(2, "0");
  minutesElement.textContent = String(minutes).padStart(2, "0");
  secondsElement.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ===========================================
// INVITATION
// ===========================================

openInvitationButton.addEventListener("click", () => {
  showScreen(countdownScreen);
  updateCountdown();
});

// ===========================================
// CINEMATIC 3-2-1-BOOM
// ===========================================

function runBirthdayCountdown() {
  countdownOverlay.hidden = false;

  const numberElement = document.getElementById("countdownNumber");
  const sequence = ["3", "2", "1", "BOOM!"];
  let index = 0;

  function showNextNumber() {
    numberElement.style.animation = "none";
    void numberElement.offsetWidth;
    numberElement.style.animation = "numberPop .9s ease both";
    numberElement.textContent = sequence[index];

    if (sequence[index] === "BOOM!") {
      numberElement.style.fontSize = "clamp(4rem, 15vw, 9rem)";
    } else {
      numberElement.style.fontSize = "clamp(7rem, 25vw, 15rem)";
    }

    index++;

    if (index < sequence.length) {
      setTimeout(showNextNumber, 950);
    } else {
      setTimeout(() => {
        countdownOverlay.hidden = true;
        showScreen(celebrationScreen);
        launchConfetti();
      }, 1050);
    }
  }

  showNextNumber();
}

startCelebrationButton.addEventListener("click", runBirthdayCountdown);

// ===========================================
// CELEBRATION → MEMORIES → LETTER → CAKE
// ===========================================

memoriesButton.addEventListener("click", () => {
  showScreen(memoryScreen);
});

letterButton.addEventListener("click", () => {
  showScreen(letterScreen);
});

finalSurpriseButton.addEventListener("click", () => {
  showScreen(cakeScreen);
  launchConfetti();
});

// ===========================================
// CONFETTI
// ===========================================

function launchConfetti() {
  const symbols = ["✨", "💗", "🌸", "✦", "♡", "🎉"];

  for (let i = 0; i < 45; i++) {
    setTimeout(() => {
      const piece = document.createElement("span");
      piece.className = "petal";
      piece.textContent = symbols[
        Math.floor(Math.random() * symbols.length)
      ];

      piece.style.left = Math.random() * 100 + "vw";
      piece.style.fontSize = (15 + Math.random() * 17) + "px";
      piece.style.animationDuration = (3 + Math.random() * 3) + "s";
      piece.style.setProperty(
        "--drift",
        (Math.random() * 250 - 125) + "px"
      );

      petalLayer.appendChild(piece);

      setTimeout(() => piece.remove(), 6500);
    }, i * 35);
  }
}

// ===========================================
// BLOW THE CANDLES
// ===========================================

blowCandlesButton.addEventListener("click", () => {
  const flames = document.querySelectorAll(".flame");

  flames.forEach((flame, index) => {
    setTimeout(() => {
      flame.style.animation = "none";
      flame.style.opacity = "0";
      flame.style.transform = "scale(.1) translateY(-15px)";
      flame.style.transition = "all .4s ease";
    }, index * 180);
  });

  blowCandlesButton.disabled = true;
  blowCandlesButton.textContent = "WISH MADE! 💗";

  setTimeout(() => {
    document.getElementById("finalMessage").hidden = false;
    replayButton.hidden = false;
    launchConfetti();
  }, 800);
});

// ===========================================
// REPLAY CAKE SURPRISE
// ===========================================

replayButton.addEventListener("click", () => {
  const flames = document.querySelectorAll(".flame");

  flames.forEach(flame => {
    flame.style.opacity = "1";
    flame.style.transform = "none";
    flame.style.animation =
      "flicker .5s ease-in-out infinite alternate";
    flame.style.transition = "none";
  });

  document.getElementById("finalMessage").hidden = true;

  blowCandlesButton.disabled = false;
  blowCandlesButton.textContent =
    "MAKE A WISH & BLOW CANDLES ✨";

  replayButton.hidden = true;

  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===========================================
// IMAGE ERROR CHECK
// ===========================================

document.querySelectorAll(".photo-card img").forEach(image => {
  image.addEventListener("error", () => {
    image.style.background = "#f8e9ee";
    image.alt = "Please check this image file in your images folder.";
  });
});