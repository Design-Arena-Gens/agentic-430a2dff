"use client";

import { useMemo, useRef, useState } from "react";
import { jsPDF } from "jspdf";

export type EbookContent = {
  title: string;
  author: string;
  language: "en" | "hi";
  theme: string;
  recommendedAge: string;
  chapters: number;
};

const artEmojis = ["??", "??", "??", "???", "???", "??", "??", "??", "??", "??"];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function paragraph(seed: string, lang: "en" | "hi"): string {
  if (lang === "hi") {
    return `?? ????? ${seed} ?? ???? ??? ??? ????-???? ????? ?? ?????, ????? ??? ???? ?? ??? ?????? ? ??? ???? ???? ???`;
  }
  return `This is a story about ${seed}. With small steps, teamwork, and kindness, we discover the real strength within us.`;
}

export function EbookBuilder({ content }: { content: EbookContent }) {
  const pages = useMemo(() => {
    const arr = Array.from({ length: content.chapters }, (_, i) => i + 1);
    return arr.map((n) => ({
      title:
        content.language === "hi" ? `?????? ${n}` : `Chapter ${n}`,
      text: paragraph(`${content.theme.toLowerCase()} (${n})`, content.language),
      art: `${pick(artEmojis)} ${pick(artEmojis)} ${pick(artEmojis)}`,
      accent: pick(["#22c55e", "#3b82f6", "#f59e0b", "#ef4444", "#a855f7"]),
    }));
  }, [content]);

  const [busy, setBusy] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  function exportPdf() {
    setBusy(true);
    try {
      const doc = new jsPDF({ unit: "pt", format: "a4" });
      const margin = 40;
      const width = doc.internal.pageSize.getWidth() - margin * 2;

      // Cover
      doc.setFillColor("#0b1931");
      doc.rect(0, 0, doc.internal.pageSize.getWidth(), doc.internal.pageSize.getHeight(), "F");
      doc.setTextColor("#e2e8f0");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(26);
      doc.text(content.title, margin, 120, { maxWidth: width });
      doc.setFont("helvetica", "normal");
      doc.setFontSize(14);
      doc.text(
        `${content.language === "hi" ? "????" : "Author"}: ${content.author}`,
        margin,
        150
      );
      doc.text(
        `${content.language === "hi" ? "???" : "Age"}: ${content.recommendedAge}`,
        margin,
        170
      );
      doc.text(`${content.language === "hi" ? "???" : "Theme"}: ${content.theme}`, margin, 190);

      pages.forEach((p, i) => {
        doc.addPage();
        doc.setTextColor("#e2e8f0");
        doc.setFillColor("#0e1f38");
        doc.rect(0, 0, doc.internal.pageSize.getWidth(), doc.internal.pageSize.getHeight(), "F");
        doc.setFont("helvetica", "bold");
        doc.setFontSize(18);
        doc.setTextColor(p.accent);
        doc.text(p.title, margin, 100);
        doc.setFont("helvetica", "normal");
        doc.setTextColor("#e2e8f0");
        doc.setFontSize(13);
        doc.text(p.text, margin, 130, { maxWidth: width, lineHeightFactor: 1.4 });
        doc.setFontSize(40);
        doc.text(p.art, margin, 230);
      });

      doc.save(`${content.title.replace(/\s+/g, "-").toLowerCase()}-${Date.now()}.pdf`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid">
      <div className="btn-row">
        <span className="pill">
          {content.language === "hi" ? "?????" : "English"} ? {content.recommendedAge}
        </span>
        <span className="pill">{content.theme}</span>
      </div>
      <div className="btn-row">
        <button className="btn-accent" onClick={exportPdf} disabled={busy}>
          {busy ? "Exporting..." : "Export PDF"}
        </button>
      </div>
      <div className="divider" />
      <div ref={previewRef} className="grid">
        <div className="card">
          <div className="heading">Preview</div>
          <div className="subtle">Cover + {pages.length} pages</div>
        </div>
        <div className="grid grid-2">
          <div className="card">
            <strong>{content.title}</strong>
            <div className="subtle">{content.author}</div>
            <div className="subtle">{content.theme}</div>
          </div>
          {pages.map((p, i) => (
            <div key={i} className="card">
              <div style={{ color: p.accent, fontWeight: 700 }}>{p.title}</div>
              <div style={{ marginTop: 8 }}>{p.text}</div>
              <div style={{ fontSize: 28, marginTop: 8 }}>{p.art}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

