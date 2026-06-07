import { familyArtSvg } from "./familyArt";

// Family (mother, father, daughter, son holding hands) — licensed Vecteezy
// continuous one-line illustration. Renders inline so the single path can
// self-draw via the `.draw` class. Inherits color via `currentColor`.
export default function FamilyLineArt({ className }: { className?: string }) {
  return (
    <div
      className={className}
      role="img"
      aria-label="A family — mother, father, daughter and son — holding hands together"
      dangerouslySetInnerHTML={{ __html: familyArtSvg }}
    />
  );
}
