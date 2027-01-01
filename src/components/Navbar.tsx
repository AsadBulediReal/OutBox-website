import React, { useState, useEffect, useRef } from 'react';
import {
  Download,
  Sparkles,
  Sun,
  Moon,
  Menu,
  X,
  Mail,
  ChevronDown,
  ShieldCheck,
  BookOpen,
  Scale,
  Terminal,
  HelpCircle,
  Newspaper,
  Layers,
  Info,
  Lock,
  FileText,
} from 'lucide-react';

interface NavbarProps {
  onToggleTheme: () => void;
  onOpenDownload: () => void;
  onScrollToSimulator: () => void;
}

interface ResourceItem {
  href: string;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const RESOURCE_ITEMS: ResourceItem[] = [
  {
    href: '/verify.html',
    label: 'File Checker',
    description: 'Verify downloaded file checksums locally',
    icon: ShieldCheck,
  },
  {
    href: '/guide.html',
    label: 'Transfer Guide',
    description: 'Plan large transfers & troubleshoot',
    icon: BookOpen,
  },
  {
    href: '/blog/',
    label: 'Blog',
    description: 'Tutorials & step-by-step guides',
    icon: Newspaper,
  },
  {
    href: '/about.html',
    label: 'About',
    description: 'How Outbox is built & maintained',
    icon: Info,
  },
  {
    href: '/contact.html',
    label: 'Contact Page',
    description: 'Support, bugs & feedback',
    icon: Mail,
  },
  {
    href: '/privacy.html',
    label: 'Privacy Policy',
    description: 'How data, tokens & ads are handled',
    icon: Lock,
  },
  {
    href: '/terms.html',
    label: 'Terms of Service',
    description: 'Usage terms, beta limits & license',
    icon: FileText,
  },
];

const ACTIVE_SECTION_IDS = ['simulator', 'features', 'comparison', 'quickstart', 'faq', 'contact'];

export const Navbar: React.FC<NavbarProps> = ({
  onToggleTheme,
  onOpenDownload,
  onScrollToSimulator,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.25, 0.5] }
    );

    ACTIVE_SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setResourcesOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setResourcesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleDemoClick = () => {
    setMobileMenuOpen(false);
    setResourcesOpen(false);
    onScrollToSimulator();
  };

  const navLinkClass = (isActive: boolean) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
      isActive
        ? 'text-blue-600 dark:text-blue-400 bg-blue-50/90 dark:bg-blue-500/10'
        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 border-b ${
        scrolled
          ? 'bg-white/90 dark:bg-[#060913]/90 backdrop-blur-xl border-slate-200/90 dark:border-slate-800/90 shadow-sm shadow-slate-900/5 dark:shadow-black/30'
          : 'bg-white/75 dark:bg-[#060913]/75 backdrop-blur-lg border-slate-200/60 dark:border-slate-800/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 shrink-0 text-left cursor-pointer select-none caret-transparent outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl group transition-transform active:scale-98"
          aria-label="Outbox Downloader - Home"
        >
          <div className="relative select-none pointer-events-none">
            <div className="absolute -inset-0.5 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl blur-[6px] opacity-25 group-hover:opacity-50 transition duration-300" />
            <div className="relative w-9 h-9 rounded-xl overflow-hidden shadow-sm shadow-blue-600/25 bg-blue-600 flex items-center justify-center p-1.5 border border-white/20">
              <img
                src="/outbox_icon.svg"
                alt="Outbox Icon"
                className="w-full h-full object-contain select-none pointer-events-none"
                draggable={false}
              />
            </div>
          </div>
          <div className="flex flex-col select-none pointer-events-none leading-none">
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-[17px] tracking-tight text-slate-900 dark:text-white">
                Outbox
              </span>
              <span className="hidden sm:inline px-1.5 py-[3px] rounded-md text-[9px] font-bold uppercase tracking-wider bg-amber-500/12 text-amber-700 dark:text-amber-300 border border-amber-500/25">
                Beta
              </span>
            </div>
            <span className="text-blue-600 dark:text-blue-400 font-semibold text-[11px] tracking-wide mt-0.5">
              Downloader
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-0.5 p-1 rounded-xl bg-slate-100/70 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-800/70"
        >
          <button
            type="button"
            onClick={handleDemoClick}
            className={`inline-flex items-center gap-1.5 cursor-pointer ${navLinkClass(
              activeSection === 'simulator'
            )}`}
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />
            <span>Demo</span>
          </button>
          <a href="#features" className={navLinkClass(activeSection === 'features')}>
            Features
          </a>
          <a href="#comparison" className={navLinkClass(activeSection === 'comparison')}>
            Comparison
          </a>
          <a href="#quickstart" className={navLinkClass(activeSection === 'quickstart')}>
            Setup
          </a>
          <a href="#faq" className={navLinkClass(activeSection === 'faq')}>
            FAQ
          </a>
          <a href="#contact" className={navLinkClass(activeSection === 'contact')}>
            Contact
          </a>

          {/* Resources Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setResourcesOpen(true)}
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setResourcesOpen((prev) => !prev)}
              aria-expanded={resourcesOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 cursor-pointer ${navLinkClass(
                resourcesOpen
              )}`}
            >
              <span>Resources</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  resourcesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <div
              role="menu"
              className={`absolute left-1/2 -translate-x-1/2 top-full pt-2 w-72 transition-all duration-150 origin-top ${
                resourcesOpen
                  ? 'opacity-100 scale-100 pointer-events-auto visible'
                  : 'opacity-0 scale-95 pointer-events-none invisible'
              }`}
            >
              <div className="rounded-2xl bg-white/95 dark:bg-[#0c1222]/95 backdrop-blur-xl border border-slate-200/90 dark:border-slate-800 shadow-xl shadow-slate-900/10 dark:shadow-black/50 p-2 space-y-0.5">
                {RESOURCE_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.href.startsWith('#') && activeSection === item.href.slice(1);
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setResourcesOpen(false)}
                      className={`flex items-start gap-3 p-2.5 rounded-xl transition-colors ${
                        isActive
                          ? 'bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300'
                          : 'hover:bg-slate-100/90 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      <div
                        className={`mt-0.5 p-1.5 rounded-lg border shrink-0 ${
                          isActive
                            ? 'bg-blue-100 dark:bg-blue-500/20 border-blue-200 dark:border-blue-500/30 text-blue-600 dark:text-blue-400'
                            : 'bg-slate-50 dark:bg-slate-900 border-slate-200/80 dark:border-slate-700/70 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">
                          {item.label}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                          {item.description}
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            className="w-9 h-9 inline-flex items-center justify-center rounded-xl text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80 border border-slate-200/80 dark:border-slate-800 transition-colors cursor-pointer"
            title="Toggle theme"
            aria-label="Toggle Theme"
          >
            <Sun className="hidden dark:block w-4 h-4 text-amber-400" />
            <Moon className="dark:hidden w-4 h-4 text-slate-700" />
          </button>

          <button
            type="button"
            onClick={onOpenDownload}
            className="h-9 inline-flex items-center gap-1.5 px-3.5 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-sm shadow-blue-600/25 hover:shadow-md hover:shadow-blue-600/30 transition-all transform active:scale-95 cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>
              Download<span className="hidden sm:inline"> Outbox</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden w-9 h-9 inline-flex items-center justify-center rounded-xl text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80 border border-slate-200/80 dark:border-slate-800 transition-colors cursor-pointer"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#060913]/95 backdrop-blur-xl px-4 py-4 space-y-4">
          <div className="space-y-1">
            <div className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Product
            </div>
            <button
              type="button"
              onClick={handleDemoClick}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition text-left"
            >
              <Sparkles className="w-4 h-4" />
              Interactive Demo
            </button>
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition"
            >
              <Layers className="w-4 h-4 text-slate-400" />
              Features
            </a>
            <a
              href="#comparison"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition"
            >
              <Scale className="w-4 h-4 text-slate-400" />
              Comparison
            </a>
            <a
              href="#quickstart"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition"
            >
              <Terminal className="w-4 h-4 text-slate-400" />
              Setup
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition"
            >
              <HelpCircle className="w-4 h-4 text-slate-400" />
              FAQ
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition"
            >
              <Mail className="w-4 h-4 text-slate-400" />
              Contact
            </a>
          </div>

          <div className="space-y-1 pt-3 border-t border-slate-200/70 dark:border-slate-800/70">
            <div className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Resources
            </div>
            {RESOURCE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition"
                >
                  <Icon className="w-4 h-4 text-slate-400" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
