import Link from "next/link";
import type { ReactNode } from "react";

export interface LegalSection {
  heading: string;
  body: ReactNode;
}

interface LegalPageProps {
  title: string;
  lastUpdated: string;
  intro: ReactNode;
  sections: LegalSection[];
}

export default function LegalPage({
  title,
  lastUpdated,
  intro,
  sections,
}: LegalPageProps) {
  return (
    <main className="flex-1 bg-[#FAF7F2] px-4 py-10 text-[#1C1917] sm:px-8 sm:py-14">
      <article className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="text-sm font-semibold text-[#9A3412] hover:underline"
        >
          ← Back to home
        </Link>

        <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#EA580C]">
          Mickleham Kebab &amp; Grill
        </p>
        <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">{title}</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated: {lastUpdated}</p>

        <div className="mt-8 rounded-2xl border border-[#EBE6DD] bg-white p-6 shadow-xs sm:p-8">
          <div className="text-sm leading-7 text-gray-700">{intro}</div>

          <div className="mt-8 space-y-8">
            {sections.map((section, index) => (
              <section key={section.heading}>
                <h2 className="text-lg font-bold text-[#1C1917]">
                  {index + 1}. {section.heading}
                </h2>
                <div className="mt-2 space-y-3 text-sm leading-7 text-gray-700">
                  {section.body}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-10 border-t border-[#EBE6DD] pt-6 text-sm leading-7 text-gray-700">
            <p className="font-bold text-[#1C1917]">Contact us</p>
            <p>Mickleham Kebab &amp; Grill</p>
            <p>2/9-33 Errol Bvd, Mickleham, VIC 3064</p>
            <a
              href="tel:0394539778"
              className="font-semibold text-[#C2410C] hover:underline"
            >
              (03) 9453 9778
            </a>
          </div>
        </div>
      </article>
    </main>
  );
}
