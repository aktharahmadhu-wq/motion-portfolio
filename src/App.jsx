import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import ScrollCanvas from './components/ScrollCanvas';
import CosmicBackdrop from './components/CosmicBackdrop';
import ScrollProgressRail from './components/ScrollProgressRail';
import CinematicIntro from './components/CinematicIntro';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import EngineeringUniverse from './components/EngineeringUniverse';
import EducationSection from './components/EducationSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import {
  DEFAULT_CERTIFICATES,
  DEFAULT_EXPERIENCE,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
} from './data/portfolioData';

const CertificationsOrbit = lazy(() =>
  import('./components/CertificationsOrbit')
);
const LeadershipSection = lazy(() => import('./components/LeadershipSection'));
const AchievementsSection = lazy(() =>
  import('./components/AchievementsSection')
);
const ContactSection = lazy(() => import('./components/ContactSection'));
const Footer = lazy(() => import('./components/Footer'));
const PortfolioManagerModal = lazy(() =>
  import('./components/PortfolioManagerModal')
);
const AdminAuthModal = lazy(() => import('./components/AdminAuthModal'));

const STORAGE_KEYS = {
  profile: 'akthar_portfolio_profile_v3_2026',
  certificates: 'akthar_portfolio_certs_v5_2026',
  projects: 'akthar_portfolio_projects_v3_2026',
  experience: 'akthar_portfolio_experience_v3_2026',
};

const ADMIN_SESSION_KEY = 'akthar_admin_session_v1';
const INTRO_SESSION_KEY = 'akthar_cinematic_intro_played_v1';

function shouldPlayIntro() {
  try {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    const params = new URLSearchParams(window.location.search);
    if (params.has('admin') || window.location.hash === '#admin') {
      return false;
    }
    return sessionStorage.getItem(INTRO_SESSION_KEY) !== 'true';
  } catch {
    return false;
  }
}

