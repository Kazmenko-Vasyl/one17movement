import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  children: ReactNode;
  className?: string;
};

// Consistent section wrapper: padding, max-width, optional eyebrow + title.
// `scroll-mt-24` keeps anchor links clear of the fixed navbar.
export default function Section({
  id,
  eyebrow,
  title,
  children,
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`px-6 pb-24 pt-36 sm:pb-32 sm:pt-44 lg:px-10 ${className}`}
    >
      <div className="mx-auto max-w-5xl">
        {eyebrow && (
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-ink/50">
            {eyebrow}
          </p>
        )}
        {title && (
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {title}
          </h2>
        )}
        {children}
      </div>
    </section>
  );
}
