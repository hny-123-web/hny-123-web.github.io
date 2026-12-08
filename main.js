/* ============ CSI205TC CW1 - Question 2 : personal webpage scripts ============ */

// ---- Dark / light theme toggle (persisted in localStorage) -----------------
const toggleBtn = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
  toggleBtn.textContent = "☀️";
}
toggleBtn.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  toggleBtn.textContent = dark ? "☀️" : "🌙";
  localStorage.setItem("theme", dark ? "dark" : "light");
});

// ---- Scroll-reveal animations ----------------------------------------------
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        // Animate the skill progress bars the first time they appear.
        entry.target.querySelectorAll?.(".fill").forEach((fill) => {
          fill.style.width = fill.dataset.w + "%";
        });
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ---- Visitor counter (kept fully offline / local — no external calls) ------
const visits = Number(localStorage.getItem("visits") || 0) + 1;
localStorage.setItem("visits", String(visits));
console.log("Welcome! This is visit number " + visits + " on this device.");
