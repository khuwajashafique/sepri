/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import AboutView from './components/AboutView';
import EditorialDesk from './components/EditorialDesk';
import EventsView from './components/EventsView';
import Footer from './components/Footer';
import Header from './components/Header';
import HomePage from './components/HomePage';
import IndicatorsDashboard from './components/IndicatorsDashboard';
import PolicyAgenda from './components/PolicyAgenda';
import PublicationReader from './components/PublicationReader';
import ResearchLibrary from './components/ResearchLibrary';
import { AppView, InstituteStore, Publication, PublicationStatus } from './types/thinktank';
import { loadStore, saveStore } from './utils/storage';

export default function App() {
  const [store, setStore] = useState<InstituteStore>(() => loadStore());
  const [activeView, setActiveView] = useState<AppView>('home');
  const [readingPubId, setReadingPubId] = useState<string | null>(null);
  const [libraryTopic, setLibraryTopic] = useState<string>('All');
  const [editingPub, setEditingPub] = useState<Publication | null>(null);
  const [mountKey, setMountKey] = useState(0);

  useEffect(() => {
    saveStore(store);
  }, [store]);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const navigate = (view: AppView) => {
    setActiveView(view);
    setReadingPubId(null);
    if (view === 'research') {
      setLibraryTopic('All');
      setMountKey((k) => k + 1);
    }
    if (view === 'editorial') {
      setEditingPub(null);
      setMountKey((k) => k + 1);
    }
    scrollTop();
  };

  const openPublication = (pub: Publication) => {
    setReadingPubId(pub.id);
    setActiveView('research');
    scrollTop();
  };

  const exploreTopic = (topicId: string) => {
    setLibraryTopic(topicId);
    setReadingPubId(null);
    setActiveView('research');
    setMountKey((k) => k + 1);
    scrollTop();
  };

  const openEditorialForPub = (pub: Publication | null) => {
    setEditingPub(pub);
    setReadingPubId(null);
    setActiveView('editorial');
    setMountKey((k) => k + 1);
    scrollTop();
  };

  const toggleEventRsvp = (eventId: string) => {
    setStore((prev) => {
      const exists = prev.rsvpedEventIds.includes(eventId);
      return {
        ...prev,
        rsvpedEventIds: exists
          ? prev.rsvpedEventIds.filter((id) => id !== eventId)
          : [...prev.rsvpedEventIds, eventId],
      };
    });
  };

  const handleSubscribe = (email: string): boolean => {
    const normalized = email.toLowerCase();
    if (store.subscribedEmails.includes(normalized)) return false;
    setStore((prev) => ({
      ...prev,
      subscribedEmails: [...prev.subscribedEmails, normalized],
    }));
    return true;
  };

  const readingPub = readingPubId
    ? store.publications.find((p) => p.id === readingPubId) || null
    : null;

  const relatedPubs = readingPub
    ? store.publications.filter(
        (p) => p.id !== readingPub.id && p.status !== PublicationStatus.Draft
      )
    : [];

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#0F1C2A]">
      <Header
        activeView={activeView}
        onNavigate={navigate}
        onOpenEditorial={() => openEditorialForPub(null)}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <HomePage
            publications={store.publications}
            policies={store.policies}
            events={store.events}
            macroSeries={store.macroSeries}
            srbSeries={store.srbSeries}
            onOpenPublication={openPublication}
            onExploreTopic={exploreTopic}
            onGoToResearch={() => navigate('research')}
            onGoToIndicators={() => navigate('indicators')}
            onGoToPolicy={() => navigate('policy')}
            onGoToEvents={() => navigate('events')}
            onSubscribe={handleSubscribe}
          />
        )}

        {activeView === 'research' && readingPub && (
          <PublicationReader
            publication={readingPub}
            relatedPublications={relatedPubs}
            onBack={() => {
              setReadingPubId(null);
              scrollTop();
            }}
            onOpenPublication={openPublication}
            onEdit={(pub) => openEditorialForPub(pub)}
          />
        )}

        {activeView === 'research' && !readingPub && (
          <ResearchLibrary
            key={`lib-${mountKey}`}
            publications={store.publications}
            initialTopicFilter={libraryTopic}
            onOpenPublication={openPublication}
          />
        )}

        {activeView === 'indicators' && (
          <IndicatorsDashboard
            macroSeries={store.macroSeries}
            srbSeries={store.srbSeries}
          />
        )}

        {activeView === 'policy' && (
          <PolicyAgenda
            policies={store.policies}
            publications={store.publications}
            onOpenPublication={openPublication}
          />
        )}

        {activeView === 'events' && (
          <EventsView
            events={store.events}
            rsvpedEventIds={store.rsvpedEventIds}
            onToggleRsvp={toggleEventRsvp}
          />
        )}

        {activeView === 'about' && <AboutView />}

        {activeView === 'editorial' && (
          <EditorialDesk
            key={`desk-${mountKey}`}
            store={store}
            editingPublication={editingPub}
            onUpdateStore={setStore}
            onOpenPublished={openPublication}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
