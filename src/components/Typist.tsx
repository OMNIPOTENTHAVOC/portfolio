"use client";
import { useEffect, useMemo, useRef, useState } from "react";

type Props = {
  text: string;
  start?: boolean;
  onDone?: () => void;
  speed?: number;   // avg ms/char
  jitter?: number;  // +/- randomness
  sound?: boolean;
};

export default function Typist({
  text,
  start = true,
  onDone,
  speed = 28,
  jitter = 45,
  sound = false,
}: Props) {
  const [out, setOut] = useState("");
  const indexRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const nextAtRef = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (sound) {
      audioRef.current = new Audio("/sfx/type.mp3");
      audioRef.current.volume = 0.25;
    }
  }, [sound]);

  const delays = useMemo(() => {
    const arr: number[] = [];
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      let n = speed + (Math.random() * jitter * 2 - jitter);
      if (ch === " ") n += 20;
      if (",.;:!?".includes(ch)) n += 40;
      if (ch === "\n") n += 120;    // NOTE: proper escaped newline
      arr.push(Math.max(8, n));
    }
    return arr;
  }, [text, speed, jitter]);

  useEffect(() => {
    if (!start) return;
    let mounted = true;
    const loop = (t: number) => {
      if (!mounted) return;
      if (indexRef.current >= text.length) { onDone?.(); return; }
      if (t >= nextAtRef.current) {
        const ch = text[indexRef.current];
        setOut((prev) => prev + ch);
        if (sound && audioRef.current) {
          try { audioRef.current.currentTime = 0; void audioRef.current.play(); } catch {}
        }
        nextAtRef.current = t + delays[indexRef.current];
        indexRef.current += 1;
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => { mounted = false; if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [delays, onDone, sound, start, text]);

  return (
    <span className="inline-flex items-center">
      <span className="aberration" data-text={out}>{out}</span>
      {/* solid block caret, soft flicker */}
      <span
        aria-hidden
        className="ml-[1px] inline-block w-[0.6ch] h-[1.1em] translate-y-[2px] bg-[var(--hacker)]/85 animate-[caretFlicker_1150ms_step-end_infinite] shadow-[0_0_6px_rgba(55,242,110,var(--crt-glow))]"
      />
      <style jsx>{`
        @keyframes caretFlicker {
          0%,48% { opacity: .9 }
          50%,52% { opacity: .25 }
          54%,100% { opacity: .9 }
        }
      `}</style>
    </span>
  );
}
