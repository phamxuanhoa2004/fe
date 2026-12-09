const sections = [
  { id: "sec-cover", label: "Bìa & Mục lục", japanese: "表紙・目次" },
  { id: "sec-3-1", pages: "tr.163–170", status: "✓" },
  { id: "sec-3-2", pages: "tr.171–175", status: "✓" },
  { id: "sec-3-3", pages: "tr.176–226" },
  { id: "sec-3-4", pages: "tr.229–252" },
  { id: "sec-3-5", pages: "tr.253–294" },
];

function getTextWithoutFurigana(element, removeVietnamese = false) {
  if (!element) return "";
  const copy = element.cloneNode(true);
  copy.querySelectorAll("rt").forEach((reading) => reading.remove());
  if (removeVietnamese) {
    copy.querySelectorAll(".vi-text").forEach((translation) => {
      translation.remove();
    });
  }
  return copy.textContent.replace(/\s+/g, " ").trim();
}

function ensureSubsectionId(heading, sectionId, index) {
  if (heading.id) return heading.id;

  const sectionNumber = sectionId.slice("sec-".length);
  const sourceText = getTextWithoutFurigana(heading, true);
  const subsectionNumber = sourceText.match(/^3-\d+-\d+/)?.[0];
  const baseId = subsectionNumber
    ? `sec-${subsectionNumber}`
    : `${sectionId}-topic-${index + 1}`;
  let id = baseId;
  let suffix = 2;
  while (document.getElementById(id)) {
    id = `${baseId}-${suffix}`;
    suffix += 1;
  }
  heading.id = id;
  return id;
}

function createTextRow(className, text) {
  const row = document.createElement("span");
  row.className = className;
  row.textContent = text;
  return row;
}

class Chapter3SectionNavigation extends HTMLElement {
  connectedCallback() {
    if (this.firstChild) return;

    const navigation = document.createElement("nav");
    navigation.className = "chapter-3-toc";
    navigation.setAttribute("aria-label", "Mục lục Chương 3");

    for (const section of sections) {
      const group = document.createElement("section");
      group.className = "chapter-3-toc-section";

      const sectionLink = document.createElement("a");
      sectionLink.className = "chapter-3-toc-section-link";
      sectionLink.href = `#${section.id}`;

      if (section.id === "sec-cover") {
        sectionLink.append(
          createTextRow("chapter-3-toc-japanese", section.japanese),
          createTextRow("chapter-3-toc-vietnamese", section.label),
        );
        group.append(sectionLink);
        navigation.append(group);
        continue;
      }

      const sectionElement = document.getElementById(section.id);
      const heading = sectionElement?.querySelector(".section-banner h2");
      const vietnamese = sectionElement?.querySelector(
        ".section-banner .vi-text",
      );
      const sectionNumber = section.id.slice("sec-".length);
      const japaneseTitle = getTextWithoutFurigana(heading);
      const vietnameseTitle = getTextWithoutFurigana(vietnamese);

      sectionLink.append(
        createTextRow(
          "chapter-3-toc-japanese",
          `${sectionNumber} ${japaneseTitle}${section.status ? ` ${section.status}` : ""}`,
        ),
        createTextRow("chapter-3-toc-vietnamese", vietnameseTitle),
        createTextRow("chapter-3-toc-pages", section.pages),
      );
      group.append(sectionLink);

      const content = document.querySelector(
        `#content-${sectionNumber}`,
      );
      const subsectionHeadings = [
        ...(content?.querySelectorAll(".sub-h3") || []),
      ];
      if (subsectionHeadings.length > 0) {
        const subsectionList = document.createElement("ol");
        subsectionList.className = "chapter-3-toc-sublist";

        subsectionHeadings.forEach((subheading, index) => {
          const item = document.createElement("li");
          const link = document.createElement("a");
          link.className = "chapter-3-toc-sub-link";
          link.href = `#${ensureSubsectionId(subheading, section.id, index)}`;

          const translation = subheading.querySelector(".vi-text");
          link.append(
            createTextRow(
              "chapter-3-toc-japanese",
              getTextWithoutFurigana(subheading, true),
            ),
            createTextRow(
              "chapter-3-toc-vietnamese",
              getTextWithoutFurigana(translation),
            ),
          );
          item.append(link);
          subsectionList.append(item);
        });

        group.append(subsectionList);
      }

      navigation.append(group);
    }

    const updateCurrentSection = () => {
      const currentHref = location.hash || "#sec-cover";
      navigation
        .querySelectorAll(".chapter-3-toc-section")
        .forEach((group) => {
          const sectionLink = group.querySelector(
            ".chapter-3-toc-section-link",
          );
          const isCurrentSection =
            currentHref === sectionLink.getAttribute("href") ||
            currentHref.startsWith(`${sectionLink.getAttribute("href")}-`);
          sectionLink.classList.toggle("active", isCurrentSection);
          group.classList.toggle("has-current-section", isCurrentSection);
          if (currentHref === sectionLink.getAttribute("href")) {
            sectionLink.setAttribute("aria-current", "location");
          } else {
            sectionLink.removeAttribute("aria-current");
          }
        });

      navigation.querySelectorAll(".chapter-3-toc-sub-link").forEach((link) => {
        const active = link.getAttribute("href") === currentHref;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };

    window.addEventListener("hashchange", updateCurrentSection);
    this.append(navigation);
    updateCurrentSection();
  }
}

customElements.define(
  "chapter-3-section-navigation",
  Chapter3SectionNavigation,
);
