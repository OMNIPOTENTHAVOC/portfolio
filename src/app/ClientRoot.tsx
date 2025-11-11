"use client";
import { useEffect, useRef, useState } from "react";
import Header from "../components/Header";
import SplashScreen from "../components/SplashScreen";

export default function ClientRoot({ children }: { children: React.ReactNode }) {
  // Shows only on full reload (app shell persists across internal nav)
  const [initiated, setInitiated] = useState(false);
  const [poweringOff, setPoweringOff] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio("/sfx/boot.mp3");
    audioRef.current.volume = 0.55;
  }, []);

  // CTRL+. power-off gag
  useEffect(() => {
    const f = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key === ".") setPoweringOff(true); };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, []);

  return (
    <div className="relative">
      {!initiated && (
        <SplashScreen onComplete={() => { setInitiated(true); try { audioRef.current?.play(); } catch {} }} />
      )}

      {initiated && (
        <>
          <Header onPower={() => setPoweringOff(true)} />
          {/* header (64px) + extra gap (32px) */}
          <main className="pt-[calc(var(--header-h)+var(--top-gap))] max-w-5xl mx-auto px-4 pb-24">
            {children}
          </main>
        </>
      )}

      {poweringOff && (
        <div className="poweroff-overlay"><div className="poweroff-line" /></div>
      )}
    </div>
  );
}
