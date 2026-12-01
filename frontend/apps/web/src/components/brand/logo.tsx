import { cn } from "@/lib/utils";

/**
 * The analysisACE logo: a text-only wordmark in the brand colours (docs/DECISIONS.md, D14).
 * Light: navy "analysis", deep-teal "ACE". Dark: white "analysis", teal "ACE".
 * The favicon and app icons still use the "A" mark (scripts/build-brand-assets.mjs).
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      lang="en"
      className={cn(
        "font-display font-bold leading-none tracking-[-0.035em] text-brand-navy dark:text-white",
        className,
      )}
    >
      analysis<span className="text-brand-teal-deep dark:text-brand-teal">ACE</span>
    </span>
  );
}

interface LogoProps {
  className?: string;
}

/** The wordmark, shown at every width. The accessible name comes from the visible text. */
export function Logo({ className }: LogoProps) {
  return (
    <span className="inline-flex items-center">
      <Wordmark className={cn("text-xl", className)} />
    </span>
  );
}
