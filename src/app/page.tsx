import Typable from "../components/Typable";

export default function Home() {
  return (
    <section className="space-y-10">
      <header className="space-y-2">
        {/* Name stays static (NOT typed) */}
        <h1 className="text-4xl md:text-5xl phosphor">Siddhansh Srivastava</h1>
        <p className="soft">Developer • Systems • Security • Design</p>
      </header>

      <div className="grid md:grid-cols-2 gap-8">
        <article className="card">
          <div className="text-sm phosphor tracking-widest mb-2">ABOUT</div>
          <Typable
            id="home-about"
            as="p"
            className="soft leading-relaxed"
            text="I build sharp, fast systems with taste — mixing engineering with aesthetics."
          />
        </article>

        <article className="card">
          <div className="text-sm phosphor tracking-widest mb-2">HIGHLIGHTS</div>
          <ul className="list-disc list-inside soft space-y-1">
            <li><Typable id="home-h1" text="AES file encryptor (Java GUI)" as="span" /></li>
            <li><Typable id="home-h2" text="Hybrid marine energy concept" as="span" /></li>
            <li><Typable id="home-h3" text="UI/UX-tight dashboards" as="span" /></li>
          </ul>
        </article>
      </div>
    </section>
  );
}
