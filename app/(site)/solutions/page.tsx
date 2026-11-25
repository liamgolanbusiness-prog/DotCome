import type { Metadata } from "next";
import { kofetz } from "@/content/kofetz";
import SectionKicker from "@/components/ui/SectionKicker";
import KofetzLogo from "@/components/kofetz/KofetzLogo";

export const metadata: Metadata = {
  title: "הפתרונות שלנו · DotCome",
  description: "מוצרים שבנינו בסטודיו כדי לחסוך לעסקים זמן, ולסגור יותר שיחות.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <section className="relative pb-24 pt-32 md:pb-36 md:pt-44">
      <div className="mx-auto max-w-7xl px-5 md:px-6">
        <SectionKicker>הפתרונות שלנו</SectionKicker>
        <h1 className="max-w-4xl font-display text-4xl font-black leading-[1.05] md:text-7xl">
          כלים קטנים שעושים <span className="gradient-text">עבודה גדולה.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          לצד אתרים ומותגים, אנחנו בונים מוצרים שפותרים בעיה אחת, עד הסוף.
        </p>

        <a
          href="/solutions/kofetz"
          className="group mt-12 grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-colors duration-500 hover:border-white/30 md:mt-20 md:grid-cols-[1fr_1.1fr]"
        >
          <div className="flex flex-col justify-between gap-10 p-7 md:p-12">
            <div>
              <KofetzLogo className="text-6xl md:text-7xl" />
              <p className="mt-6 max-w-md text-base leading-relaxed text-fg/85 md:text-xl">{kofetz.short}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {kofetz.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs text-fg/80">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
            <span className="inline-flex items-center gap-3 text-base font-medium text-neon-cyan">
              לעמוד המוצר
              <span aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1.5">
                ←
              </span>
            </span>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/kofetz/poster.jpg"
            alt="קופץ"
            width={1920}
            height={1080}
            loading="lazy"
            className="h-full w-full object-cover opacity-90 transition-opacity duration-500 group-hover:opacity-100"
          />
        </a>
      </div>
    </section>
  );
}
