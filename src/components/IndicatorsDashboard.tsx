import { Download } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  SINDH_BUDGET_FY26,
  SINDH_LITERACY_METRICS,
  SINDH_SECTOR_SHARES,
} from '../data/seedData';
import { MacroYearRecord, SindhFiscalRecord } from '../types/thinktank';
import { downloadCsvFile } from '../utils/storage';

interface IndicatorsDashboardProps {
  macroSeries: MacroYearRecord[];
  srbSeries: SindhFiscalRecord[];
}

type DomainTab = 'macro' | 'external' | 'fiscal' | 'structure';

const C = {
  navy: '#111C24',
  teal: '#0E5A52',
  amber: '#B86B11',
  crimson: '#A62626',
  slate: '#5A6775',
  grid: '#E2E5E1',
};

export default function IndicatorsDashboard({ macroSeries, srbSeries }: IndicatorsDashboardProps) {
  const [domain, setDomain] = useState<DomainTab>('macro');
  const [recentOnly, setRecentOnly] = useState(false);

  const displayedMacro = useMemo(
    () => (recentOnly ? macroSeries.slice(-4) : macroSeries),
    [macroSeries, recentOnly]
  );

  const latest = macroSeries[macroSeries.length - 1];
  const prev = macroSeries[macroSeries.length - 2];
  const latestSrb = srbSeries[srbSeries.length - 1];

  const handleExportMacro = () => {
    downloadCsvFile(
      'sepri-pakistan-macro-indicators.csv',
      ['FY', 'GDP Growth (%)', 'CPI Inflation (%)', 'Policy Rate (%)', 'Remittances ($B)', 'Goods Exports ($B)', 'Current Account ($B)', 'Status'],
      macroSeries.map((r) => [r.fy, r.gdpGrowth, r.cpiInflation, r.policyRateEnd, r.remittancesUsdB, r.goodsExportsUsdB, r.currentAccountUsdB, r.dataStatus])
    );
  };

  const handleExportSrb = () => {
    downloadCsvFile(
      'sepri-sindh-srb-revenue.csv',
      ['FY', 'Collection (PKR B)', 'YoY Growth (%)', 'Note'],
      srbSeries.map((r) => [r.fy, r.srbCollectionPkrB, r.yoyGrowthPct ?? '', r.note])
    );
  };

  return (
    <div>
      {/* Navy Masthead */}
      <section className="bg-[#0E5A52] text-white py-12 sm:py-14">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <p className="text-[0.8125rem] font-medium text-[#8FE0D6] mb-2">
            Quantitative Monitoring
          </p>
          <h1 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-tight text-white">
            Economic Indicators
          </h1>
          <p className="mt-3 text-[1rem] text-white/75 max-w-2xl">
            Interactive macroeconomic, external balance, sub-national fiscal, and human capital
            series reconciled across official Pakistani and multilateral sources.
          </p>

          {/* Top 4 Executive KPI Cards */}
          <div className="mt-9 grid grid-cols-2 lg:grid-cols-4 border border-white/15 bg-white/5 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
            <div className="p-5 sm:p-6">
              <p className="text-[0.78125rem] text-white/65">Real GDP Growth ({latest?.fy})</p>
              <p className="mt-1.5 font-mono text-[1.9rem] font-semibold text-white tabular-nums">
                {latest ? `${latest.gdpGrowth.toFixed(1)}%` : '—'}
              </p>
              <p className="mt-1 text-[0.75rem] text-[#8FE0D6] tabular-nums">
                {latest && prev ? `${latest.gdpGrowth - prev.gdpGrowth >= 0 ? '+' : ''}${(latest.gdpGrowth - prev.gdpGrowth).toFixed(1)} pp vs ${prev.fy}` : ''}
              </p>
            </div>
            <div className="p-5 sm:p-6 border-l border-white/15 lg:border-l-0">
              <p className="text-[0.78125rem] text-white/65">CPI Inflation ({latest?.fy})</p>
              <p className="mt-1.5 font-mono text-[1.9rem] font-semibold text-white tabular-nums">
                {latest ? `${latest.cpiInflation.toFixed(1)}%` : '—'}
              </p>
              <p className="mt-1 text-[0.75rem] text-white/60">Down from 29.2% in FY23</p>
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-[0.78125rem] text-white/65">SBP Policy Rate</p>
              <p className="mt-1.5 font-mono text-[1.9rem] font-semibold text-[#F0B465] tabular-nums">
                {latest ? `${latest.policyRateEnd.toFixed(1)}%` : '—'}
              </p>
              <p className="mt-1 text-[0.75rem] text-white/60">Dec 2026 MPC decision</p>
            </div>
            <div className="p-5 sm:p-6 border-l border-white/15 lg:border-l-0">
              <p className="text-[0.78125rem] text-white/65">SRB Tax Revenue ({latestSrb?.fy})</p>
              <p className="mt-1.5 font-mono text-[1.9rem] font-semibold text-[#8FE0D6] tabular-nums">
                {latestSrb ? `Rs ${latestSrb.srbCollectionPkrB.toFixed(1)}B` : '—'}
              </p>
              <p className="mt-1 text-[0.75rem] text-[#8FE0D6] tabular-nums">
                {latestSrb?.yoyGrowthPct !== null && latestSrb?.yoyGrowthPct !== undefined ? `+${latestSrb.yoyGrowthPct.toFixed(1)}% YoY` : ''}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-10 space-y-8">
        {/* Domain Tabs + Window Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Indicator domain tabs"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EEF2F1] border border-[#E2E5E1] w-fit"
          >
            {(
              [
                { id: 'macro', label: 'Macroeconomic Cycle' },
                { id: 'external', label: 'External & Trade' },
                { id: 'fiscal', label: 'Sindh Fiscal & Budget' },
                { id: 'structure', label: 'Structure & Literacy' },
              ] as { id: DomainTab; label: string }[]
            ).map((t) => (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={domain === t.id}
                onClick={() => setDomain(t.id)}
                className={`px-3.5 py-2 text-[0.8125rem] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  domain === t.id
                    ? 'bg-white text-[#111C24] border border-[#E2E5E1]'
                    : 'text-[#5A6775] hover:text-[#111C24] border border-transparent'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {(domain === 'macro' || domain === 'external') && (
            <div className="flex items-center gap-1 p-1 bg-[#EEF2F1] border border-[#E2E5E1] w-fit">
              <button
                type="button"
                onClick={() => setRecentOnly(false)}
                className={`px-3 py-1.5 text-[0.78125rem] font-medium whitespace-nowrap ${
                  !recentOnly ? 'bg-white text-[#111C24] border border-[#E2E5E1]' : 'text-[#5A6775]'
                }`}
              >
                FY19–FY26
              </button>
              <button
                type="button"
                onClick={() => setRecentOnly(true)}
                className={`px-3 py-1.5 text-[0.78125rem] font-medium whitespace-nowrap ${
                  recentOnly ? 'bg-white text-[#111C24] border border-[#E2E5E1]' : 'text-[#5A6775]'
                }`}
              >
                FY23–FY26
              </button>
            </div>
          )}
        </div>

        {/* MACROECONOMIC CYCLE */}
        {domain === 'macro' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
              <section className="lg:col-span-7 bg-white border border-[#E2E5E1] p-6 sm:p-7">
                <h2 className="font-serif text-[1.4rem] font-semibold text-[#111C24]">
                  Real GDP Growth vs. Annual CPI Inflation
                </h2>
                <p className="text-[0.84375rem] text-[#5A6775] mt-1 mb-5">
                  National Accounts (Base 2015–16) and headline annual average inflation (%).
                </p>
                <div className="h-[320px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={displayedMacro} margin={{ top: 8, right: 12, left: -12, bottom: 4 }}>
                      <CartesianGrid stroke={C.grid} strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="fy" tick={{ fill: C.slate, fontSize: 11, fontFamily: 'IBM Plex Mono' }} axisLine={{ stroke: C.grid }} tickLine={false} />
                      <YAxis tick={{ fill: C.slate, fontSize: 11, fontFamily: 'IBM Plex Mono' }} axisLine={false} tickLine={false} unit="%" />
                      <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #C9CECA', borderRadius: 0, fontSize: '12px' }} />
                      <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                      <ReferenceLine y={0} stroke={C.navy} />
                      <Bar dataKey="gdpGrowth" name="Real GDP Growth (%)" fill={C.navy} maxBarSize={38} />
                      <Line type="monotone" dataKey="cpiInflation" name="CPI Inflation (%)" stroke={C.crimson} strokeWidth={2.5} dot={{ r: 4, fill: C.crimson }} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
                <p className="mt-4 pt-3 border-t border-[#E2E5E1] text-[0.75rem] text-[#5A6775]">
                  Sources: PBS, Pakistan Economic Survey, World Bank. FY25 provisional; FY26 estimates.
                </p>
              </section>

              <section className="lg:col-span-5 bg-white border border-[#E2E5E1] p-6 sm:p-7">
                <h2 className="font-serif text-[1.4rem] font-semibold text-[#111C24]">
                  SBP Policy Rate Trajectory
                </h2>
                <p className="text-[0.84375rem] text-[#5A6775] mt-1 mb-5">
                  Benchmark monetary policy rate (%) end-of-period snapshot.
                </p>
                <div className="h-[320px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={displayedMacro} margin={{ top: 8, right: 16, left: -12, bottom: 4 }}>
                      <CartesianGrid stroke={C.grid} strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="fy" tick={{ fill: C.slate, fontSize: 11, fontFamily: 'IBM Plex Mono' }} axisLine={{ stroke: C.grid }} tickLine={false} />
                      <YAxis domain={[0, 26]} tick={{ fill: C.slate, fontSize: 11, fontFamily: 'IBM Plex Mono' }} axisLine={false} tickLine={false} unit="%" />
                      <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #C9CECA', borderRadius: 0, fontSize: '12px' }} />
                      <Line type="monotone" dataKey="policyRateEnd" name="Policy Rate (%)" stroke={C.amber} strokeWidth={3} dot={{ r: 4.5, fill: C.amber }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <p className="mt-4 pt-3 border-t border-[#E2E5E1] text-[0.75rem] text-[#5A6775]">
                  Source: State Bank of Pakistan (SBP) Monetary Policy Committee releases.
                </p>
              </section>
            </div>

            <section className="bg-white border border-[#E2E5E1] overflow-hidden">
              <div className="px-6 py-4 border-b border-[#E2E5E1] flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-serif text-[1.15rem] font-semibold text-[#111C24]">
                  Reference Macroeconomic Series
                </h3>
                <button
                  type="button"
                  onClick={handleExportMacro}
                  className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-[#111C24] hover:text-[#0E5A52]"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download CSV
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[0.84375rem] tabular-nums">
                  <thead>
                    <tr className="bg-[#EEF2F1] border-b border-[#C9CECA] text-[#111C24]">
                      <th className="py-3 px-5 font-semibold">FY</th>
                      <th className="py-3 px-4 font-semibold text-right">GDP Growth</th>
                      <th className="py-3 px-4 font-semibold text-right">CPI Inflation</th>
                      <th className="py-3 px-4 font-semibold text-right">Policy Rate</th>
                      <th className="py-3 px-4 font-semibold text-right">Remittances</th>
                      <th className="py-3 px-4 font-semibold text-right">Goods Exports</th>
                      <th className="py-3 px-4 font-semibold text-right">Current Acct.</th>
                      <th className="py-3 px-5 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E5E1]">
                    {displayedMacro.map((r) => (
                      <tr key={r.fy} className="hover:bg-[#F5F6F4]">
                        <td className="py-3 px-5 font-mono font-semibold text-[#111C24]">{r.fy}</td>
                        <td className="py-3 px-4 text-right font-mono">{r.gdpGrowth.toFixed(2)}%</td>
                        <td className="py-3 px-4 text-right font-mono">{r.cpiInflation.toFixed(2)}%</td>
                        <td className="py-3 px-4 text-right font-mono">{r.policyRateEnd.toFixed(2)}%</td>
                        <td className="py-3 px-4 text-right font-mono">${r.remittancesUsdB.toFixed(1)}B</td>
                        <td className="py-3 px-4 text-right font-mono">${r.goodsExportsUsdB.toFixed(1)}B</td>
                        <td className={`py-3 px-4 text-right font-mono ${r.currentAccountUsdB >= 0 ? 'text-[#0E5A52]' : 'text-[#A62626]'}`}>
                          {r.currentAccountUsdB >= 0 ? '+' : ''}${r.currentAccountUsdB.toFixed(1)}B
                        </td>
                        <td className="py-3 px-5 text-[#5A6775]">{r.dataStatus}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}

        {/* EXTERNAL & TRADE */}
        {domain === 'external' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            <section className="bg-white border border-[#E2E5E1] p-6 sm:p-7">
              <h2 className="font-serif text-[1.4rem] font-semibold text-[#111C24]">
                Workers’ Remittances vs. Goods Exports
              </h2>
              <p className="text-[0.84375rem] text-[#5A6775] mt-1 mb-5">
                Annual inflows in USD billions highlighting the persistent export gap.
              </p>
              <div className="h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={displayedMacro} margin={{ top: 8, right: 12, left: -12, bottom: 4 }}>
                    <CartesianGrid stroke={C.grid} strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="fy" tick={{ fill: C.slate, fontSize: 11, fontFamily: 'IBM Plex Mono' }} axisLine={{ stroke: C.grid }} tickLine={false} />
                    <YAxis tick={{ fill: C.slate, fontSize: 11, fontFamily: 'IBM Plex Mono' }} axisLine={false} tickLine={false} unit="B" />
                    <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #C9CECA', borderRadius: 0, fontSize: '12px' }} />
                    <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                    <Bar dataKey="remittancesUsdB" name="Remittances ($B)" fill={C.teal} maxBarSize={28} />
                    <Bar dataKey="goodsExportsUsdB" name="Goods Exports ($B)" fill={C.amber} maxBarSize={28} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-4 pt-3 border-t border-[#E2E5E1] text-[0.75rem] text-[#5A6775]">
                Source: SBP External Sector Statistics. FY26 remittances reflect annualized run-rate estimate.
              </p>
            </section>

            <section className="bg-white border border-[#E2E5E1] p-6 sm:p-7">
              <h2 className="font-serif text-[1.4rem] font-semibold text-[#111C24]">
                Current Account Balance
              </h2>
              <p className="text-[0.84375rem] text-[#5A6775] mt-1 mb-5">
                Annual surplus (+) or deficit (−) in USD billions.
              </p>
              <div className="h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={displayedMacro} margin={{ top: 8, right: 12, left: -12, bottom: 4 }}>
                    <CartesianGrid stroke={C.grid} strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="fy" tick={{ fill: C.slate, fontSize: 11, fontFamily: 'IBM Plex Mono' }} axisLine={{ stroke: C.grid }} tickLine={false} />
                    <YAxis tick={{ fill: C.slate, fontSize: 11, fontFamily: 'IBM Plex Mono' }} axisLine={false} tickLine={false} unit="B" />
                    <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #C9CECA', borderRadius: 0, fontSize: '12px' }} />
                    <ReferenceLine y={0} stroke={C.navy} strokeWidth={1.2} />
                    <Bar dataKey="currentAccountUsdB" name="Current Account ($B)" maxBarSize={36}>
                      {displayedMacro.map((entry) => (
                        <Cell key={entry.fy} fill={entry.currentAccountUsdB >= 0 ? C.teal : C.crimson} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-4 pt-3 border-t border-[#E2E5E1] text-[0.75rem] text-[#5A6775]">
                Source: SBP Balance of Payments. Positive FY25 figure marks first full-year surplus in over a decade.
              </p>
            </section>
          </div>
        )}

        {/* SINDH FISCAL & BUDGET */}
        {domain === 'fiscal' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
              <section className="bg-white border border-[#E2E5E1] p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <h2 className="font-serif text-[1.4rem] font-semibold text-[#111C24]">
                      Sindh Revenue Board (SRB) Collection
                    </h2>
                    <p className="text-[0.84375rem] text-[#5A6775] mt-1">
                      Annual sales tax on services revenue (PKR billions).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleExportSrb}
                    className="inline-flex items-center gap-1.5 text-[0.78125rem] font-medium text-[#111C24] hover:text-[#0E5A52] shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    CSV
                  </button>
                </div>

                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={srbSeries} margin={{ top: 8, right: 16, left: -8, bottom: 4 }}>
                      <CartesianGrid stroke={C.grid} strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="fy" tick={{ fill: C.slate, fontSize: 12, fontFamily: 'IBM Plex Mono' }} axisLine={{ stroke: C.grid }} tickLine={false} />
                      <YAxis tick={{ fill: C.slate, fontSize: 12, fontFamily: 'IBM Plex Mono' }} axisLine={false} tickLine={false} />
                      <Tooltip
                        formatter={(val: unknown) => [`Rs ${Number(val).toFixed(1)}B`, 'SRB Revenue']}
                        contentStyle={{ backgroundColor: '#fff', border: '1px solid #C9CECA', borderRadius: 0, fontSize: '12px' }}
                      />
                      <Bar dataKey="srbCollectionPkrB" fill={C.teal} maxBarSize={56} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <p className="mt-4 pt-3 border-t border-[#E2E5E1] text-[0.75rem] text-[#5A6775]">
                  Source: Sindh Revenue Board (SRB). FY25 collection accounted for 46.4% of Pakistan’s provincial services sales tax pool.
                </p>
              </section>

              <section className="bg-white border border-[#E2E5E1] p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <h2 className="font-serif text-[1.4rem] font-semibold text-[#111C24]">
                    Sindh Budget Receipts Mix (FY2025–26)
                  </h2>
                  <p className="text-[0.84375rem] text-[#5A6775] mt-1">
                    Total projected outlay: ~Rs 3,451.9B (expanding toward ~Rs 3.56T in FY2026–27).
                  </p>

                  <div className="mt-7 space-y-5">
                    {SINDH_BUDGET_FY26.map((item, idx) => (
                      <div key={item.category}>
                        <div className="flex items-baseline justify-between gap-4 text-[0.875rem] mb-1.5">
                          <span className="font-medium text-[#111C24]">{item.category}</span>
                          <span className="font-mono text-[#334354] tabular-nums shrink-0">
                            Rs {item.amountPkrB.toLocaleString()}B ({item.sharePct.toFixed(1)}%)
                          </span>
                        </div>
                        <div className="h-3 w-full bg-[#EEF2F1] overflow-hidden">
                          <div
                            className="h-full"
                            style={{
                              width: `${item.sharePct}%`,
                              backgroundColor: [C.navy, C.teal, C.amber, C.slate][idx],
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="mt-6 pt-3 border-t border-[#E2E5E1] text-[0.75rem] text-[#5A6775]">
                  Source: Sindh Finance Department Budget Highlights FY2025–26.
                </p>
              </section>
            </div>
          </div>
        )}

        {/* STRUCTURE & LITERACY */}
        {domain === 'structure' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            <section className="bg-white border border-[#E2E5E1] p-6 sm:p-7">
              <h2 className="font-serif text-[1.4rem] font-semibold text-[#111C24]">
                Sindh’s Share of National Output
              </h2>
              <p className="text-[0.84375rem] text-[#5A6775] mt-1 mb-5">
                Institutional contribution range (%) across Pakistan’s core sectors (midpoint plotted).
              </p>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={SINDH_SECTOR_SHARES} layout="vertical" margin={{ top: 4, right: 24, left: 10, bottom: 4 }}>
                    <CartesianGrid stroke={C.grid} strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" domain={[0, 55]} unit="%" tick={{ fill: C.slate, fontSize: 11, fontFamily: 'IBM Plex Mono' }} axisLine={{ stroke: C.grid }} tickLine={false} />
                    <YAxis dataKey="sector" type="category" width={120} tick={{ fill: C.navy, fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip
                      formatter={(_v: unknown, _n: unknown, props: { payload?: typeof SINDH_SECTOR_SHARES[0] }) => {
                        const row = props?.payload;
                        return row ? [`${row.sindhNationalShareLow}%–${row.sindhNationalShareHigh}%`, 'National Share'] : '';
                      }}
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #C9CECA', borderRadius: 0, fontSize: '12px' }}
                    />
                    <Bar dataKey="midpointPct" fill={C.navy} barSize={26} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-4 pt-3 border-t border-[#E2E5E1] text-[0.75rem] text-[#5A6775]">
                Note: Official annual provincial GDP accounts are not published; ranges represent established planning benchmarks.
              </p>
            </section>

            <section className="bg-white border border-[#E2E5E1] p-6 sm:p-7">
              <h2 className="font-serif text-[1.4rem] font-semibold text-[#111C24]">
                Sindh Literacy Divide (Age 10+)
              </h2>
              <p className="text-[0.84375rem] text-[#5A6775] mt-1 mb-5">
                Spatial (34.3 pp) and gender (22.5 pp) literacy disparities across Sindh.
              </p>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={SINDH_LITERACY_METRICS} layout="vertical" margin={{ top: 4, right: 24, left: 10, bottom: 4 }}>
                    <CartesianGrid stroke={C.grid} strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" domain={[0, 100]} unit="%" tick={{ fill: C.slate, fontSize: 11, fontFamily: 'IBM Plex Mono' }} axisLine={{ stroke: C.grid }} tickLine={false} />
                    <YAxis dataKey="segment" type="category" width={125} tick={{ fill: C.navy, fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip
                      formatter={(val: unknown) => [`${Number(val).toFixed(1)}%`, 'Literacy Rate']}
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #C9CECA', borderRadius: 0, fontSize: '12px' }}
                    />
                    <Bar dataKey="ratePct" barSize={24}>
                      {SINDH_LITERACY_METRICS.map((entry) => (
                        <Cell
                          key={entry.segment}
                          fill={entry.ratePct >= 70 ? C.teal : entry.ratePct >= 55 ? C.navy : entry.ratePct >= 46 ? C.amber : C.crimson}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-4 pt-3 border-t border-[#E2E5E1] text-[0.75rem] text-[#5A6775]">
                Sources: PBS 7th Population &amp; Housing Census (2023) &amp; PSLM / HIES series.
              </p>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
