import React from "react";

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

/**
 * Lightweight, zero-dependency Markdown renderer for Case Studies and Blog Posts.
 * Safely parses Headings (#, ##, ###), Unordered & Ordered Lists, Paragraphs,
 * Bold (**text**), and Inline Code (`code`) into native React elements without
 * external dependencies or dangerouslySetInnerHTML.
 */
export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content, className = "" }) => {
  if (!content) return null;

  // Helper to parse inline styles: **bold** and `code`
  const renderInline = (text: string): React.ReactNode[] => {
    // Split by inline code first, then bold
    const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith("`") && part.endsWith("`")) {
        return (
          <code
            key={idx}
            className="px-1.5 py-0.5 rounded bg-white/10 text-[#38BDF8] font-mono text-xs border border-white/10"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={idx} className="font-semibold text-white">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  const lines = content.trim().split("\n");
  const elements: React.ReactNode[] = [];

  let currentList: { type: "ul" | "ol"; items: string[] } | null = null;

  const flushList = () => {
    if (!currentList) return;
    if (currentList.type === "ul") {
      elements.push(
        <ul key={`ul-${elements.length}`} className="my-4 space-y-2.5">
          {currentList.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-white/80 leading-relaxed">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] shrink-0 mt-2.5" />
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      );
    } else {
      elements.push(
        <ol key={`ol-${elements.length}`} className="my-4 space-y-2.5 pl-2">
          {currentList.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-white/80 leading-relaxed">
              <span className="font-mono text-xs font-bold text-[#38BDF8] shrink-0 mt-0.5">
                {String(i + 1).padStart(2, "0")}.
              </span>
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ol>
      );
    }
    currentList = null;
  };

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    // Empty line separates blocks
    if (!trimmed) {
      flushList();
      continue;
    }

    // Unordered List: - or *
    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      const itemText = trimmed.slice(2).trim();
      if (!currentList || currentList.type !== "ul") {
        flushList();
        currentList = { type: "ul", items: [itemText] };
      } else {
        currentList.items.push(itemText);
      }
      continue;
    }

    // Ordered List: 1. or 2.
    const orderedMatch = trimmed.match(/^\d+\.\s+(.+)$/);
    if (orderedMatch) {
      const itemText = orderedMatch[1].trim();
      if (!currentList || currentList.type !== "ol") {
        flushList();
        currentList = { type: "ol", items: [itemText] };
      } else {
        currentList.items.push(itemText);
      }
      continue;
    }

    // If we reach any non-list line, flush pending list
    flushList();

    // H1 (# )
    if (trimmed.startsWith("# ")) {
      elements.push(
        <h2 key={`h1-${i}`} className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-8 mb-4 first:mt-0">
          {renderInline(trimmed.slice(2).trim())}
        </h2>
      );
      continue;
    }

    // H2 (## )
    if (trimmed.startsWith("## ")) {
      elements.push(
        <h3 key={`h2-${i}`} className="text-xl sm:text-2xl font-semibold text-[#38BDF8] tracking-tight mt-8 mb-3">
          {renderInline(trimmed.slice(3).trim())}
        </h3>
      );
      continue;
    }

    // H3 (### )
    if (trimmed.startsWith("### ")) {
      elements.push(
        <h4 key={`h3-${i}`} className="text-lg font-semibold text-white tracking-tight mt-6 mb-2">
          {renderInline(trimmed.slice(4).trim())}
        </h4>
      );
      continue;
    }

    // Standard Paragraph
    elements.push(
      <p key={`p-${i}`} className="text-sm sm:text-base text-white/80 leading-relaxed mb-4 font-normal">
        {renderInline(trimmed)}
      </p>
    );
  }

  flushList();

  return <div className={`markdown-content ${className}`}>{elements}</div>;
};