function loadStored(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [profile, setProfile] = useState(() =>
    loadStored(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  );
  const [certificates, setCertificates] = useState(() =>
    loadStored(STORAGE_KEYS.certificates, DEFAULT_CERTIFICATES)
  );
  const [projects, setProjects] = useState(() =>
    loadStored(STORAGE_KEYS.projects, DEFAULT_PROJECTS)
  );
  const [experience, setExperience] = useState(() =>
    loadStored(STORAGE_KEYS.experience, DEFAULT_EXPERIENCE)
  );

  const [introState, setIntroState] = useState(() => {
    const play = shouldPlayIntro();
    return { show: play, revealed: !play };
  });

  const handleIntroReveal = useCallback(() => {
    setIntroState((prev) =>
      prev.revealed ? prev : { ...prev, revealed: true }
    );
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch {
      // Ignore sessionStorage errors
    }
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroState({ show: false, revealed: true });
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch {
      // Ignore sessionStorage errors
    }
  }, []);

  const [isAdmin, setIsAdmin] = useState(() => {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const [managerState, setManagerState] = useState({
    isOpen: false,
    tab: 'certificates',
    editCert: null,
  });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [inspectedExternalProject, setInspectedExternalProject] =
    useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.certificates,
        JSON.stringify(certificates)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [certificates]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(projects));
    } catch {
      // Ignore storage quota errors
    }
  }, [projects]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.experience,
        JSON.stringify(experience)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [experience]);

  // Discreet owner triggers: ?admin, #admin, or Ctrl+Shift+A / Cmd+Shift+A
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has('admin') || window.location.hash === '#admin') {
      if (isAdmin) {
        setManagerState({ isOpen: true, tab: 'certificates', editCert: null });
      } else {
        setAuthModalOpen(true);
      }
    }

    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        if (isAdmin) {
          setManagerState({ isOpen: true, tab: 'certificates', editCert: null });
        } else {
          setAuthModalOpen(true);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAdmin]);

  const openManager = (tab = 'certificates') => {
    if (!isAdmin) {
      setAuthModalOpen(true);
      return;
    }
    setManagerState({ isOpen: true, tab, editCert: null });
  };

  const handleRequestAdminUnlock = () => {
    if (isAdmin) {
      setManagerState({ isOpen: true, tab: 'certificates', editCert: null });
    } else {
      setAuthModalOpen(true);
    }
  };

  const handleUnlockSuccess = () => {
    setIsAdmin(true);
    try {
      sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
    } catch {
      // Ignore sessionStorage errors
    }
    setAuthModalOpen(false);
    setManagerState({ isOpen: true, tab: 'certificates', editCert: null });
  };

  const handleLockAdmin = () => {
    setIsAdmin(false);
    setManagerState((prev) => ({ ...prev, isOpen: false, editCert: null }));
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore sessionStorage errors
    }
  };

  const resetDefaults = () => {
    setProfile(DEFAULT_PROFILE);
    setCertificates(DEFAULT_CERTIFICATES);
    setProjects(DEFAULT_PROJECTS);
    setExperience(DEFAULT_EXPERIENCE);
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
  };

  const handleSelectProjectByTitle = (title) => {
    const match = projects.find(
      (p) => p.title.toLowerCase() === title.toLowerCase()
    );
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (match) {
      setInspectedExternalProject(match);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[#F5F5F5] overflow-x-clip">
        {introState.show && (
          <CinematicIntro
            onRevealHomepage={handleIntroReveal}
            onComplete={handleIntroComplete}
          />
        )}

        {/* Preserved Original Scroll Animation Canvas (Exact Monochrome Colours, Speed & Timing) */}
        <ScrollCanvas />

        {/* Lightweight Native 2D Golden Particle Field */}
        <CosmicBackdrop />

        {/* Top Scroll Progress Hairline, Desktop Chapter Rail & Ctrl+K Palette */}
        <ScrollProgressRail
          isAdmin={isAdmin}
          isPaletteOpen={paletteOpen}
          setPaletteOpen={setPaletteOpen}
          onOpenManager={openManager}
        />

        {/* Sticky Black & Gold Navigation + Prominent Download Resume */}
        <Navbar
          profile={profile}
          isAdmin={isAdmin}
          introRevealed={introState.revealed}
          onOpenManager={openManager}
          onOpenPalette={() => setPaletteOpen(true)}
          onRequestAdminUnlock={handleRequestAdminUnlock}
          onLockAdmin={handleLockAdmin}
        />

        {/* Main Portfolio Sections */}
        <main className="relative z-10">
          <HeroSection profile={profile} introRevealed={introState.revealed} />
          <AboutSection profile={profile} />
          <EngineeringUniverse
            onSelectProjectByTitle={handleSelectProjectByTitle}
          />
          <EducationSection />
          <ExperienceSection
            items={experience}
            isAdmin={isAdmin}
            onOpenManager={openManager}
          />
          <SkillsSection />
          <ProjectsSection
            projects={projects}
            isAdmin={isAdmin}
            onOpenManager={openManager}
            externalProjectToInspect={inspectedExternalProject}
            onClearExternalInspect={() => setInspectedExternalProject(null)}
          />

          <Suspense fallback={null}>
            <CertificationsOrbit
              certificates={certificates}
              isAdmin={isAdmin}
              onOpenManager={openManager}
            />
            <LeadershipSection />
            <AchievementsSection certificates={certificates} />
            <ContactSection profile={profile} />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer profile={profile} />
        </Suspense>

        {isAdmin && (
          <Suspense fallback={null}>
            <PortfolioManagerModal
              isOpen={managerState.isOpen}
              initialTab={managerState.tab}
              initialEditCert={managerState.editCert}
              onClose={() =>
                setManagerState((prev) => ({
                  ...prev,
                  isOpen: false,
                  editCert: null,
                }))
              }
              profile={profile}
              setProfile={setProfile}
              certificates={certificates}
              setCertificates={setCertificates}
              projects={projects}
              setProjects={setProjects}
              experience={experience}
              setExperience={setExperience}
              onResetDefaults={resetDefaults}
              onLockAdmin={handleLockAdmin}
            />
          </Suspense>
        )}

        <Suspense fallback={null}>
          <AdminAuthModal
            isOpen={authModalOpen}
            onClose={() => setAuthModalOpen(false)}
            onUnlock={handleUnlockSuccess}
          />
        </Suspense>
      </div>
    </MotionConfig>
  );
}
