const tokenizerScriptUrl = "/assets/vendor/kuromoji/0.1.2/kuromoji.js";
const dictionaryPath = "/assets/vendor/kuromoji/0.1.2/dict/";
const kanjiPattern = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff々〆ヶ]/;
const svgNamespace = "http://www.w3.org/2000/svg";
const processedTextNodes = new WeakSet();
const processedSvgTextElements = new WeakSet();

let tokenizerPromise;
let mutationObserver;

function loadTokenizerScript() {
  if (window.kuromoji) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = tokenizerScriptUrl;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      script.remove();
      reject(new Error("Unable to load the local Kuromoji tokenizer."));
    };
    document.head.append(script);
  });
}

function getTokenizer() {
  if (!tokenizerPromise) {
    tokenizerPromise = loadTokenizerScript()
      .then(
        () =>
          new Promise((resolve, reject) => {
            window.kuromoji
              .builder({ dicPath: dictionaryPath })
              .build((error, tokenizer) => {
                if (error) reject(error);
                else resolve(tokenizer);
              });
          }),
      )
      .catch((error) => {
        tokenizerPromise = undefined;
        throw error;
      });
  }
  return tokenizerPromise;
}

function toHiragana(reading) {
  return Array.from(reading, (character) => {
    const codePoint = character.codePointAt(0);
    return codePoint >= 0x30a1 && codePoint <= 0x30f6
      ? String.fromCodePoint(codePoint - 0x60)
      : character;
  }).join("");
}

function appendText(fragment, text) {
  if (!text) return;
  const node = document.createTextNode(text);
  processedTextNodes.add(node);
  fragment.append(node);
}

function getAnnotations(text, tokenizer) {
  const annotations = [];
  let cursor = 0;

  for (const token of tokenizer.tokenize(text)) {
    const surface = token.surface_form;
    let start = token.word_position - 1;
    if (start < cursor || text.slice(start, start + surface.length) !== surface) {
      start = text.indexOf(surface, cursor);
    }
    if (start < cursor || start < 0) continue;

    if (
      kanjiPattern.test(surface) &&
      token.reading &&
      token.reading !== "*" &&
      token.pos_detail_1 !== "固有名詞"
    ) {
      annotations.push({
        start,
        end: start + surface.length,
        surface,
        reading: toHiragana(token.reading),
      });
    }
    cursor = start + surface.length;
  }

  return annotations;
}

function annotateSvgTextNode(node, tokenizer) {
  const textElement = node.parentElement?.closest("text");
  if (
    !textElement ||
    textElement.namespaceURI !== svgNamespace ||
    textElement.childNodes.length !== 1 ||
    textElement.firstChild !== node ||
    processedSvgTextElements.has(textElement)
  ) {
    return 0;
  }
  processedSvgTextElements.add(textElement);

  const text = node.nodeValue || "";
  if (!kanjiPattern.test(text)) return 0;
  const annotations = getAnnotations(text, tokenizer);
  if (annotations.length === 0) return 0;

  const fontSize = Number.parseFloat(getComputedStyle(textElement).fontSize);
  const resolvedFontSize = Number.isFinite(fontSize) ? fontSize : 14;
  const placements = annotations.map((annotation) => {
    const start = textElement.getStartPositionOfChar(annotation.start);
    const length = textElement.getSubStringLength(
      annotation.start,
      annotation.surface.length,
    );
    return {
      ...annotation,
      x: start.x + length / 2,
      y: start.y - resolvedFontSize * 0.65,
    };
  });

  const fragment = document.createDocumentFragment();
  let cursor = 0;
  for (const annotation of annotations) {
    appendText(fragment, text.slice(cursor, annotation.start));
    appendText(fragment, annotation.surface);
    cursor = annotation.end;
  }
  appendText(fragment, text.slice(cursor));
  node.replaceWith(fragment);

  for (const placement of placements) {
    const reading = document.createElementNS(svgNamespace, "tspan");
    reading.classList.add("furigana-svg-reading");
    reading.setAttribute("aria-hidden", "true");
    reading.setAttribute("pointer-events", "none");
    reading.setAttribute("text-anchor", "middle");
    reading.setAttribute(
      "font-size",
      `${Math.max(4, resolvedFontSize * 0.55)}px`,
    );
    reading.setAttribute("x", String(placement.x));
    reading.setAttribute("y", String(placement.y));
    reading.textContent = placement.reading;
    processedTextNodes.add(reading.firstChild);
    textElement.append(reading);
  }
  return annotations.length;
}

function annotateTextNode(node, tokenizer) {
  if (processedTextNodes.has(node)) return 0;
  processedTextNodes.add(node);

  const text = node.nodeValue || "";
  if (!kanjiPattern.test(text)) return 0;
  if (node.parentElement?.closest("svg")) {
    return annotateSvgTextNode(node, tokenizer);
  }

  const annotations = getAnnotations(text, tokenizer);
  if (annotations.length === 0) return 0;

  const fragment = document.createDocumentFragment();
  let cursor = 0;
  for (const annotation of annotations) {
    appendText(fragment, text.slice(cursor, annotation.start));
    const ruby = document.createElement("ruby");
    const base = document.createTextNode(annotation.surface);
    const reading = document.createElement("rt");
    reading.textContent = annotation.reading;
    processedTextNodes.add(base);
    ruby.append(base, reading);
    fragment.append(ruby);
    cursor = annotation.end;
  }
  appendText(fragment, text.slice(cursor));
  node.replaceWith(fragment);
  return annotations.length;
}

function annotateSubtree(root, tokenizer) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (
        node.parentElement?.closest(
          "ruby, rt, script, style, .v, .chapter-search-highlight",
        )
      ) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  return textNodes.reduce(
    (count, node) => count + annotateTextNode(node, tokenizer),
    0,
  );
}

function observeNewContent(root, tokenizer) {
  if (mutationObserver) return;

  mutationObserver = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          if (
            !node.matches(
              "ruby, rt, script, style, .v, .chapter-search-highlight",
            )
          ) {
            annotateSubtree(node, tokenizer);
          }
        } else if (
          node.nodeType === Node.TEXT_NODE &&
          !node.parentElement?.closest(
            "ruby, rt, script, style, .v, .chapter-search-highlight",
          )
        ) {
          annotateTextNode(node, tokenizer);
        }
      }
    }
  });
  mutationObserver.observe(root, { childList: true, subtree: true });
}

export async function setChapter2FuriganaEnabled(enabled) {
  if (!enabled) {
    document.body.classList.add("site-hide-furigana");
    return 0;
  }

  const root = document.querySelector("#app");
  if (!root) throw new Error("Chapter 2 content root was not found.");

  const tokenizer = await getTokenizer();
  const annotatedCount = annotateSubtree(root, tokenizer);
  observeNewContent(root, tokenizer);
  document.body.classList.remove("site-hide-furigana");
  return annotatedCount;
}
