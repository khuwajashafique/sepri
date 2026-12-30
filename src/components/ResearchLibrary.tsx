import { ArrowRight, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { RESEARCH_PILLARS } from '../data/seedData';
import {
  Publication,
  PublicationStatus,
  PublicationType,
  RegionFocus,
} from '../types/thinktank';
import { formatDateEditorial } from '../utils/storage';
import EditorialImage from './EditorialImage';

interface ResearchLibraryProps {
  publications: Publication[];
  initialTopicFilter?: string;
  onOpenPublication: (pub: Publication) => void;
}

const FORMAT_OPTIONS: ('All' | PublicationType)[] = [
  'All',
  PublicationType.ResearchReport,
  PublicationType.PolicyBrief,
  PublicationType.WorkingPaper,
  PublicationType.DataNote,
];

export default function ResearchLibrary({
  publications,
  initialTopicFilter = 'All',
  onOpenPublication,
}: ResearchLibraryProps) {
  const [search, setSearch] = useState('');
  const [format, setFormat] = useState<'All' | PublicationType>('All');
  const [topic, setTopic] = useState<string>(initialTopicFilter);
  const [region, setRegion] = useState<'All' | RegionFocus>('All');

  const livePubs = useMemo(
    () =>
      publications
        .filter((p) => p.status !== PublicationStatus.Draft)
        .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate)),
    [publications]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return livePubs.filter((pub) => {
      if (format !== 'All' && pub.type !== format) return false;
      if (topic !== 'All' && pub.topic !== topic) return false;
      if (region !== 'All' && pub.region !== region) return false;
      if (!q) return true;
      return (
        pub.title.toLowerCase().includes(q) ||
        pub.summary.toLowerCase().includes(q) ||
        pub.author.toLowerCase().includes(q) ||
        pub.refCode.toLowerCase().includes(q)
      );
    });
  }, [livePubs, search, format, topic, region]);

  const topTwo = useMemo(
    () => (format === 'All' && topic === 'All' && region === 'All' && !search.trim() ? filtered.filter((p) => p.coverImage).slice(0, 2) : []),
    [filtered, format, topic, region, search]
  );

  return (
    <div>
      {/* Navy Band Page Header */}
      <section className="bg-[#0B1F33] text-white py-12 sm:py-14">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <p className="text-[0.8125rem] font-medium text-[#7AD5CD] mb-2">
            Publications Archive
          </p>
          <h1 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-tight text-white">
            Research Library
          </h1>
          <p className="mt-3 text-[1rem] text-white/75 max-w-2xl">
            Peer-reviewed reports, policy briefs, working papers, and quantitative notes on
            Pakistan’s macroeconomic trajectory and Sindh’s structural growth.
          </p>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-12">
        {/* Controls Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E0DDD5]">
          <div
            role="group"
            aria-label="Filter by format"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EFEDE7] border border-[#E0DDD5] w-fit"
          >
            {FORMAT_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setFormat(opt)}
                className={`px-3 py-1.5 text-[0.8125rem] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  format === opt
                    ? 'bg-white text-[#0B1F33] border border-[#E0DDD5]'
                    : 'text-[#5A6775] hover:text-[#0B1F33] border border-transparent'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#5A6775] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search publications..."
                aria-label="Search publications"
                className="w-full sm:w-60 pl-9 pr-3 py-2 text-[0.875rem] bg-white border border-[#C5C0B6] text-[#0B1F33]"
              />
            </div>

            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              aria-label="Filter by program"
              className="px-3 py-2 text-[0.875rem] bg-white border border-[#C5C0B6] text-[#0B1F33]"
            >
              <option value="All">All Programs</option>
              {RESEARCH_PILLARS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>

            <select
              value={region}
              onChange={(e) => setRegion(e.target.value as 'All' | RegionFocus)}
              aria-label="Filter by geography"
              className="px-3 py-2 text-[0.875rem] bg-white border border-[#C5C0B6] text-[#0B1F33]"
            >
              <option value="All">All Regions</option>
              {Object.values(RegionFocus).map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Highlighted 2-Column Editorial Cards when browsing unfiltered */}
        {topTwo.length === 2 && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 pb-12 border-b border-[#E0DDD5]">
            {topTwo.map((pub) => (
              <article key={pub.id} className="group bg-white border border-[#E0DDD5] flex flex-col">
                <button
                  type="button"
                  onClick={() => onOpenPublication(pub)}
                  className="aspect-[16/9] w-full overflow-hidden bg-[#EFEDE7] border-b border-[#E0DDD5] block"
                >
                  <EditorialImage
                    src={pub.coverImage}
                    alt={pub.title}
                    title={pub.title}
                    className="w-full h-full transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <p className="text-[0.78125rem] font-medium text-[#0D736B]">
                    {pub.type} · {pub.region}
                  </p>
                  <h2 className="mt-2 font-serif text-[1.45rem] leading-snug font-semibold text-[#0B1F33]">
                    <button
                      type="button"
                      onClick={() => onOpenPublication(pub)}
                      className="text-left hover:text-[#0D736B] transition-colors"
                    >
                      {pub.title}
                    </button>
                  </h2>
                  <p className="mt-2.5 text-[0.9rem] leading-relaxed text-[#334354] flex-1">
                    {pub.summary}
                  </p>
                  <p className="mt-5 pt-4 border-t border-[#E0DDD5] text-[0.8125rem] text-[#5A6775] flex items-center justify-between gap-3">
                    <span className="truncate">{pub.author}</span>
                    <span className="tabular-nums shrink-0">{formatDateEditorial(pub.publishedDate)}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Authoritative Archive List */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[0.84375rem] text-[#5A6775]">
              Showing <span className="font-mono font-semibold text-[#0B1F33]">{filtered.length}</span>{' '}
              publication{filtered.length === 1 ? '' : 's'}
            </p>
            {(format !== 'All' || topic !== 'All' || region !== 'All' || search) && (
              <button
                type="button"
                onClick={() => {
                  setFormat('All');
                  setTopic('All');
                  setRegion('All');
                  setSearch('');
                }}
                className="text-[0.8125rem] font-medium text-[#0D736B] hover:text-[#0B1F33]"
              >
                Clear filters
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white border border-[#E0DDD5] p-12 text-center">
              <p className="font-serif text-[1.2rem] text-[#0B1F33]">No publications match these filters.</p>
              <p className="mt-1 text-[0.875rem] text-[#5A6775]">Try broadening your search terms or clearing active filters.</p>
            </div>
          ) : (
            <div className="border-t border-[#0B1F33] divide-y divide-[#E0DDD5]">
              {filtered.map((pub) => (
                <article
                  key={pub.id}
                  className="py-7 grid grid-cols-1 md:grid-cols-12 gap-5 items-start hover:bg-white/70 px-3 -mx-3 transition-colors"
                >
                  <div className="md:col-span-3">
                    <p className="font-mono text-[0.78125rem] text-[#0B1F33] font-medium">
                      {pub.refCode}
                    </p>
                    <p className="mt-1 text-[0.8125rem] text-[#0D736B] font-medium">{pub.type}</p>
                    <p className="mt-1 text-[0.78125rem] text-[#5A6775] tabular-nums">
                      {formatDateEditorial(pub.publishedDate)} · {pub.readTimeMinutes} min
                    </p>
                  </div>

                  <div className="md:col-span-7">
                    <h3 className="font-serif text-[1.35rem] leading-snug font-semibold text-[#0B1F33]">
                      <button
                        type="button"
                        onClick={() => onOpenPublication(pub)}
                        className="text-left hover:text-[#0D736B] transition-colors"
                      >
                        {pub.title}
                      </button>
                    </h3>
                    <p className="mt-2 text-[0.9rem] leading-relaxed text-[#334354] line-clamp-2">
                      {pub.summary}
                    </p>
                    <p className="mt-2.5 text-[0.8125rem] text-[#5A6775]">
                      <span className="font-medium text-[#0B1F33]">{pub.author}</span> · {pub.region}
                    </p>
                  </div>

                  <div className="md:col-span-2 md:text-right pt-1">
                    <button
                      type="button"
                      onClick={() => onOpenPublication(pub)}
                      className="inline-flex items-center gap-1.5 text-[0.84375rem] font-semibold text-[#0B1F33] hover:text-[#0D736B] whitespace-nowrap"
                    >
                      Read Paper
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
