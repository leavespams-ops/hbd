/* ============================================================
   EDIT ME — the only section you should need to touch
   ============================================================ */
const CONFIG = {
  friendName: "Dhruviii",                     // her name
  fromName: "Yours truly",                  // your name
  birthdayDate: "2026-11-04T00:00:00",    // her birthday, in her local time, YYYY-MM-DDTHH:MM:SS
  audioFile: "assets/znmd.mp3",           // filename of the mp3 you drop into /assets
};
/* ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  // Inject config into the page
  document.getElementById("friendName").textContent = CONFIG.friendName;
  document.getElementById("friendNameNote").textContent = CONFIG.friendName;
  document.getElementById("fromName").textContent = CONFIG.fromName;

  const gate = document.getElementById("gate");
  const ticket = document.querySelector(".ticket");
  const enterBtn = document.getElementById("enterBtn");
  const stage = document.getElementById("stage");
  const audio = document.getElementById("bgAudio");
  const soundToggle = document.getElementById("soundToggle");
  const bubbleField = document.getElementById("bubbleField");

  let entered = false;

  function enterSite() {
    if (entered) return;
    entered = true;

    gate.classList.add("gate--hidden");
    stage.setAttribute("aria-hidden", "false");

    // Try to start the music on this user gesture (satisfies autoplay policies)
    audio.volume = 0.55;
    audio.play().then(() => {
      soundToggle.classList.add("is-playing");
    }).catch(() => {
      // Autoplay blocked for some reason — user can hit the toggle manually
      soundToggle.classList.remove("is-playing");
    });

    startCountdown();
    startBubbles();
  }

  enterBtn.addEventListener("click", enterSite);
  ticket.addEventListener("click", enterSite);
  ticket.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      enterSite();
    }
  });

  soundToggle.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
      soundToggle.classList.add("is-playing");
    } else {
      audio.pause();
      soundToggle.classList.remove("is-playing");
    }
  });

  /* ----------------------------------------------------------------
     Countdown — no numbers, no changing-joke mechanic. A single static
     hype line (set directly in index.html), which flips to a birthday
     line once the actual day arrives.
     ---------------------------------------------------------------- */
  function startCountdown() {
    renderCountdown();
    setInterval(renderCountdown, 1000 * 60 * 60);
  }

  function renderCountdown() {
    const now = new Date();
    const target = new Date(CONFIG.birthdayDate);
    const statusEl = document.getElementById("countdownStatus");

    if (target - now <= 0) {
      statusEl.textContent = "it's happening. happy birthday.";
    }
    // otherwise: leave the static hype line already in the HTML alone
  }

  /* ---------------- Floating bubbles ---------------- */
  const EMOJIS = ["✈️", "🧳", "🗺️", "🌍", "🎈", "🎂", "🎉", "🥂", "🏝️", "📸", "🎊", "🛫", "🛬", "🎁"];

  function startBubbles() {
    spawnBubble();
    setInterval(spawnBubble, 1120); // ~20% faster spawn than before
  }

  function spawnBubble() {
    // cap how many are on screen so it stays elegant, not chaotic (raised ~20%)
    if (bubbleField.children.length > 12) return;

    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];

    const size = 48 + Math.random() * 34; // 48–82px
    const left = 4 + Math.random() * 88; // vw
    const duration = 9 + Math.random() * 6; // seconds
    const drift = (Math.random() * 80 - 40) + "px";

    bubble.style.setProperty("--size", size + "px");
    bubble.style.setProperty("--drift", drift);
    bubble.style.left = left + "vw";
    bubble.style.animationDuration = duration + "s";

    bubble.addEventListener("click", (e) => {
      burstConfetti(bubble);
      bubble.remove();
    });

    bubble.addEventListener("animationend", () => bubble.remove());

    bubbleField.appendChild(bubble);
  }

  /* ---------------- Confetti burst ---------------- */
  const CONFETTI_COLORS = ["#C9A66B", "#C17767", "#F3DAD1", "#E7CE9C", "#4A3543"];

  function burstConfetti(bubble) {
    const rect = bubble.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    const pieceCount = 18;
    for (let i = 0; i < pieceCount; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti-piece";

      const angle = (Math.PI * 2 * i) / pieceCount + Math.random() * 0.4;
      const distance = 66 + Math.random() * 77;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance - 22; // slight upward bias

      piece.style.left = originX + "px";
      piece.style.top = originY + "px";
      piece.style.width = 6.6 + Math.random() * 5.5 + "px";
      piece.style.height = 6.6 + Math.random() * 5.5 + "px";
      piece.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
      piece.style.setProperty("--tx", tx + "px");
      piece.style.setProperty("--ty", ty + "px");
      piece.style.setProperty("--rot", Math.floor(Math.random() * 360) + "deg");

      document.body.appendChild(piece);
      piece.addEventListener("animationend", () => piece.remove());
    }
  }
});
