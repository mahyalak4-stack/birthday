const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const music = document.getElementById("music");

// کلیک روی پاکت
envelope.addEventListener("click", () => {
  envelope.classList.add("open");

  setTimeout(() => {
    envelope.style.display = "none";
    letter.classList.add("show-letter");

    // پخش موسیقی از دقیقه 1:07
    music.currentTime = 67; // 1:07
    music.volume = 0;
    music.play();

    // Fade-in ملایم
    let vol = 0;
    const fade = setInterval(() => {
      if (vol < 0.25) {
        vol += 0.01;
        music.volume = vol;
      } else {
        clearInterval(fade);
      }
    }, 200);

  }, 1000);
});

// -------- Confetti --------
function createConfetti() {
  const confettiCount = 30;
  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");

    confetti.style.left = Math.random() * window.innerWidth + "px";

    const colors = ["#f6c90e","#f94144","#90be6d","#f3722c","#577590"];
    confetti.style.backgroundColor = colors[Math.floor(Math.random()*colors.length)];

    confetti.style.animationDuration = 2 + Math.random() * 3 + "s";

    document.body.appendChild(confetti);

    confetti.addEventListener("animationend", () => confetti.remove());
  }
}

// اجرای confetti هر 1.5 ثانیه
setInterval(createConfetti, 1500);
 