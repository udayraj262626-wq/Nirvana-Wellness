import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";
import Lotus from "@/components/Lotus";
import { featuredServices, reviews, site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_20%,rgba(166,181,141,0.35),transparent_60%),radial-gradient(50%_50%_at_15%_80%,rgba(201,162,106,0.18),transparent_60%)]" />
        <Lotus className="pointer-events-none absolute right-[-4rem] top-24 h-[26rem] w-[26rem] text-sage-200/50 animate-slow-float" />

        <div className="container-page relative grid gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
          <div className="animate-fade-up">
            <span className="eyebrow">
              <span className="h-px w-6 bg-gold-400" />
              {site.experienceYears} years of healing experience
            </span>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.05] text-sage-900 sm:text-5xl lg:text-6xl text-balance">
              Bringing harmony to mind, body &amp; spirit
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Authentic Ayurvedic and spa therapies with multiple layers of
              healing — designed to restore balance, ease tension and inspire
              lasting well-being.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link href="/contact" className="btn-primary">
                Book a Discovery Call
              </Link>
              <Link href="/services" className="btn-ghost">
                Explore Therapies
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4">
              {[
                { stat: "15+", label: "Years experience" },
                { stat: "20+", label: "Therapy modalities" },
                { stat: "100%", label: "Personalised care" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="font-display text-3xl font-semibold text-sage-800">
                    {item.stat}
                  </p>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-up">
            <div className="relative h-full min-h-[22rem] overflow-hidden rounded-xl2 bg-gradient-to-br from-sage-300 via-sage-500 to-sage-800 p-8 shadow-soft">
              <div className="absolute inset-0 bg-[radial-gradient(40%_40%_at_80%_15%,rgba(255,255,255,0.25),transparent)]" />
              <div className="relative flex h-full flex-col justify-between">
                <Lotus className="h-16 w-16 text-cream/80" />
                <div>
                  <p className="font-display text-2xl leading-snug text-cream sm:text-3xl text-balance">
                    “May your inner soul shine bright and bloom like a lotus.”
                  </p>
                  <p className="mt-4 text-sm uppercase tracking-[0.25em] text-sand/80">
                    {site.name}
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-cream px-6 py-4 shadow-card sm:block">
              <p className="text-sm font-semibold text-sage-800">
                Restorative &amp; rejuvenating
              </p>
              <p className="text-xs text-muted">Ayurvedic + Spa modalities</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mantra band */}
      <section className="border-y border-sage-100 bg-sand/60">
        <div className="container-page py-8">
          <p className="text-center font-display text-xl leading-relaxed text-sage-800 sm:text-2xl text-balance">
            Health is the greatest gift · contentment the greatest wealth · a
            liberated mind the greatest bliss
          </p>
        </div>
      </section>

      {/* About teaser */}
      <section className="container-page grid gap-12 py-20 lg:grid-cols-2 lg:items-center">
        <Reveal className="relative">
          <div className="relative h-80 overflow-hidden rounded-xl2 bg-gradient-to-tr from-clay via-sand to-sage-100 shadow-card">
            <Lotus className="absolute -right-6 -top-6 h-40 w-40 text-sage-300/60" />
            <div className="absolute bottom-6 left-6 rounded-2xl bg-sage-800/90 px-6 py-5 text-cream shadow-soft">
              <p className="font-display text-4xl font-semibold">15</p>
              <p className="text-xs uppercase tracking-[0.2em] text-sand/80">
                Years of experience
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <SectionHeading
            eyebrow="About Us"
            title="Ayurvedic & Spa Therapy"
            align="left"
          />
          <div className="mt-5 space-y-4 text-muted">
            <p>
              We offer genuine Ayurvedic and spa therapies to help you maintain a
              healthy body and mind. We work with a variety of modalities and,
              based on your concerns, incorporate the right approach for your
              specific needs.
            </p>
            <p>
              Most of our clients are delighted with our care thanks to a
              personalised and professional approach. We are here to help you —
              your happiness and referrals help us grow a stronger, healthier
              community.
            </p>
          </div>
          <Link href="/about" className="btn-ghost mt-8">
            Learn More
          </Link>
        </Reveal>
      </section>

      {/* Featured services */}
      <section className="bg-sage-50/70 py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our Services"
            title="Unique therapies, different modalities"
            subtitle="Each session is tailored to your body. Explore some of our most-loved treatments below."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((service, i) => (
              <Reveal key={service.title} delay={i * 60}>
                <article className="card h-full">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-sage-100 text-sage-700">
                    <Lotus className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-sage-900">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/services" className="btn-primary">
              See all therapies &amp; pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="container-page py-20">
        <SectionHeading
          eyebrow="Kind words"
          title="What our clients are saying"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((review, i) => (
            <Reveal key={review.name} delay={i * 80}>
              <figure className="card h-full">
                <div className="text-gold-400" aria-hidden>
                  ★★★★★
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-muted">
                  “{review.body}”
                </blockquote>
                <figcaption className="mt-6 font-semibold text-sage-800">
                  {review.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
