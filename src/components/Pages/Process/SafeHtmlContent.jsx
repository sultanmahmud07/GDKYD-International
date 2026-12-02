"use client";

import { useEffect, useRef } from "react";

const ALLOWED_ELEMENTS = [
  "p",
  "br",
  "b",
  "i",
  "strong",
  "em",
  "ul",
  "ol",
  "li",
  "h2",
  "h3",
  "h4",
  "a",
  "span",
  "blockquote",
];

function stripUnsafeHtmlBaseline(rawHtml = "") {
  return String(rawHtml)
    .replace(/<(script|style|iframe|object|embed|form|meta|link)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<(script|style|iframe|object|embed|form|meta|link)\b[^>]*\/?>/gi, "")
    .replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/\s+style\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(href|src)\s*=\s*(["'])\s*javascript:[\s\S]*?\2/gi, '$1="#"');
}

const SafeHtmlContent = ({ html = "", className = "" }) => {
  const containerRef = useRef(null);
  const baselineHtml = stripUnsafeHtmlBaseline(html);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !html) return;

    if ("setHTML" in Element.prototype) {
      el.setHTML(html, {
        sanitizer: {
          elements: ALLOWED_ELEMENTS,
          attributes: ["class", "href", "target", "rel"],
          replaceWithChildrenElements: ["div"],
        },
      });
    }
  }, [html]);

  return (
    <div
      ref={containerRef}
      className={className}
      dangerouslySetInnerHTML={{ __html: baselineHtml }}
    />
  );
};

export default SafeHtmlContent;
