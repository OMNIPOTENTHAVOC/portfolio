import Typable from "../../components/Typable";

export default function Page() {
  return (
    <section className="space-y-8">
      <h1 className="text-3xl phosphor">Experience</h1>
      <ul className="list-disc list-inside soft space-y-1">
        <li><Typable id="exp-1" text="Systems architecture & UI engineering" as="span" /></li>
        <li><Typable id="exp-2" text="Security fundamentals & applied crypto" as="span" /></li>
        <li><Typable id="exp-3" text="Interactive retro interfaces" as="span" /></li>
      </ul>
    </section>
  );
}
