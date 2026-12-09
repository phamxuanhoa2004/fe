const tocSelectors = [
  "#tocSidebar",
  ".toc-sidebar",
  "#sidebar",
  ".sidebar",
  ".toc-panel",
  ".toc",
  "chapter-3-section-navigation",
  ".nav-tabs",
];

export function getChapterNumber(doc = document) {
  const declared = Number(
    doc.querySelector("chapter-navigation")?.getAttribute("current-chapter"),
  );
  if (Number.isInteger(declared) && declared > 0) return declared;

  const match = doc.location.pathname.match(/chuong_(\d+)\.html$/i);
  return match ? Number(match[1]) : 1;
}

export function getChapterContents(doc = document) {
  const main = doc.querySelector("main") || doc.body;
  for (const selector of tocSelectors) {
    const root = doc.querySelector(selector);
    if (!root) continue;

    const byId = new Map();
    for (const link of root.querySelectorAll('a[href^="#"]')) {
      let id;
      try {
        id = decodeURIComponent(link.getAttribute("href").slice(1));
      } catch {
        continue;
      }

      const target = doc.getElementById(id);
      if (!target || !main.contains(target) || byId.has(id)) continue;

      byId.set(id, {
        id,
        label: link.textContent.replace(/\s+/g, " ").trim(),
        target,
      });
    }

    if (byId.size > 0) {
      return [...byId.values()].sort((left, right) => {
        const position = left.target.compareDocumentPosition(right.target);
        if (position & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
        if (position & Node.DOCUMENT_POSITION_PRECEDING) return 1;
        return 0;
      });
    }
  }

  return [];
}

export function getPracticeHref(doc = document) {
  const contents = getChapterContents(doc);
  const practice = contents.find(({ id, label }) =>
    /quiz|bài tập|exercise|章末問題/i.test(`${id} ${label}`),
  );

  const practiceTarget =
    practice?.target ||
    (doc.querySelector("main") || doc.body).querySelector(
      '[id^="quiz" i], [id*="exercise" i], [id*="practice" i]',
    );

  return practiceTarget
    ? `#${encodeURIComponent(practiceTarget.id)}`
    : null;
}

export function getLearningResumeHref(doc = document) {
  let lastLocation;
  try {
    lastLocation = JSON.parse(
      doc.defaultView.localStorage.getItem("learning-last-location-v1") ||
        "null",
    );
  } catch (error) {
    console.error("Unable to read the last learning location:", error);
    return null;
  }

  if (
    !Number.isInteger(lastLocation?.chapter) ||
    lastLocation.chapter < 1 ||
    lastLocation.chapter > 9 ||
    typeof lastLocation.sectionId !== "string" ||
    !lastLocation.sectionId.trim()
  ) {
    return null;
  }

  return `/pages/chuong_${lastLocation.chapter}.html#${encodeURIComponent(
    lastLocation.sectionId,
  )}`;
}
