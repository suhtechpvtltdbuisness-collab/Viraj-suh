import sanitizeHtml from "sanitize-html";

/** Keeps formatting, links, tables, pictures and maps/videos; drops scripts and anything that runs code. */
export function cleanHtml(html: string) {
  return sanitizeHtml(html, {
    allowedTags: [...sanitizeHtml.defaults.allowedTags, "h1", "h2", "img", "u", "s", "strike", "font", "iframe"],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "width", "height"],
      iframe: ["src", "width", "height", "title", "allowfullscreen", "loading"],
      font: ["color"],
      td: ["colspan", "rowspan"],
      th: ["colspan", "rowspan"],
      "*": ["style", "align"],
    },
    allowedStyles: {
      "*": {
        "text-align": [/^(left|right|center|justify)$/],
        color: [/^#[0-9a-f]{3,8}$/i, /^rgba?\([\d\s,.]+\)$/i, /^[a-z]+$/i],
        "background-color": [/^#[0-9a-f]{3,8}$/i, /^rgba?\([\d\s,.]+\)$/i, /^[a-z]+$/i],
      },
    },
    allowedSchemes: ["https", "http", "mailto", "tel"],
    allowedIframeHostnames: ["www.youtube.com", "www.google.com", "maps.google.com"],
  });
}
