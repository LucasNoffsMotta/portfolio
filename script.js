const themeSwitch = document.getElementById("theme-switch");

// alternar tema
themeSwitch.addEventListener("change", () => {
  document.body.classList.toggle("light-theme", themeSwitch.checked);
});

// Parallax + reveal
window.addEventListener("scroll", () => {
  document.querySelectorAll(".parallax").forEach(section => {
    const speed = 0.25;
    const y = window.scrollY * speed;
    section.style.backgroundPosition = `center ${-y}px`;
  });
  revealOnScroll();
});

function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");
  const windowHeight = window.innerHeight;
  const revealPoint = 140;

  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < windowHeight - revealPoint) {
      el.classList.add("active");
    }
  });
}
revealOnScroll();
