const menuButton = document.querySelector(".menu-button");
const mainNav = document.querySelector(".main-nav");

menuButton.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const projectCard = document.querySelector(".project-card");
const projectArrow = document.querySelector(".project-arrow");

if (projectCard && projectArrow) {
  projectArrow.addEventListener("click", () => {
    const isOpen = projectCard.classList.toggle("open");
    projectArrow.setAttribute("aria-expanded", String(isOpen));
    projectArrow.setAttribute(
      "aria-label",
      isOpen ? "Hide Capgemini projects" : "Show Capgemini projects"
    );
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const progressBar = document.querySelector(".scroll-progress");

function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();
document.querySelector("#year").textContent = new Date().getFullYear();
