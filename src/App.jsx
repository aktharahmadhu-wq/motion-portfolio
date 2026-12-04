import { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import ScrollCanvas from './components/ScrollCanvas';
import CosmicBackdrop from './components/CosmicBackdrop';
import ScrollProgressRail from './components/ScrollProgressRail';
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

const STORAGE_KEYS = {
  profile: 'akthar_portfolio_profile_v3_2026',
  certificates: 'akthar_portfolio_certs_v3_2026',
  projects: 'akthar_portfolio_projects_v3_2026',
  experience: 'akthar_portfolio_experience_v3_2026',
};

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

  const openManager = (tab = 'certificates') => {
    setManagerState({ isOpen: true, tab, editCert: null });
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
        {/* Preserved Original Scroll Animation Canvas (Exact Monochrome Colours, Speed & Timing) */}
        <ScrollCanvas />

        {/* Lightweight Native 2D Golden Particle Field */}
        <CosmicBackdrop />

        {/* Top Scroll Progress Hairline, Desktop Chapter Rail & Ctrl+K Palette */}
        <ScrollProgressRail
          isPaletteOpen={paletteOpen}
          setPaletteOpen={setPaletteOpen}
          onOpenManager={openManager}
        />

        {/* Sticky Black & Gold Navigation + Prominent Download Resume */}
        <Navbar
          profile={profile}
          onOpenManager={openManager}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        {/* Main Portfolio Sections */}
        <main className="relative z-10">
          <HeroSection profile={profile} />
          <AboutSection profile={profile} />
          <EngineeringUniverse
            onSelectProjectByTitle={handleSelectProjectByTitle}
          />
          <EducationSection />
          <ExperienceSection items={experience} onOpenManager={openManager} />
          <SkillsSection />
          <ProjectsSection
            projects={projects}
            onOpenManager={openManager}
            externalProjectToInspect={inspectedExternalProject}
            onClearExternalInspect={() => setInspectedExternalProject(null)}
          />

          <Suspense fallback={null}>
            <CertificationsOrbit
              certificates={certificates}
              onOpenManager={openManager}
            />
            <LeadershipSection />
            <AchievementsSection />
            <ContactSection profile={profile} />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer profile={profile} />
        </Suspense>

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
          />
        </Suspense>
      </div>
    </MotionConfig>
  );
}
