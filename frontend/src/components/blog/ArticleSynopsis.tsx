import type { ReactNode } from "react";

export default function ArticleSynopsis({ children }: { children: ReactNode }) {
  return (
    <section id="sinopsis" className="max-w-[72ch] scroll-mt-32 space-y-4 rounded-2xl border border-white/10 bg-[#17100D] p-4 text-base leading-relaxed text-[#D5CBC3] sm:p-6 sm:text-lg [&_strong]:text-[#F7F1EB]">
      <h2 className="font-geom text-2xl font-bold leading-tight text-[#F7F1EB] sm:text-[28px]">Sinopsis</h2>
      {children}
    </section>
  );
}
