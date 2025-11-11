import Typable from "../../components/Typable";

export default function Page() {
  return (
    <section className="space-y-8">
      <h1 className="text-3xl phosphor">Work</h1>

      <article className="card">
        <div className="text-sm phosphor tracking-widest mb-2">AES ENCRYPTOR</div>
        <Typable id="work-aes" as="p" className="soft leading-relaxed"
          text="A Java-based AES-256 encryption/decryption tool with a clean GUI and robust core." />
      </article>

      <article className="card">
        <div className="text-sm phosphor tracking-widest mb-2">HYBRID MARINE</div>
        <Typable id="work-marine" as="p" className="soft leading-relaxed"
          text="An offshore hybrid concept combining wave, wind, and current energy." />
      </article>
    </section>
  );
}
