import { RESEARCH_PILLARS, SCHOLARS } from '../data/seedData';

export default function AboutView() {
  return (
    <div>
      <section className="bg-[#0B1F33] text-white py-12 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <p className="text-[0.8125rem] font-medium text-[#7AD5CD] mb-2">
            About the Institute
          </p>
          <h1 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-tight text-white max-w-3xl">
            Independent economic research rooted in Pakistan’s coastal growth engine.
          </h1>
          <p className="mt-4 text-[1.03125rem] leading-relaxed text-white/75 max-w-2xl">
            Sindh Economic Policy Institute is a non-partisan think tank dedicated to rigorous
            empirical analysis, practical fiscal reform, and open policy dialogue connecting Karachi,
            interior Sindh, and national economic decision-making.
          </p>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-16 space-y-16">
        {/* Core Mandate + Data Rigor */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <section className="lg:col-span-6">
            <h2 className="font-serif text-[1.65rem] font-semibold text-[#0B1F33] pb-3 border-b border-[#0B1F33]">
              Research Programs
            </h2>
            <div className="divide-y divide-[#E0DDD5] mt-2">
              {RESEARCH_PILLARS.map((p, idx) => (
                <div key={p.id} className="py-5">
                  <p className="font-mono text-[0.75rem] text-[#0D736B]">0{idx + 1}</p>
                  <h3 className="font-serif text-[1.2rem] font-semibold text-[#0B1F33] mt-1">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-[0.9rem] leading-relaxed text-[#334354]">{p.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-6">
            <h2 className="font-serif text-[1.65rem] font-semibold text-[#0B1F33] pb-3 border-b border-[#0B1F33]">
              Research Standards &amp; Independence
            </h2>
            <div className="mt-6 space-y-5 text-[0.95rem] leading-[1.75] text-[#334354]">
              <p>
                All Institute research is conducted free of partisan affiliation. Findings are
                reviewed internally for methodological rigor, transparent assumption disclosure,
                and institutional implementability.
              </p>
              <p>
                Every statistic published on this platform follows Pakistan’s July 1 – June 30
                fiscal year convention and explicitly marks whether national accounts figures are{' '}
                <strong className="text-[#0B1F33]">Revised</strong>,{' '}
                <strong className="text-[#0B1F33]">Provisional</strong>, or{' '}
                <strong className="text-[#0B1F33]">Estimate</strong>.
              </p>
              <div className="p-6 bg-white border border-[#E0DDD5] mt-6">
                <p className="text-[0.8125rem] font-semibold text-[#0B1F33] mb-2">
                  Primary Institutional Data Sources
                </p>
                <p className="text-[0.875rem] leading-relaxed text-[#5A6775]">
                  Pakistan Bureau of Statistics (PBS) · State Bank of Pakistan (SBP) · Ministry of
                  Finance (Pakistan Economic Survey) · Sindh Revenue Board (SRB) · Government of
                  Sindh Finance Department · World Bank Pakistan Development Updates.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Scholars Directory */}
        <section className="pt-12 border-t border-[#E0DDD5]">
          <h2 className="font-serif text-[1.85rem] font-semibold text-[#0B1F33] mb-2">
            Scholars &amp; Fellows
          </h2>
          <p className="text-[0.9375rem] text-[#5A6775] mb-8">
            Economists and policy specialists leading the Institute’s core research programs.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SCHOLARS.map((sch) => (
              <div key={sch.id} className="bg-white border border-[#E0DDD5] p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-[#0B1F33] text-white flex items-center justify-center font-serif text-[1.1rem] font-semibold shrink-0">
                    {sch.initials}
                  </div>
                  <div>
                    <h3 className="font-serif text-[1.15rem] font-semibold text-[#0B1F33]">
                      {sch.name}
                    </h3>
                    <p className="text-[0.78125rem] text-[#0D736B] font-medium">{sch.role}</p>
                  </div>
                </div>
                <p className="text-[0.8125rem] font-medium text-[#5A6775] mb-2">{sch.program}</p>
                <p className="text-[0.875rem] leading-relaxed text-[#334354]">{sch.bio}</p>
                <p className="mt-4 pt-3 border-t border-[#E0DDD5] text-[0.75rem] text-[#5A6775]">
                  {sch.focusAreas.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
