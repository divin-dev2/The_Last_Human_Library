
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}

// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
  ".intro, .section-heading, .category-card, .stories, .story-card, .quote"
);

revealElements.forEach((element, index) => {
  element.classList.add("reveal");

  if (element.classList.contains("category-card") ||
      element.classList.contains("story-card")) {
    element.style.transitionDelay = `${(index % 4) * 120}ms`;
  }
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach(element => observer.observe(element));

// FLOATING GOLDEN PARTICLES

const hero = document.querySelector(".hero");

if (hero) {
  for (let i = 0; i < 22; i++) {
    const particle = document.createElement("span");

    particle.className = "gold-particle";

    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.animationDelay = `${Math.random() * 6}s`;
    particle.style.animationDuration = `${4 + Math.random() * 5}s`;

    hero.appendChild(particle);
  }
}


// ==================================
// GOLDEN LIBRARY ENTRANCE
// ==================================

const libraryEntrance =
  document.getElementById("libraryEntrance");

const enterLibraryBtn =
  document.getElementById("enterLibraryBtn");

const heroEnterBtn =
  document.getElementById("heroEnterBtn");

const enterArchiveBtn =
  document.getElementById("enterArchiveBtn");

const closeEntranceBtn =
  document.getElementById("closeEntranceBtn");

  console.log("Entrance:", libraryEntrance);
console.log("Navigation:", enterLibraryBtn);
console.log("Hero:", heroEnterBtn);

let entranceTimer;

function openLibraryEntrance() {

  if (!libraryEntrance) return;

  clearTimeout(entranceTimer);

  libraryEntrance.style.display = "flex";

  document.body.style.overflow = "hidden";

  requestAnimationFrame(() => {
    libraryEntrance.classList.add("active");
  });

  libraryEntrance.classList.remove("opening");
  enterArchiveBtn.classList.remove("ready");

  entranceTimer = setTimeout(() => {

    libraryEntrance.classList.add("opening");

    entranceTimer = setTimeout(() => {
      enterArchiveBtn.classList.add("ready");
    }, 2000);

  }, 400);
}

function closeLibraryEntrance() {

  clearTimeout(entranceTimer);

  libraryEntrance.classList.remove("active");
  libraryEntrance.classList.remove("opening");

  enterArchiveBtn.classList.remove("ready");

  document.body.style.overflow = "";

  setTimeout(() => {
    libraryEntrance.style.display = "none";
  }, 800);
}

// Open entrance from both homepage buttons

if (enterLibraryBtn) {
  enterLibraryBtn.addEventListener(
    "click",
    openLibraryEntrance
  );
}

if (heroEnterBtn) {
  heroEnterBtn.addEventListener(
    "click",
    openLibraryEntrance
  );
}

// Enter the knowledge collections

if (enterArchiveBtn) {
  enterArchiveBtn.addEventListener("click", () => {

    closeLibraryEntrance();

    setTimeout(() => {
      document.getElementById("explore")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 850);

  });
}

// Return to homepage

if (closeEntranceBtn) {
  closeEntranceBtn.addEventListener(
    "click",
    closeLibraryEntrance
  );
}

// Close with Escape key

document.addEventListener("keydown", (event) => {

  if (
    event.key === "Escape" &&
    libraryEntrance?.classList.contains("active")
  ) {
    closeLibraryEntrance();
  }

});
