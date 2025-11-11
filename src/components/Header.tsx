"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header({ onPower }: { onPower?: () => void }) {
  const pathname = usePathname();
  const links = [
    { href: "/", label: "home" },
    { href: "/work", label: "work" },
    { href: "/about", label: "about" },
    { href: "/experience", label: "experience" },
    { href: "/certifications", label: "certifications" },
    { href: "/contact", label: "contact" },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-[var(--header-h)] border-b border-soft/20 bg-black/80 backdrop-blur px-4">
      <div className="max-w-5xl mx-auto h-full flex items-center justify-between">
        <Link href="/" className="phosphor">SS</Link>
        <nav className="flex items-center gap-5 text-sm">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`hover:underline underline-offset-4 ${pathname === l.href ? "text-[var(--hacker)]" : "text-[color-mix(in_srgb,var(--hacker)_70%,#0f0_0%)]"}`}
            >
              {l.label}
            </Link>
          ))}
          <button aria-label="Power Off" onClick={onPower} className="ml-2 px-2 py-1 border border-soft/30 hover:border-soft/60 active:scale-95">◉</button>
        </nav>
      </div>
    </header>
  );
}
