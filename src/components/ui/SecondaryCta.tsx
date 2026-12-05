import Link from "next/link";
import type { ReactNode } from "react";

/**
 * The site's one secondary call to action: red uppercase text with a
 * trailing arrow, no box (the "Discover Our Heritage" link on the homepage).
 * Primary actions keep `.btn-primary`.
 *
 * `onDark` swaps the hover colour so the text stays readable on photos and
 * dark sections, where the default hover (on-surface) would vanish.
 */
export default function SecondaryCta({
  href,
  children,
  onDark = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-primary transition-colors ${
        onDark ? "hover:text-white" : "hover:text-on-surface"
      } ${className}`}
    >
      {children}
      <span
        aria-hidden="true"
        className="material-icons-outlined text-sm transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
      >
        east
      </span>
    </Link>
  );
}
