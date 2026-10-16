/**
 * Renders the CMS rich-text convention: words wrapped in *asterisks*
 * become italic serif accents (e.g. "How we can *help*").
 * No raw HTML is ever injected.
 */
export default function richText(text) {
  if (typeof text !== "string" || !text.includes("*")) return text;
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith("*") && part.endsWith("*") && part.length > 2 ? (
      <em key={i}>{part.slice(1, -1)}</em>
    ) : (
      part
    )
  );
}
