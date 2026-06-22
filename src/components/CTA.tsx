import Link from "next/link";
import Lotus from "./Lotus";

export default function CTA() {
  return (
    <section className="container-page py-20">
      <div className="relative overflow-hidden rounded-xl2 bg-sage-800 px-8 py-16 text-center shadow-soft sm:px-16">
        <Lotus className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 text-sand/10" />
        <Lotus className="pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 text-sand/10" />
        <span className="eyebrow text-gold-300">
          <span className="h-px w-6 bg-gold-300" />
          Begin your journey
        </span>
        <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold text-cream sm:text-4xl text-balance">
          Begin your journey toward greater balance and harmony today.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sand/80">
          Tell us about your concerns and we&apos;ll recommend the therapy
          tailored to your body and your needs.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="btn bg-cream text-sage-900 hover:-translate-y-0.5 hover:bg-white"
          >
            Get Started
          </Link>
          <Link
            href="/services"
            className="btn border border-sand/40 text-cream hover:bg-sand/10"
          >
            View Services
          </Link>
        </div>
      </div>
    </section>
  );
}
