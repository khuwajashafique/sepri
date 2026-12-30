import { Eye, Plus, Save, Trash2 } from 'lucide-react';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { RESEARCH_PILLARS } from '../data/seedData';
import {
  InstituteStore,
  MacroYearRecord,
  PolicyHorizon,
  PolicyRecommendation,
  PolicyStatus,
  Publication,
  PublicationStatus,
  PublicationType,
  RegionFocus,
  SindhFiscalRecord,
  ThinkTankEvent,
} from '../types/thinktank';
import { formatDateEditorial } from '../utils/storage';

type DeskTab = 'publications' | 'policies' | 'indicators' | 'events';

interface EditorialDeskProps {
  store: InstituteStore;
  editingPublication?: Publication | null;
  onUpdateStore: (next: InstituteStore) => void;
  onOpenPublished: (pub: Publication) => void;
}

const BLANK_PUB = (): Publication => ({
  id: `pub-${Date.now()}`,
  refCode: `SEPRI-PB-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 90) + 10)}`,
  title: '',
  subtitle: '',
  type: PublicationType.PolicyBrief,
  topic: RESEARCH_PILLARS[0].id,
  region: RegionFocus.SindhProvince,
  author: '',
  authorRole: 'Research Fellow',
  publishedDate: new Date().toISOString().slice(0, 10),
  readTimeMinutes: 6,
  status: PublicationStatus.Draft,
  featured: false,
  summary: '',
  keyTakeaways: [],
  bodyMarkdown:
    '## Policy Context\n\nPresent concise empirical findings grounded in official public data.\n\n> Highlight a key trade-off or takeaway for decision-makers.\n\n## Recommended Actions\n\n- Priority measure one\n- Priority measure two',
  recommendations: [],
  sources: ['Pakistan Bureau of Statistics (PBS) — verify latest release.'],
  updatedAt: new Date().toISOString(),
});

const BLANK_POLICY = (): PolicyRecommendation => ({
  id: `pol-${Date.now()}`,
  code: `POL-${String(Math.floor(Math.random() * 90) + 10)}`,
  title: '',
  pillar: 'Public Finance',
  region: RegionFocus.SindhProvince,
  horizon: PolicyHorizon.Immediate,
  status: PolicyStatus.Proposed,
  leadAgency: '',
  problemSummary: '',
  mechanism: '',
  kpiTarget: '',
  fiscalNote: '',
});

const BLANK_EVENT = (): ThinkTankEvent => ({
  id: `evt-${Date.now()}`,
  title: '',
  format: 'Policy Roundtable',
  date: new Date().toISOString().slice(0, 10),
  timeLabel: '14:00 – 16:00 PKT',
  location: 'Karachi · SEPRI Hall',
  summary: '',
  speakers: [],
  isUpcoming: true,
  registeredCount: 0,
});

