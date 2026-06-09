// Placeholder for a real photo. Swap for next/image once photos are added to
// public/camp/. Keep the same aspect ratio classes for a smooth swap.
export default function PhotoPlaceholder({
  className = "",
  label = "Photo",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center rounded-2xl bg-ink/5 text-xs uppercase tracking-[0.25em] text-ink/30 ${className}`}
    >
      {label}
    </div>
  );
}
