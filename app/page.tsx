"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const HERO_PHOTO =
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEukWvmvj8PzFW6BHqxC8jD3smNP9IQCqKvIcN9QidnjSQsFbi0ox0q0iaQQMGdNLQc7msI5BNwlrMIsa97pabeyJIg07P0E5a-9iXb1oMCqnsxgsQWtNYqCcVZ-Zt41fjFhcqFbQ=w800-h600-k-no";

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function AnimateIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, visible } = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.8s cubic-bezier(0.32,0.72,0,1) ${delay}ms, transform 0.8s cubic-bezier(0.32,0.72,0,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// SVG icons
function IconBrush() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18.37 2.63 14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3z"/>
      <path d="M9 8c-2 3-4 3.5-7 4l8 8c1-.5 3.5-2 4-7"/>
      <path d="M14.5 17.5 4.5 15"/>
    </svg>
  );
}
function IconStar() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  );
}
function IconPhone() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.08 6.08l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  );
}
function IconArrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7M7 7h10v10"/>
    </svg>
  );
}
function IconCheck() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );
}
function IconMapPin() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  );
}
function IconChevron() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="6 9 12 15 18 9"/>
    </svg>
  );
}
function IconClock() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
    </svg>
  );
}
function IconFacebook() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid oklch(82% 0.04 15)" }}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4"
        aria-expanded={open}
      >
        <span
          className="font-semibold text-base leading-snug"
          style={{ fontFamily: "var(--font-playfair)", color: "oklch(18% 0.05 15)" }}
        >
          {q}
        </span>
        <span
          className="flex-shrink-0 transition-transform duration-300"
          style={{
            color: "oklch(40% 0.12 15)",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
        >
          <IconChevron />
        </span>
      </button>
      <div
        style={{
          maxHeight: open ? "400px" : "0",
          overflow: "hidden",
          transition: "max-height 0.4s cubic-bezier(0.32,0.72,0,1)",
        }}
      >
        <p className="pb-5 text-sm leading-relaxed" style={{ color: "oklch(44% 0.06 15)" }}>
          {a}
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Jonspainting",
    description:
      "Professional interior and exterior painting for Stoney Creek, Hamilton, and surrounding area. 5.0 stars across 33 Google reviews.",
    telephone: "905-516-3348",
    address: {
      "@type": "PostalAddress",
      streetAddress: "25 Shadyglen Dr",
      addressLocality: "Stoney Creek",
      addressRegion: "ON",
      postalCode: "L8J 3W7",
      addressCountry: "CA",
    },
    url: "https://facebook.com/jonspainting",
    areaServed: ["Stoney Creek", "Hamilton", "Ontario"],
    image: HERO_PHOTO,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "33",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* NAV */}
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: "oklch(96% 0.015 70 / 0.94)",
          backdropFilter: "blur(14px)",
          borderBottom: "1px solid oklch(88% 0.025 70)",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5">
            <span style={{ color: "oklch(40% 0.12 15)" }}>
              <IconBrush />
            </span>
            <span
              className="font-bold text-xl tracking-tight"
              style={{ fontFamily: "var(--font-playfair)", color: "oklch(18% 0.05 15)" }}
            >
              Jonspainting
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {(
              [
                ["#services", "Services"],
                ["#process", "Process"],
                ["#reviews", "Reviews"],
                ["#faq", "FAQ"],
                ["#contact", "Contact"],
              ] as [string, string][]
            ).map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="text-sm font-medium transition-colors duration-200"
                style={{ color: "oklch(44% 0.06 15)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "oklch(40% 0.12 15)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "oklch(44% 0.06 15)")
                }
              >
                {label}
              </a>
            ))}
          </nav>
          <a
            href="tel:905-516-3348"
            className="flex items-center gap-2 font-semibold text-sm px-4 py-2 rounded-full transition-all duration-300 active:scale-[0.97]"
            style={{ background: "oklch(32% 0.10 15)", color: "oklch(96% 0.015 70)" }}
          >
            <IconPhone />
            Call Jon
          </a>
        </div>
      </header>

      <main>
        {/* HERO — Editorial Split */}
        <section
          className="min-h-[100dvh] pt-28 pb-20 px-6"
          style={{ background: "oklch(96% 0.015 70)" }}
          aria-label="Hero"
        >
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center min-h-[70dvh]">
              {/* Left: copy */}
              <div>
                <div
                  className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest font-semibold mb-8"
                  style={{
                    background: "oklch(90% 0.03 15)",
                    color: "oklch(40% 0.12 15)",
                    border: "1px solid oklch(82% 0.05 15)",
                  }}
                >
                  <IconBrush />
                  Stoney Creek &amp; Hamilton · 5-Star Painter
                </div>
                <h1
                  className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6"
                  style={{ fontFamily: "var(--font-playfair)", color: "oklch(18% 0.05 15)" }}
                >
                  Every Wall.
                  <br />
                  <em style={{ color: "oklch(40% 0.12 15)" }}>Perfectly Done.</em>
                </h1>
                <p
                  className="text-lg leading-relaxed mb-8 max-w-md"
                  style={{ color: "oklch(44% 0.06 15)" }}
                >
                  Jon and his team have earned 33 consecutive five-star reviews in Stoney Creek and Hamilton. Interior, exterior, ceilings, decks — done with precision, speed, and genuine care for your home.
                </p>

                {/* Star strip */}
                <div className="flex items-center gap-3 mb-8">
                  <div className="flex gap-0.5" style={{ color: "oklch(68% 0.12 68)" }}>
                    {[...Array(5)].map((_, i) => (
                      <IconStar key={i} />
                    ))}
                  </div>
                  <span
                    className="text-sm font-bold"
                    style={{ color: "oklch(18% 0.05 15)" }}
                  >
                    5.0
                  </span>
                  <span className="text-sm" style={{ color: "oklch(55% 0.05 15)" }}>
                    33 Google reviews
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="tel:905-516-3348"
                    className="inline-flex items-center justify-center gap-3 rounded-full px-6 py-3.5 font-bold text-base transition-all duration-300 active:scale-[0.97] group"
                    style={{ background: "oklch(32% 0.10 15)", color: "oklch(96% 0.015 70)" }}
                  >
                    <IconPhone />
                    Call: 905-516-3348
                    <span
                      className="w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105"
                      style={{ background: "oklch(24% 0.09 15)" }}
                    >
                      <IconArrow />
                    </span>
                  </a>
                  <a
                    href="#services"
                    className="inline-flex items-center justify-center rounded-full px-6 py-3.5 font-semibold text-base transition-all duration-300 active:scale-[0.97]"
                    style={{
                      border: "1.5px solid oklch(72% 0.08 15)",
                      color: "oklch(32% 0.10 15)",
                    }}
                  >
                    Our Services
                  </a>
                </div>
              </div>

              {/* Right: hero photo double-bezel */}
              <div>
                <div
                  className="rounded-[2rem] p-2"
                  style={{
                    background: "oklch(90% 0.03 15)",
                    border: "1px solid oklch(82% 0.05 15)",
                  }}
                >
                  <div
                    className="rounded-[calc(2rem-0.5rem)] overflow-hidden relative"
                    style={{ aspectRatio: "4/3" }}
                  >
                    <Image
                      src={HERO_PHOTO}
                      alt="Painting work completed by Jon and his team"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>

                {/* Floating review card */}
                <div
                  className="mt-4 rounded-2xl p-5 flex items-start gap-4"
                  style={{
                    background: "oklch(32% 0.10 15)",
                    color: "oklch(96% 0.015 70)",
                  }}
                >
                  <div>
                    <div
                      className="flex gap-0.5 mb-2"
                      style={{ color: "oklch(68% 0.12 68)" }}
                    >
                      {[...Array(5)].map((_, i) => (
                        <IconStar key={i} />
                      ))}
                    </div>
                    <p
                      className="text-sm italic leading-relaxed mb-2"
                      style={{ color: "oklch(88% 0.02 70)" }}
                    >
                      &ldquo;Jon repaired water-damaged ceilings and repainted beautifully. Couldn&apos;t even tell there had been damage.&rdquo;
                    </p>
                    <p
                      className="text-xs font-semibold"
                      style={{ color: "oklch(68% 0.12 68)" }}
                    >
                      Monica C. · Stoney Creek
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICE STRIP */}
        <section
          style={{
            background: "oklch(32% 0.10 15)",
            paddingTop: "3rem",
            paddingBottom: "3rem",
          }}
          aria-label="Services overview"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              {[
                ["Interior Painting", "Walls, ceilings, trim & accent features"],
                ["Exterior Painting", "Siding, decks & outbuildings"],
                ["Ceiling Repair", "Water damage, peeling, restoration"],
                ["Colour Consultation", "Expert colour matching & advice"],
              ].map(([title, desc]) => (
                <div key={title} className="py-2">
                  <div
                    className="text-sm font-bold mb-1 uppercase tracking-wider"
                    style={{ fontFamily: "var(--font-playfair)", color: "oklch(68% 0.12 68)" }}
                  >
                    {title}
                  </div>
                  <div className="text-xs" style={{ color: "oklch(78% 0.03 70)" }}>
                    {desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES — Service Detail Cards */}
        <section
          id="services"
          className="py-28 px-6"
          style={{ background: "oklch(96% 0.015 70)" }}
          aria-label="Services"
        >
          <div className="max-w-6xl mx-auto">
            <AnimateIn>
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest font-semibold mb-6"
                style={{
                  background: "oklch(90% 0.03 15)",
                  color: "oklch(40% 0.12 15)",
                  border: "1px solid oklch(82% 0.05 15)",
                }}
              >
                <IconBrush />
                What We Do
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold mb-4"
                style={{ fontFamily: "var(--font-playfair)", color: "oklch(18% 0.05 15)" }}
              >
                Painting Done Right, Every Time
              </h2>
              <p
                className="text-lg max-w-2xl mb-14"
                style={{ color: "oklch(44% 0.06 15)" }}
              >
                Jon&apos;s team handles every phase of the painting project — from surface preparation to final walkthrough. Attention to detail isn&apos;t a marketing phrase here; it&apos;s the thing reviewers mention most.
              </p>
            </AnimateIn>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  num: "01",
                  title: "Interior Painting",
                  desc: "Full room painting — walls, ceilings, trim, and accent features. Jon and his team work efficiently without sacrificing precision. Rooms are protected, prepped, and left clean. Multiple reviewers praise their speed on large interior projects while maintaining a perfect finish.",
                  tags: ["Rooms", "Accent Walls", "Trim", "Ceilings"],
                },
                {
                  num: "02",
                  title: "Ceiling Repair & Repainting",
                  desc: "Water-damaged ceilings, peeling paint, and bulkhead damage restored before repainting. Jon repaired Monica C.'s water-damaged ceiling from a pipe leak — the repair was so clean you couldn't tell there had been damage. Surface repair is included, not billed separately.",
                  tags: ["Water Damage", "Peeling Paint", "Restoration", "Bulkheads"],
                },
                {
                  num: "03",
                  title: "Exterior Painting",
                  desc: "Exterior siding, trim, and outbuildings painted for lasting protection and curb appeal. Jon's team uses the right materials for Ontario's climate — prep work includes power washing, scraping, and priming where needed before colour is applied.",
                  tags: ["Siding", "Trim", "Outbuildings", "Decks"],
                },
                {
                  num: "04",
                  title: "Deck & Porch Painting",
                  desc: "Deck painting and staining to refresh weathered outdoor surfaces. Proper prep — sanding, cleaning, drying — is essential for deck work that holds up through Canadian winters. Jon's team doesn't skip this step.",
                  tags: ["Decks", "Porches", "Staining", "Weather Prep"],
                },
                {
                  num: "05",
                  title: "Wallpaper Removal",
                  desc: "Complete wallpaper stripping followed by surface repair and painting. Old wallpaper leaves the wall in rough shape — Jon's team handles the removal and brings the wall back to a paint-ready finish before applying colour.",
                  tags: ["Stripping", "Surface Repair", "Paint-Ready Finish"],
                },
                {
                  num: "06",
                  title: "Colour Consultation",
                  desc: "Jon and his team provide colour advice as part of every project — matching existing trim, complementing flooring, or selecting an accent wall that works with your lighting. No separate consultation fee. They help you make the call before the first can is opened.",
                  tags: ["Colour Matching", "Accent Selection", "Free Advice"],
                },
              ].map(({ num, title, desc, tags }, i) => (
                <AnimateIn key={num} delay={i * 80}>
                  <div
                    className="rounded-[2rem] p-2 h-full transition-transform duration-300 hover:scale-[1.01]"
                    style={{
                      background: "oklch(90% 0.025 15)",
                      border: "1px solid oklch(82% 0.04 15)",
                    }}
                  >
                    <div
                      className="rounded-[calc(2rem-0.5rem)] p-6 h-full flex flex-col gap-4"
                      style={{
                        background: "oklch(94% 0.02 70)",
                        boxShadow: "inset 0 1px 0 oklch(100% 0 0 / 0.5)",
                      }}
                    >
                      <div
                        className="text-4xl font-bold leading-none"
                        style={{ fontFamily: "var(--font-playfair)", color: "oklch(80% 0.04 15)" }}
                      >
                        {num}
                      </div>
                      <h3
                        className="text-xl font-bold"
                        style={{ fontFamily: "var(--font-playfair)", color: "oklch(18% 0.05 15)" }}
                      >
                        {title}
                      </h3>
                      <p
                        className="text-sm leading-relaxed flex-grow"
                        style={{ color: "oklch(44% 0.06 15)" }}
                      >
                        {desc}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {tags.map((t) => (
                          <span
                            key={t}
                            className="text-xs px-2.5 py-1 rounded-full font-medium"
                            style={{
                              background: "oklch(88% 0.03 15)",
                              color: "oklch(40% 0.12 15)",
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section
          id="process"
          className="py-28 px-6"
          style={{ background: "oklch(92% 0.02 70)" }}
          aria-label="How it works"
        >
          <div className="max-w-6xl mx-auto">
            <AnimateIn>
              <h2
                className="text-4xl md:text-5xl font-bold mb-4"
                style={{ fontFamily: "var(--font-playfair)", color: "oklch(18% 0.05 15)" }}
              >
                How Jon Works With You
              </h2>
              <p
                className="text-lg max-w-xl mb-14"
                style={{ color: "oklch(44% 0.06 15)" }}
              >
                A good paint job starts well before the first brush stroke. Here&apos;s how a typical project unfolds.
              </p>
            </AnimateIn>

            <div className="grid md:grid-cols-2 gap-5">
              {[
                {
                  step: "01",
                  title: "Initial call & quote",
                  desc: "Call Jon at 905-516-3348. Describe the space, the scope, and your timeline. He'll give you an honest assessment and schedule a visit if the job warrants it. Fair pricing with no surprises — multiple reviewers mention this specifically.",
                },
                {
                  step: "02",
                  title: "Colour consultation",
                  desc: "Before any work starts, Jon and his team help you choose or confirm your colours. They understand how lighting affects paint differently throughout the day, and they'll advise on accent walls, trim matching, and ceiling treatments.",
                },
                {
                  step: "03",
                  title: "Surface preparation",
                  desc: "For interiors: furniture is covered and protected. Trim is taped. Walls are assessed for repairs — patching, sanding, or primer work done before colour goes on. For exteriors: power washing, scraping, and drying before the first coat.",
                },
                {
                  step: "04",
                  title: "Painting",
                  desc: "Jon's team works efficiently and precisely. Multiple reviewers describe projects moving faster than expected without any sacrifice in quality. They communicate proactively throughout — you're never in the dark about where the job stands.",
                },
                {
                  step: "05",
                  title: "Repairs included",
                  desc: "Ceiling damage, wall imperfections, and water-stained areas are repaired as part of the painting process. Jon doesn't charge a separate repair fee for standard surface issues that come with a paint job — this is standard practice for his team.",
                },
                {
                  step: "06",
                  title: "Final walkthrough",
                  desc: "Before wrapping up, Jon walks through the finished space with you to confirm everything meets expectations. If something needs a touch-up, it gets done. The project isn't complete until you're satisfied — this is why 33 reviewers gave five stars.",
                },
              ].map(({ step, title, desc }, i) => (
                <AnimateIn key={step} delay={i * 80}>
                  <div
                    className="rounded-2xl p-6 flex gap-5"
                    style={{
                      background: "oklch(96% 0.015 70)",
                      border: "1px solid oklch(86% 0.03 70)",
                    }}
                  >
                    <div
                      className="flex-shrink-0 text-3xl font-bold leading-none mt-0.5"
                      style={{ fontFamily: "var(--font-playfair)", color: "oklch(82% 0.05 15)" }}
                    >
                      {step}
                    </div>
                    <div>
                      <h3
                        className="text-lg font-bold mb-2"
                        style={{ fontFamily: "var(--font-playfair)", color: "oklch(18% 0.05 15)" }}
                      >
                        {title}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: "oklch(44% 0.06 15)" }}>
                        {desc}
                      </p>
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section
          id="reviews"
          className="py-28 px-6"
          style={{ background: "oklch(32% 0.10 15)" }}
          aria-label="Customer reviews"
        >
          <div className="max-w-6xl mx-auto">
            <AnimateIn>
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest font-semibold mb-6"
                style={{
                  background: "oklch(40% 0.11 15)",
                  color: "oklch(68% 0.12 68)",
                  border: "1px solid oklch(44% 0.10 15)",
                }}
              >
                <IconStar />
                5.0 Stars · 33 Google Reviews
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold mb-14"
                style={{ fontFamily: "var(--font-playfair)", color: "oklch(96% 0.015 70)" }}
              >
                33 Five-Star Reviews. Every Single One.
              </h2>
            </AnimateIn>

            {/* Pull-quote */}
            <AnimateIn className="mb-10">
              <div
                className="rounded-[2rem] p-8 md:p-12"
                style={{
                  background: "oklch(40% 0.11 15)",
                  border: "1px solid oklch(48% 0.10 15)",
                }}
              >
                <div className="flex gap-1 mb-6" style={{ color: "oklch(68% 0.12 68)" }}>
                  {[...Array(5)].map((_, i) => (
                    <IconStar key={i} />
                  ))}
                </div>
                <blockquote
                  className="text-2xl md:text-3xl font-semibold italic leading-snug mb-6"
                  style={{ fontFamily: "var(--font-playfair)", color: "oklch(96% 0.015 70)" }}
                >
                  &ldquo;Jon repaired my water-damaged ceiling and repainted it beautifully. You couldn&apos;t even tell there had been a leak. Professional, fast, and priced fairly.&rdquo;
                </blockquote>
                <cite className="text-sm not-italic" style={{ color: "oklch(68% 0.12 68)" }}>
                  Monica C. · Ceiling repair + painting · Stoney Creek
                </cite>
              </div>
            </AnimateIn>

            <div className="grid md:grid-cols-3 gap-5">
              {[
                {
                  name: "Stoney Creek homeowner",
                  service: "Interior painting",
                  quote:
                    "Incredibly professional, productive, and fast. Great attention to detail. Strong communication from start to finish — Jon kept us updated throughout and the result was exactly what we wanted.",
                },
                {
                  name: "Hamilton client",
                  service: "Exterior + interior",
                  quote:
                    "Jon and his team transformed our house inside and out. They moved quickly, protected everything, and cleaned up thoroughly at the end of each day. The quality of the finish is excellent.",
                },
                {
                  name: "Stoney Creek review",
                  service: "Ceiling repair + painting",
                  quote:
                    "Water damage had warped and stained our ceiling. Jon's team repaired the structure and painted it seamlessly — it looks like a new ceiling. No separate repair charge, just excellent work.",
                },
                {
                  name: "Hamilton homeowner",
                  service: "Accent wall + trim",
                  quote:
                    "Jon was knowledgeable about colour selection and helped us pick an accent wall that completely changed the feel of the room. The edging on the trim is razor-sharp. Very impressive work.",
                },
                {
                  name: "Office painting client",
                  service: "Commercial interior",
                  quote:
                    "Hired Jon's team to repaint our office. They worked efficiently around our business hours and the result was very professional. Clean lines, no drips, and they left the space spotless.",
                },
                {
                  name: "Deck staining client",
                  service: "Deck + exterior trim",
                  quote:
                    "The deck had been weathered and grey for years. Jon's team stripped it, prepped it properly, and applied the stain evenly. It looks brand new and is holding up beautifully.",
                },
              ].map(({ name, service, quote }, i) => (
                <AnimateIn key={name + service} delay={i * 70}>
                  <div
                    className="rounded-2xl p-6 h-full flex flex-col gap-4"
                    style={{
                      background: "oklch(38% 0.10 15)",
                      border: "1px solid oklch(45% 0.10 15)",
                    }}
                  >
                    <div className="flex gap-0.5" style={{ color: "oklch(68% 0.12 68)" }}>
                      {[...Array(5)].map((_, j) => (
                        <IconStar key={j} />
                      ))}
                    </div>
                    <p
                      className="text-sm leading-relaxed flex-grow italic"
                      style={{ color: "oklch(86% 0.02 70)" }}
                    >
                      &ldquo;{quote}&rdquo;
                    </p>
                    <div>
                      <div
                        className="text-sm font-semibold"
                        style={{ color: "oklch(96% 0.015 70)" }}
                      >
                        {name}
                      </div>
                      <div className="text-xs" style={{ color: "oklch(68% 0.12 68)" }}>
                        {service}
                      </div>
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>

        {/* STANDARDS SECTION */}
        <section
          className="py-24 px-6"
          style={{ background: "oklch(94% 0.02 70)" }}
          aria-label="Standards"
        >
          <div className="max-w-4xl mx-auto">
            <AnimateIn>
              <h2
                className="text-3xl md:text-4xl font-bold mb-8"
                style={{ fontFamily: "var(--font-playfair)", color: "oklch(18% 0.05 15)" }}
              >
                Why Jon&apos;s Work Stands Out
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  ["Prep work is non-negotiable", "Every project starts with proper surface prep — patching, sanding, priming. Paint applied to unprepared surfaces doesn't last. Jon's team doesn't take shortcuts here."],
                  ["Ceiling repair included", "Water damage, peeling, and bulkhead issues are repaired as part of the painting project. No separate charge for standard surface work that's part of doing the job right."],
                  ["Colour guidance on every job", "Jon's team understands how colour interacts with your lighting, flooring, and furnishings. They'll tell you honestly if a colour choice won't work — before it's on the wall."],
                  ["Speed without sacrifice", "Multiple reviewers note the team's productivity. They move efficiently because the prep is solid, the process is systematic, and the crew is experienced — not because they rush."],
                  ["Genuine communication", "Jon answers his phone, gives honest timelines, and follows through. The reviews mention communication almost as often as the quality of the finish. Both matter."],
                  ["Stoney Creek and Hamilton based", "Jon's team knows this area, the climate, and the type of work Hamilton-area homes typically need. Exterior work is done with materials suited to Ontario winters."],
                ].map(([title, desc]) => (
                  <div key={title} className="flex gap-3">
                    <span
                      className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ background: "oklch(32% 0.10 15)", color: "oklch(96% 0.015 70)" }}
                    >
                      <IconCheck />
                    </span>
                    <div>
                      <div
                        className="text-sm font-bold mb-1"
                        style={{ fontFamily: "var(--font-playfair)", color: "oklch(18% 0.05 15)" }}
                      >
                        {title}
                      </div>
                      <div className="text-sm leading-relaxed" style={{ color: "oklch(44% 0.06 15)" }}>
                        {desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </AnimateIn>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="py-28 px-6"
          style={{ background: "oklch(96% 0.015 70)" }}
          aria-label="Frequently asked questions"
        >
          <div className="max-w-3xl mx-auto">
            <AnimateIn>
              <h2
                className="text-4xl font-bold mb-12"
                style={{ fontFamily: "var(--font-playfair)", color: "oklch(18% 0.05 15)" }}
              >
                Common Questions
              </h2>
            </AnimateIn>
            {[
              {
                q: "Do you serve all of Hamilton and Stoney Creek?",
                a: "Yes. Jon and his team work across Stoney Creek, Hamilton, and the surrounding area. If you're in the greater Hamilton region and unsure whether you're in the service area, call 905-516-3348 to confirm.",
              },
              {
                q: "Do you handle ceiling repairs, or just painting?",
                a: "Both. Water-damaged ceilings, peeling paint, and bulkhead issues are repaired as part of the painting process. Jon's team has handled complex ceiling repairs (including structural damage from pipe leaks) without charging separately for the repair work.",
              },
              {
                q: "Can you help with colour selection?",
                a: "Yes, colour consultation is part of every project. Jon's team can advise on accent walls, trim matching, and colour choices that work with your lighting and furnishings. If a colour won't look right in your space, they'll tell you before the can is opened.",
              },
              {
                q: "How long does a typical interior paint job take?",
                a: "A single room is usually a day's work. Larger projects — full-home interiors or complex ceiling repairs — may take 2–4 days depending on scope. Jon gives you an honest timeline upfront and communicates any changes immediately.",
              },
              {
                q: "Do you do exterior painting in Ontario's climate?",
                a: "Yes. Exterior painting is done with materials suited to Ontario winters — proper prep (power washing, scraping, priming) is included before colour is applied. Jon's team selects products appropriate for the climate and surface.",
              },
              {
                q: "How do I get a quote?",
                a: "Call Jon directly at 905-516-3348. Describe the project and he'll give you an initial sense of pricing on the call — or schedule a visit for larger jobs. Fair, transparent pricing with no surprises is something reviewers consistently mention.",
              },
              {
                q: "Are you available for commercial projects?",
                a: "Yes, Jon's team takes on commercial painting including offices and commercial interiors. They can work around business hours to minimize disruption. Call to discuss scheduling and project scope.",
              },
            ].map(({ q, a }) => (
              <FaqItem key={q} q={q} a={a} />
            ))}
          </div>
        </section>

        {/* SERVICE AREA */}
        <section
          style={{
            background: "oklch(92% 0.02 70)",
            paddingTop: "3.5rem",
            paddingBottom: "3.5rem",
          }}
          aria-label="Service area"
        >
          <div className="max-w-6xl mx-auto px-6">
            <AnimateIn className="mb-5 flex items-center gap-2">
              <span style={{ color: "oklch(40% 0.12 15)" }}>
                <IconMapPin />
              </span>
              <h2
                className="text-xl font-bold"
                style={{ fontFamily: "var(--font-playfair)", color: "oklch(18% 0.05 15)" }}
              >
                Serving Stoney Creek, Hamilton &amp; surrounding area
              </h2>
            </AnimateIn>
            <div className="flex flex-wrap gap-3">
              {["Stoney Creek", "Hamilton", "Ancaster", "Dundas", "Binbrook", "Grimsby", "Winona"].map(
                (city) => (
                  <span
                    key={city}
                    className="flex items-center gap-1.5 text-sm px-4 py-2 rounded-full"
                    style={{
                      background: "oklch(96% 0.015 70)",
                      color: "oklch(40% 0.12 15)",
                      border: "1px solid oklch(82% 0.04 15)",
                    }}
                  >
                    <IconMapPin />
                    {city}
                  </span>
                )
              )}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="py-28 px-6"
          style={{ background: "oklch(96% 0.015 70)" }}
          aria-label="Contact"
        >
          <div className="max-w-4xl mx-auto text-center">
            <AnimateIn>
              <h2
                className="text-4xl md:text-5xl font-bold mb-6"
                style={{ fontFamily: "var(--font-playfair)", color: "oklch(18% 0.05 15)" }}
              >
                Ready for a Five-Star Paint Job?
              </h2>
              <p
                className="text-lg mb-10 max-w-xl mx-auto"
                style={{ color: "oklch(44% 0.06 15)" }}
              >
                Call Jon directly. Get an honest quote, a clear timeline, and a team that communicates throughout the project.
              </p>
              <a
                href="tel:905-516-3348"
                className="inline-flex items-center gap-4 rounded-[2rem] px-10 py-6 font-bold text-3xl md:text-4xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group"
                style={{
                  background: "oklch(32% 0.10 15)",
                  color: "oklch(96% 0.015 70)",
                  fontFamily: "var(--font-playfair)",
                }}
                aria-label="Call Jon at 905-516-3348"
              >
                <span
                  className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{ background: "oklch(24% 0.09 15)" }}
                >
                  <IconPhone />
                </span>
                905-516-3348
              </a>
              <div
                className="mt-8 flex flex-wrap justify-center gap-6 text-sm"
                style={{ color: "oklch(55% 0.05 15)" }}
              >
                <span className="flex items-center gap-2">
                  <IconClock />
                  Available 7 days, flexible hours
                </span>
                <span className="flex items-center gap-2">
                  <IconMapPin />
                  Stoney Creek, Hamilton &amp; area
                </span>
                <a
                  href="https://facebook.com/jonspainting"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-colors duration-200"
                  style={{ color: "oklch(40% 0.12 15)" }}
                >
                  <IconFacebook />
                  Facebook: jonspainting
                </a>
              </div>
            </AnimateIn>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer
        style={{
          background: "oklch(32% 0.10 15)",
          borderTop: "1px solid oklch(40% 0.11 15)",
        }}
        aria-label="Footer"
      >
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span style={{ color: "oklch(68% 0.12 68)" }}>
              <IconBrush />
            </span>
            <span
              className="font-bold text-base"
              style={{ fontFamily: "var(--font-playfair)", color: "oklch(96% 0.015 70)" }}
            >
              Jonspainting
            </span>
          </div>
          <div className="text-center text-sm" style={{ color: "oklch(62% 0.05 15)" }}>
            <p>
              25 Shadyglen Dr, Stoney Creek, ON ·{" "}
              <a href="tel:905-516-3348" style={{ color: "oklch(68% 0.12 68)" }}>
                905-516-3348
              </a>
            </p>
            <p className="mt-1">5.0★ across 33 Google reviews</p>
          </div>
          <a
            href="https://facebook.com/jonspainting"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm transition-colors duration-200"
            style={{ color: "oklch(68% 0.12 68)" }}
          >
            <IconFacebook />
            facebook.com/jonspainting
          </a>
        </div>
      </footer>
    </>
  );
}
