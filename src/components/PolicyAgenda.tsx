import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  PolicyHorizon,
  PolicyRecommendation,
  PolicyStatus,
  Publication,
  RegionFocus,
} from '../types/thinktank';

interface PolicyAgendaProps {
  policies: PolicyRecommendation[];
  publications: Publication[];
  onOpenPublication: (pub: Publication) => void;
}

export default function PolicyAgenda({
  policies,
  publications,
  onOpenPublication,
}: PolicyAgendaProps) {
  const [region, setRegion] = useState<'All' | RegionFocus>('All');
  const [horizon, setHorizon] = useState<'All' | PolicyHorizon>('All');
  const [status, setStatus] = useState<'All' | PolicyStatus>('All');
  const [selectedId, setSelectedId] = useState<string | null>(policies[0]?.id || null);

  const filtered = useMemo(
    () =>
      policies.filter((p) => {
        if (region !== 'All' && p.region !== region) return false;
        if (horizon !== 'All' && p.horizon !== horizon) return false;
        if (status !== 'All' && p.status !== status) return false;
        return true;
      }),
    [policies, region, horizon, status]
  );

  const selected =
    filtered.find((p) => p.id === selectedId) || filtered[0] || null;
  const linkedPub = selected?.linkedPublicationId
    ? publications.find((p) => p.id === selected.linkedPublicationId)
    : undefined;

  return (
    <div>
      {/* Navy Band */}
      <section className="bg-[#0E5A52] text-white py-12 sm:py-14">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <p className="text-[0.8125rem] font-medium text-[#8FE0D6] mb-2">Reform Tracker</p>
          <h1 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-tight text-white">
            Policy Agenda
          </h1>
          <p className="mt-3 text-[1rem] text-white/75 max-w-2xl">
            Actionable, institutionally assigned policy recommendations tracked across immediate,
            medium-term, and structural implementation horizons.
          </p>

          <div className="mt-9 grid grid-cols-2 lg:grid-cols-4 border border-white/15 bg-white/5 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
            <div className="p-5">
              <p className="text-[0.78125rem] text-white/65">Total Proposals</p>
              <p className="mt-1 font-mono text-[1.75rem] font-semibold text-white tabular-nums">{policies.length}</p>
            </div>
            <div className="p-5 border-l border-white/15 lg:border-l-0">
              <p className="text-[0.78125rem] text-white/65">Immediate (0–12m)</p>
              <p className="mt-1 font-mono text-[1.75rem] font-semibold text-[#8FE0D6] tabular-nums">
                {policies.filter((p) => p.horizon === PolicyHorizon.Immediate).length}
              </p>
            </div>
            <div className="p-5">
              <p className="text-[0.78125rem] text-white/65">Under Review</p>
              <p className="mt-1 font-mono text-[1.75rem] font-semibold text-[#F0B465] tabular-nums">
                {policies.filter((p) => p.status === PolicyStatus.UnderReview).length}
              </p>
            </div>
            <div className="p-5 border-l border-white/15 lg:border-l-0">
              <p className="text-[0.78125rem] text-white/65">Enacted / Funded</p>
              <p className="mt-1 font-mono text-[1.75rem] font-semibold text-white tabular-nums">
                {policies.filter((p) => p.status === PolicyStatus.Enacted).length}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-10">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-7">
          <select value={region} onChange={(e) => setRegion(e.target.value as 'All' | RegionFocus)} aria-label="Filter by geography" className="px-3.5 py-2 text-[0.875rem] bg-white border border-[#C9CECA] text-[#111C24]">
            <option value="All">All Geographies</option>
            {Object.values(RegionFocus).map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
          <select value={horizon} onChange={(e) => setHorizon(e.target.value as 'All' | PolicyHorizon)} aria-label="Filter by horizon" className="px-3.5 py-2 text-[0.875rem] bg-white border border-[#C9CECA] text-[#111C24]">
            <option value="All">All Horizons</option>
            {Object.values(PolicyHorizon).map((h) => <option key={h} value={h}>{h}</option>)}
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value as 'All' | PolicyStatus)} aria-label="Filter by status" className="px-3.5 py-2 text-[0.875rem] bg-white border border-[#C9CECA] text-[#111C24]">
            <option value="All">All Statuses</option>
            {Object.values(PolicyStatus).map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          {(region !== 'All' || horizon !== 'All' || status !== 'All') && (
            <button
              type="button"
              onClick={() => {
                setRegion('All');
                setHorizon('All');
                setStatus('All');
              }}
              className="text-[0.8125rem] font-medium text-[#0E5A52] hover:text-[#111C24] px-2"
            >
              Reset
            </button>
          )}
        </div>

        {/* Table + Inspector */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          <div className="xl:col-span-7 bg-white border border-[#E2E5E1] overflow-hidden">
            {filtered.length === 0 ? (
              <div className="p-12 text-center text-[#5A6775]">No recommendations match your active filters.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[0.875rem]">
                  <thead>
                    <tr className="bg-[#EEF2F1] border-b border-[#C9CECA] text-[#111C24]">
                      <th className="py-3.5 px-4 font-semibold">Code</th>
                      <th className="py-3.5 px-4 font-semibold min-w-[220px]">Proposal</th>
                      <th className="py-3.5 px-4 font-semibold whitespace-nowrap">Horizon</th>
                      <th className="py-3.5 px-4 font-semibold whitespace-nowrap">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E5E1]">
                    {filtered.map((pol) => {
                      const active = selected?.id === pol.id;
                      const statusColor =
                        pol.status === PolicyStatus.Enacted
                          ? 'text-[#0E5A52]'
                          : pol.status === PolicyStatus.UnderReview
                          ? 'text-[#B86B11]'
                          : 'text-[#334354]';
                      return (
                        <tr
                          key={pol.id}
                          onClick={() => setSelectedId(pol.id)}
                          className={`cursor-pointer transition-colors ${active ? 'bg-[#EEF2F1]' : 'hover:bg-[#F5F6F4]'}`}
                        >
                          <td className="py-4 px-4 font-mono text-[0.78125rem] font-semibold text-[#111C24] whitespace-nowrap">
                            {pol.code}
                          </td>
                          <td className="py-4 px-4">
                            <p className="font-semibold text-[#111C24] leading-snug">{pol.title}</p>
                            <p className="text-[0.75rem] text-[#5A6775] mt-0.5">{pol.pillar} · {pol.region}</p>
                          </td>
                          <td className="py-4 px-4 font-mono text-[0.78125rem] text-[#334354] whitespace-nowrap">
                            {pol.horizon}
                          </td>
                          <td className={`py-4 px-4 font-semibold whitespace-nowrap text-[0.8125rem] ${statusColor}`}>
                            {pol.status}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <aside className="xl:col-span-5 bg-white border border-[#E2E5E1] border-t-2 border-t-[#111C24] p-6 sm:p-7">
            {selected ? (
              <div>
                <p className="text-[0.78125rem] font-medium text-[#0E5A52]">
                  <span className="font-mono">{selected.code}</span> · {selected.status} · {selected.horizon}
                </p>
                <h2 className="mt-2 font-serif text-[1.5rem] leading-snug font-semibold text-[#111C24]">
                  {selected.title}
                </h2>
                <p className="mt-1 text-[0.84375rem] text-[#5A6775]">
                  {selected.pillar} · {selected.region}
                </p>

                <dl className="mt-6 pt-5 border-t border-[#E2E5E1] space-y-4 text-[0.9rem]">
                  <div>
                    <dt className="text-[0.75rem] font-semibold text-[#5A6775] mb-1">Diagnosis</dt>
                    <dd className="text-[#334354] leading-relaxed">{selected.problemSummary}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.75rem] font-semibold text-[#5A6775] mb-1">Proposed Mechanism</dt>
                    <dd className="text-[#334354] leading-relaxed">{selected.mechanism}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.75rem] font-semibold text-[#5A6775] mb-1">Lead Implementing Agency</dt>
                    <dd className="text-[#111C24] font-semibold">{selected.leadAgency}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.75rem] font-semibold text-[#5A6775] mb-1">Target Outcome (KPI)</dt>
                    <dd className="text-[#0E5A52] font-medium leading-relaxed">{selected.kpiTarget}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.75rem] font-semibold text-[#5A6775] mb-1">Fiscal Posture</dt>
                    <dd className="text-[#334354] leading-relaxed">{selected.fiscalNote}</dd>
                  </div>
                </dl>

                {linkedPub && (
                  <div className="mt-6 pt-5 border-t border-[#E2E5E1]">
                    <p className="text-[0.75rem] text-[#5A6775] mb-1.5">Supporting Research</p>
                    <button
                      type="button"
                      onClick={() => onOpenPublication(linkedPub)}
                      className="inline-flex items-start gap-2 text-left text-[0.9rem] font-semibold text-[#111C24] hover:text-[#0E5A52]"
                    >
                      <span>{linkedPub.title}</span>
                      <ArrowRight className="w-4 h-4 shrink-0 mt-1" />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-[#5A6775] text-[0.9rem]">Select a proposal from the table to view implementation details.</p>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
