import { ArrowRight } from 'lucide-react';
import { FORUM_IMAGE, SCHOLARS } from '../data/seedData';
import { AppView } from '../types/thinktank';
import EditorialImage from './EditorialImage';

interface AboutViewProps {
  onNavigate: (view: AppView) => void;
}

const CORE_VERTICALS: {
  num: string;
  title: string;
  desc: string;
  target: AppView;
  actionLabel: string;
}[] = [
  {
    num: '01',
    title: 'Research',
    desc: 'Generating rigorous, independent empirical evidence on macroeconomics, taxation, trade, climate, and human capital relevant to Pakistan and Sindh.',
    target: 'research',
    actionLabel: 'Explore Research',
  },
  {
    num: '02',
    title: 'Field & Census Data',
    desc: 'Reconciling national accounts, 2023 Census demographics, household living-standards surveys, and provincial fiscal datasets with full transparency.',
    target: 'indicators',
    actionLabel: 'View Datasets',
  },
  {
    num: '03',
    title: 'Analytics & Labs',
    desc: 'Transforming complex public data into interactive macroeconomic dashboards and decision-support tools for policymakers and industry.',
    target: 'indicators',
    actionLabel: 'Open Analytics',
  },
  {
    num: '04',
    title: 'Policy Advisory',
    desc: 'Bridging research and action through institutional diagnostics, practical reform roadmaps, and implementation support for provincial and federal agencies.',
    target: 'policy',
    actionLabel: 'Policy Advisory',
  },
  {
    num: '05',
    title: 'Learning Hub',
    desc: 'Equipping emerging economists, civil servants, and corporate leaders with quantitative policy skills through executive workshops and public forums.',
    target: 'events',
    actionLabel: 'View Programs',
  },
  {
    num: '06',
    title: 'Strategic Communications',
    desc: 'Translating technical working papers into crisp executive policy briefs, data notes, and accessible commentary that informs public debate.',
    target: 'research',
    actionLabel: 'Read Briefs',
  },
];

const THEMES = [
  'Macroeconomics & Monetary Policy',
  'Taxation & Public Finance',
  'Trade & Maritime Logistics',
  'Agriculture & Irrigation',
  'Energy & Climate Resilience',
  'Digital Economy & Fintech',
  'Education & Literacy Equity',
  'Urban Mobility & Labor Markets',
];

const VALUES = [
  {
    title: 'Empirical Rigor',
    desc: 'Every recommendation is anchored in verifiable public data, transparent assumptions, and explicit reporting-lag notes.',
  },
  {
    title: 'Independence',
    desc: 'We operate free of partisan affiliation, prioritizing long-term economic productivity and institutional integrity.',
  },
  {
    title: 'Actionable Relevance',
    desc: 'Research is paired with concrete institutional ownership, implementation horizons, and measurable outcomes.',
  },
  {
    title: 'Regional Inclusion',
    desc: 'Bridging the economic realities of metropolitan Karachi with rural and agricultural districts across interior Sindh.',
  },
];

const DATA_INSTITUTIONS = [
  'Pakistan Bureau of Statistics',
  'State Bank of Pakistan',
  'Sindh Revenue Board',
  'Ministry of Finance',
  'Sindh Finance Department',
  'World Bank Group',
];

