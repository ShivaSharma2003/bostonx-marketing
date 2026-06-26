import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  const styles =
    variant === "primary"
      ? "bg-brand-blue text-white shadow-glow hover:bg-blue-700"
      : "border border-slate-200 bg-white text-slate-900 hover:border-brand-electric hover:text-brand-blue dark:border-slate-700 dark:bg-slate-900 dark:text-white";

  return (
    <Link
      href={href}
      className={`focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition ${styles}`}
    >
      {children}
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}
