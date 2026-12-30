import { ArrowLeft, Check, Copy, Edit3, Printer } from 'lucide-react';
import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Publication } from '../types/thinktank';
import { formatCitation, formatDateEditorial } from '../utils/storage';
import EditorialImage from './EditorialImage';

interface PublicationReaderProps {
  publication: Publication;
  relatedPublications: Publication[];
  onBack: () => void;
  onOpenPublication: (pub: Publication) => void;
  onEdit: (pub: Publication) => void;
}

export default function PublicationReader({
  publication,
  relatedPublications,
  onBack,
  onOpenPublication,
  onEdit,
}: PublicationReaderProps) {
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(formatCitation(publication));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="bg-white">
      {/* Reading progress hairline */}
      <div className="no-print sticky top-[67px] z-30 h-[2px] w-full bg-[#EEF2F1]">
        <div
          className="h-full bg-[#0E5A52] transition-[width] duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Deep Navy Article Header */}
      <div className="bg-[#0E5A52] text-white py-12 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-8">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 text-[0.84375rem] font-medium text-white/80 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Research Library
            </button>
            <button
              type="button"
              onClick={() => onEdit(publication)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[0.78125rem] font-medium text-white/90 border border-white/25 hover:bg-white/10 transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5" />
              Edit Paper
            </button>
          </div>

          <p className="text-[0.8125rem] text-[#8FE0D6] font-medium mb-3">
            {publication.type} · {publication.region} · {formatDateEditorial(publication.publishedDate)} · {publication.readTimeMinutes} min read
          </p>
          <h1 className="font-serif text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.1] font-semibold tracking-tight text-white max-w-4xl">
            {publication.title}
          </h1>
          <p className="mt-4 text-[1.125rem] leading-relaxed text-white/80 max-w-3xl">
            {publication.subtitle}
          </p>
          <div className="mt-7 pt-5 border-t border-white/15 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.9rem]">
            <span className="font-semibold text-white">{publication.author}</span>
            <span className="text-white/65">{publication.authorRole}</span>
          </div>
        </div>
      </div>

      {/* Main Reading Canvas */}
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8">
          {publication.coverImage && (
            <figure className="mb-10">
              <div className="aspect-[16/9] w-full overflow-hidden border border-[#E2E5E1] bg-[#EEF2F1]">
                <EditorialImage
                  src={publication.coverImage}
                  alt={publication.title}
                  title={publication.title}
                  className="w-full h-full"
                />
              </div>
              {publication.coverCaption && (
                <figcaption className="mt-2.5 text-[0.8125rem] font-serif italic text-[#5A6775]">
                  {publication.coverCaption}
                </figcaption>
              )}
            </figure>
          )}

          {/* Executive Summary Box */}
          <section className="p-6 sm:p-8 bg-[#F5F6F4] border border-[#E2E5E1] mb-10">
            <h2 className="font-serif text-[1.25rem] font-semibold text-[#111C24] mb-3">
              Executive Summary
            </h2>
            <p className="text-[1rem] leading-[1.75] text-[#283847]">{publication.summary}</p>
            {publication.keyTakeaways.length > 0 && (
              <div className="mt-6 pt-5 border-t border-[#D6D2C9]">
                <h3 className="text-[0.84375rem] font-semibold text-[#111C24] mb-3">
                  Core Findings
                </h3>
                <ul className="space-y-2.5 text-[0.9375rem] leading-relaxed text-[#283847] list-disc pl-5">
                  {publication.keyTakeaways.map((k, i) => (
                    <li key={i}>{k}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* Prose */}
          <div className="editorial-prose max-w-[68ch]">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{publication.bodyMarkdown}</ReactMarkdown>
          </div>

          {/* Recommendations Matrix */}
          {publication.recommendations.length > 0 && (
            <section className="mt-14 pt-8 border-t border-[#111C24]">
              <h2 className="font-serif text-[1.55rem] font-semibold text-[#111C24]">
                Policy Recommendations
              </h2>
              <div className="mt-5 overflow-x-auto border border-[#E2E5E1]">
                <table className="w-full text-left border-collapse text-[0.875rem]">
                  <thead>
                    <tr className="bg-[#EEF2F1] border-b border-[#C9CECA]">
                      <th className="py-3 px-4 font-semibold text-[#111C24] min-w-[220px]">Action</th>
                      <th className="py-3 px-4 font-semibold text-[#111C24] min-w-[150px]">Lead Agency</th>
                      <th className="py-3 px-4 font-semibold text-[#111C24] whitespace-nowrap">Horizon</th>
                      <th className="py-3 px-4 font-semibold text-[#111C24] min-w-[180px]">Expected Outcome</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E5E1] bg-white">
                    {publication.recommendations.map((rec, i) => (
                      <tr key={i} className="align-top">
                        <td className="py-3.5 px-4 font-medium text-[#111C24] leading-relaxed">{rec.action}</td>
                        <td className="py-3.5 px-4 text-[#334354]">{rec.agency}</td>
                        <td className="py-3.5 px-4 font-mono text-[0.78125rem] text-[#0E5A52] whitespace-nowrap">{rec.horizon}</td>
                        <td className="py-3.5 px-4 text-[#334354]">{rec.expectedOutcome}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Sources */}
          {publication.sources.length > 0 && (
            <section className="mt-12 pt-8 border-t border-[#E2E5E1]">
              <h2 className="font-serif text-[1.25rem] font-semibold text-[#111C24] mb-4">
                Data Sources &amp; Notes
              </h2>
              <ol className="space-y-2 text-[0.84375rem] leading-relaxed text-[#5A6775] list-decimal pl-5">
                {publication.sources.map((src, i) => (
                  <li key={i}>{src}</li>
                ))}
              </ol>
            </section>
          )}
        </div>

        {/* Clean Institutional Margin Rail */}
        <aside className="lg:col-span-4 no-print">
          <div className="lg:sticky lg:top-24 space-y-8">
            <div className="border-t-2 border-[#111C24] pt-5">
              <h3 className="text-[0.84375rem] font-semibold text-[#111C24] mb-4">
                Publication Details
              </h3>
              <dl className="divide-y divide-[#E2E5E1] text-[0.84375rem]">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#5A6775]">Reference</dt>
                  <dd className="font-mono text-[#111C24]">{publication.refCode}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#5A6775]">Format</dt>
                  <dd className="text-[#111C24]">{publication.type}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#5A6775]">Region</dt>
                  <dd className="text-[#111C24]">{publication.region}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#5A6775]">Published</dt>
                  <dd className="text-[#111C24] tabular-nums">{formatDateEditorial(publication.publishedDate)}</dd>
                </div>
              </dl>

              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={handleCopyCitation}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[0.8125rem] font-medium text-white bg-[#111C24] hover:bg-[#14304D] transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-[#8FE0D6]" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Citation Copied' : 'Copy Citation'}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[0.8125rem] font-medium text-[#111C24] border border-[#C9CECA] bg-white hover:bg-[#F5F6F4] transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  Print / Save PDF
                </button>
              </div>
            </div>

            {relatedPublications.length > 0 && (
              <div className="border-t border-[#E2E5E1] pt-6">
                <h3 className="text-[0.84375rem] font-semibold text-[#111C24] mb-4">
                  Related Reading
                </h3>
                <div className="divide-y divide-[#E2E5E1]">
                  {relatedPublications.slice(0, 3).map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => onOpenPublication(rel)}
                      className="py-3.5 block text-left group w-full"
                    >
                      <p className="text-[0.72rem] text-[#0E5A52] font-medium">
                        {rel.type} · {rel.region}
                      </p>
                      <p className="mt-1 font-serif text-[1rem] leading-snug font-semibold text-[#111C24] group-hover:text-[#0E5A52] transition-colors">
                        {rel.title}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </article>
  );
}
