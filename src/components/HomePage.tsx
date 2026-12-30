import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { FORUM_IMAGE, SINDH_SECTOR_SHARES } from '../data/seedData';
import {
  AppView,
  MacroYearRecord,
  PolicyRecommendation,
  Publication,
  PublicationStatus,
  SindhFiscalRecord,
  ThinkTankEvent,
} from '../types/thinktank';
import { formatDateEditorial, formatDateShort } from '../utils/storage';
import EditorialImage from './EditorialImage';

interface HomePageProps {
  publications: Publication[];
  policies: PolicyRecommendation[];
  events: ThinkTankEvent[];
  macroSeries: MacroYearRecord[];
  srbSeries: SindhFiscalRecord[];
  onOpenPublication: (pub: Publication) => void;
  onNavigate: (view: AppView) => void;
  onSubscribe: (email: string) => boolean;
}

const VERTICALS: { num: string; title: string; desc: string; view: AppView }[] = [
  { num: '01', title: 'Research', desc: 'Empirical studies on growth, trade, taxation, and human capital.', view: 'research' },
  { num: '02', title: 'Analytics', desc: 'Interactive macro, fiscal, and census dashboards for decisions.', view: 'indicators' },
  { num: '03', title: 'Policy Advisory', desc: 'Actionable reform roadmaps with institutional accountability.', view: 'policy' },
  { num: '04', title: 'Learning Hub', desc: 'Executive workshops, policy forums, and applied briefings.', view: 'events' },
];

