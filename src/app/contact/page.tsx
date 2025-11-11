import Typable from "../../components/Typable";

export default function Page() {
  return (
    <section className="space-y-8">
      <h1 className="text-3xl phosphor">Contact</h1>
      <ul className="soft space-y-1">
        <li><Typable id="contact-email" text="Email: sri.siddhansh04@gmail.com" as="span"/></li>
        <li><Typable id="contact-github" text="GitHub: github.com/OMNIPOTENTHHAVOC" as="span"/></li>
        <li><Typable id="contact-linkedin" text="LinkedIn: linkedin.com/in/siddhansh-srivastava-86214a326/" as="span"/></li>
      </ul>
    </section>
  );
}
