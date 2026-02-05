const landing = document.getElementById("section-landing");
const celebration = document.getElementById("section-celebration");
const cake = document.getElementById("section-cake");
const letter = document.getElementById("section-letter");
const bgAudio = document.getElementById("bg-audio");

/* Age fix (ordinal) */
function ordinal(n) {
  if (n % 100 >= 11 && n % 100 <= 13) return n + "th";
  switch (n % 10) {
    case 1: return n + " ";
    case 2: return n + " ";
    case 3: return n + " ";
    default: return n + " ";
  }
}

// Force the displayed age to 24
let age = 24;

document.getElementById("age-span").innerText = ordinal(age);
// Try to autoplay (will only succeed if browser allows). Playback
// will also be started on user interactions below.
document.addEventListener('DOMContentLoaded', () => {
  if (bgAudio) {
    bgAudio.play().catch(() => {});
  }
});

// Play audio immediately when the gift is tapped (pointerdown = immediate)
const giftBox = document.getElementById("gift-box-container");
if (giftBox && bgAudio) {
  giftBox.addEventListener('pointerdown', () => {
    bgAudio.play().catch(() => {});
  }, { once: true });
}

/* Gift */
function openGift() {
  landing.style.display = "none";
  celebration.style.display = "block";
  gsap.to(celebration, { opacity: 1, duration: 1 });
  startHearts();
  // Ensure audio is playing when user opens the gift (user gesture)
  if (bgAudio) {
    bgAudio.play().catch(() => {});
  }
  confetti();
}

/* Cake */
function scrollToCake() {
  cake.style.display = "block";
  gsap.to(cake, { opacity: 1, duration: 1 });
  cake.scrollIntoView({ behavior: "smooth" });
}

function blowCandle() {
  document.getElementById("wish-text").innerText = "Wish granted ✨";
  if (bgAudio) {
    bgAudio.play().catch(() => {});
  }
  showLetter();
}

/* Letter + Typewriter */
function showLetter() {
  letter.style.display = "block";
  gsap.to(letter, { opacity: 1, duration: 1 });
  letter.scrollIntoView({ behavior: "smooth" });
  typeWriter();
}

function celebrate() {
  const duration = 2500;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 6,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ['#ff6b6b', '#ffd700', '#ffffff']
    });

    confetti({
      particleCount: 6,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ['#ff6b6b', '#ffd700', '#ffffff']
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
  if (bgAudio) {
    bgAudio.play().catch(() => {});
  }
}


const message = `
Happy Birthday Bebu ❤️
I wanted to make something special for you.
Every moment with you feels magical.
I hope this year gives you everything you deserve.
I love you so much.
`;

function typeWriter() {
  const el = document.getElementById("typewriter");
  let i = 0;
  const interval = setInterval(() => {
    el.innerHTML += message.charAt(i);
    i++;
    if (i >= message.length) clearInterval(interval);
  }, 40);
}

/* Hearts */
const heartsContainer = document.getElementById("hearts-container");

function startHearts() {
  setInterval(() => {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.innerText = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 12 + Math.random() * 20 + "px";
    heart.style.opacity = Math.random();
    heart.style.animationDuration = 4 + Math.random() * 4 + "s";
    heart.style.setProperty("--drift", `${Math.random() * 100 - 50}px`);
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 8000);
  }, 400);
}

