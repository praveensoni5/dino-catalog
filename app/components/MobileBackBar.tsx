import Link from "next/link";

interface Props {
  href: string;
  label: string;
  variant: "emerald" | "teal";
}

export default function MobileBackBar({ href, label, variant }: Props) {
  const bg =
    variant === "emerald"
      ? "bg-emerald-700 shadow-emerald-900/30"
      : "bg-teal-700 shadow-teal-900/30";

  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-50 px-4 pb-8 pt-4 bg-gradient-to-t from-white/90 to-transparent pointer-events-none">
      <Link
        href={href}
        className={`pointer-events-auto flex items-center justify-center gap-2.5 w-full py-4 rounded-2xl text-white text-sm font-bold shadow-xl active:scale-95 transition-transform duration-100 ${bg}`}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        {label}
      </Link>
    </div>
  );
}
