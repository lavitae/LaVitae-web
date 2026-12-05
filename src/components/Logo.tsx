import Link from "next/link";
import Image from "next/image";

export default function Logo({
  className = "",
  inverted = false,
  priority = false,
}: {
  className?: string;
  inverted?: boolean;
  priority?: boolean;
}) {
  return (
    <Link href="#home" className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <Image
        src="/logo-icon.png"
        alt=""
        width={44}
        height={44}
        className="h-9 w-9 shrink-0 rounded-xl shadow-[0_7px_18px_rgba(21,61,49,0.17)] sm:h-11 sm:w-11 sm:rounded-[14px]"
        priority={priority}
      />
      <span className="inline-flex flex-col leading-none">
        <span
          className={`font-display text-lg font-bold tracking-tight sm:text-xl ${inverted ? "text-cream" : "text-brand-700"}`}
        >
          La Vitae
        </span>
        <span
          className={`mt-1 text-[8px] font-bold tracking-[0.19em] uppercase sm:text-[9px] sm:tracking-[0.21em] ${
            inverted ? "text-cream/60" : "text-muted"
          }`}
        >
          Feeds Private Limited
        </span>
      </span>
    </Link>
  );
}
