import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InteractiveAppSimulator } from './components/InteractiveAppSimulator';
import { FeatureGrid } from './components/FeatureGrid';
import { HowItWorks } from './components/HowItWorks';
import { ComparisonTable } from './components/ComparisonTable';
import { QuickStartTabs } from './components/QuickStartTabs';
import { FaqSection } from './components/FaqSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { DownloadModal } from './components/DownloadModal';
import { Footer } from './components/Footer';
import { ReleaseProvider } from './context/ReleaseContext';
import { registerOutboxWebMcpTools } from './utils/webmcp';

const THEME_STORAGE_KEY = 'outbox_theme';

export function App() {
  const [isDownloadOpen, setIsDownloadOpen] = useState<boolean>(false);
  const [downloadOs, setDownloadOs] = useState<'win' | 'mac' | undefined>(undefined);

  const toggleTheme = () => {
    const nextDark = document.documentElement.classList.toggle('dark');
    document.documentElement.style.colorScheme = nextDark ? 'dark' : 'light';
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextDark ? 'dark' : 'light');
    } catch {
      // Ignore localStorage write errors
    }
  };

  const handleOpenDownload = (os?: 'win' | 'mac') => {
    setDownloadOs(os);
    setIsDownloadOpen(true);
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mediaQuery) return;

    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      try {
        const saved = localStorage.getItem(THEME_STORAGE_KEY);
        if (saved === 'dark' || saved === 'light') return;
      } catch {
        // Ignore localStorage read errors
      }
      document.documentElement.classList.toggle('dark', e.matches);
      document.documentElement.style.colorScheme = e.matches ? 'dark' : 'light';
    };

    mediaQuery.addEventListener('change', handleSystemThemeChange);
    return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
  }, []);

  useEffect(() => {
    return registerOutboxWebMcpTools(() => handleOpenDownload());
  }, []);

  const handleScrollToSimulator = () => {
    const el = document.getElementById('simulator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <ReleaseProvider>
      <div className="min-h-screen relative bg-page-gradient selection:bg-blue-600 selection:text-white transition-colors duration-200">
        {/* Top Sticky Navbar */}
        <Navbar
          onToggleTheme={toggleTheme}
          onOpenDownload={() => handleOpenDownload()}
          onScrollToSimulator={handleScrollToSimulator}
        />

        <main>
          {/* Hero Section */}
          <Hero
            onOpenDownload={handleOpenDownload}
            onScrollToSimulator={handleScrollToSimulator}
          />

          {/* Interactive App Simulator (Centerpiece) */}
          <section className="requires-js py-12 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                Interactive Web Simulator
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Try a sample download
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
                Choose a sample project, select files and pause a simulated transfer. The demo uses sample data only. It never connects to Dropbox or reads your disk.
              </p>
            </div>

            <InteractiveAppSimulator />
            <p className="mt-6 max-w-3xl mx-auto text-center text-sm leading-relaxed">
              Try the Video Production sample. Load the folders, choose Deselect All, then select only
              <strong> 02_ProRes_Proxies</strong>. You should see three files totaling 8 GiB.{' '}
              <a className="text-blue-700 dark:text-blue-300 underline" href="/guide.html">Plan a real transfer and troubleshoot problems</a>
            </p>
          </section>

          {/* Core Feature Deep-Dive Grid */}
          <FeatureGrid />

          {/* 3-Step Guided Workflow */}
          <HowItWorks />

          {/* Choosing a download method */}
          <ComparisonTable />

          {/* Setup & Quick-Start Tabs */}
          <QuickStartTabs />

          {/* About Us & Engineering Mission */}
          <AboutSection />

          {/* Frequently Asked Questions */}
          <FaqSection />

          {/* Contact Support & Engineering Form */}
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />

        {/* Download Modal */}
        <DownloadModal
          isOpen={isDownloadOpen}
          initialOs={downloadOs}
          onClose={() => setIsDownloadOpen(false)}
        />
      </div>
    </ReleaseProvider>
  );
}

export default App;
