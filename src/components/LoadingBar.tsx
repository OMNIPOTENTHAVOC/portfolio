"use client";
import { useEffect, useState } from "react";

export default function LoadingBar({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPct((p) => Math.min(100, p + (3 + Math.floor(Math.random() * 12))));
    }, 120);
    return () => clearInterval(id);
  }, []);

  useEffect(() => { if (pct >= 100) setTimeout(onDone, 420); }, [pct, onDone]);

  return (
    <div className="w-[min(92vw,700px)] mt-6">
      <div className="h-6 border-2 border-[var(--hacker)] overflow-hidden">
        <div className="h-full bg-[var(--hacker)] transition-[width] duration-150" style={{ width: pct + "%" }} />
      </div>
      <p className="mt-2 text-sm tracking-widest text-[color-mix(in_srgb,var(--hacker)_80%,#0f0_0%)]">loading… {pct}%</p>
    </div>
  );
}
