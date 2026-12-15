/* Arabic app chrome. English learning material and learner data never go
   through the UI catalogue. No remote translation or runtime DOM rewrite. */
(function () {
  "use strict";
  const messages = window.VOLISH_AR_MESSAGES || {};
  delete window.VOLISH_AR_MESSAGES;
  const own = (key) => Object.prototype.hasOwnProperty.call(messages, key);
  const entities = { amp: "&", quot: '"', apos: "'", rsquo: "’", lsquo: "‘", hellip: "…" };
  const key = (text) => text.replace(/&(amp|quot|apos|rsquo|lsquo|hellip);|&#39;/g,
    (entity, name) => name ? entities[name] : "'").trim().replace(/\s+/g, " ");
  const t = (source) => typeof source === "string" && own(key(source)) ? messages[key(source)] : source;
  const escape = (s) => s.replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);
  const cache = new WeakMap();
  const attributes = /(\s)(aria-label|placeholder|title)="([^"\uE000]*)"/g;
  const tags = /<!--[\s\S]*?-->|<(?=[!/a-zA-Z])(?:[^>"']|"[^"]*"|'[^']*')*>/g;
  const text = (segment) => segment.split(/(\uE000)/g).map(part => {
    if (!part.trim() || part === "\uE000") return part;
    const localized = t(part);
    if (localized === part) return part;
    return part.match(/^\s*/)[0] + escape(localized) + part.match(/\s*$/)[0];
  }).join("");
  // Localize author-written HTML quasis only. Dynamic values are interpolated
  // and escaped later; even a learner's note equal to "Home" remains "Home".
  function markup(strings) {
    if (cache.has(strings)) return cache.get(strings);
    const source = strings.join("\uE000");
    let last = 0;
    let out = "";
    for (const match of source.matchAll(tags)) {
      const tag = match[0];
      out += text(source.slice(last, match.index));
      out += tag.startsWith("<!--") ? tag : tag.replace(attributes,
        (_, gap, attr, value) => gap + attr + '="' + (t(value) === value ? value : escape(t(value))) + '"');
      last = match.index + tag.length;
    }
    out += text(source.slice(last));
    const localized = out.split("\uE000");
    cache.set(strings, localized);
    return localized;
  }
  // Treat learner-authored and lesson titles as content, even when they
  // happen to be equal to a dictionary key such as "Home" or "Settings".
  function pageTitle(view, params) {
    const content = view.contentTitle ? view.contentTitle(params) : "";
    if (content) return content + " · VOLISH";
    const title = view.title ? view.title(params) : "";
    return title && title !== "VOLISH" ? t(title) + " · VOLISH" : t("VOLISH — vocabulary with spaced recall");
  }
  window.VOLISH_UI = Object.freeze({ t, markup, pageTitle });
})();
