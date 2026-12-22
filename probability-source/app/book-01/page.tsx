import Link from "next/link";
import BookOne from "./BookOne";
import SiteHeader from "../components/SiteHeader";

export const metadata = {
  title: "Book Number 1 — Probability | Limitless",
  description: "Interactive problem book for probability, with worked solutions and saved reading progress.",
};

export default function ProbabilityBookOnePage() {
  return (
    <>
      <SiteHeader root="../../" current="studies" />
      <main className="min-h-screen px-4 py-8 md:px-8">
        <div className="mx-auto mb-8 flex max-w-6xl items-center justify-between gap-4 border-b border-gold/20 pb-4">
          <span className="serif text-lg text-parchment">Book Number 1</span>
          <Link href="/studies/" className="text-xs uppercase tracking-widest text-gold hover:text-parchment">← All books</Link>
        </div>
        <BookOne />
      </main>
    </>
  );
}
