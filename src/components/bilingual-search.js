const highlightClass = "chapter-search-highlight";
const svgNamespace = "http://www.w3.org/2000/svg";
const searchBlockSelector =
  "main, section, article, div, p, li, h1, h2, h3, h4, h5, h6, td, th, dt, dd, figcaption, summary, pre, code, text";

function foldText(value) {
  let folded = "";
  const starts = [];
  const ends = [];

  for (const match of value.matchAll(
    /\P{M}[\p{M}\uFF9E\uFF9F]*|[\p{M}\uFF9E\uFF9F]+/gu,
  )) {
    const start = match.index;
    const end = start + match[0].length;
    const foldedCharacter = match[0]
      .normalize("NFKC")
      .toLocaleLowerCase()
      .replace(/[\u30a1-\u30f6\u30fd-\u30fe]/gu, (character) =>
        String.fromCodePoint(character.codePointAt(0) - 0x60),
      )
      .replace(/đ/g, "d")
      .normalize("NFD")
      .replace(/([a-z])\p{M}+/giu, "$1")
      .normalize("NFC");

    folded += foldedCharacter;
    for (let index = 0; index < foldedCharacter.length; index += 1) {
      starts.push(start);
      ends.push(end);
    }
  }

  return { folded, starts, ends };
}

function clearHighlights(root) {
  root
    .querySelectorAll(`mark.${highlightClass}, tspan.${highlightClass}`)
    .forEach((highlight) => {
      highlight.replaceWith(
        document.createTextNode(highlight.textContent || ""),
      );
    });
  root.normalize();
}

function findMatches(text, foldedQuery) {
  const { folded, starts, ends } = foldText(text);
  const matches = [];
  let searchFrom = 0;

  while (searchFrom < folded.length) {
    const matchAt = folded.indexOf(foldedQuery, searchFrom);
    if (matchAt < 0) break;

    const start = starts[matchAt];
    const end = ends[matchAt + foldedQuery.length - 1];
    if (start !== undefined && end !== undefined && end > start) {
      matches.push({ start, end });
    }
    searchFrom = matchAt + foldedQuery.length;
  }

  return matches;
}

function createHighlight(node, text) {
  if (node.parentElement?.closest("svg")) {
    const highlight = document.createElementNS(svgNamespace, "tspan");
    highlight.classList.add(highlightClass);
    highlight.textContent = text;
    return highlight;
  }

  const highlight = document.createElement("mark");
  highlight.className = highlightClass;
  highlight.textContent = text;
  return highlight;
}

function collectTextGroups(root) {
  const groups = new Map();
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (
        node.parentElement?.closest(
          "script, style, noscript, template, [hidden], button, input, textarea, select, [contenteditable='true'], .site-controls, .chapter-search-highlight",
        )
      ) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  while (walker.nextNode()) {
    const node = walker.currentNode;
    const parent = node.parentElement;
    const block = parent?.closest(searchBlockSelector);
    const blockRoot = block && root.contains(block) ? block : root;
    const lane = parent?.closest("rt, .furigana-svg-reading")
      ? "reading"
      : "surface";
    let group = groups.get(blockRoot);

    if (!group) {
      group = { surface: [], reading: [] };
      groups.set(blockRoot, group);
    }
    group[lane].push(node);
  }

  return [...groups.values()].flatMap((group) =>
    [group.surface, group.reading].filter((nodes) => nodes.length > 0),
  );
}

function highlightTextGroup(nodes, foldedQuery, firstMatchIndex) {
  const entries = [];
  let source = "";

  for (const node of nodes) {
    const text = node.nodeValue || "";
    entries.push({ node, text, start: source.length });
    source += text;
  }

  const matches = findMatches(source, foldedQuery);
  if (matches.length === 0) return [];

  const segmentsByNode = new Map();
  const matchGroups = matches.map(() => []);
  let firstEntryIndex = 0;

  for (let matchIndex = 0; matchIndex < matches.length; matchIndex += 1) {
    const match = matches[matchIndex];
    const matchEnd = match.end;
    while (
      firstEntryIndex < entries.length &&
      entries[firstEntryIndex].start + entries[firstEntryIndex].text.length <=
        match.start
    ) {
      firstEntryIndex += 1;
    }

    for (
      let entryIndex = firstEntryIndex;
      entryIndex < entries.length;
      entryIndex += 1
    ) {
      const entry = entries[entryIndex];
      if (entry.start >= matchEnd) break;
      const entryEnd = entry.start + entry.text.length;
      if (entryEnd <= match.start) continue;

      const segments = segmentsByNode.get(entry.node) || [];
      segments.push({
        start: Math.max(0, match.start - entry.start),
        end: Math.min(entry.text.length, matchEnd - entry.start),
        matchIndex: firstMatchIndex + matchIndex,
      });
      segmentsByNode.set(entry.node, segments);
    }
  }

  for (const [node, segments] of segmentsByNode) {
    const text = node.nodeValue || "";
    const fragment = document.createDocumentFragment();
    let cursor = 0;

    for (const segment of segments) {
      if (segment.start > cursor) {
        fragment.append(
          document.createTextNode(text.slice(cursor, segment.start)),
        );
      }
      const highlight = createHighlight(
        node,
        text.slice(segment.start, segment.end),
      );
      matchGroups[segment.matchIndex - firstMatchIndex].push(highlight);
      fragment.append(highlight);
      cursor = segment.end;
    }

    if (cursor < text.length) {
      fragment.append(document.createTextNode(text.slice(cursor)));
    }
    node.replaceWith(fragment);
  }

  return matchGroups;
}

