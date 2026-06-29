import { useEffect, useRef, useState } from "react";

// Detects whether the stored HTML is a full standalone document
// (has its own <head>/<style>/<script>) vs a simple rich-text snippet.
export const isFullDocument = (html = "") =>
  /<!doctype|<html|<head|<style|<script|<body/i.test(html);

function IframeContent({ html }) {
  const ref = useRef(null);
  const [height, setHeight] = useState(900);

  useEffect(() => {
    const ifr = ref.current;
    if (!ifr) return;
    let ro;
    let clickHandler;

    const onLoad = () => {
      try {
        const doc = ifr.contentDocument;
        if (!doc) return;
        const measure = () => {
          const h = Math.max(
            doc.documentElement.scrollHeight,
            doc.body ? doc.body.scrollHeight : 0
          );
          if (h > 0) setHeight(h);
        };
        measure();
        // Re-measure when interactive content (accordions/quiz) changes size
        if (doc.body && "ResizeObserver" in window) {
          ro = new ResizeObserver(measure);
          ro.observe(doc.body);
        }
        clickHandler = () => setTimeout(measure, 400);
        doc.addEventListener("click", clickHandler);
        // a couple of delayed measures for late layout/images
        setTimeout(measure, 500);
        setTimeout(measure, 1500);
      } catch (e) {
        /* same-origin srcdoc; ignore */
      }
    };

    ifr.addEventListener("load", onLoad);
    return () => {
      ifr.removeEventListener("load", onLoad);
      if (ro) ro.disconnect();
    };
  }, [html]);

  return (
    <iframe
      ref={ref}
      srcDoc={html}
      title="Materi"
      data-testid="material-iframe"
      sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-modals"
      loading="lazy"
      style={{
        width: "100%",
        height: `${height}px`,
        border: "none",
        display: "block",
      }}
    />
  );
}

export default function MaterialContent({ html, forwardRef }) {
  if (isFullDocument(html)) {
    return <IframeContent html={html} />;
  }
  return (
    <div
      ref={forwardRef}
      data-testid="lesson-content"
      className="prose-quran max-w-none"
      dangerouslySetInnerHTML={{ __html: html || "" }}
    />
  );
}
