export default function DividerLabel({ text }: { text: string }) {
  return (
    <div className="my-8 text-center text-sm tracking-widest text-[color-mix(in_srgb,var(--hacker)_70%,#0f0_0%)]">
      ──────[ {text.toUpperCase()} ]──────
    </div>
  );
}