function highlightChapter(root, query) {
  clearHighlights(root);
  const foldedQuery = foldText(query).folded;
  if (!foldedQuery) return [];

  const matches = [];
  for (const nodes of collectTextGroups(root)) {
    matches.push(...highlightTextGroup(nodes, foldedQuery, matches.length));
  }
  return matches;
}

class BilingualSearch extends HTMLElement {
  connectedCallback() {
    if (this.dataset.ready) return;
    this.dataset.ready = "true";

    const field = document.createElement("label");
    field.className = "bilingual-search-field";
    field.innerHTML =
      '<svg class="navigation-icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 5 5"></path></svg>';

    const input = document.createElement("input");
    input.className = "bilingual-search-input";
    input.type = "search";
    input.autocomplete = "off";
    input.enterKeyHint = "search";
    input.placeholder = "Tìm trong chương...";
    input.title =
      "Enter: kết quả tiếp theo · Shift+Enter: kết quả trước · Esc: xóa";
    input.setAttribute(
      "aria-label",
      "Tìm từ trong chương hiện tại bằng tiếng Nhật hoặc tiếng Việt. Nhấn Enter để đến kết quả tiếp theo, Shift+Enter để quay lại và Escape để xóa.",
    );

    const status = document.createElement("span");
    status.className = "bilingual-search-status";
    status.id = "bilingual-search-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    input.setAttribute("aria-describedby", status.id);

    field.append(input);
    this.append(field, status);

    let debounceTimer;
    let lastQuery = null;
    let matches = [];
    let activeMatchIndex = -1;

    const updateSearch = (direction = 0) => {
      window.clearTimeout(debounceTimer);

      const root =
        document.querySelector("#app") ||
        document.querySelector("main") ||
        document.body;
      const query = input.value.trim();

      if (query !== lastQuery) {
        matches = highlightChapter(root, query);
        lastQuery = query;
        activeMatchIndex = -1;
      }

      if (!query) {
        status.textContent = "";
        return;
      }

      if (matches.length === 0) {
        status.textContent = "Không tìm thấy từ khóa trong chương hiện tại.";
        return;
      }

      if (direction !== 0) {
        if (activeMatchIndex >= 0) {
          for (const highlight of matches[activeMatchIndex]) {
            highlight.classList.remove("chapter-search-current");
          }
        }
        activeMatchIndex =
          activeMatchIndex < 0
            ? direction > 0
              ? 0
              : matches.length - 1
            : (activeMatchIndex + direction + matches.length) % matches.length;

        for (const highlight of matches[activeMatchIndex]) {
          highlight.classList.add("chapter-search-current");
        }
        matches[activeMatchIndex][0]?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "auto"
            : "smooth",
          block: "center",
        });
      }

      status.textContent =
        activeMatchIndex >= 0
          ? `Vị trí ${activeMatchIndex + 1} trên ${matches.length} trong chương hiện tại.`
          : `Tìm thấy ${matches.length} vị trí trong chương hiện tại. Nhấn Enter để xem kết quả đầu tiên.`;
    };

    input.addEventListener("input", () => {
      window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(() => updateSearch(), 160);
    });
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.isComposing) {
        event.preventDefault();
        updateSearch(event.shiftKey ? -1 : 1);
      } else if (event.key === "Escape" && input.value) {
        event.preventDefault();
        input.value = "";
        updateSearch();
      }
    });
  }
}

customElements.define("bilingual-search", BilingualSearch);
