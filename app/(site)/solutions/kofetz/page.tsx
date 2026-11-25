import type { Metadata } from "next";
import { kofetz } from "@/content/kofetz";
import Button from "@/components/ui/Button";
import GlassCard from "@/components/ui/GlassCard";
import RevealText from "@/components/ui/RevealText";
import SectionKicker from "@/components/ui/SectionKicker";
import KofetzLogo, { KofetzMark } from "@/components/kofetz/KofetzLogo";

export const metadata: Metadata = {
  title: "קופץ · הודעה מוכנה בזמן השיחה | DotCome",
  description: kofetz.short,
  alternates: { canonical: "/solutions/kofetz" },
  openGraph: {
    title: "קופץ · הודעה מוכנה בזמן השיחה",
    description: kofetz.short,
    images: ["/kofetz/poster.jpg"],
    locale: "he_IL",
    type: "website",
  },
};

export default function KofetzPage() {
  return (
    <>
      <section className="relative overflow-clip pb-16 pt-32 md:pb-28 md:pt-44">
        <div aria-hidden className="aurora opacity-40" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-6 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <SectionKicker>{kofetz.kicker}</SectionKicker>
            <KofetzLogo className="flex text-7xl md:text-8xl" />
            <h1 className="mt-8 font-display text-4xl font-black leading-[1.05] md:text-6xl">
              {kofetz.title} <span className="gradient-text">{kofetz.titleHighlight}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">{kofetz.subtitle}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href={kofetz.demoHref}>{kofetz.ctaPrimary}</Button>
              <Button href="#how" variant="ghost">
                {kofetz.ctaSecondary}
              </Button>
            </div>
          </div>

          <div className="glow-ring overflow-hidden rounded-2xl md:rounded-3xl">
            <video
              className="block aspect-video w-full bg-ink-950"
              src="/kofetz/promo.mp4"
              poster="/kofetz/poster.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="הדגמה של קופץ בזמן שיחת טלפון"
            />
          </div>
        </div>
      </section>

      <section id="how" className="relative scroll-mt-24 py-16 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-6">
          <SectionKicker>{kofetz.how.kicker}</SectionKicker>
          <RevealText as="h2" className="max-w-3xl font-display text-3xl font-black leading-[1.05] md:text-5xl">
            {kofetz.how.title}
          </RevealText>
          <ol className="mt-12 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-0">
            {kofetz.how.steps.map((step) => (
              <li key={step.num} className="border-t border-white/10 pt-6 md:border-r md:border-t-0 md:px-8 md:pt-0 md:first:border-r-0 md:first:pr-0">
                <span className="font-display text-6xl font-black text-white/10 md:text-7xl">{step.num}</span>
                <h3 className="mt-4 font-display text-2xl font-bold md:text-3xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative py-16 md:py-28">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.22),transparent_60%)]"
        />
        <div className="mx-auto max-w-7xl px-5 md:px-6">
          <SectionKicker>{kofetz.features.kicker}</SectionKicker>
          <RevealText as="h2" className="max-w-3xl font-display text-3xl font-black leading-[1.05] md:text-5xl">
            {kofetz.features.title}
          </RevealText>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-16 md:gap-6 lg:grid-cols-3">
            {kofetz.features.items.map((item) => (
              <GlassCard key={item.title} className="h-full !p-6 md:!p-7">
                <KofetzMark className="h-6 w-6" />
                <h3 className="mt-5 font-display text-xl font-bold md:text-2xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">{item.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-6">
          <div className="grid gap-10 rounded-3xl border border-white/10 bg-white/[0.03] p-7 md:grid-cols-[1.2fr_1fr] md:gap-16 md:p-14">
            <div>
              <h2 className="font-display text-3xl font-black leading-[1.05] md:text-5xl">{kofetz.privacy.title}</h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">{kofetz.privacy.body}</p>
            </div>
            <dl className="divide-y divide-white/10 self-center">
              {kofetz.specs.map((spec) => (
                <div key={spec.label} className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-sm text-muted">{spec.label}</dt>
                  <dd className="text-left text-base font-medium md:text-lg">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-5 md:px-6">
          <SectionKicker>שאלות נפוצות</SectionKicker>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {kofetz.faq.map((item) => (
              <details key={item.q} className="group py-5 md:py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-bold md:text-2xl [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span aria-hidden className="text-2xl font-normal text-neon-cyan transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted md:text-base">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 pt-10 md:pb-36">
        <div className="mx-auto max-w-4xl px-5 text-center md:px-6">
          <h2 className="font-display text-3xl font-black leading-[1.05] md:text-6xl">{kofetz.closing.title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-base text-muted md:text-lg">{kofetz.closing.subtitle}</p>
          <div className="mt-9 flex justify-center">
            <Button href={kofetz.demoHref}>{kofetz.ctaPrimary}</Button>
          </div>
        </div>
      </section>
    </>
  );
}
