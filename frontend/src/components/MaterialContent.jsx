import { useEffect, useRef, useState } from "react";

// Detects whether the stored HTML is a full standalone document
// (has its own <head>/<style>/<script>) vs a simple rich-text snippet.
export const isFullDocument = (html = "") =>
  /<!doctype|<html|<head|<style|<script|<body/i.test(html);

function IframeContent({ html, embedHeight }) {
  const ref = useRef(null);
  const [src, setSrc] = useState("");

  // Use a Blob URL (not srcDoc) so the book's internal anchor navigation
  // (href="#bab2") and scripts resolve correctly inside the iframe.
  useEffect(() => {
    const blob = new Blob([html || ""], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    setSrc(url);
    return () => URL.revokeObjectURL(url);
  }, [html]);

  return (
    <iframe
      ref={ref}
      src={src}
      title="Materi"
      data-testid="material-iframe"
      sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-modals"
      style={{
        width: "100%",
        height: embedHeight,
        border: "none",
        display: "block",
      }}
    />
  );
}

export default function MaterialContent({ html, forwardRef, embedHeight = "75vh" }) {
  if (isFullDocument(html)) {
    return <IframeContent html={html} embedHeight={embedHeight} />;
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
