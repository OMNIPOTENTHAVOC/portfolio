export default function SectionFrame({ title, children }) {
  return (
    <div className="relative border border-soft/40 p-5 bg-black/70 shadow-inner crt-frame">
      <div className="absolute -top-3 left-4 px-2 text-sm phosphor tracking-widest bg-black">
        {title.toUpperCase()}
      </div>

      <div className="mt-2 soft leading-relaxed space-y-3">
        {children}
      </div>
    </div>
  );
}
