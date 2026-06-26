import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return (
    <Link
      href="/"
      className="focus-ring flex items-center rounded-2xl border border-white/80 bg-white px-3 py-2 shadow-sm transition hover:border-brand-electric hover:shadow-soft dark:border-slate-700 dark:bg-white"
      aria-label="BostonX Marketing home"
    >
      <Image
        src="/logo-bxm.png"
        width={320}
        height={157}
        alt="BostonX Marketing"
        className="h-10 w-auto object-contain sm:h-12"
        priority
      />
    </Link>
  );
}
