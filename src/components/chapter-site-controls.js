const languageMatchers = {
  both: /data-(?:lang|mode)=["'](?:both|bi)["']|(?:btn)?mode-?both|modeBi|set(?:Mode|Lang|LangMode)\(["'](?:both|bi)["']/i,
  jp: /data-(?:lang|mode)=["']jp["']|(?:btn)?mode-?jp|modeJp|set(?:Mode|Lang|LangMode)\(["']jp["']/i,
  vi: /data-(?:lang|mode)=["'](?:vi|vn)["']|(?:btn)?mode-?(?:vi|vn)|modeVi|set(?:Mode|Lang|LangMode)\(["'](?:vi|vn)["']/i,
};

class ChapterSiteControls extends HTMLElement {
  connectedCallback() {
    if (this.dataset.ready) return;

    const header = this.closest(".topbar");
    const controls = header?.querySelector(".controls");
    if (!header || !controls) return;

    this.dataset.ready = "true";
    const legacyButtons = [...controls.querySelectorAll("button")];
    this.languageButtons = Object.fromEntries(
      Object.entries(languageMatchers).map(([action, matcher]) => [
        action,
        legacyButtons.find((button) =>
          matcher.test(
            `${button.id} ${button.getAttribute("onclick") || ""} ${button.outerHTML}`,
          ),
        ),
      ]),
    );
    this.furiganaButton = legacyButtons.find((button) =>
      /btnFurigana|btnFuri|rubyBtn|toggleFurigana|toggleRuby|furigana|ふりがな/i.test(
        `${button.id} ${button.getAttribute("onclick") || ""} ${button.textContent}`,
      ),
    );

    controls.querySelectorAll("button").forEach((button) => {
      button.hidden = true;
    });
    controls
      .querySelectorAll(".btn-grp, .lang-group")
      .forEach((group) => {
        group.hidden = true;
      });

    this.className = "site-controls";
    const trigger = document.createElement("button");
    trigger.className = "site-settings-trigger";
    trigger.type = "button";
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-label", "Cài đặt hiển thị");
    trigger.innerHTML = `
      <svg class="navigation-icon" aria-hidden="true" viewBox="0 0 24 24">
        <path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"></path>
        <path d="m19.4 15 .1.1a1.8 1.8 0 0 1-2.5 2.5l-.1-.1a1.8 1.8 0 0 0-3 .9v.2a1.8 1.8 0 0 1-3.6 0v-.2a1.8 1.8 0 0 0-3-.9l-.1.1a1.8 1.8 0 0 1-2.5-2.5l.1-.1a1.8 1.8 0 0 0-.9-3h-.2a1.8 1.8 0 0 1 0-3.6h.2a1.8 1.8 0 0 0 .9-3l-.1-.1a1.8 1.8 0 0 1 2.5-2.5l.1.1a1.8 1.8 0 0 0 3-.9v-.2a1.8 1.8 0 0 1 3.6 0v.2a1.8 1.8 0 0 0 3 .9l.1-.1a1.8 1.8 0 0 1 2.5 2.5l-.1.1a1.8 1.8 0 0 0 .9 3h.2a1.8 1.8 0 0 1 0 3.6h-.2a1.8 1.8 0 0 0-.9 3Z"></path>
      </svg>
      <span class="site-settings-label">Cài đặt</span>
    `;

    const dialog = document.createElement("dialog");
    dialog.className = "site-settings-dialog";
    dialog.setAttribute("aria-labelledby", "site-settings-title");
    dialog.innerHTML = `
      <div class="navigation-dialog-heading">
        <div>
          <p class="navigation-eyebrow">HIỂN THỊ</p>
          <h2 id="site-settings-title">Cài đặt hiển thị</h2>
        </div>
        <button class="navigation-close" type="button" aria-label="Đóng cài đặt">×</button>
      </div>
      <fieldset class="site-settings-group">
        <legend>Ngôn ngữ / 表示言語</legend>
        <button type="button" data-site-action="both">Song ngữ / 両方</button>
        <button type="button" data-site-action="jp">日本語</button>
        <button type="button" data-site-action="vi">Tiếng Việt</button>
      </fieldset>
      <div class="site-settings-group">
        <span class="site-settings-legend">Furigana</span>
        <button type="button" data-site-action="furigana">Bật / Tắt Furigana</button>
        <p class="site-settings-note" hidden></p>
      </div>
      <p class="site-settings-status" role="status" aria-live="polite"></p>
    `;

    const status = dialog.querySelector(".site-settings-status");
    for (const action of ["both", "jp", "vi"]) {
      const option = dialog.querySelector(`[data-site-action="${action}"]`);
      const legacyButton = this.languageButtons[action];
      if (!legacyButton) {
        option.disabled = true;
        console.error(`Missing existing ${action} language control.`);
      } else {
        const active = legacyButton.classList.contains("active");
        option.classList.toggle("active", active);
        option.setAttribute("aria-pressed", String(active));
      }

      option.addEventListener("click", () => {
        if (!legacyButton) return;
        const furiganaClasses = ["ruby-on", "hide-furigana", "site-hide-furigana"]
          .filter((className) => document.body.classList.contains(className));
        legacyButton.click();
        document.body.classList.add(...furiganaClasses);
        dialog
          .querySelectorAll('[data-site-action="both"], [data-site-action="jp"], [data-site-action="vi"]')
          .forEach((button) => {
            const active = button === option;
            button.setAttribute("aria-pressed", String(active));
            button.classList.toggle("active", active);
          });
        status.textContent = `Đang hiển thị: ${option.textContent}`;
      });
    }

    const furiganaOption = dialog.querySelector(
      '[data-site-action="furigana"]',
    );
    const furiganaNote = dialog.querySelector(".site-settings-note");
    const hasFuriganaControl = Boolean(this.furiganaButton);
    const usesGeneratedChapter2Furigana =
      !hasFuriganaControl && /(?:^|\/)chuong_2\.html$/i.test(location.pathname);
    if (usesGeneratedChapter2Furigana) {
      document.body.classList.remove("site-hide-furigana");
      furiganaOption.textContent = "Furigana: Đang bật";
      furiganaNote.hidden = false;
      furiganaNote.textContent =
        "Furigana được bật mặc định. Lần đầu tải từ điển (~18 MB); những lần sau trình duyệt dùng cache.";
    } else if (!hasFuriganaControl) {
      furiganaNote.hidden = false;
      furiganaNote.textContent = document.querySelector("rt")
        ? "Chương này chưa có nút Furigana riêng; chế độ chung sẽ ẩn hoặc hiện phần đọc ruby."
        : "Chương hiện tại chưa có dữ liệu Furigana (ruby/rt), nên bật/tắt chưa làm thay đổi nội dung.";
    }
    const initialFuriganaText = this.furiganaButton?.textContent || "";
    const initialFuriganaEnabled = usesGeneratedChapter2Furigana
      ? true
      : /off|tắt/i.test(initialFuriganaText)
        ? false
        : /on|bật/i.test(initialFuriganaText)
          ? true
          : this.furiganaButton?.classList.contains("active") ??
            !document.body.classList.contains("site-hide-furigana");
    furiganaOption.classList.toggle("active", initialFuriganaEnabled);
    furiganaOption.setAttribute(
      "aria-pressed",
      String(initialFuriganaEnabled),
    );
    furiganaOption.addEventListener("click", async () => {
      if (usesGeneratedChapter2Furigana) {
        const enabled =
          furiganaOption.getAttribute("aria-pressed") !== "true";
        furiganaOption.disabled = true;
        status.textContent = enabled
          ? "Đang tải từ điển tiếng Nhật và tạo Furigana..."
          : "Đang tắt Furigana...";
        try {
          const { setChapter2FuriganaEnabled } = await import(
            "./chapter-2-furigana.js"
          );
          await setChapter2FuriganaEnabled(enabled);
          furiganaOption.textContent = `Furigana: ${enabled ? "Bật" : "Tắt"}`;
          furiganaOption.setAttribute("aria-pressed", String(enabled));
          furiganaOption.classList.toggle("active", enabled);
          status.textContent = `Furigana đã ${enabled ? "bật" : "tắt"} cho Chương 2.`;
        } catch (error) {
          console.error("Unable to toggle Chapter 2 Furigana:", error);
          status.textContent =
            "Không thể bật Furigana. Hãy kiểm tra tải từ điển rồi thử lại.";
        } finally {
          furiganaOption.disabled = false;
        }
        return;
      }

      if (this.furiganaButton) {
        this.furiganaButton.click();
      } else {
        document.body.classList.toggle("site-hide-furigana");
      }
      const label = this.furiganaButton?.textContent || "";
      const enabled = this.furiganaButton
        ? /off|tắt/i.test(label)
          ? false
          : /on|bật/i.test(label)
            ? true
            : !document.body.classList.contains("hide-furigana") &&
              !document.body.classList.contains("site-hide-furigana")
        : !document.body.classList.contains("site-hide-furigana");
      furiganaOption.setAttribute("aria-pressed", String(enabled));
      furiganaOption.classList.toggle("active", enabled);
      status.textContent = this.furiganaButton
        ? enabled
          ? "Furigana đang bật"
          : "Furigana đang tắt"
        : `Đã ${enabled ? "bật" : "tắt"} chế độ Furigana. Chương hiện tại chưa có dữ liệu ruby/rt để thay đổi.`;
    });

    trigger.addEventListener("click", () => {
      dialog.showModal();
      trigger.setAttribute("aria-expanded", "true");
    });
    dialog.querySelector(".navigation-close").addEventListener("click", () => {
      dialog.close();
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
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
    controls.append(this);

    if (usesGeneratedChapter2Furigana) {
      furiganaOption.disabled = true;
      status.textContent = "Đang bật Furigana mặc định cho Chương 2...";
      import("./chapter-2-furigana.js")
        .then(({ setChapter2FuriganaEnabled }) =>
          setChapter2FuriganaEnabled(true),
        )
        .then(() => {
          furiganaOption.textContent = "Furigana: Bật";
          status.textContent = "Furigana đã bật mặc định cho Chương 2.";
        })
        .catch((error) => {
          console.error("Unable to enable default Chapter 2 Furigana:", error);
          document.body.classList.add("site-hide-furigana");
          furiganaOption.textContent = "Furigana: Tắt";
          furiganaOption.setAttribute("aria-pressed", "false");
          furiganaOption.classList.remove("active");
          status.textContent =
            "Không thể bật Furigana mặc định. Hãy kiểm tra tải từ điển rồi thử lại trong Cài đặt.";
        })
        .finally(() => {
          furiganaOption.disabled = false;
        });
    }
  }
}

customElements.define("chapter-site-controls", ChapterSiteControls);
