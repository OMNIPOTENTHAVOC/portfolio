import Typable from "../../components/Typable";

export default function Page() {
  return (
    <section className="space-y-8">
      <h1 className="text-3xl phosphor">Certifications</h1>
      <Typable id="cert-1" as="p" className="soft leading-relaxed"
        text="Add credentials here (e.g., Security+, networking, cloud)."/>
    </section>
  );
}
