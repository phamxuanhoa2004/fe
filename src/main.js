import { mountNavigation } from "./components/navigation-shell.js";
import "./components/chapter-navigation.js";
import "./components/chapter-site-controls.js";
import "./components/global-navigation.js";
import "./components/bilingual-search.js";
import "./components/chapter-contents-navigation.js";

if (document.body.classList.contains("chapter-3")) {
  await import("./components/chapter-3-section-navigation.js");
}

if (document.readyState === "complete") {
  mountNavigation();
} else {
  document.addEventListener("DOMContentLoaded", mountNavigation, {
    once: true,
  });
}
