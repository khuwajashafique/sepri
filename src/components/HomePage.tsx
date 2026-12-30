import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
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
import { FORUM_IMAGE, RESEARCH_PILLARS, SINDH_SECTOR_SHARES } from '../data/seedData';
import {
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
  onExploreTopic: (topicId: string) => void;
  onGoToResearch: () => void;
  onGoToIndicators: () => void;
  onGoToPolicy: () => void;
  onGoToEvents: () => void;
  onSubscribe: (email: string) => boolean;
}

export default function HomePage({
  publications,
  policies,
  events,
  macroSeries,
  srbSeries,
  onOpenPublication,
  onExploreTopic,
  onGoToResearch,
  onGoToIndicators,
  onGoToPolicy,
  onGoToEvents,
  onSubscribe,
}: HomePageProps) {
  const [email, setEmail] = useState('');
  const [subscribedMsg, setSubscribedMsg] = useState<string | null>(null);

  const livePubs = publications
    .filter((p) => p.status !== PublicationStatus.Draft)
    .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));

  const flagship = livePubs.find((p) => p.featured) || livePubs[0];
  const secondaryLead = livePubs.find((p) => p.id !== flagship?.id && p.coverImage);
  const sideDispatches = livePubs
    .filter((p) => p.id !== flagship?.id && p.id !== secondaryLead?.id)
    .slice(0, 3);

  const upcomingEvents = events.filter((e) => e.isUpcoming).slice(0, 3);
  const latestMacro = macroSeries[macroSeries.length - 1];
  const prevMacro = macroSeries[macroSeries.length - 2];
  const latestSrb = srbSeries[srbSeries.length - 1];

  const handleSubscribeSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes('@')) {
      setSubscribedMsg('Please enter a valid institutional or personal email address.');
      return;
    }
    const added = onSubscribe(cleaned);
    setSubscribedMsg(
      added
        ? 'Thank you. You are subscribed to the quarterly Sindh Economic Dispatch.'
        : 'This email is already subscribed to our quarterly briefing.'
    );
    setEmail('');
  };

  return (
    <div>
      {/* 1. FULL-BLEED MARITIME NAVY FLAGSHIP HERO */}
      <section className="relative bg-[#0B1F33] text-white overflow-hidden">
        <div className="absolute inset-0">
          <EditorialImage
            src={flagship?.coverImage}
            alt="Karachi coastal skyline and port terminal"
            title="Sindh Economic Policy Institute"
            className="w-full h-full opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F33]/95 via-[#0B1F33]/82 to-[#0B1F33]/65" />
        </div>

        <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8 py-16 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <p className="text-[0.8125rem] font-medium text-[#7AD5CD] mb-4">
              {flagship ? `${flagship.type} · ${flagship.region} · ${formatDateEditorial(flagship.publishedDate)}` : 'Pakistan & Sindh Growth Policy'}
            </p>
            <h1 className="font-serif text-[clamp(2.25rem,4.3vw,3.65rem)] leading-[1.07] font-semibold tracking-tight text-white max-w-3xl">
              {flagship?.title || 'Evidence-based economic policy for Pakistan and Sindh.'}
            </h1>
            <p className="mt-5 text-[1.0625rem] leading-[1.68] text-white/80 max-w-2xl">
              {flagship?.subtitle ||
                'Independent analysis on fiscal federalism, maritime export competitiveness, energy transition, and regional human capital.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              {flagship && (
                <button
                  type="button"
                  onClick={() => onOpenPublication(flagship)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-[0.875rem] font-semibold text-[#0B1F33] bg-white hover:bg-[#EFEDE7] transition-colors whitespace-nowrap shrink-0"
                >
                  Read Flagship Report
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onGoToPolicy}
                className="inline-flex items-center gap-2 px-5 py-3 text-[0.875rem] font-medium text-white border border-white/35 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
              >
                Explore Policy Agenda
              </button>
            </div>
          </div>

          {/* Right-hand Key Indicators Dispatch */}
          <div className="lg:col-span-4 bg-[#0B1F33]/80 backdrop-blur-sm border border-white/18 p-6 sm:p-7">
            <div className="flex items-center justify-between pb-4 border-b border-white/15">
              <p className="text-[0.8125rem] font-semibold text-white">
                Key Economic Indicators
              </p>
              <button
                type="button"
                onClick={onGoToIndicators}
                className="text-[0.75rem] text-[#7AD5CD] hover:text-white inline-flex items-center gap-1 whitespace-nowrap"
              >
                Full Dashboard
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <dl className="divide-y divide-white/12 mt-1">
              <div className="py-4 flex items-baseline justify-between gap-4">
                <div>
                  <dt className="text-[0.8125rem] text-white/75">Pakistan Real GDP ({latestMacro?.fy})</dt>
                  <dd className="text-[0.7rem] text-white/50 mt-0.5">
                    {latestMacro && prevMacro
                      ? `${latestMacro.gdpGrowth - prevMacro.gdpGrowth >= 0 ? '+' : ''}${(latestMacro.gdpGrowth - prevMacro.gdpGrowth).toFixed(1)} pp vs ${prevMacro.fy}`
                      : 'PBS / World Bank'}
                  </dd>
                </div>
                <span className="font-mono text-[1.55rem] font-semibold text-white tabular-nums">
                  {latestMacro ? `${latestMacro.gdpGrowth.toFixed(1)}%` : '—'}
                </span>
              </div>

              <div className="py-4 flex items-baseline justify-between gap-4">
                <div>
                  <dt className="text-[0.8125rem] text-white/75">Annual CPI Inflation</dt>
                  <dd className="text-[0.7rem] text-white/50 mt-0.5">Headline average ({latestMacro?.dataStatus})</dd>
                </div>
                <span className="font-mono text-[1.55rem] font-semibold text-white tabular-nums">
                  {latestMacro ? `${latestMacro.cpiInflation.toFixed(1)}%` : '—'}
                </span>
              </div>

              <div className="py-4 flex items-baseline justify-between gap-4">
                <div>
                  <dt className="text-[0.8125rem] text-white/75">SBP Policy Rate</dt>
                  <dd className="text-[0.7rem] text-white/50 mt-0.5">Dec 2026 monetary stance</dd>
                </div>
                <span className="font-mono text-[1.55rem] font-semibold text-[#F0B465] tabular-nums">
                  {latestMacro ? `${latestMacro.policyRateEnd.toFixed(1)}%` : '—'}
                </span>
              </div>

              <div className="py-4 flex items-baseline justify-between gap-4">
                <div>
                  <dt className="text-[0.8125rem] text-white/75">SRB Tax Collection ({latestSrb?.fy})</dt>
                  <dd className="text-[0.7rem] text-white/50 mt-0.5">
                    {latestSrb?.yoyGrowthPct !== null && latestSrb?.yoyGrowthPct !== undefined
                      ? `+${latestSrb.yoyGrowthPct.toFixed(1)}% YoY · Sindh Revenue Board`
                      : 'Sindh Revenue Board'}
                  </dd>
                </div>
                <span className="font-mono text-[1.55rem] font-semibold text-[#7AD5CD] tabular-nums">
                  {latestSrb ? `Rs ${latestSrb.srbCollectionPkrB.toFixed(1)}B` : '—'}
                </span>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 2. RESEARCH PROGRAMS STRIP */}
      <section className="bg-white border-b border-[#E0DDD5]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E0DDD5]">
          {RESEARCH_PILLARS.map((pillar, idx) => (
            <button
              key={pillar.id}
              type="button"
              onClick={() => onExploreTopic(pillar.id)}
              className="group text-left py-7 px-0 sm:px-6 first:sm:pl-0 last:sm:pr-0 hover:bg-[#F7F6F2]/70 transition-colors"
            >
              <p className="font-mono text-[0.75rem] text-[#0D736B] mb-2">0{idx + 1}</p>
              <h2 className="font-serif text-[1.125rem] font-semibold text-[#0B1F33] group-hover:text-[#0D736B] transition-colors flex items-center justify-between gap-2">
                <span>{pillar.title}</span>
                <ArrowRight className="w-4 h-4 shrink-0 opacity-60 group-hover:translate-x-0.5 transition-transform" />
              </h2>
              <p className="mt-2 text-[0.84375rem] leading-relaxed text-[#5A6775]">
                {pillar.desc}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* 3. LATEST ANALYSIS & BRIEFINGS (Asymmetric Brookings Layout) */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#0B1F33]">
          <div>
            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.35rem)] font-semibold text-[#0B1F33] leading-tight">
              Latest Research &amp; Briefings
            </h2>
            <p className="mt-1.5 text-[0.9375rem] text-[#5A6775]">
              Independent policy reports, working papers, and quantitative notes on emerging trends.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToResearch}
            className="inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-[#0B1F33] hover:text-[#0D736B] whitespace-nowrap shrink-0"
          >
            All Publications
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Primary Secondary Visual Feature */}
          {secondaryLead && (
            <article className="lg:col-span-7 flex flex-col group">
              <button
                type="button"
                onClick={() => onOpenPublication(secondaryLead)}
                className="aspect-[16/10] w-full overflow-hidden bg-[#EFEDE7] border border-[#E0DDD5] block"
              >
                <EditorialImage
                  src={secondaryLead.coverImage}
                  alt={secondaryLead.title}
                  title={secondaryLead.title}
                  className="w-full h-full transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>
              <div className="pt-5">
                <p className="text-[0.8125rem] text-[#0D736B] font-medium">
                  {secondaryLead.type} · {secondaryLead.region} · {formatDateEditorial(secondaryLead.publishedDate)}
                </p>
                <h3 className="mt-2 font-serif text-[1.65rem] sm:text-[1.9rem] leading-[1.2] font-semibold text-[#0B1F33]">
                  <button
                    type="button"
                    onClick={() => onOpenPublication(secondaryLead)}
                    className="text-left hover:text-[#0D736B] transition-colors"
                  >
                    {secondaryLead.title}
                  </button>
                </h3>
                <p className="mt-3 text-[0.96875rem] leading-[1.7] text-[#334354]">
                  {secondaryLead.summary}
                </p>
                <p className="mt-4 text-[0.84375rem] text-[#5A6775]">
                  By <span className="font-semibold text-[#0B1F33]">{secondaryLead.author}</span> ·{' '}
                  {secondaryLead.readTimeMinutes} min read
                </p>
              </div>
            </article>
          )}

          {/* Right-hand Stacked Editorial Dispatches */}
          <div className="lg:col-span-5 divide-y divide-[#E0DDD5] border-t lg:border-t-0 lg:border-l border-[#E0DDD5] lg:pl-10">
            {sideDispatches.map((pub) => (
              <article key={pub.id} className="py-6 first:lg:pt-0 last:pb-0 flex gap-5">
                <div className="flex-1 min-w-0">
                  <p className="text-[0.75rem] text-[#5A6775] font-medium">
                    {pub.type} · {pub.region}
                  </p>
                  <h3 className="mt-1.5 font-serif text-[1.2rem] leading-[1.3] font-semibold text-[#0B1F33]">
                    <button
                      type="button"
                      onClick={() => onOpenPublication(pub)}
                      className="text-left hover:text-[#0D736B] transition-colors"
                    >
                      {pub.title}
                    </button>
                  </h3>
                  <p className="mt-2 text-[0.84375rem] leading-relaxed text-[#5A6775] line-clamp-2">
                    {pub.summary}
                  </p>
                  <p className="mt-2.5 text-[0.78125rem] text-[#5A6775]">
                    {pub.author} · {formatDateEditorial(pub.publishedDate)}
                  </p>
                </div>
                {pub.coverImage && (
                  <button
                    type="button"
                    onClick={() => onOpenPublication(pub)}
                    className="hidden sm:block w-24 h-24 shrink-0 overflow-hidden bg-[#EFEDE7] border border-[#E0DDD5]"
                  >
                    <EditorialImage
                      src={pub.coverImage}
                      alt={pub.title}
                      className="w-full h-full"
                    />
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DEEP NAVY FEATURED ECONOMIC DATA BAND */}
      <section className="bg-[#0B1F33] text-white py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <p className="text-[0.8125rem] font-medium text-[#7AD5CD] mb-3">
              Macroeconomic Data
            </p>
            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] font-semibold text-white">
              Sindh’s pivotal weight in Pakistan’s economy
            </h2>
            <p className="mt-4 text-[0.96875rem] leading-[1.7] text-white/75">
              With 55.7 million residents (2023 Census), Sindh anchors nearly a third of Pakistan’s
              nominal GDP and leads provincial sales tax on services collections nationwide.
            </p>

            <div className="mt-8 space-y-4">
              {SINDH_SECTOR_SHARES.map((s) => (
                <div key={s.sector}>
                  <div className="flex items-baseline justify-between text-[0.84375rem] mb-1.5">
                    <span className="text-white/90 font-medium">{s.sector}</span>
                    <span className="font-mono text-[#7AD5CD] tabular-nums">
                      {s.sindhNationalShareLow}%–{s.sindhNationalShareHigh}% of Pakistan
                    </span>
                  </div>
                  <div className="h-2 w-full bg-white/12 overflow-hidden">
                    <div
                      className="h-full bg-[#0D9488]"
                      style={{ width: `${s.midpointPct * 1.9}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onGoToIndicators}
              className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 text-[0.875rem] font-semibold text-[#0B1F33] bg-white hover:bg-[#EFEDE7] transition-colors"
            >
              Open Economic Indicators
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-7 bg-white p-6 sm:p-8 text-[#0B1F33]">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <h3 className="font-serif text-[1.25rem] font-semibold text-[#0B1F33]">
                  Pakistan GDP Growth vs. CPI Inflation (FY19–FY26)
                </h3>
                <p className="text-[0.8125rem] text-[#5A6775] mt-0.5">
                  Annual real GDP growth (%) and headline CPI average (%)
                </p>
              </div>
              <span className="font-mono text-[0.75rem] text-[#0D736B] shrink-0">PBS / SBP</span>
            </div>

            <div className="h-[290px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={macroSeries} margin={{ top: 8, right: 12, left: -14, bottom: 0 }}>
                  <CartesianGrid stroke="#E0DDD5" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="fy"
                    tick={{ fill: '#5A6775', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                    axisLine={{ stroke: '#E0DDD5' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#5A6775', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
                    axisLine={false}
                    tickLine={false}
                    unit="%"
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #C5C0B6',
                      borderRadius: 0,
                      fontSize: '12px',
                    }}
                  />
                  <ReferenceLine y={0} stroke="#0B1F33" strokeWidth={1} />
                  <Bar dataKey="gdpGrowth" name="Real GDP (%)" fill="#0B1F33" maxBarSize={36} />
                  <Line
                    type="monotone"
                    dataKey="cpiInflation"
                    name="CPI Inflation (%)"
                    stroke="#A62626"
                    strokeWidth={2.5}
                    dot={{ r: 3.5, fill: '#A62626' }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-3 pt-3 border-t border-[#E0DDD5] text-[0.72rem] text-[#5A6775]">
              FY25 provisional; FY26 estimates. Official provincial GDP accounts are not published annually in Pakistan.
            </p>
          </div>
        </div>
      </section>

      {/* 5. PRIORITY POLICY RECOMMENDATIONS */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#0B1F33]">
          <div>
            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.35rem)] font-semibold text-[#0B1F33] leading-tight">
              Priority Policy Agenda
            </h2>
            <p className="mt-1.5 text-[0.9375rem] text-[#5A6775]">
              Concrete, institutionally assigned reforms designed for rapid economic impact.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToPolicy}
            className="inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-[#0B1F33] hover:text-[#0D736B] whitespace-nowrap shrink-0"
          >
            View Full Policy Agenda ({policies.length})
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
          {policies.slice(0, 3).map((pol) => (
            <button
              key={pol.id}
              type="button"
              onClick={onGoToPolicy}
              className="group text-left bg-white border border-[#E0DDD5] hover:border-[#0B1F33] p-6 sm:p-7 flex flex-col justify-between transition-colors"
            >
              <div>
                <p className="text-[0.75rem] text-[#5A6773] font-medium">
                  <span className="font-mono text-[#0D736B]">{pol.code}</span> · {pol.horizon} · {pol.status}
                </p>
                <h3 className="mt-3 font-serif text-[1.275rem] leading-snug font-semibold text-[#0B1F33] group-hover:text-[#0D736B] transition-colors">
                  {pol.title}
                </h3>
                <p className="mt-3 text-[0.875rem] leading-relaxed text-[#334354]">
                  {pol.mechanism}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E0DDD5]">
                <p className="text-[0.75rem] text-[#5A6775]">Lead Agency</p>
                <p className="text-[0.84375rem] font-medium text-[#0B1F33] mt-0.5">{pol.leadAgency}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 6. EVENTS & SYMPOSIA */}
      <section className="bg-white border-t border-b border-[#E0DDD5] py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-[0.8125rem] font-medium text-[#0D736B] mb-2">
              Convening &amp; Dialogue
            </p>
            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.3rem)] font-semibold text-[#0B1F33] leading-tight">
              Events &amp; Policy Forums
            </h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#5A6775]">
              Public symposia, working roundtables, and virtual briefings bringing economists,
              regulators, and business leaders together.
            </p>
            <div className="mt-6 aspect-[16/10] w-full overflow-hidden border border-[#E0DDD5] bg-[#EFEDE7]">
              <EditorialImage
                src={FORUM_IMAGE}
                alt="Economists speaking at an institutional policy symposium"
                className="w-full h-full"
              />
            </div>
            <button
              type="button"
              onClick={onGoToEvents}
              className="mt-5 inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-[#0B1F33] hover:text-[#0D736B]"
            >
              Browse All Events &amp; RSVP
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#E0DDD5] border-t border-[#0B1F33]">
            {upcomingEvents.map((evt) => {
              const dt = formatDateShort(evt.date);
              return (
                <div
                  key={evt.id}
                  className="py-6 grid grid-cols-12 gap-4 sm:gap-6 items-start"
                >
                  <div className="col-span-3 sm:col-span-2">
                    <p className="font-mono text-[0.75rem] text-[#0D736B] font-semibold uppercase">
                      {dt.month}
                    </p>
                    <p className="font-serif text-[2rem] leading-none font-semibold text-[#0B1F33] tabular-nums mt-0.5">
                      {dt.day}
                    </p>
                    <p className="font-mono text-[0.7rem] text-[#5A6775] mt-1">{dt.year}</p>
                  </div>
                  <div className="col-span-9 sm:col-span-10">
                    <p className="text-[0.75rem] text-[#5A6775] font-medium">
                      {evt.format} · {evt.location}
                    </p>
                    <h3 className="mt-1 font-serif text-[1.225rem] leading-snug font-semibold text-[#0B1F33]">
                      <button
                        type="button"
                        onClick={onGoToEvents}
                        className="text-left hover:text-[#0D736B] transition-colors"
                      >
                        {evt.title}
                      </button>
                    </h3>
                    <p className="mt-2 text-[0.875rem] leading-relaxed text-[#334354]">
                      {evt.summary}
                    </p>
                    <p className="mt-2 text-[0.78125rem] text-[#5A6775]">{evt.timeLabel}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. QUARTERLY ECONOMIC DISPATCH NEWSLETTER */}
      <section className="bg-[#EFEDE7] py-14 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-serif text-[1.65rem] sm:text-[1.9rem] font-semibold text-[#0B1F33]">
              Receive the Quarterly Sindh Economic Dispatch
            </h2>
            <p className="mt-2 text-[0.9375rem] text-[#334354]">
              Concise briefing notes on Pakistan macroeconomic releases, provincial revenue
              performance, and invitations to upcoming policy roundtables.
            </p>
          </div>

          <form
            onSubmit={handleSubscribeSubmit}
            className="w-full lg:w-auto flex flex-col sm:flex-row gap-3 lg:min-w-[440px]"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@institution.org"
              aria-label="Email address for quarterly newsletter"
              className="flex-1 px-4 py-3 text-[0.9rem] bg-white border border-[#C5C0B6] text-[#0B1F33] placeholder:text-[#788592]"
            />
            <button
              type="submit"
              className="px-6 py-3 text-[0.875rem] font-semibold text-white bg-[#0B1F33] hover:bg-[#14304D] transition-colors whitespace-nowrap shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>

        {subscribedMsg && (
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 mt-4">
            <p className="inline-flex items-center gap-2 text-[0.875rem] font-medium text-[#0D736B]">
              <CheckCircle2 className="w-4 h-4" />
              {subscribedMsg}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
