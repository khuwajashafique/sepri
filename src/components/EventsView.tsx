import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { FORUM_IMAGE } from '../data/seedData';
import { ThinkTankEvent } from '../types/thinktank';
import { formatDateShort } from '../utils/storage';
import EditorialImage from './EditorialImage';

interface EventsViewProps {
  events: ThinkTankEvent[];
  rsvpedEventIds: string[];
  onToggleRsvp: (eventId: string) => void;
}

export default function EventsView({ events, rsvpedEventIds, onToggleRsvp }: EventsViewProps) {
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');

  const filtered = events.filter((e) => (tab === 'upcoming' ? e.isUpcoming : !e.isUpcoming));

  return (
    <div>
      {/* Navy Band with Symposium Photo */}
      <section className="relative bg-[#0E5A52] text-white overflow-hidden">
        <div className="absolute inset-0">
          <EditorialImage
            src={FORUM_IMAGE}
            alt="Policy symposium panel at Sindh Economic Policy Research Institute"
            className="w-full h-full opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E5A52]/95 via-[#0E5A52]/85 to-[#0E5A52]/70" />
        </div>
        <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <p className="text-[0.8125rem] font-medium text-[#8FE0D6] mb-2">
            Capacity Building &amp; Dialogue
          </p>
          <h1 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-tight text-white">
            Learning Hub &amp; Policy Forums
          </h1>
          <p className="mt-3 text-[1rem] text-white/80 max-w-2xl">
            Symposia, working roundtables, and technical briefings connecting economic researchers,
            provincial policymakers, and industry leaders across Karachi, Hyderabad, and online.
          </p>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-12">
        <div className="flex items-center gap-1 p-1 bg-[#EEF2F1] border border-[#E2E5E1] w-fit mb-8">
          <button
            type="button"
            onClick={() => setTab('upcoming')}
            className={`px-4 py-2 text-[0.84375rem] font-medium ${
              tab === 'upcoming' ? 'bg-white text-[#111C24] border border-[#E2E5E1]' : 'text-[#5A6775]'
            }`}
          >
            Upcoming ({events.filter((e) => e.isUpcoming).length})
          </button>
          <button
            type="button"
            onClick={() => setTab('past')}
            className={`px-4 py-2 text-[0.84375rem] font-medium ${
              tab === 'past' ? 'bg-white text-[#111C24] border border-[#E2E5E1]' : 'text-[#5A6775]'
            }`}
          >
            Past Forums ({events.filter((e) => !e.isUpcoming).length})
          </button>
        </div>

        <div className="border-t border-[#111C24] divide-y divide-[#E2E5E1]">
          {filtered.length === 0 ? (
            <p className="py-12 text-[#5A6775]">No events listed in this category.</p>
          ) : (
            filtered.map((evt) => {
              const dt = formatDateShort(evt.date);
              const registered = rsvpedEventIds.includes(evt.id);
              return (
                <article key={evt.id} className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-2">
                    <p className="font-mono text-[0.8125rem] font-semibold text-[#0E5A52] uppercase">{dt.month}</p>
                    <p className="font-serif text-[2.4rem] leading-none font-semibold text-[#111C24] tabular-nums mt-1">{dt.day}</p>
                    <p className="font-mono text-[0.75rem] text-[#5A6775] mt-1">{dt.year}</p>
                  </div>

                  <div className="md:col-span-7">
                    <p className="text-[0.8125rem] text-[#5A6775] font-medium">
                      {evt.format} · {evt.location} · {evt.timeLabel}
                    </p>
                    <h2 className="mt-2 font-serif text-[1.45rem] leading-snug font-semibold text-[#111C24]">
                      {evt.title}
                    </h2>
                    <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-[#334354]">
                      {evt.summary}
                    </p>
                    <p className="mt-3 text-[0.8125rem] text-[#5A6775]">
                      <span className="font-semibold text-[#111C24]">Featured Panel:</span>{' '}
                      {evt.speakers.join(' · ')}
                    </p>
                  </div>

                  <div className="md:col-span-3 md:text-right">
                    {evt.isUpcoming ? (
                      <>
                        <button
                          type="button"
                          onClick={() => onToggleRsvp(evt.id)}
                          className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[0.84375rem] font-semibold transition-colors whitespace-nowrap ${
                            registered
                              ? 'bg-[#0E5A52] text-white hover:bg-[#0B5D56]'
                              : 'bg-[#111C24] text-white hover:bg-[#14304D]'
                          }`}
                        >
                          {registered && <CheckCircle2 className="w-4 h-4" />}
                          {registered ? 'Seat Reserved' : 'Register to Attend'}
                        </button>
                        <p className="mt-2 text-[0.75rem] text-[#5A6775] tabular-nums">
                          {evt.registeredCount + (registered ? 1 : 0)} registered
                        </p>
                      </>
                    ) : (
                      <span className="text-[0.8125rem] font-medium text-[#5A6775]">
                        Event Concluded
                      </span>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