export default function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div className="bg-white">
      {/* 1. AIRY INSTITUTIONAL HERO (CERP About Us style) */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <p className="text-[0.8125rem] font-semibold text-[#0E5A52] mb-4">
            About Us
          </p>
          <h1 className="font-serif text-[clamp(2.25rem,4vw,3.45rem)] leading-[1.09] font-semibold tracking-tight text-[#111C24]">
            Deepening the culture of evidence across Pakistan and Sindh.
          </h1>
          <p className="mt-6 text-[1.0625rem] leading-[1.72] text-[#37454F] max-w-xl">
            Sindh Economic Policy Research Institute (SEPRI) is an independent, impact-driven economic
            research and policy institution. We combine quantitative research, data analytics,
            advisory roadmaps, and executive learning to improve decision-making across public and
            private sectors.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('research')}
              className="inline-flex items-center gap-2 px-6 py-3 text-[0.875rem] font-semibold text-white bg-[#0E5A52] hover:bg-[#09423C] transition-colors"
            >
              Explore Our Research
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('policy')}
              className="inline-flex items-center gap-2 px-5 py-3 text-[0.875rem] font-semibold text-[#111C24] border border-[#C9CFC9] hover:bg-[#F5F6F4] transition-colors"
            >
              View Policy Advisory
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[16/11] w-full overflow-hidden bg-[#F5F6F4] border border-[#E2E5E1]">
            <EditorialImage
              src={FORUM_IMAGE}
              alt="Economists and policy leaders at Sindh Economic Policy Research Institute forum"
              className="w-full h-full"
            />
          </div>
          <p className="mt-2.5 text-[0.8125rem] font-serif italic text-[#5F6E78]">
            Annual Sindh Economic Policy Symposium convening researchers, public officials, and industry leaders.
          </p>
        </div>
      </section>

      {/* 2. MISSION STATEMENT BAND */}
      <section className="bg-[#0E5A52] text-white py-16 sm:py-20">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-8 text-center">
          <p className="text-[0.8125rem] font-medium text-white/75 mb-4">Our Mission</p>
          <blockquote className="font-serif text-[clamp(1.6rem,3vw,2.35rem)] leading-[1.32] font-medium text-white">
            “To deepen the culture of evidence across public and private sectors, drive actionable
            economic reform, and strengthen inclusive growth across Pakistan and Sindh.”
          </blockquote>
        </div>
      </section>

      {/* 3. INSTITUTIONAL PROFILE METRICS */}
      <section className="bg-[#F5F6F4] border-b border-[#E2E5E1]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#DDE1DC]">
          <div className="py-9 sm:py-10 px-4 sm:px-6 text-center">
            <p className="font-serif text-[2.4rem] leading-none font-semibold text-[#0E5A52] tabular-nums">6</p>
            <p className="mt-2 text-[0.84375rem] font-medium text-[#37454F]">Integrated Functional Verticals</p>
          </div>
          <div className="py-9 sm:py-10 px-4 sm:px-6 text-center border-l border-[#DDE1DC] lg:border-l-0">
            <p className="font-serif text-[2.4rem] leading-none font-semibold text-[#0E5A52] tabular-nums">8</p>
            <p className="mt-2 text-[0.84375rem] font-medium text-[#37454F]">Core Thematic Research Areas</p>
          </div>
          <div className="py-9 sm:py-10 px-4 sm:px-6 text-center">
            <p className="font-serif text-[2.4rem] leading-none font-semibold text-[#0E5A52] tabular-nums">55.7M</p>
            <p className="mt-2 text-[0.84375rem] font-medium text-[#37454F]">Sindh Residents Benchmarked</p>
          </div>
          <div className="py-9 sm:py-10 px-4 sm:px-6 text-center border-l border-[#DDE1DC] lg:border-l-0">
            <p className="font-serif text-[2.4rem] leading-none font-semibold text-[#0E5A52] tabular-nums">FY19–26</p>
            <p className="mt-2 text-[0.84375rem] font-medium text-[#37454F]">Reconciled Macro Data Coverage</p>
          </div>
        </div>
      </section>

      {/* 4. WHAT WE DO — 6 OPERATIONAL VERTICALS */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-18 sm:py-22">
        <div className="max-w-2xl mb-12">
          <p className="text-[0.8125rem] font-semibold text-[#0E5A52] mb-2">What We Do</p>
          <h2 className="font-serif text-[clamp(1.85rem,3vw,2.5rem)] leading-tight font-semibold text-[#111C24]">
            Six functional pillars turning data into policy impact.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {CORE_VERTICALS.map((v) => (
            <div key={v.num} className="pt-6 border-t border-[#111C24] flex flex-col justify-between">
              <div>
                <p className="font-mono text-[0.75rem] text-[#0E5A52] font-semibold">{v.num}</p>
                <h3 className="mt-2 font-serif text-[1.35rem] font-semibold text-[#111C24]">
                  {v.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-[1.7] text-[#37454F]">
                  {v.desc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(v.target)}
                className="mt-5 inline-flex items-center gap-1.5 text-[0.84375rem] font-semibold text-[#0E5A52] hover:text-[#111C24] transition-colors w-fit"
              >
                {v.actionLabel}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CORE THEMES & VALUES */}
      <section className="bg-[#F5F6F4] border-t border-b border-[#E2E5E1] py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="text-[0.8125rem] font-semibold text-[#0E5A52] mb-2">Research Themes</p>
            <h2 className="font-serif text-[1.95rem] leading-tight font-semibold text-[#111C24]">
              Priority areas across Pakistan’s economy.
            </h2>
            <ul className="mt-6 divide-y divide-[#D7DBD6] border-t border-b border-[#D7DBD6]">
              {THEMES.map((t) => (
                <li key={t} className="py-3 text-[0.9375rem] font-medium text-[#111C24] flex items-center justify-between">
                  <span>{t}</span>
                  <span className="text-[#0E5A52] text-[0.8rem]">→</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[0.8125rem] font-semibold text-[#0E5A52] mb-2">Guiding Values</p>
            <h2 className="font-serif text-[1.95rem] leading-tight font-semibold text-[#111C24]">
              Standards that anchor our work.
            </h2>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {VALUES.map((val) => (
                <div key={val.title} className="bg-white border border-[#E2E5E1] p-6">
                  <h3 className="font-serif text-[1.2rem] font-semibold text-[#111C24]">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-[0.9rem] leading-relaxed text-[#37454F]">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. LEADERSHIP & FELLOWS */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-18 sm:py-22">
        <div className="max-w-2xl mb-12">
          <p className="text-[0.8125rem] font-semibold text-[#0E5A52] mb-2">People</p>
          <h2 className="font-serif text-[clamp(1.85rem,3vw,2.5rem)] leading-tight font-semibold text-[#111C24]">
            Leadership &amp; Research Fellows
          </h2>
          <p className="mt-2.5 text-[0.96875rem] text-[#5F6E78]">
            Economists, public finance specialists, and policy advisors guiding SEPRI’s research
            agenda and advisory engagements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SCHOLARS.map((sch) => (
            <div key={sch.id} className="border-t border-[#E2E5E1] pt-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 bg-[#EEF5F4] text-[#0E5A52] border border-[#CDE1DE] flex items-center justify-center font-serif text-[1.15rem] font-semibold shrink-0">
                  {sch.initials}
                </div>
                <div>
                  <h3 className="font-serif text-[1.2rem] font-semibold text-[#111C24]">
                    {sch.name}
                  </h3>
                  <p className="text-[0.8125rem] text-[#0E5A52] font-medium">{sch.role}</p>
                </div>
              </div>
              <p className="text-[0.8125rem] font-semibold text-[#5F6E78] mb-2">{sch.program}</p>
              <p className="text-[0.9rem] leading-relaxed text-[#37454F]">{sch.bio}</p>
              <p className="mt-4 text-[0.78125rem] text-[#5F6E78]">
                {sch.focusAreas.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. DATA & INSTITUTIONAL ECOSYSTEM */}
      <section className="bg-[#F5F6F4] border-t border-[#E2E5E1] py-14 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <p className="text-center text-[0.8125rem] font-semibold text-[#5F6E78] mb-8">
            Public Data &amp; Institutional Reference Sources
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
            {DATA_INSTITUTIONS.map((inst) => (
              <div
                key={inst}
                className="text-center font-serif text-[0.9375rem] font-medium text-[#37454F] py-3 border border-[#E2E5E1] bg-white px-3"
              >
                {inst}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