export default function HomePage({
  publications,
  policies,
  events,
  macroSeries,
  srbSeries,
  onOpenPublication,
  onNavigate,
  onSubscribe,
}: HomePageProps) {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState<string | null>(null);

  const livePubs = publications
    .filter((p) => p.status !== PublicationStatus.Draft)
    .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));

  const flagship = livePubs.find((p) => p.featured) || livePubs[0];
  const secondary = livePubs.filter((p) => p.id !== flagship?.id && p.coverImage).slice(0, 3);
  const upcomingEvents = events.filter((e) => e.isUpcoming).slice(0, 3);

  const latestMacro = macroSeries[macroSeries.length - 1];
  const latestSrb = srbSeries[srbSeries.length - 1];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes('@')) {
      setMsg('Please enter a valid email address.');
      return;
    }
    const ok = onSubscribe(cleaned);
    setMsg(ok ? 'Subscribed to the quarterly Sindh Economic Dispatch.' : 'Already subscribed.');
    setEmail('');
  };

  return (
    <div className="bg-white">
      {/* 1. BRIGHT, AIRY CERP-STYLE HERO */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-12 sm:pt-18 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-[0.8125rem] font-semibold text-[#0E5A52] mb-4">
            Pakistan &amp; Sindh Economic Research
          </p>
          <h1 className="font-serif text-[clamp(2.25rem,4.1vw,3.55rem)] leading-[1.08] font-semibold tracking-tight text-[#111C24]">
            Evidence-based policy for resilient growth.
          </h1>
          <p className="mt-5 text-[1.0625rem] leading-[1.7] text-[#37454F] max-w-xl">
            Sindh Economic Policy Research Institute strengthens public and private decision-making through
            independent economic research, live fiscal analytics, policy advisory, and executive
            learning across Pakistan with a focus on Sindh.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 px-6 py-3 text-[0.875rem] font-semibold text-white bg-[#0E5A52] hover:bg-[#09423C] transition-colors"
            >
              About the Institute
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('research')}
              className="inline-flex items-center gap-2 px-5 py-3 text-[0.875rem] font-semibold text-[#111C24] border border-[#C9CFC9] hover:bg-[#F5F6F4] transition-colors"
            >
              Explore Research
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col">
          {flagship && (
            <button
              type="button"
              onClick={() => onOpenPublication(flagship)}
              className="group relative flex-1 min-h-[300px] sm:min-h-[360px] lg:min-h-0 overflow-hidden bg-[#111C24] border border-[#E2E5E1] text-left"
            >
              <EditorialImage
                src={flagship.coverImage}
                alt={flagship.title}
                title={flagship.title}
                className="w-full h-full lg:h-full transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111C24]/90 via-[#111C24]/30 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-white">
                <p className="text-[0.75rem] font-medium text-[#8FE0D6] mb-2">
                  Featured {flagship.type} · {formatDateEditorial(flagship.publishedDate)}
                </p>
                <h2 className="font-serif text-[1.4rem] sm:text-[1.65rem] leading-snug font-semibold text-white">
                  {flagship.title}
                </h2>
              </div>
            </button>
          )}
        </div>
      </section>

      {/* 2. WHAT WE DO — 4 CORE VERTICALS */}
      <section className="bg-[#F5F6F4] border-t border-b border-[#E2E5E1]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DDE1DC]">
          {VERTICALS.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => onNavigate(item.view)}
              className="group text-left py-8 px-0 sm:px-6 first:sm:pl-0 last:sm:pr-0 hover:bg-white/60 transition-colors"
            >
              <p className="font-mono text-[0.75rem] text-[#0E5A52] font-semibold">{item.num}</p>
              <h2 className="mt-2 font-serif text-[1.25rem] font-semibold text-[#111C24] group-hover:text-[#0E5A52] flex items-center justify-between gap-2">
                <span>{item.title}</span>
                <ArrowRight className="w-4 h-4 opacity-60 group-hover:translate-x-0.5 transition-transform" />
              </h2>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-[#5F6E78]">{item.desc}</p>
            </button>
          ))}
        </div>
      </section>

      {/* 3. FEATURED RESEARCH */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#111C24]">
          <div>
            <p className="text-[0.8125rem] font-semibold text-[#0E5A52] mb-1.5">Publications</p>
            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.4rem)] font-semibold text-[#111C24]">
              Latest Research &amp; Policy Briefs
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('research')}
            className="inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-[#0E5A52] hover:text-[#111C24] whitespace-nowrap shrink-0"
          >
            View All Research
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {secondary.map((pub) => (
            <article key={pub.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => onOpenPublication(pub)}
                className="aspect-[4/3] w-full overflow-hidden bg-[#F5F6F4] border border-[#E2E5E1] block"
              >
                <EditorialImage
                  src={pub.coverImage}
                  alt={pub.title}
                  title={pub.title}
                  className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>
              <p className="mt-4 text-[0.78125rem] font-medium text-[#0E5A52]">
                {pub.type} · {pub.region}
              </p>
              <h3 className="mt-2 font-serif text-[1.275rem] leading-snug font-semibold text-[#111C24]">
                <button
                  type="button"
                  onClick={() => onOpenPublication(pub)}
                  className="text-left hover:text-[#0E5A52] transition-colors"
                >
                  {pub.title}
                </button>
              </h3>
              <p className="mt-2.5 text-[0.875rem] leading-relaxed text-[#37454F] line-clamp-3 flex-1">
                {pub.summary}
              </p>
              <p className="mt-4 pt-3 border-t border-[#E2E5E1] text-[0.78125rem] text-[#5F6E78] flex justify-between gap-2">
                <span className="truncate">{pub.author}</span>
                <span className="tabular-nums shrink-0">{formatDateEditorial(pub.publishedDate)}</span>
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 4. ECONOMIC ANALYTICS SNAPSHOT */}
      <section className="bg-[#F5F6F4] border-t border-b border-[#E2E5E1] py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <p className="text-[0.8125rem] font-semibold text-[#0E5A52] mb-2">Analytics</p>
            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.35rem)] leading-tight font-semibold text-[#111C24]">
              Pakistan &amp; Sindh Economic Pulse
            </h2>
            <p className="mt-3 text-[0.96875rem] leading-relaxed text-[#37454F]">
              Reconciled macroeconomic and provincial revenue indicators compiled from PBS, SBP,
              SRB, and World Bank updates.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="bg-white border border-[#E2E5E1] p-4">
                <p className="text-[0.75rem] text-[#5F6E78]">Real GDP ({latestMacro?.fy})</p>
                <p className="mt-1 font-mono text-[1.45rem] font-semibold text-[#111C24] tabular-nums">
                  {latestMacro ? `${latestMacro.gdpGrowth.toFixed(1)}%` : '—'}
                </p>
              </div>
              <div className="bg-white border border-[#E2E5E1] p-4">
                <p className="text-[0.75rem] text-[#5F6E78]">CPI Inflation ({latestMacro?.fy})</p>
                <p className="mt-1 font-mono text-[1.45rem] font-semibold text-[#A62626] tabular-nums">
                  {latestMacro ? `${latestMacro.cpiInflation.toFixed(1)}%` : '—'}
                </p>
              </div>
              <div className="bg-white border border-[#E2E5E1] p-4">
                <p className="text-[0.75rem] text-[#5F6E78]">SBP Policy Rate</p>
                <p className="mt-1 font-mono text-[1.45rem] font-semibold text-[#B86B11] tabular-nums">
                  {latestMacro ? `${latestMacro.policyRateEnd.toFixed(1)}%` : '—'}
                </p>
              </div>
              <div className="bg-white border border-[#E2E5E1] p-4">
                <p className="text-[0.75rem] text-[#5F6E78]">SRB Revenue ({latestSrb?.fy})</p>
                <p className="mt-1 font-mono text-[1.45rem] font-semibold text-[#0E5A52] tabular-nums">
                  {latestSrb ? `Rs ${latestSrb.srbCollectionPkrB.toFixed(1)}B` : '—'}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              {SINDH_SECTOR_SHARES.slice(0, 2).map((s) => (
                <div key={s.sector} className="flex items-center justify-between text-[0.84375rem] border-b border-[#DDE1DC] pb-2">
                  <span className="text-[#37454F]">Sindh Share — {s.sector}</span>
                  <span className="font-mono font-semibold text-[#0E5A52] tabular-nums">
                    {s.sindhNationalShareLow}%–{s.sindhNationalShareHigh}%
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('indicators')}
              className="mt-7 inline-flex items-center gap-2 px-5 py-2.5 text-[0.875rem] font-semibold text-white bg-[#0E5A52] hover:bg-[#09423C] transition-colors"
            >
              Open Full Analytics Dashboard
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E2E5E1] p-6 sm:p-8">
            <h3 className="font-serif text-[1.25rem] font-semibold text-[#111C24]">
              GDP Growth vs. CPI Inflation (FY19–FY26)
            </h3>
            <p className="text-[0.8125rem] text-[#5F6E78] mt-1 mb-5">
              Annual real GDP growth (%) and headline CPI inflation average (%)
            </p>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={macroSeries} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                  <CartesianGrid stroke="#E2E5E1" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="fy" tick={{ fill: '#5F6E78', fontSize: 11, fontFamily: 'IBM Plex Mono' }} axisLine={{ stroke: '#E2E5E1' }} tickLine={false} />
                  <YAxis tick={{ fill: '#5F6E78', fontSize: 11, fontFamily: 'IBM Plex Mono' }} axisLine={false} tickLine={false} unit="%" />
                  <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #C9CFC9', borderRadius: 0, fontSize: '12px' }} />
                  <ReferenceLine y={0} stroke="#111C24" strokeWidth={1} />
                  <Bar dataKey="gdpGrowth" name="Real GDP (%)" fill="#0E5A52" maxBarSize={36} />
                  <Line type="monotone" dataKey="cpiInflation" name="CPI Inflation (%)" stroke="#A62626" strokeWidth={2.5} dot={{ r: 3.5, fill: '#A62626' }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-3 pt-3 border-t border-[#E2E5E1] text-[0.75rem] text-[#5F6E78]">
              Sources: PBS, SBP, World Bank. FY25 provisional; FY26 estimates.
            </p>
          </div>
        </div>
      </section>

      {/* 5. POLICY ADVISORY & LEARNING HUB PREVIEW */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6">
          <div className="flex items-end justify-between pb-4 border-b border-[#111C24]">
            <div>
              <p className="text-[0.8125rem] font-semibold text-[#0E5A52] mb-1">Advisory</p>
              <h2 className="font-serif text-[1.65rem] font-semibold text-[#111C24]">
                Priority Reform Agenda
              </h2>
            </div>
            <button type="button" onClick={() => onNavigate('policy')} className="text-[0.84375rem] font-semibold text-[#0E5A52] hover:text-[#111C24]">
              All ({policies.length}) →
            </button>
          </div>

          <div className="divide-y divide-[#E2E5E1]">
            {policies.slice(0, 3).map((pol) => (
              <button
                key={pol.id}
                type="button"
                onClick={() => onNavigate('policy')}
                className="py-5 text-left block w-full group"
              >
                <p className="text-[0.75rem] font-medium text-[#5F6E78]">
                  <span className="font-mono text-[#0E5A52]">{pol.code}</span> · {pol.horizon} · {pol.status}
                </p>
                <h3 className="mt-1.5 font-serif text-[1.2rem] font-semibold text-[#111C24] group-hover:text-[#0E5A52] transition-colors">
                  {pol.title}
                </h3>
                <p className="mt-1.5 text-[0.84375rem] text-[#5F6E78]">{pol.leadAgency}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="flex items-end justify-between pb-4 border-b border-[#111C24]">
            <div>
              <p className="text-[0.8125rem] font-semibold text-[#0E5A52] mb-1">Learning Hub</p>
              <h2 className="font-serif text-[1.65rem] font-semibold text-[#111C24]">
                Upcoming Forums &amp; Workshops
              </h2>
            </div>
            <button type="button" onClick={() => onNavigate('events')} className="text-[0.84375rem] font-semibold text-[#0E5A52] hover:text-[#111C24]">
              Register →
            </button>
          </div>

          <div className="mt-5 aspect-[16/8] w-full overflow-hidden border border-[#E2E5E1] bg-[#F5F6F4] mb-4">
            <EditorialImage src={FORUM_IMAGE} alt="SEPRI policy forum panel" className="w-full h-full" />
          </div>

          <div className="divide-y divide-[#E2E5E1]">
            {upcomingEvents.slice(0, 2).map((evt) => {
              const dt = formatDateShort(evt.date);
              return (
                <button
                  key={evt.id}
                  type="button"
                  onClick={() => onNavigate('events')}
                  className="py-4 text-left flex gap-5 w-full group"
                >
                  <div className="w-12 shrink-0">
                    <p className="font-mono text-[0.72rem] font-semibold text-[#0E5A52] uppercase">{dt.month}</p>
                    <p className="font-serif text-[1.5rem] leading-none font-semibold text-[#111C24] tabular-nums">{dt.day}</p>
                  </div>
                  <div>
                    <p className="text-[0.75rem] text-[#5F6E78]">{evt.format} · {evt.location}</p>
                    <h3 className="mt-0.5 font-serif text-[1.1rem] font-semibold text-[#111C24] group-hover:text-[#0E5A52]">
                      {evt.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. NEWSLETTER */}
      <section className="bg-[#0E5A52] text-white py-14 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-serif text-[1.7rem] sm:text-[2rem] font-semibold text-white">
              Stay informed with our quarterly economic dispatch
            </h2>
            <p className="mt-2 text-[0.9375rem] text-white/80">
              Concise briefs on Pakistan’s economy, Sindh fiscal trends, and Learning Hub invitations.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="w-full lg:w-auto flex flex-col sm:flex-row gap-3 lg:min-w-[430px]">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@institution.org"
              aria-label="Email address"
              className="flex-1 px-4 py-3 text-[0.9rem] bg-white text-[#111C24] placeholder:text-[#788592]"
            />
            <button
              type="submit"
              className="px-6 py-3 text-[0.875rem] font-semibold text-[#0E5A52] bg-white hover:bg-[#F5F6F4] transition-colors whitespace-nowrap shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
        {msg && (
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 mt-4">
            <p className="inline-flex items-center gap-2 text-[0.875rem] text-white">
              <CheckCircle2 className="w-4 h-4" />
              {msg}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
