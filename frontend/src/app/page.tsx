import Link from "next/link";

export default function Home() {
  return (
    <main className="page">
      <section className="intro">
        <p className="eyebrow">InkBridge</p>
        <h1>Handwriting input for digital workflows</h1>
        <p>
          Handwriting input, captured cleanly and bridged into digital text.
        </p>
        <Link className="text-link" href="/handwriting-demo">
          Open workspace
        </Link>
      </section>
    </main>
  );
}
