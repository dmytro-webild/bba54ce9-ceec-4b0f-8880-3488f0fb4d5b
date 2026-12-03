import type { ReactNode } from "react";

export function formatStephenson(text: ReactNode): ReactNode {
  if (typeof text !== "string") return text;
  if (!text.includes("Stephenson")) return text;

  const regex = /Stephenson('s|’s)?/g;
  const elements: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      elements.push(text.substring(lastIndex, match.index));
    }
    const matchedWord = match[0];
    elements.push(
      <span key={`stephenson-${match.index}`} className="inline-block whitespace-nowrap">
        {matchedWord}
      </span>
    );
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    elements.push(text.substring(lastIndex));
  }

  return elements.length === 1 ? elements[0] : elements;
}
