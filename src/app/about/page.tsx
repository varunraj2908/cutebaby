import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">About</h1>
      <p>Edit <code>src/app/about/page.tsx</code> to change this page.</p>
    </section>
  );
}
