import { getChapterNumber, getChapterContents } from "./navigation-data.js";

const tocLinkSelector = [
  "#tocSidebar a[href^='#']",
  ".toc-sidebar a[href^='#']",
  "#sidebar a[href^='#']",
  ".sidebar a[href^='#']",
  ".toc-panel a[href^='#']",
  ".toc a[href^='#']",
  ".nav-tabs a[href^='#']",
  ".cover-toc a[href^='#']",
  "chapter-3-section-navigation a[href^='#']",
].join(", ");

class ChapterContentsNavigation extends HTMLElement {
  connectedCallback() {
    if (this.dataset.ready) return;
    this.dataset.ready = "true";

    const chapter = getChapterNumber();
    const contents = getChapterContents();
    if (contents.length === 0) {
      console.error(`No valid chapter contents found for chapter ${chapter}.`);
      return;
    }

    this.className = "chapter-contents-navigation";
    const storageKey = `learning-progress-v1:${chapter}`;
    const sectionIds = contents.map(({ id }) => id);
    const visited = this.readProgress(storageKey, sectionIds);
    const saveLastLocation = (id) => {
      if (!sectionIds.includes(id)) return;
      try {
        localStorage.setItem(
          "learning-last-location-v1",
          JSON.stringify({ version: 1, chapter, sectionId: id }),
        );
        window.dispatchEvent(new Event("learning-location-change"));
      } catch (error) {
        console.error("Unable to save the last learning location:", error);
      }
    };

    const trigger = document.createElement("button");
    trigger.className = "chapter-contents-trigger";
    trigger.type = "button";
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-label", "Mở mục lục chương hiện tại");
    trigger.innerHTML = `
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M4 6h2M9 6h11M4 12h2m3 0h11M4 18h2m3 0h11"></path>
        <circle cx="5" cy="6" r=".6"></circle>
        <circle cx="5" cy="12" r=".6"></circle>
        <circle cx="5" cy="18" r=".6"></circle>
      </svg>
      <span>Mục lục</span>
    `;

    const dialog = document.createElement("dialog");
    dialog.className = "chapter-contents-sheet";
    dialog.setAttribute("aria-labelledby", "chapter-contents-title");
    dialog.innerHTML = `
      <div class="contents-sheet-handle" aria-hidden="true"></div>
      <div class="navigation-dialog-heading">
        <div>
          <p class="navigation-eyebrow">CHƯƠNG ${chapter}</p>
          <h2 id="chapter-contents-title">Nội dung chương</h2>
        </div>
        <button class="navigation-close" type="button" aria-label="Đóng mục lục">×</button>
      </div>
      <p class="contents-progress" aria-live="polite"></p>
      <ol class="chapter-contents-list"></ol>
    `;

    const progressLabel = dialog.querySelector(".contents-progress");
    const list = dialog.querySelector(".chapter-contents-list");
    const links = contents.map(({ id, label }) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.className = "chapter-contents-link";
      link.href = `#${encodeURIComponent(id)}`;
      link.dataset.sectionId = id;
      link.textContent = label || id;
      item.append(link);
      list.append(item);
      return link;
    });

    const linksById = new Map(sectionIds.map((id) => [id, []]));
    for (const link of [
      ...links,
      ...document.querySelectorAll(tocLinkSelector),
    ]) {
      let id = link.dataset.sectionId || "";
      if (!id) {
        try {
          id = decodeURIComponent(link.getAttribute("href").slice(1));
        } catch {
          continue;
        }
      }

      const matchingLinks = linksById.get(id);
      if (matchingLinks) matchingLinks.push(link);
    }

    let currentSectionId = "";
    const setCurrentSection = (id) => {
      if (id === currentSectionId) return;
      for (const link of linksById.get(currentSectionId) || []) {
        link.removeAttribute("aria-current");
      }
      for (const link of linksById.get(id) || []) {
        link.setAttribute("aria-current", "location");
      }
      currentSectionId = id;
      saveLastLocation(id);
    };

    const updateProgressLabel = () => {
      progressLabel.textContent = `Đã đọc ${visited.size} / ${sectionIds.length} mục`;
    };

