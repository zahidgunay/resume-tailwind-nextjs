import about from "@/app/data/about.json";
export default function About() {
  return (
    <section className="mt-12">
      <h2 className="text-lg font-title  mb-2">About</h2>
      <p
        className="leading-relaxed max-w-xl  font-body"
        style={{ color: "var(--foreground)" }}
      >
        {about[0].about}
      </p>
    </section>
  );
}
