"use client";
import { useCallback, useState } from "react";
import LoadingBar from "./LoadingBar";
import Typist from "./Typist";

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState<"prompt" | "loading">("prompt");
  const [error, setError] = useState<string | null>(null);

  const handleKey = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const v = (e.currentTarget.value || "").trim().toLowerCase();
      if (v === "y" || v === "yes") { setStage("loading"); setError(null); }
      else if (v === "n" || v === "no") { setError("> access denied"); }
      else { setError("> invalid input (try 'y')"); }
    }
  }, []);

  return (
    <div className="fixed inset-0 z-[999] grid place-items-center bg-black">
      <div className="w-[min(92vw,760px)] border border-soft/40 p-5 bg-black/85">
        {stage === "prompt" && (
          <div>
            <p className="text-xl tracking-wider">
              <Typist text="Initiate? (Y/N)" speed={30} jitter={55} />
            </p>
            <div className="mt-3 flex items-center gap-3">
              <span>&gt;</span>
              <input
                autoFocus
                onKeyDown={handleKey}
                placeholder="y"
                className="bg-transparent outline-none caret-[var(--hacker)] w-36"
                aria-label="Type Y and press Enter"
              />
            </div>
            {error && <p className="mt-3 text-sm text-[color-mix(in_srgb,var(--hacker)_70%,#0f0_0%)]">{error}</p>}
          </div>
        )}
        {stage === "loading" && <LoadingBar onDone={onComplete} />}
      </div>
    </div>
  );
}
