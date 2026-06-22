import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import Lotus from "@/components/Lotus";
import { serviceGroups } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services & Pricing | Nirvana Wellness Centre",
  description:
    "Explore our Spa, Ayurvedic and Signature therapies with full pricing — from Swedish and deep tissue massage to Shirodhara, Abhayanga, Marma and more.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Page hero */}
      <section className="relative overflow-hidden bg-sage-50/70">
        <Lotus className="pointer-events-none absolute -left-16 -top-12 h-80 w-80 text-sage-200/60" />
        <div className="container-page relative py-20 text-center">
          <span className="eyebrow">
            <span className="h-px w-6 bg-gold-400" />
            Our Services
          </span>
          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold text-sage-900 sm:text-5xl text-balance">
            Therapies &amp; pricing
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">
            Genuine Ayurvedic and spa therapies, tailored to your body. Sessions
            and durations can be customised — simply ask your therapist.
          </p>
        </div>
      </section>

      {serviceGroups.map((group) => (
        <section key={group.heading} className="container-page py-16">
          <Reveal>
            <div className="flex flex-col gap-4 border-b border-sage-100 pb-8 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-semibold text-sage-900 sm:text-4xl">
                  {group.heading}
                </h2>
                <p className="mt-3 text-muted">{group.blurb}</p>
              </div>
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">
                {group.items.length} treatments
              </span>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {group.items.map((item, i) => (
              <Reveal key={item.title} delay={(i % 2) * 80}>
                <article className="card flex h-full flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-semibold text-sage-900">
                      {item.title}
                    </h3>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sage-100 text-sage-700">
                      <Lotus className="h-5 w-5" />
                    </span>
                  </div>
                  <p className="mt-2 inline-flex w-fit rounded-full bg-gold-300/30 px-3 py-1 text-sm font-semibold text-gold-600">
                    {item.price}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      ))}

      <section className="container-page pb-4">
        <p className="rounded-xl2 border border-sage-100 bg-sand/50 px-6 py-5 text-center text-sm text-muted">
          Some Ayurvedic therapies (such as Nasya and Vasti) are provided only
          after a consultation with an Ayurvedic doctor. Prices may vary with
          customised modalities.
        </p>
      </section>

      <CTA />
    </>
  );
}
