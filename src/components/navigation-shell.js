export function mountNavigation() {
  const topbar = document.querySelector(".topbar");
  if (!topbar || topbar.dataset.navigationReady) return;
  topbar.dataset.navigationReady = "true";

  const container = topbar;
  const brand = container.querySelector(".brand");
  const chapterNavigation = container.querySelector("chapter-navigation");
  const controls = container.querySelector(".controls");
  container.classList.add("topbar-navigation-layout");

  document
    .querySelectorAll(".topbar input[type='search'], .topbar input.search-box, .topbar input.search-input")
    .forEach((input) => {
      input.classList.add("legacy-search-input");
      input.hidden = true;
      input.setAttribute("aria-hidden", "true");
      input.tabIndex = -1;
    });

  topbar
    .querySelectorAll(".topbar .nav-tabs")
    .forEach((navigation) => navigation.classList.add("legacy-contents-nav"));
  topbar
    .querySelectorAll(
      "#totalProgress, #globalProgress, #quizProgress, #progress-text, #globalScore, .topbar .controls .progress-wrap",
    )
    .forEach((indicator) => {
      indicator.classList.add("legacy-score-indicator");
      indicator.hidden = true;
    });

  const search = document.createElement("bilingual-search");
  search.className = "bilingual-search";
  if (chapterNavigation) {
    chapterNavigation.after(search);
  } else if (brand) {
    brand.after(search);
  } else if (controls) {
    controls.before(search);
  } else {
    container.append(search);
  }

  const globalNavigation = document.createElement("global-navigation");
  globalNavigation.className = "global-navigation";

  const contentsNavigation = document.createElement(
    "chapter-contents-navigation",
  );
  const bottomNavigation = document.createElement(
    "global-bottom-navigation",
  );
  bottomNavigation.className = "global-bottom-navigation";
  container.append(globalNavigation);
  document.body.append(contentsNavigation, bottomNavigation);

  const updateCompactHeader = () => {
    const navigationHasFocus = globalNavigation.contains(document.activeElement);
    container.classList.toggle(
      "navigation-compact",
      window.scrollY > 72 && !navigationHasFocus,
    );
  };
  let compactUpdateScheduled = false;
  const scheduleCompactHeaderUpdate = () => {
    if (compactUpdateScheduled) return;
    compactUpdateScheduled = true;
    window.requestAnimationFrame(() => {
      compactUpdateScheduled = false;
      updateCompactHeader();
    });
  };

  window.addEventListener("scroll", scheduleCompactHeaderUpdate, {
    passive: true,
  });
  window.addEventListener("resize", scheduleCompactHeaderUpdate, {
    passive: true,
  });
  globalNavigation.addEventListener("focusin", () => {
    container.classList.remove("navigation-compact");
  });
  globalNavigation.addEventListener("focusout", scheduleCompactHeaderUpdate);
  updateCompactHeader();
}
