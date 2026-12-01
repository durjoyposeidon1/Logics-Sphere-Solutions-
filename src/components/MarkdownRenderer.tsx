import React from 'react';
import { Link } from 'react-router-dom';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

/**
 * Renders inline Markdown tokens cleanly:
 * - Links: [text](url) -> React Router <Link> for internal routes, <a> for external URLs
 * - Bold: **text**
 * - Italic: *text*
 * - Inline code: `code`
 */
function renderInline(text: string): React.ReactNode[] {
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, i) => {
    if (!part) return null;

    // Markdown link [label](href)
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      if (href.startsWith('/')) {
        return (
          <Link
            key={i}
            to={href}
            className="text-[#0070F3] font-semibold underline decoration-[#0070F3]/40 underline-offset-2 hover:text-[#0052A3] transition-colors"
          >
            {label}
          </Link>
        );
      }
      return (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#0070F3] font-semibold underline decoration-[#0070F3]/40 underline-offset-2 hover:text-[#0052A3] transition-colors"
        >
          {label}
        </a>
      );
    }

    // Bold **text**
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={i} className="font-bold text-[#071A2F]">
          {renderInline(part.slice(2, -2))}
        </strong>
      );
    }

    // Inline code `code`
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-100 border border-slate-200 text-[#0052A3] font-mono text-[0.88em]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    // Italic *text*
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={i} className="italic text-slate-700">
          {part.slice(1, -1)}
        </em>
      );
    }

    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function toAnchorId(heading: string): string {
  const plain = heading
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`]/g, '');
  return plain
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content, className = '' }) => {
  const rawBlocks = content.split(/\n\n+/);
  const blocks: string[] = [];
  const usedHeadingIds = new Set<string>();

  const claimAnchorId = (rawText: string, index: number) => {
    const base = toAnchorId(rawText) || `section-${index + 1}`;
    let candidate = base;
    let suffix = 2;
    while (usedHeadingIds.has(candidate)) {
      candidate = `${base}-${suffix}`;
      suffix++;
    }
    usedHeadingIds.add(candidate);
    return candidate;
  };

  // Re-merge fenced code blocks that may contain blank lines
  let inCodeBlock = false;
  let codeBuffer: string[] = [];
  for (const raw of rawBlocks) {
    const trimmed = raw.trim();
    const fenceCount = (trimmed.match(/```/g) || []).length;
    if (!inCodeBlock) {
      if (trimmed.startsWith('```') && fenceCount % 2 === 1) {
        inCodeBlock = true;
        codeBuffer = [raw];
      } else {
        blocks.push(raw);
      }
    } else {
      codeBuffer.push(raw);
      if (fenceCount % 2 === 1) {
        inCodeBlock = false;
        blocks.push(codeBuffer.join('\n\n'));
        codeBuffer = [];
      }
    }
  }
  if (codeBuffer.length > 0) {
    blocks.push(codeBuffer.join('\n\n'));
  }

  return (
    <div className={`space-y-5 text-slate-700 leading-relaxed text-sm sm:text-base ${className}`}>
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        // Heading 2
        if (trimmed.startsWith('## ')) {
          const text = trimmed.replace(/^##\s+/, '');
          const anchorId = claimAnchorId(text, idx);
          return (
            <h2
              key={idx}
              id={anchorId}
              className="scroll-mt-28 text-2xl sm:text-3xl font-extrabold text-[#071A2F] pt-6 pb-2 border-b border-slate-200"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              {renderInline(text)}
            </h2>
          );
        }

        // Heading 3
        if (trimmed.startsWith('### ')) {
          const text = trimmed.replace(/^###\s+/, '');
          const anchorId = claimAnchorId(text, idx);
          return (
            <h3
              key={idx}
              id={anchorId}
              className="scroll-mt-28 text-xl sm:text-2xl font-bold text-[#071A2F] pt-5 pb-1 border-b border-slate-100"
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              {renderInline(text)}
            </h3>
          );
        }

        // Code block
        if (trimmed.startsWith('```')) {
          const code = trimmed.replace(/^```[a-zA-Z]*\n?/, '').replace(/\n?```$/, '').trim();
          return (
            <pre
              key={idx}
              className="bg-[#071A2F] text-slate-100 p-4 rounded-xl text-xs font-mono overflow-x-auto leading-relaxed border border-slate-800 shadow-inner"
            >
              <code>{code}</code>
            </pre>
          );
        }

        // Blockquote
        if (trimmed.startsWith('> ')) {
          const quoteLines = trimmed
            .split('\n')
            .map((l) => l.replace(/^>\s?/, ''))
            .join(' ');
          return (
            <blockquote
              key={idx}
              className="border-l-4 border-[#0070F3] bg-blue-50/70 px-5 py-3.5 rounded-r-xl text-slate-700 font-medium"
            >
              {renderInline(quoteLines)}
            </blockquote>
          );
        }

        // Markdown Table
        const lines = trimmed.split('\n').map((l) => l.trim()).filter(Boolean);
        if (
          lines.length >= 2 &&
          lines[0].startsWith('|') &&
          lines[1].includes('---')
        ) {
          const parseRow = (row: string) =>
            row
              .replace(/^\|/, '')
              .replace(/\|$/, '')
              .split('|')
              .map((cell) => cell.trim());

          const headers = parseRow(lines[0]);
          const rows = lines.slice(2).map(parseRow);

          return (
            <div key={idx} className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs my-2">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#071A2F] text-white">
                    {headers.map((h, hIdx) => (
                      <th key={hIdx} className="py-3 px-4 font-bold uppercase tracking-wider text-[11px]">
                        {renderInline(h)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50 transition-colors">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="py-3 px-4 text-slate-700 align-top">
                          {renderInline(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        // Bullet / checklist list
        if (lines.every((l) => l.startsWith('- '))) {
          return (
            <ul key={idx} className="space-y-2.5 pl-5 list-disc marker:text-[#0070F3]">
              {lines.map((item, itemIdx) => {
                const rawItem = item.replace(/^-\s+/, '');
                const isChecklist = rawItem.startsWith('[ ] ') || rawItem.startsWith('[x] ');
                const displayText = isChecklist ? rawItem.slice(4) : rawItem;
                return (
                  <li key={itemIdx} className="leading-relaxed">
                    {isChecklist ? (
                      <span className="inline-flex items-baseline gap-2">
                        <span className="inline-block w-3.5 h-3.5 rounded border border-[#0070F3] bg-blue-50 shrink-0 translate-y-0.5" />
                        <span>{renderInline(displayText)}</span>
                      </span>
                    ) : (
                      renderInline(displayText)
                    )}
                  </li>
                );
              })}
            </ul>
          );
        }

        // Ordered list (supporting optional indented sub-bullets)
        if (/^\d+\.\s/.test(lines[0])) {
          const items: { main: string; subs: string[] }[] = [];
          for (const line of lines) {
            if (/^\d+\.\s/.test(line)) {
              items.push({ main: line.replace(/^\d+\.\s+/, ''), subs: [] });
            } else if (items.length > 0) {
              items[items.length - 1].subs.push(line.replace(/^-\s+/, ''));
            }
          }
          return (
            <ol key={idx} className="space-y-3 pl-5 list-decimal marker:text-[#0070F3] marker:font-bold">
              {items.map((entry, itemIdx) => (
                <li key={itemIdx} className="leading-relaxed">
                  <span>{renderInline(entry.main)}</span>
                  {entry.subs.length > 0 && (
                    <ul className="mt-1.5 space-y-1 pl-4 list-disc marker:text-slate-400 text-slate-600 text-xs sm:text-sm">
                      {entry.subs.map((sub, sIdx) => (
                        <li key={sIdx}>{renderInline(sub)}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          );
        }

        // Standard paragraph (including inline links, bold, code, italic)
        return (
          <p key={idx} className="leading-relaxed text-slate-700">
            {renderInline(trimmed.replace(/\n/g, ' '))}
          </p>
        );
      })}
    </div>
  );
};
