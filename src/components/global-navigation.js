import {
  getLearningResumeHref,
  getPracticeHref,
} from "./navigation-data.js";

const futureDestinations = [
  { label: "Kết quả", accessibleLabel: "Kết quả, chưa khả dụng" },
];

function createPrimaryNavigation({ bottom = false } = {}) {
  const nav = document.createElement("nav");
  nav.className = bottom ? "global-bottom-nav" : "global-primary-nav";
  nav.setAttribute(
    "aria-label",
    bottom ? "Điều hướng chính trên di động" : "Điều hướng chính",
  );

  const practiceHref = getPracticeHref();
  const practicePath = practiceHref
    ? new URL(practiceHref, location.href).pathname
    : "";
  const isPracticeActive = () => location.pathname === practicePath;
  const practiceActive = isPracticeActive();
  const firstLearningTarget = document.querySelector("main [id]");
  const learningHref =
    getLearningResumeHref() ||
    (practiceActive
      ? "/pages/chuong_1.html"
      : firstLearningTarget
      ? `#${encodeURIComponent(firstLearningTarget.id)}`
      : location.pathname);
  const items = [
    {
      destination: "learning",
      label: "Học tập",
      href: learningHref,
      active: !practiceActive,
    },
    {
      destination: "practice",
      label: "Luyện đề FE",
      href: practiceHref,
      active: practiceActive,
    },
  ];

  for (const item of items) {
    const link = document.createElement("a");
    link.className = "global-nav-link";
    link.dataset.destination = item.destination;
    link.textContent = item.label;
    if (item.href) link.href = item.href;
    else link.setAttribute("aria-disabled", "true");
    if (item.active) link.setAttribute("aria-current", "page");
    nav.append(link);
  }

  for (const item of futureDestinations) {
    const button = document.createElement("button");
    button.className = "global-nav-link";
    button.type = "button";
    button.disabled = true;
    button.textContent = item.label;
    button.setAttribute("aria-label", item.accessibleLabel);
    button.title = "Chức năng chưa được triển khai";
    nav.append(button);
  }

  const updateActiveDestination = () => {
    const practiceIsActive = isPracticeActive();
    nav.querySelectorAll("a").forEach((link) => {
      const active = link.dataset.destination === "practice"
        ? practiceIsActive
        : !practiceIsActive;
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };
  window.addEventListener("hashchange", updateActiveDestination);
  window.addEventListener("learning-location-change", () => {
    const resumeHref = getLearningResumeHref();
    const learningLink = nav.querySelector(
      '[data-destination="learning"]',
    );
    if (resumeHref && learningLink) learningLink.href = resumeHref;
  });

  return nav;
}

class GlobalNavigation extends HTMLElement {
  connectedCallback() {
    if (this.firstChild) return;
    this.append(createPrimaryNavigation());
  }
}

class GlobalBottomNavigation extends HTMLElement {
  connectedCallback() {
    if (this.firstChild) return;
    this.append(createPrimaryNavigation({ bottom: true }));
  }
}

customElements.define("global-navigation", GlobalNavigation);
customElements.define("global-bottom-navigation", GlobalBottomNavigation);