    const saveProgress = () => {
      if (visited.size === 0) {
        updateProgressLabel();
        return;
      }

      const value = {
        version: 1,
        total: sectionIds.length,
        visited: [...visited],
      };
      try {
        localStorage.setItem(storageKey, JSON.stringify(value));
      } catch (error) {
        console.error("Unable to save chapter reading progress:", error);
        progressLabel.textContent = "Không thể lưu tiến độ đọc trên thiết bị này.";
        return;
      }
      progressLabel.textContent = `Đã đọc ${visited.size} / ${sectionIds.length} mục`;
      this.dispatchEvent(
        new CustomEvent("chapter-progress-change", {
          bubbles: true,
          detail: { chapter, visited: visited.size, total: sectionIds.length },
        }),
      );
    };

    const markVisited = (id) => {
      if (!sectionIds.includes(id) || visited.has(id)) return;
      visited.add(id);
      saveProgress();
    };

    const updateCurrent = () => {
      let id = "";
      try {
        id = decodeURIComponent(location.hash.slice(1));
      } catch {
        id = location.hash.slice(1);
      }
      setCurrentSection(id);
      markVisited(id);
    };

    const refreshActiveFromViewport = () => {
      const readingLine = window.innerHeight * 0.28;
      let activeId = "";

      for (const { id, target } of contents) {
        const rect = target.getBoundingClientRect();
        if (rect.top <= readingLine) {
          activeId = id;
        } else {
          break;
        }
      }

      if (!activeId && contents[0]) {
        activeId = contents[0].id;
      }

      setCurrentSection(activeId);
      markVisited(activeId);
    };

    let scrollUpdateScheduled = false;
    const scheduleActiveUpdate = () => {
      if (scrollUpdateScheduled) return;
      scrollUpdateScheduled = true;
      window.requestAnimationFrame(() => {
        scrollUpdateScheduled = false;
        refreshActiveFromViewport();
      });
    };

    window.addEventListener("scroll", scheduleActiveUpdate, { passive: true });
    window.addEventListener("resize", scheduleActiveUpdate, { passive: true });

    const scrollActiveLinkIntoView = () => {
      const activeLink = links.find(
        (link) => link.dataset.sectionId === currentSectionId,
      );
      if (!activeLink) return;

      window.requestAnimationFrame(() => {
        const dialogRect = dialog.getBoundingClientRect();
        const linkRect = activeLink.getBoundingClientRect();
        const targetTop =
          dialog.scrollTop +
          linkRect.top -
          dialogRect.top -
          (dialog.clientHeight - linkRect.height) / 2;
        dialog.scrollTo({
          top: Math.max(0, targetTop),
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "auto"
            : "smooth",
        });
      });
    };

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.isIntersecting) markVisited(entry.target.id);
              }
            },
            { threshold: 0.01 },
          )
        : null;

    if (observer) {
      contents.forEach(({ target }) => observer.observe(target));
    }

    const activeTargets = new Set();
    const activeObserver =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.isIntersecting) activeTargets.add(entry.target);
                else activeTargets.delete(entry.target);
              }

              let activeId = "";
              for (const { id, target } of contents) {
                if (activeTargets.has(target)) activeId = id;
              }
              setCurrentSection(activeId);
            },
            { rootMargin: "-15% 0px -70% 0px", threshold: 0 },
          )
        : null;

    if (activeObserver) {
      contents.forEach(({ target }) => activeObserver.observe(target));
    }
    window.addEventListener("hashchange", updateCurrent);

    trigger.addEventListener("click", () => {
      updateProgressLabel();
      refreshActiveFromViewport();
      dialog.showModal();
      trigger.setAttribute("aria-expanded", "true");
      scrollActiveLinkIntoView();
    });
    dialog.querySelector(".navigation-close").addEventListener("click", () => {
      dialog.close();
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
      if (event.target.closest(".chapter-contents-link")) dialog.close();
    });
    dialog.addEventListener("close", () => {
      trigger.setAttribute("aria-expanded", "false");
      trigger.focus();
    });
    dialog.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      dialog.close();
    });

    this.append(trigger, dialog);
    updateProgressLabel();
    updateCurrent();
    refreshActiveFromViewport();
  }

  readProgress(storageKey, sectionIds) {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || "null");
      return new Set(
        (Array.isArray(stored?.visited) ? stored.visited : []).filter((id) =>
          sectionIds.includes(id),
        ),
      );
    } catch (error) {
      console.error("Unable to read chapter reading progress:", error);
      return new Set();
    }
  }
}

customElements.define(
  "chapter-contents-navigation",
  ChapterContentsNavigation,
);
