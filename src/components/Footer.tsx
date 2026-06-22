import Link from "next/link";
import { navLinks, site } from "@/lib/site";
import Lotus from "./Lotus";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-sage-100 bg-sage-900 text-sand">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-sand/10 text-sand">
              <Lotus className="h-6 w-6" />
            </span>
            <div>
              <p className="font-display text-2xl font-semibold text-cream">
                {site.name}
              </p>
              <p className="text-xs uppercase tracking-[0.3em] text-gold-300">
                {site.tagline}
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-sand/70">
            Genuine Ayurvedic and spa therapies to help you maintain a healthy
            body and a peaceful mind. We look forward to an ache-free life
            together after your therapy.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-300">
            Explore
          </h4>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sand/80 transition-colors hover:text-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-300">
            Get in touch
          </h4>
          <ul className="mt-5 space-y-3 text-sm text-sand/80">
            <li>
              <a className="transition-colors hover:text-cream" href={`tel:${site.phone}`}>
                {site.phone}
              </a>
            </li>
            <li>
              <a
                className="transition-colors hover:text-cream"
                href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
            </li>
            <li>{site.location}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-sand/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-sand/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>Restoring balance to mind, body &amp; spirit.</p>
        </div>
      </div>
    </footer>
  );
}
