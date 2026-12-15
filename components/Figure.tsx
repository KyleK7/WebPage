/**
 * Schibsted Grotesk's tabular set makes commas and full stops as wide as a
 * digit. Figures that change in place keep tabular digits (so they never
 * shift sideways) and put their punctuation back to normal width.
 */
export function figureParts(text: string) {
  return text.split(/([,.])/).filter(Boolean);
}

export function figureHtml(text: string) {
  return figureParts(text)
    .map((part) =>
      part === "," || part === "."
        ? `<span class="p">${part}</span>`
        : part.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`),
    )
    .join("");
}

export default function Figure({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`tnum ${className}`}>
      {figureParts(text).map((part, i) =>
        part === "," || part === "." ? (
          <span key={i} className="p">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </span>
  );
}
