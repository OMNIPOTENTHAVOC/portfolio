import Typable from "../../components/Typable";

export default function Page() {
  return (
    <section className="space-y-8">
      <h1 className="text-3xl phosphor">About</h1>
      <Typable id="about-1" as="p" className="soft leading-relaxed"
        text="I operate at the intersection of engineering, design, and cybersecurity." />
      <Typable id="about-2" as="p" className="soft leading-relaxed"
        text="My style blends functional minimalism with retro-futuristic identity." />
    </section>
  );
}