export default function EditorialDesk({
  store,
  editingPublication,
  onUpdateStore,
  onOpenPublished,
}: EditorialDeskProps) {
  const [tab, setTab] = useState<DeskTab>('publications');
  const initialPub = editingPublication || store.publications[0] || BLANK_PUB();
  const [draftPub, setDraftPub] = useState<Publication>(initialPub);
  const [takeaways, setTakeaways] = useState(initialPub.keyTakeaways.join('\n'));
  const [sources, setSources] = useState(initialPub.sources.join('\n'));
  const [preview, setPreview] = useState(false);

  const [draftPolicy, setDraftPolicy] = useState<PolicyRecommendation>(
    store.policies[0] || BLANK_POLICY()
  );
  const [draftEvent, setDraftEvent] = useState<ThinkTankEvent>(
    store.events[0] || BLANK_EVENT()
  );
  const [speakersText, setSpeakersText] = useState(
    (store.events[0]?.speakers || []).join(', ')
  );

  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const selectPub = (pub: Publication) => {
    setDraftPub({ ...pub });
    setTakeaways(pub.keyTakeaways.join('\n'));
    setSources(pub.sources.join('\n'));
    setPreview(false);
  };

  const savePub = (statusOverride?: PublicationStatus) => {
    if (!draftPub.title.trim()) {
      showToast('Please enter a publication title.');
      return;
    }
    const finalPub: Publication = {
      ...draftPub,
      title: draftPub.title.trim(),
      status: statusOverride || draftPub.status,
      keyTakeaways: takeaways.split('\n').map((s) => s.trim()).filter(Boolean),
      sources: sources.split('\n').map((s) => s.trim()).filter(Boolean),
      updatedAt: new Date().toISOString(),
    };
    const exists = store.publications.some((p) => p.id === finalPub.id);
    const nextPubs = exists
      ? store.publications.map((p) =>
          p.id === finalPub.id ? finalPub : finalPub.featured ? { ...p, featured: false } : p
        )
      : [
          finalPub,
          ...store.publications.map((p) => (finalPub.featured ? { ...p, featured: false } : p)),
        ];
    onUpdateStore({ ...store, publications: nextPubs });
    setDraftPub(finalPub);
    showToast(
      statusOverride === PublicationStatus.Published ? 'Publication published.' : 'Draft saved.'
    );
  };

  const deletePub = (id: string) => {
    const nextPubs = store.publications.filter((p) => p.id !== id);
    onUpdateStore({ ...store, publications: nextPubs });
    selectPub(nextPubs[0] || BLANK_PUB());
    showToast('Publication removed.');
  };

  const savePolicy = () => {
    if (!draftPolicy.title.trim()) {
      showToast('Please enter a proposal title.');
      return;
    }
    const exists = store.policies.some((p) => p.id === draftPolicy.id);
    const nextPolicies = exists
      ? store.policies.map((p) => (p.id === draftPolicy.id ? draftPolicy : p))
      : [draftPolicy, ...store.policies];
    onUpdateStore({ ...store, policies: nextPolicies });
    showToast('Policy proposal saved.');
  };

  const saveEvent = () => {
    if (!draftEvent.title.trim()) {
      showToast('Please enter an event title.');
      return;
    }
    const finalEvt: ThinkTankEvent = {
      ...draftEvent,
      speakers: speakersText.split(',').map((s) => s.trim()).filter(Boolean),
    };
    const exists = store.events.some((e) => e.id === finalEvt.id);
    const nextEvents = exists
      ? store.events.map((e) => (e.id === finalEvt.id ? finalEvt : e))
      : [finalEvt, ...store.events];
    onUpdateStore({ ...store, events: nextEvents });
    showToast('Event saved.');
  };

  const updateMacro = (idx: number, field: keyof MacroYearRecord, val: string) => {
    const next = store.macroSeries.map((r, i) => {
      if (i !== idx) return r;
      if (field === 'fy' || field === 'dataStatus') return { ...r, [field]: val };
      const num = Number(val);
      return { ...r, [field]: Number.isFinite(num) ? num : 0 };
    });
    onUpdateStore({ ...store, macroSeries: next });
  };

  const addMacroYear = () => {
    const fy = `FY${27 + Math.max(0, store.macroSeries.length - 8)}`;
    onUpdateStore({
      ...store,
      macroSeries: [
        ...store.macroSeries,
        {
          fy,
          gdpGrowth: 4.0,
          cpiInflation: 6.5,
          policyRateEnd: 11.0,
          remittancesUsdB: 42.5,
          goodsExportsUsdB: 34.0,
          currentAccountUsdB: -0.4,
          dataStatus: 'Estimate',
        },
      ],
    });
    showToast(`Added ${fy} row.`);
  };

  const updateSrb = (idx: number, field: keyof SindhFiscalRecord, val: string) => {
    const next = store.srbSeries.map((r, i) => {
      if (i !== idx) return r;
      if (field === 'fy' || field === 'note') return { ...r, [field]: val };
      if (field === 'yoyGrowthPct' && val === '') return { ...r, yoyGrowthPct: null };
      const num = Number(val);
      return { ...r, [field]: Number.isFinite(num) ? num : 0 };
    });
    onUpdateStore({ ...store, srbSeries: next });
  };

  return (
    <div>
      <section className="bg-[#0E5A52] text-white py-10 sm:py-12">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[0.8125rem] font-medium text-[#8FE0D6] mb-1.5">Publishing Console</p>
            <h1 className="font-serif text-[clamp(1.85rem,3vw,2.5rem)] font-semibold text-white">
              Editorial Desk
            </h1>
            <p className="mt-2 text-[0.9375rem] text-white/75">
              Publish reports, manage policy proposals, update economic indicators, and schedule forums.
            </p>
          </div>
          {toast && (
            <div role="status" className="px-4 py-2 bg-[#0E5A52] text-white text-[0.8125rem] font-medium">
              {toast}
            </div>
          )}
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-8">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EEF2F1] border border-[#E2E5E1] w-fit mb-7">
          {(
            [
              { id: 'publications', label: `Publications (${store.publications.length})` },
              { id: 'policies', label: `Policy Agenda (${store.policies.length})` },
              { id: 'indicators', label: 'Economic Indicators' },
              { id: 'events', label: `Events (${store.events.length})` },
            ] as { id: DeskTab; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-4 py-2 text-[0.8125rem] font-medium whitespace-nowrap ${
                tab === item.id ? 'bg-white text-[#111C24] border border-[#E2E5E1]' : 'text-[#5A6775]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* PUBLICATIONS */}
        {tab === 'publications' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 bg-white border border-[#E2E5E1]">
              <div className="p-4 border-b border-[#E2E5E1] flex items-center justify-between">
                <span className="text-[0.84375rem] font-semibold text-[#111C24]">Archive</span>
                <button
                  type="button"
                  onClick={() => selectPub(BLANK_PUB())}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[0.78125rem] font-medium text-white bg-[#111C24] hover:bg-[#14304D]"
                >
                  <Plus className="w-3.5 h-3.5" />
                  New Paper
                </button>
              </div>
              <div className="divide-y divide-[#E2E5E1] max-h-[650px] overflow-y-auto">
                {store.publications.map((pub) => (
                  <button
                    key={pub.id}
                    type="button"
                    onClick={() => selectPub(pub)}
                    className={`w-full text-left p-4 transition-colors ${
                      draftPub.id === pub.id ? 'bg-[#EEF2F1]' : 'hover:bg-[#F5F6F4]'
                    }`}
                  >
                    <p className="flex items-center justify-between text-[0.75rem]">
                      <span className="font-mono text-[#111C24]">{pub.refCode}</span>
                      <span className={pub.status === PublicationStatus.Published ? 'text-[#0E5A52] font-medium' : 'text-[#5A6775]'}>
                        {pub.status}
                      </span>
                    </p>
                    <p className="mt-1 font-medium text-[0.875rem] text-[#111C24] line-clamp-2">
                      {pub.title || 'Untitled Draft'}
                    </p>
                    <p className="mt-1 text-[0.75rem] text-[#5A6775]">
                      {pub.type} · {formatDateEditorial(pub.publishedDate)}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8 bg-white border border-[#E2E5E1] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E5E1]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreview(false)}
                    className={`px-3 py-1.5 text-[0.8125rem] font-medium ${!preview ? 'bg-[#111C24] text-white' : 'bg-[#EEF2F1] text-[#334354]'}`}
                  >
                    Compose
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreview(true)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[0.8125rem] font-medium ${preview ? 'bg-[#111C24] text-white' : 'bg-[#EEF2F1] text-[#334354]'}`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Preview
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => savePub()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[0.8125rem] font-medium text-[#111C24] border border-[#C9CECA] hover:bg-[#F5F6F4]"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => savePub(PublicationStatus.Published)}
                    className="px-4 py-1.5 text-[0.8125rem] font-semibold text-white bg-[#0E5A52] hover:bg-[#0B5D56]"
                  >
                    Publish
                  </button>
                  {store.publications.some((p) => p.id === draftPub.id) && (
                    <button
                      type="button"
                      onClick={() => deletePub(draftPub.id)}
                      aria-label="Delete publication"
                      className="p-1.5 text-[#A62626] border border-[#E2E5E1] hover:bg-[#FDF2F2]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {preview ? (
                <div className="pt-6">
                  <p className="text-[0.8125rem] text-[#0E5A52] font-medium mb-2">
                    {draftPub.type} · {draftPub.region}
                  </p>
                  <h2 className="font-serif text-[2rem] font-semibold text-[#111C24] leading-tight">
                    {draftPub.title || 'Untitled Draft'}
                  </h2>
                  <p className="mt-2 text-[1rem] text-[#334354]">{draftPub.subtitle}</p>
                  <div className="editorial-prose mt-6">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{draftPub.bodyMarkdown}</ReactMarkdown>
                  </div>
                  {store.publications.some((p) => p.id === draftPub.id) && (
                    <button
                      type="button"
                      onClick={() => onOpenPublished(draftPub)}
                      className="mt-6 px-4 py-2 text-[0.8125rem] font-semibold text-[#111C24] border border-[#C9CECA] hover:bg-[#F5F6F4]"
                    >
                      View Live Article Page
                    </button>
                  )}
                </div>
              ) : (
                <div className="pt-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <label className="block sm:col-span-2">
                      <span className="text-[0.75rem] font-semibold text-[#334354] block mb-1">Title</span>
                      <input type="text" value={draftPub.title} onChange={(e) => setDraftPub({ ...draftPub, title: e.target.value })} className="w-full px-3 py-2 text-[0.9rem] border border-[#C9CECA]" />
                    </label>
                    <label className="block">
                      <span className="text-[0.75rem] font-semibold text-[#334354] block mb-1">Reference</span>
                      <input type="text" value={draftPub.refCode} onChange={(e) => setDraftPub({ ...draftPub, refCode: e.target.value })} className="w-full px-3 py-2 text-[0.875rem] font-mono border border-[#C9CECA]" />
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-[0.75rem] font-semibold text-[#334354] block mb-1">Subtitle</span>
                    <input type="text" value={draftPub.subtitle} onChange={(e) => setDraftPub({ ...draftPub, subtitle: e.target.value })} className="w-full px-3 py-2 text-[0.9rem] border border-[#C9CECA]" />
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <label className="block">
                      <span className="text-[0.75rem] font-semibold text-[#334354] block mb-1">Format</span>
                      <select value={draftPub.type} onChange={(e) => setDraftPub({ ...draftPub, type: e.target.value as PublicationType })} className="w-full px-3 py-2 text-[0.84375rem] border border-[#C9CECA] bg-white">
                        {Object.values(PublicationType).map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </label>
                    <label className="block">
                      <span className="text-[0.75rem] font-semibold text-[#334354] block mb-1">Geography</span>
                      <select value={draftPub.region} onChange={(e) => setDraftPub({ ...draftPub, region: e.target.value as RegionFocus })} className="w-full px-3 py-2 text-[0.84375rem] border border-[#C9CECA] bg-white">
                        {Object.values(RegionFocus).map((r) => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </label>
                    <label className="block">
                      <span className="text-[0.75rem] font-semibold text-[#334354] block mb-1">Program</span>
                      <select value={draftPub.topic} onChange={(e) => setDraftPub({ ...draftPub, topic: e.target.value })} className="w-full px-3 py-2 text-[0.84375rem] border border-[#C9CECA] bg-white">
                        {RESEARCH_PILLARS.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
                      </select>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <label className="block">
                      <span className="text-[0.75rem] font-semibold text-[#334354] block mb-1">Author(s)</span>
                      <input type="text" value={draftPub.author} onChange={(e) => setDraftPub({ ...draftPub, author: e.target.value })} className="w-full px-3 py-2 text-[0.84375rem] border border-[#C9CECA]" />
                    </label>
                    <label className="block">
                      <span className="text-[0.75rem] font-semibold text-[#334354] block mb-1">Date</span>
                      <input type="date" value={draftPub.publishedDate} onChange={(e) => setDraftPub({ ...draftPub, publishedDate: e.target.value })} className="w-full px-3 py-2 text-[0.84375rem] font-mono border border-[#C9CECA]" />
                    </label>
                    <label className="flex items-center gap-2 pt-5 text-[0.84375rem] text-[#111C24]">
                      <input type="checkbox" checked={Boolean(draftPub.featured)} onChange={(e) => setDraftPub({ ...draftPub, featured: e.target.checked })} className="w-4 h-4 accent-[#111C24]" />
                      Feature on Homepage Hero
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-[0.75rem] font-semibold text-[#334354] block mb-1">Executive Summary</span>
                    <textarea rows={3} value={draftPub.summary} onChange={(e) => setDraftPub({ ...draftPub, summary: e.target.value })} className="w-full px-3 py-2 text-[0.875rem] border border-[#C9CECA]" />
                  </label>

                  <label className="block">
                    <span className="text-[0.75rem] font-semibold text-[#334354] block mb-1">Core Findings (one per line)</span>
                    <textarea rows={2} value={takeaways} onChange={(e) => setTakeaways(e.target.value)} className="w-full px-3 py-2 text-[0.84375rem] border border-[#C9CECA]" />
                  </label>

                  <label className="block">
                    <span className="text-[0.75rem] font-semibold text-[#334354] block mb-1">Article Body (Markdown)</span>
                    <textarea rows={10} value={draftPub.bodyMarkdown} onChange={(e) => setDraftPub({ ...draftPub, bodyMarkdown: e.target.value })} className="w-full px-3 py-2.5 text-[0.84375rem] font-mono border border-[#C9CECA]" />
                  </label>

                  <label className="block">
                    <span className="text-[0.75rem] font-semibold text-[#334354] block mb-1">Sources &amp; Reporting Notes (one per line)</span>
                    <textarea rows={2} value={sources} onChange={(e) => setSources(e.target.value)} className="w-full px-3 py-2 text-[0.84375rem] border border-[#C9CECA]" />
                  </label>
                </div>
              )}
            </div>
          </div>
        )}

        {/* POLICIES */}
        {tab === 'policies' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 bg-white border border-[#E2E5E1]">
              <div className="p-4 border-b border-[#E2E5E1] flex items-center justify-between">
                <span className="text-[0.84375rem] font-semibold text-[#111C24]">Proposals</span>
                <button type="button" onClick={() => setDraftPolicy(BLANK_POLICY())} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[0.78125rem] font-medium text-white bg-[#111C24]">
                  <Plus className="w-3.5 h-3.5" />
                  Add Proposal
                </button>
              </div>
              <div className="divide-y divide-[#E2E5E1]">
                {store.policies.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setDraftPolicy({ ...p })}
                    className={`w-full text-left p-4 ${draftPolicy.id === p.id ? 'bg-[#EEF2F1]' : 'hover:bg-[#F5F6F4]'}`}
                  >
                    <p className="font-mono text-[0.75rem] text-[#0E5A52]">{p.code} · {p.status}</p>
                    <p className="text-[0.875rem] font-semibold text-[#111C24] mt-0.5">{p.title || 'Untitled'}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#E2E5E1] p-6 space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-[#E2E5E1]">
                <h2 className="font-serif text-[1.25rem] font-semibold text-[#111C24]">Edit Policy Proposal</h2>
                <button type="button" onClick={savePolicy} className="px-4 py-1.5 text-[0.8125rem] font-semibold text-white bg-[#0E5A52]">
                  Save
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input type="text" value={draftPolicy.code} onChange={(e) => setDraftPolicy({ ...draftPolicy, code: e.target.value })} placeholder="Code" className="px-3 py-2 text-[0.84375rem] font-mono border border-[#C9CECA]" />
                <input type="text" value={draftPolicy.title} onChange={(e) => setDraftPolicy({ ...draftPolicy, title: e.target.value })} placeholder="Proposal title" className="sm:col-span-3 px-3 py-2 text-[0.875rem] border border-[#C9CECA]" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <select value={draftPolicy.region} onChange={(e) => setDraftPolicy({ ...draftPolicy, region: e.target.value as RegionFocus })} className="px-3 py-2 text-[0.84375rem] border border-[#C9CECA] bg-white">
                  {Object.values(RegionFocus).map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
                <select value={draftPolicy.horizon} onChange={(e) => setDraftPolicy({ ...draftPolicy, horizon: e.target.value as PolicyHorizon })} className="px-3 py-2 text-[0.84375rem] border border-[#C9CECA] bg-white">
                  {Object.values(PolicyHorizon).map((h) => <option key={h} value={h}>{h}</option>)}
                </select>
                <select value={draftPolicy.status} onChange={(e) => setDraftPolicy({ ...draftPolicy, status: e.target.value as PolicyStatus })} className="px-3 py-2 text-[0.84375rem] border border-[#C9CECA] bg-white">
                  {Object.values(PolicyStatus).map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <input type="text" value={draftPolicy.leadAgency} onChange={(e) => setDraftPolicy({ ...draftPolicy, leadAgency: e.target.value })} placeholder="Lead agency" className="w-full px-3 py-2 text-[0.84375rem] border border-[#C9CECA]" />
              <textarea rows={2} value={draftPolicy.problemSummary} onChange={(e) => setDraftPolicy({ ...draftPolicy, problemSummary: e.target.value })} placeholder="Diagnosis" className="w-full px-3 py-2 text-[0.84375rem] border border-[#C9CECA]" />
              <textarea rows={2} value={draftPolicy.mechanism} onChange={(e) => setDraftPolicy({ ...draftPolicy, mechanism: e.target.value })} placeholder="Mechanism" className="w-full px-3 py-2 text-[0.84375rem] border border-[#C9CECA]" />
              <input type="text" value={draftPolicy.kpiTarget} onChange={(e) => setDraftPolicy({ ...draftPolicy, kpiTarget: e.target.value })} placeholder="Target KPI" className="w-full px-3 py-2 text-[0.84375rem] border border-[#C9CECA]" />
            </div>
          </div>
        )}

        {/* INDICATORS */}
        {tab === 'indicators' && (
          <div className="space-y-8">
            <section className="bg-white border border-[#E2E5E1] overflow-hidden">
              <div className="p-5 border-b border-[#E2E5E1] flex items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif text-[1.25rem] font-semibold text-[#111C24]">Pakistan Macroeconomic Series</h2>
                  <p className="text-[0.8125rem] text-[#5A6775]">Updates appear immediately across the Overview hero and Indicators dashboard.</p>
                </div>
                <button type="button" onClick={addMacroYear} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[0.8125rem] font-medium text-white bg-[#111C24]">
                  <Plus className="w-3.5 h-3.5" />
                  Add Year
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[0.8125rem] tabular-nums">
                  <thead>
                    <tr className="bg-[#EEF2F1] border-b border-[#C9CECA]">
                      <th className="py-2.5 px-3 font-semibold">FY</th>
                      <th className="py-2.5 px-3 font-semibold">GDP %</th>
                      <th className="py-2.5 px-3 font-semibold">CPI %</th>
                      <th className="py-2.5 px-3 font-semibold">Rate %</th>
                      <th className="py-2.5 px-3 font-semibold">Remit $B</th>
                      <th className="py-2.5 px-3 font-semibold">Exports $B</th>
                      <th className="py-2.5 px-3 font-semibold">CA $B</th>
                      <th className="py-2.5 px-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E5E1]">
                    {store.macroSeries.map((r, idx) => (
                      <tr key={`${r.fy}-${idx}`}>
                        <td className="p-2"><input value={r.fy} onChange={(e) => updateMacro(idx, 'fy', e.target.value)} className="w-16 px-2 py-1 font-mono border border-[#E2E5E1]" /></td>
                        <td className="p-2"><input type="number" step="0.01" value={r.gdpGrowth} onChange={(e) => updateMacro(idx, 'gdpGrowth', e.target.value)} className="w-20 px-2 py-1 font-mono border border-[#E2E5E1]" /></td>
                        <td className="p-2"><input type="number" step="0.01" value={r.cpiInflation} onChange={(e) => updateMacro(idx, 'cpiInflation', e.target.value)} className="w-20 px-2 py-1 font-mono border border-[#E2E5E1]" /></td>
                        <td className="p-2"><input type="number" step="0.25" value={r.policyRateEnd} onChange={(e) => updateMacro(idx, 'policyRateEnd', e.target.value)} className="w-20 px-2 py-1 font-mono border border-[#E2E5E1]" /></td>
                        <td className="p-2"><input type="number" step="0.1" value={r.remittancesUsdB} onChange={(e) => updateMacro(idx, 'remittancesUsdB', e.target.value)} className="w-20 px-2 py-1 font-mono border border-[#E2E5E1]" /></td>
                        <td className="p-2"><input type="number" step="0.1" value={r.goodsExportsUsdB} onChange={(e) => updateMacro(idx, 'goodsExportsUsdB', e.target.value)} className="w-20 px-2 py-1 font-mono border border-[#E2E5E1]" /></td>
                        <td className="p-2"><input type="number" step="0.1" value={r.currentAccountUsdB} onChange={(e) => updateMacro(idx, 'currentAccountUsdB', e.target.value)} className="w-20 px-2 py-1 font-mono border border-[#E2E5E1]" /></td>
                        <td className="p-2">
                          <select value={r.dataStatus} onChange={(e) => updateMacro(idx, 'dataStatus', e.target.value)} className="px-2 py-1 border border-[#E2E5E1] bg-white">
                            <option value="Revised">Revised</option>
                            <option value="Provisional">Provisional</option>
                            <option value="Estimate">Estimate</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="bg-white border border-[#E2E5E1] overflow-hidden">
              <div className="p-5 border-b border-[#E2E5E1]">
                <h2 className="font-serif text-[1.25rem] font-semibold text-[#111C24]">Sindh Revenue Board (SRB) Series</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[0.8125rem] tabular-nums">
                  <thead>
                    <tr className="bg-[#EEF2F1] border-b border-[#C9CECA]">
                      <th className="py-2.5 px-3 font-semibold">FY</th>
                      <th className="py-2.5 px-3 font-semibold">PKR Billions</th>
                      <th className="py-2.5 px-3 font-semibold">YoY %</th>
                      <th className="py-2.5 px-3 font-semibold">Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E5E1]">
                    {store.srbSeries.map((r, idx) => (
                      <tr key={`${r.fy}-${idx}`}>
                        <td className="p-2"><input value={r.fy} onChange={(e) => updateSrb(idx, 'fy', e.target.value)} className="w-16 px-2 py-1 font-mono border border-[#E2E5E1]" /></td>
                        <td className="p-2"><input type="number" step="0.1" value={r.srbCollectionPkrB} onChange={(e) => updateSrb(idx, 'srbCollectionPkrB', e.target.value)} className="w-24 px-2 py-1 font-mono border border-[#E2E5E1]" /></td>
                        <td className="p-2"><input type="number" step="0.1" value={r.yoyGrowthPct ?? ''} onChange={(e) => updateSrb(idx, 'yoyGrowthPct', e.target.value)} placeholder="—" className="w-20 px-2 py-1 font-mono border border-[#E2E5E1]" /></td>
                        <td className="p-2"><input value={r.note} onChange={(e) => updateSrb(idx, 'note', e.target.value)} className="w-full min-w-[260px] px-2 py-1 border border-[#E2E5E1]" /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}

        {/* EVENTS */}
        {tab === 'events' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 bg-white border border-[#E2E5E1]">
              <div className="p-4 border-b border-[#E2E5E1] flex items-center justify-between">
                <span className="text-[0.84375rem] font-semibold text-[#111C24]">Scheduled Forums</span>
                <button
                  type="button"
                  onClick={() => {
                    const fresh = BLANK_EVENT();
                    setDraftEvent(fresh);
                    setSpeakersText('');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[0.78125rem] font-medium text-white bg-[#111C24]"
                >
                  <Plus className="w-3.5 h-3.5" />
                  New Event
                </button>
              </div>
              <div className="divide-y divide-[#E2E5E1]">
                {store.events.map((evt) => (
                  <button
                    key={evt.id}
                    type="button"
                    onClick={() => {
                      setDraftEvent({ ...evt });
                      setSpeakersText(evt.speakers.join(', '));
                    }}
                    className={`w-full text-left p-4 ${draftEvent.id === evt.id ? 'bg-[#EEF2F1]' : 'hover:bg-[#F5F6F4]'}`}
                  >
                    <p className="text-[0.75rem] text-[#0E5A52] font-medium">{evt.date} · {evt.format}</p>
                    <p className="text-[0.875rem] font-semibold text-[#111C24] mt-0.5">{evt.title || 'Untitled Event'}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#E2E5E1] p-6 space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-[#E2E5E1]">
                <h2 className="font-serif text-[1.25rem] font-semibold text-[#111C24]">Edit Event</h2>
                <button type="button" onClick={saveEvent} className="px-4 py-1.5 text-[0.8125rem] font-semibold text-white bg-[#0E5A52]">
                  Save Event
                </button>
              </div>
              <input type="text" value={draftEvent.title} onChange={(e) => setDraftEvent({ ...draftEvent, title: e.target.value })} placeholder="Event title" className="w-full px-3 py-2 text-[0.9rem] border border-[#C9CECA]" />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <select value={draftEvent.format} onChange={(e) => setDraftEvent({ ...draftEvent, format: e.target.value as ThinkTankEvent['format'] })} className="px-3 py-2 text-[0.84375rem] border border-[#C9CECA] bg-white">
                  <option value="Public Symposium">Public Symposium</option>
                  <option value="Policy Roundtable">Policy Roundtable</option>
                  <option value="Virtual Briefing">Virtual Briefing</option>
                  <option value="Research Seminar">Research Seminar</option>
                </select>
                <input type="date" value={draftEvent.date} onChange={(e) => setDraftEvent({ ...draftEvent, date: e.target.value })} className="px-3 py-2 text-[0.84375rem] font-mono border border-[#C9CECA]" />
                <input type="text" value={draftEvent.timeLabel} onChange={(e) => setDraftEvent({ ...draftEvent, timeLabel: e.target.value })} placeholder="Time" className="px-3 py-2 text-[0.84375rem] border border-[#C9CECA]" />
              </div>
              <input type="text" value={draftEvent.location} onChange={(e) => setDraftEvent({ ...draftEvent, location: e.target.value })} placeholder="Location" className="w-full px-3 py-2 text-[0.84375rem] border border-[#C9CECA]" />
              <textarea rows={3} value={draftEvent.summary} onChange={(e) => setDraftEvent({ ...draftEvent, summary: e.target.value })} placeholder="Summary" className="w-full px-3 py-2 text-[0.84375rem] border border-[#C9CECA]" />
              <input type="text" value={speakersText} onChange={(e) => setSpeakersText(e.target.value)} placeholder="Speakers (comma separated)" className="w-full px-3 py-2 text-[0.84375rem] border border-[#C9CECA]" />
              <label className="flex items-center gap-2 text-[0.84375rem] text-[#111C24]">
                <input type="checkbox" checked={draftEvent.isUpcoming} onChange={(e) => setDraftEvent({ ...draftEvent, isUpcoming: e.target.checked })} className="w-4 h-4 accent-[#111C24]" />
                Show under Upcoming Events
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
