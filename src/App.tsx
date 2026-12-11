import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { DetailModal, type DetailModalContent } from './components/DetailModal';
import { HeroSection } from './components/HeroSection';
import { Navbar, type ThemeMode } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResearchSection } from './components/ResearchSection';

const SECTION_IDS = ['about', 'research', 'projects', 'skills', 'contact'] as const;

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'light';
  });
  const [activeSection, setActiveSection] = useState<string>('about');
  const [hasProfilePhoto, setHasProfilePhoto] = useState<boolean>(false);
  const [modalContent, setModalContent] = useState<DetailModalContent | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage access errors in restricted frames
    }
  }, [theme]);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/profile-photo-status')
      .then((res) => (res.ok ? res.json() : { exists: false }))
      .then((data: { exists?: boolean }) => {
        if (!cancelled && typeof data.exists === 'boolean') {
          setHasProfilePhoto(data.exists);
        }
      })
      .catch(() => {
        // Graceful fallback to portrait placeholder
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#141821] dark:bg-[#161B26] dark:text-[#F1F5F9] transition-colors duration-200">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        activeSection={activeSection}
      />

      <main>
        <HeroSection hasProfilePhoto={hasProfilePhoto} />
        <AboutSection hasProfilePhoto={hasProfilePhoto} />
        <ResearchSection onSelectDetail={setModalContent} />
        <ProjectsSection onSelectDetail={setModalContent} />
        <CredentialsSection />
        <ContactSection hasProfilePhoto={hasProfilePhoto} />
      </main>

      <DetailModal content={modalContent} onClose={() => setModalContent(null)} />
    </div>
  );
}
