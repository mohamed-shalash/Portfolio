document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('show');
    });
  });

  document.querySelectorAll('.skill-box, .project-card').forEach(el => observer.observe(el));
});


// Toggle expand on click (optional)
document.querySelectorAll(".experience-card").forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("expanded");
    const details = card.querySelector(".exp-details");
    details.style.display = details.style.display === "block" ? "none" : "block";
  });
});


// Typing effect for hero text
const typingText = document.querySelector(".typing-text");
const phrases = [
  "Full Stack Developer ",
  "Backend Engineer ",
  "Java & Spring Boot Developer ",
];

let i = 0; // phrase index
let j = 0; // character index
let currentPhrase = [];
let isDeleting = false;
let isEnd = false;

function loop() {
  isEnd = false;
  typingText.innerHTML = currentPhrase.join("");

  if (i < phrases.length) {
    if (!isDeleting && j <= phrases[i].length) {
      currentPhrase.push(phrases[i][j]);
      j++;
      typingText.innerHTML = currentPhrase.join("");
    }

    if (isDeleting && j <= phrases[i].length) {
      currentPhrase.pop(phrases[i][j]);
      j--;
      typingText.innerHTML = currentPhrase.join("");
    }

    if (j == phrases[i].length) {
      isEnd = true;
      isDeleting = true;
    }

    if (isDeleting && j === 0) {
      currentPhrase = [];
      isDeleting = false;
      i++;
      if (i === phrases.length) i = 0;
    }
  }

  const speedUp = Math.random() * (80 - 50) + 50;
  const normalSpeed = Math.random() * (180 - 100) + 100;
  const time = isEnd ? 1500 : isDeleting ? speedUp : normalSpeed;
  setTimeout(loop, time);
}

loop();
