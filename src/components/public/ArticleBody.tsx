import React from "react";
import { Quote } from "lucide-react";
import { slugify } from "@/lib/format";

function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-bold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

export function extractHeadings(content: string): { id: string; text: string }[] {
  return content
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter((b) => b.startsWith("## "))
    .map((b) => {
      const text = b.slice(3).trim();
      return { id: slugify(text), text };
    });
}

export function ArticleBody({
  content,
  showToc = false,
  dropCap = false,
}: {
  content: string;
  showToc?: boolean;
  dropCap?: boolean;
}) {
  const blocks = content.split(/\n\s*\n/).filter(Boolean);
  const headings = showToc ? extractHeadings(content) : [];
  let firstParagraphRendered = false;

  const tocElement =
    headings.length > 0 ? (
      <div className="my-6 rounded-2xl border border-[#3d3b6b]/15 border-l-4 border-l-[#3d3b6b] bg-[#3d3b6b]/[0.03] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="font-display text-base sm:text-lg font-extrabold text-[#3d3b6b]">
            Ringkasan Isi Artikel
          </div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#3d3b6b]/60">
            {headings.length} Bagian
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {headings.map((h, i) => (
            <a
              key={h.id}
              href={`#${h.id}`}
              className="group flex items-center gap-3 rounded-xl bg-white border border-slate-200/80 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-slate-700 hover:border-[#3d3b6b]/30 hover:text-[#3d3b6b] transition-all"
            >
              <span className="w-6 h-6 rounded-lg bg-[#3d3b6b]/10 text-[#3d3b6b] group-hover:bg-[#3d3b6b] group-hover:text-white text-[11px] font-extrabold inline-flex items-center justify-center shrink-0 transition-colors">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="leading-snug line-clamp-2">{h.text}</span>
            </a>
          ))}
        </div>
      </div>
    ) : null;

  return (
    <div className="space-y-5 text-slate-700 leading-[1.75] text-[15px] sm:text-base">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (trimmed.startsWith("## ")) {
          const title = trimmed.slice(3).trim();
          return (
            <h2
              key={idx}
              id={slugify(title)}
              className="scroll-mt-24 font-display text-2xl sm:text-[26px] font-extrabold text-brand-navy pt-4 leading-snug"
            >
              {title}
            </h2>
          );
        }
        if (trimmed.startsWith("### ")) {
          return (
            <h3
              key={idx}
              className="font-display text-lg sm:text-xl font-bold text-slate-900 pt-2"
            >
              {trimmed.slice(4)}
            </h3>
          );
        }
        if (trimmed.startsWith("> ")) {
          return (
            <blockquote
              key={idx}
              className="my-6 py-4 px-5 rounded-2xl bg-[#3d3b6b]/[0.04] border-l-4 border-[#3d3b6b] space-y-2"
            >
              <span className="w-8 h-8 rounded-full bg-white text-[#3d3b6b] inline-flex items-center justify-center">
                <Quote className="w-4 h-4" aria-hidden="true" />
              </span>
              <p className="font-display text-base sm:text-lg font-bold text-[#3d3b6b] leading-relaxed">
                {renderInline(trimmed.slice(2))}
              </p>
            </blockquote>
          );
        }

        const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
        if (imgMatch) {
          const [, caption, imgSrc] = imgMatch;
          return (
            <figure key={idx} className="my-6">
              <div className="rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-50 shadow-xs">
                <img
                  src={imgSrc}
                  alt={caption || "Gambar artikel"}
                  className="w-full h-auto object-cover"
                />
              </div>
              {caption && (
                <figcaption className="mt-2.5 text-center text-xs sm:text-sm text-slate-500 font-medium">
                  {caption}
                </figcaption>
              )}
            </figure>
          );
        }

        const lines = trimmed.split("\n");
        if (lines.every((l) => l.trim().startsWith("- "))) {
          return (
            <ul key={idx} className="list-disc pl-6 space-y-2">
              {lines.map((l, li) => (
                <li key={li}>{renderInline(l.trim().slice(2))}</li>
              ))}
            </ul>
          );
        }
        if (lines.every((l) => /^\d+\.\s+/.test(l.trim()))) {
          return (
            <ol key={idx} className="list-decimal pl-6 space-y-2">
              {lines.map((l, li) => (
                <li key={li}>
                  {renderInline(l.trim().replace(/^\d+\.\s+/, ""))}
                </li>
              ))}
            </ol>
          );
        }

        const isOpening = dropCap && !firstParagraphRendered;
        firstParagraphRendered = true;

        return (
          <React.Fragment key={idx}>
            <p
              className={`whitespace-pre-line ${
                isOpening
                  ? "first-letter:float-left first-letter:font-display first-letter:text-5xl first-letter:font-extrabold first-letter:leading-[0.85] first-letter:mr-3 first-letter:mt-1 first-letter:text-[#3d3b6b]"
                  : ""
              }`}
            >
              {renderInline(trimmed)}
            </p>
            {isOpening && tocElement}
          </React.Fragment>
        );
      })}
    </div>
  );
}
