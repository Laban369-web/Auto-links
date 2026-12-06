import { useEffect, useState } from 'react';
import { AppView, InfoModalType, SocialLink, SocialPlatformId, UserProfile } from './types/links';
import { clearSession, getStoredSession } from './services/authService';
import {
  createNewSocialLink,
  deleteSocialLink,
  getAnalyticsSeries,
  getLinksForUser,
  recordRealLinkClick,
  seedStarterLinksForUser,
} from './services/linksService';
import { LandingPage } from './components/LandingPage';
import { AuthScreen } from './components/AuthScreen';
import { Dashboard } from './components/Dashboard';
import { RedirectLanding } from './components/RedirectLanding';
import { InfoModal } from './components/InfoModal';

function extractRedirectSlug(hash: string): string | null {
  const match = hash.match(/^#\/go\/([^/?#]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(() => getStoredSession());
  const [redirectSlug, setRedirectSlug] = useState<string | null>(() =>
    extractRedirectSlug(window.location.hash)
  );
  const [view, setView] = useState<AppView>(() => {
    if (extractRedirectSlug(window.location.hash)) return 'redirect';
    return getStoredSession() ? 'dashboard' : 'landing';
  });

  const [links, setLinks] = useState<SocialLink[]>([]);
  const [analyticsSeries, setAnalyticsSeries] = useState(() => getAnalyticsSeries());
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);

  // Listen to hash changes for real short-link redirects (#/go/:slug)
  useEffect(() => {
    const handleHashChange = () => {
      const slug = extractRedirectSlug(window.location.hash);
      if (slug) {
        setRedirectSlug(slug);
        setView('redirect');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Load user's links whenever authenticated user changes
  useEffect(() => {
    if (user) {
      setLinks(getLinksForUser(user.uid));
      setAnalyticsSeries(getAnalyticsSeries());
    }
  }, [user]);

  const handleAuthSuccess = (authenticatedUser: UserProfile, isNewRegistration: boolean) => {
    if (isNewRegistration) {
      seedStarterLinksForUser(authenticatedUser.uid);
    }
    setUser(authenticatedUser);
    setLinks(getLinksForUser(authenticatedUser.uid));
    setView('dashboard');
  };

  const handleLogout = () => {
    clearSession();
    setUser(null);
    setView('landing');
  };

  const handleCreateLink = (payload: {
    name: string;
    platform: SocialPlatformId;
    destinationUrl: string;
    customSlug?: string;
  }) => {
    if (!user) {
      throw new Error('User must be signed in to create links.');
    }
    const created = createNewSocialLink({
      userId: user.uid,
      ...payload,
    });
    setLinks((prev) => [created, ...prev]);
    return created;
  };

  const handleTrackClick = (linkId: string) => {
    const updated = recordRealLinkClick(linkId);
    if (updated) {
      setLinks((prev) => prev.map((item) => (item.id === linkId ? updated : item)));
      setAnalyticsSeries(getAnalyticsSeries());
    }
  };

  const handleDeleteLink = (linkId: string) => {
    deleteSocialLink(linkId);
    setLinks((prev) => prev.filter((item) => item.id !== linkId));
  };

  if (view === 'redirect' && redirectSlug) {
    return (
      <RedirectLanding
        slug={redirectSlug}
        onBackToApp={() => {
          window.location.hash = '';
          setRedirectSlug(null);
          setView(user ? 'dashboard' : 'landing');
        }}
      />
    );
  }

  if (view === 'login' || view === 'register') {
    return (
      <AuthScreen
        initialMode={view}
        onSwitchMode={(mode) => setView(mode)}
        onSuccess={handleAuthSuccess}
        onBackHome={() => setView('landing')}
      />
    );
  }

  if (view === 'dashboard' && user) {
    return (
      <Dashboard
        user={user}
        links={links}
        analyticsSeries={analyticsSeries}
        onCreateLink={handleCreateLink}
        onTrackClick={handleTrackClick}
        onDeleteLink={handleDeleteLink}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <>
      <LandingPage
        onNavigateAuth={(mode) => setView(mode)}
        onOpenInfoModal={(modal) => setInfoModal(modal)}
      />
      <InfoModal modal={infoModal} onClose={() => setInfoModal(null)} />
    </>
  );
}
