const bearings = {
  control: {
    badge: "01 · Control",
    direction: "North bearing",
    angle: 0,
    question: "What am I trying to control that belongs to the sea?",
    explanation:
      "Let go of the weather, other people, timing, and outcomes. Save your energy for what you can actually steer.",
    microtip: "Notice the demand. Release the grip.",
    when:
      "You feel tense, bracing, looping on an outcome, or arguing with weather you cannot change.",
    practice:
      "Name one thing that belongs to the sea. Then name one small action that is truly at your helm."
  },
  current: {
    badge: "02 · Current",
    direction: "East bearing",
    angle: 90,
    question: "Given the conditions that actually exist, how can I sail with them?",
    explanation:
      "Work with reality instead of arguing with it. Read the wind, trim the sails, and tack when the direct route is blocked.",
    microtip: "Cooperate with the current.",
    when:
      "Everything feels delayed, stiff, overworked, or harder than the moment calls for.",
    practice:
      "Ask where the wind is already blowing. Trim the sails and take one workable tack instead of pushing straight into the gale."
  },
  teaching: {
    badge: "03 · Teaching",
    direction: "South bearing",
    angle: 180,
    question: "What is the sea showing me today?",
    explanation:
      "Treat friction as feedback. Read the water and ask what this moment reveals about your assumptions, habits, or conditions.",
    microtip: "Let resistance become information.",
    when:
      "You feel annoyed, impatient, disappointed, or caught in a familiar wave you have hit before.",
    practice:
      "Finish this quiet sentence: \"This moment may be training me in...\""
  },
  belonging: {
    badge: "04 · Belonging",
    direction: "West bearing",
    angle: 270,
    question: "How can I contribute as part of the whole fleet?",
    explanation:
      "You are not sailing alone. Help the crew, leave a good wake, and make the shared voyage better.",
    microtip: "Participate, don't isolate.",
    when:
      "You feel defensive, self-absorbed, cut off, or unsure how to be of service.",
    practice:
      "Offer one steady thing to the crew: attention, honesty, patience, help, repair, or encouragement."
  }
};

const tabs = Array.from(document.querySelectorAll(".bearing-btn"));
const needle = document.querySelector("#compass-needle");
const panel = document.querySelector("#bearing-panel");
const activeBadge = document.querySelector("#active-badge");
const activeDirection = document.querySelector("#active-direction");
const activeQuestion = document.querySelector("#active-question");
const activeExplanation = document.querySelector("#active-explanation");
const activeMicrotip = document.querySelector("#active-microtip");
const activeWhen = document.querySelector("#active-when");
const activePractice = document.querySelector("#active-practice");

let currentAngle = 0;

function selectBearing(key, focusTab = false) {
  const item = bearings[key];
  if (!item) return;

  tabs.forEach((tab) => {
    const isMatch = tab.dataset.bearing === key;
    tab.classList.toggle("is-active", isMatch);
    tab.setAttribute("aria-selected", String(isMatch));
    tab.tabIndex = isMatch ? 0 : -1;
    if (isMatch) {
      panel?.setAttribute("aria-labelledby", tab.id);
      if (focusTab) tab.focus();
    }
  });

  if (needle) {
    // Rotate along the shortest arc from the current angle
    const delta = ((item.angle - (currentAngle % 360)) + 540) % 360 - 180;
    currentAngle += delta;
    needle.style.transform = `rotate(${currentAngle}deg)`;
  }

  if (activeBadge) activeBadge.textContent = item.badge;
  if (activeDirection) activeDirection.textContent = item.direction;
  if (activeQuestion) activeQuestion.textContent = item.question;
  if (activeExplanation) activeExplanation.textContent = item.explanation;
  if (activeMicrotip) activeMicrotip.textContent = item.microtip;
  if (activeWhen) activeWhen.textContent = item.when;
  if (activePractice) activePractice.textContent = item.practice;
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectBearing(tab.dataset.bearing));

  tab.addEventListener("keydown", (event) => {
    let nextIndex = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      selectBearing(tabs[nextIndex].dataset.bearing, true);
    }
  });
});

// Print daily card
const printButton = document.querySelector("#print-button");
printButton?.addEventListener("click", () => {
  window.print();
});

// Poster full-size dialog
const posterDialog = document.querySelector("#poster-dialog");
const openPosterTriggers = [
  document.querySelector("#open-poster-modal"),
  document.querySelector("#view-poster-button")
];
const closePosterButton = document.querySelector("#close-poster-modal");

openPosterTriggers.forEach((trigger) => {
  trigger?.addEventListener("click", () => {
    if (typeof posterDialog?.showModal === "function") {
      posterDialog.showModal();
    } else {
      window.open("assets/watts-compass-poster.jpg", "_blank", "noopener");
    }
  });
});

closePosterButton?.addEventListener("click", () => {
  posterDialog?.close();
});

posterDialog?.addEventListener("click", (event) => {
  if (event.target === posterDialog) {
    posterDialog.close();
  }
});

// Active section highlight in sticky nav
const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
const trackedSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function updateCurrentNav() {
  if (!trackedSections.length) return;
  const scrollPos = window.scrollY + 180;
  const atBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

  let activeId = trackedSections[0].id;
  if (atBottom) {
    activeId = trackedSections[trackedSections.length - 1].id;
  } else {
    trackedSections.forEach((section) => {
      if (section.offsetTop <= scrollPos) {
        activeId = section.id;
      }
    });
  }

  navLinks.forEach((link) => {
    link.classList.toggle("is-current", link.getAttribute("href") === `#${activeId}`);
  });
}

window.addEventListener("scroll", updateCurrentNav, { passive: true });
updateCurrentNav();
