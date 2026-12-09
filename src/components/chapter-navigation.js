import { getChapterNumber } from "./navigation-data.js";

const chapterNames = [
  { vi: "Cơ sở lý thuyết", jp: "基礎理論" },
  { vi: "Hệ thống máy tính", jp: "コンピュータシステム" },
  { vi: "Yếu tố kỹ thuật", jp: "技術要素" },
  { vi: "Phát triển hệ thống", jp: "開発技術" },
  { vi: "Quản lý dự án", jp: "プロジェクトマネジメント" },
  { vi: "Quản lý dịch vụ", jp: "サービスマネジメント" },
  { vi: "Chiến lược hệ thống", jp: "システム戦略" },
  { vi: "Chiến lược quản trị", jp: "経営戦略" },
  { vi: "Doanh nghiệp và pháp lý", jp: "企業と法務" },
];

const prefetchedChapterUrls = new Set();

function prefetchChapterDocuments(list) {
  const connection = navigator.connection;
  if (
    connection?.saveData ||
    ["slow-2g", "2g"].includes(connection?.effectiveType)
  ) {
    return;
  }

  for (const chapterLink of list.querySelectorAll(".chapter-drawer-link")) {
    const url = new URL(chapterLink.href, location.href);
    if (
      url.origin !== location.origin ||
      url.pathname === location.pathname ||
      prefetchedChapterUrls.has(url.href)
    ) {
      continue;
    }

    const prefetchLink = document.createElement("link");
    if (!prefetchLink.relList?.supports("prefetch")) return;

    prefetchLink.rel = "prefetch";
    prefetchLink.href = url.href;
    prefetchLink.setAttribute("fetchpriority", "low");
    prefetchLink.dataset.chapterPrefetch = url.pathname;
    document.head.append(prefetchLink);
    prefetchedChapterUrls.add(url.href);
  }
}

class ChapterNavigation extends HTMLElement {
  connectedCallback() {
    if (this.dataset.ready) return;
    this.dataset.ready = "true";

    const prefix = this.getAttribute("path-prefix") || "../pages/";
    const header = this.closest(".topbar");
    header
      ?.querySelectorAll(".brand > .menu-btn, .brand > .nav-toggle")
      .forEach((button) => button.remove());

    const chapter = getChapterNumber();
    const button = document.createElement("button");
    button.className = "chapter-selector-trigger";
    button.type = "button";
    button.setAttribute("aria-haspopup", "dialog");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", `Chọn chương ${chapter}`);
    button.title = "Chọn chương";
    button.innerHTML = `
      <svg class="navigation-icon" aria-hidden="true" viewBox="0 0 24 24">
        <path d="M4 6h16M4 12h16M4 18h16"></path>
      </svg>
      <span class="chapter-selector-current">第${chapter}章</span>
    `;

    const dialog = document.createElement("dialog");
    dialog.className = "chapter-drawer";
    dialog.setAttribute("aria-labelledby", "chapter-drawer-title");
    dialog.innerHTML = `
      <div class="navigation-dialog-heading">
        <div>
          <p class="navigation-eyebrow">CHỌN CHƯƠNG</p>
          <h2 id="chapter-drawer-title">Chọn chương</h2>
        </div>
        <button class="navigation-close" type="button" aria-label="Đóng danh sách chương">×</button>
      </div>
      <label class="chapter-filter-label">
        Tìm chương / 章を検索
        <input class="chapter-filter" type="search" autocomplete="off" />
      </label>
      <p class="chapter-progress-summary" aria-live="polite"></p>
      <ol class="chapter-drawer-list"></ol>
    `;

    const list = dialog.querySelector(".chapter-drawer-list");
    const progressSummary = dialog.querySelector(
      ".chapter-progress-summary",
    );
    const chapterEntries = chapterNames.map((name, index) => {
      const number = index + 1;
      const item = document.createElement("li");
      item.dataset.searchText =
        `${number} ${name.vi} ${name.jp}`.toLocaleLowerCase();

      const link = document.createElement("a");
      link.className = "chapter-drawer-link";
      link.href = `${prefix}chuong_${number}.html`;
      if (number === chapter) link.setAttribute("aria-current", "page");
      if (number === chapter) link.setAttribute("aria-label", `Chương ${number}, hiện tại: ${name.jp}, ${name.vi}`);

      const numberLabel = document.createElement("span");
      numberLabel.className = "chapter-drawer-number";
      numberLabel.textContent = String(number).padStart(2, "0");

      const detail = document.createElement("span");
      detail.className = "chapter-drawer-detail";
      const title = document.createElement("span");
      title.className = "chapter-drawer-title";
      title.textContent = `${name.jp} / ${name.vi}`;
      const status = document.createElement("span");
      status.className = "chapter-drawer-status";
      detail.append(title, status);
      link.append(numberLabel, detail);
      item.append(link);
      list.append(item);

      const updateStatus = () => {
        let progress;
        try {
          progress = JSON.parse(
            localStorage.getItem(`learning-progress-v1:${number}`) || "null",
          );
        } catch (error) {
          console.error("Unable to read chapter progress:", error);
          status.textContent = "Tiến độ không khả dụng";
          return;
        }

        if (!progress?.total) {
          status.textContent = "Chưa bắt đầu";
          return;
        }

        const visited = new Set(progress.visited || []);
        status.textContent =
          visited.size >= progress.total
            ? "Đã đọc hoàn tất"
            : `Đã đọc ${visited.size}/${progress.total} mục`;
      };

      updateStatus();
      return { item, updateStatus };
    });

    const updateSummary = () => {
      const completed = chapterEntries.filter(({ item }) =>
        item.querySelector(".chapter-drawer-status").textContent.includes(
          "hoàn tất",
        ),
      ).length;
      progressSummary.textContent = `Đã hoàn tất đọc ${completed} / ${chapterNames.length} chương`;
    };
    const updateProgress = () => {
      chapterEntries.forEach(({ updateStatus }) => updateStatus());
      updateSummary();
    };
    updateProgress();

    const filter = dialog.querySelector(".chapter-filter");
    filter.addEventListener("input", () => {
      const query = filter.value.trim().toLocaleLowerCase();
      for (const { item } of chapterEntries) {
        item.hidden = !item.dataset.searchText.includes(query);
      }
    });

    button.addEventListener("click", () => {
      updateProgress();
      dialog.showModal();
      prefetchChapterDocuments(list);
      button.setAttribute("aria-expanded", "true");
      filter.focus();
    });
    dialog.querySelector(".navigation-close").addEventListener("click", () => {
      dialog.close();
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
      if (event.target.closest(".chapter-drawer-link")) dialog.close();
    });
    dialog.addEventListener("close", () => {
      button.setAttribute("aria-expanded", "false");
      button.focus();
    });
    dialog.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      dialog.close();
    });

    this.append(button, dialog);
  }
}

customElements.define("chapter-navigation", ChapterNavigation);
