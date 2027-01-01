/* Shared Outbox Downloader Navbar — mirrors src/components/Navbar.tsx */
(() => {
  const THEME_STORAGE_KEY = 'outbox_theme';

  const getSystemDark = () =>
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

  const applyTheme = (isDark) => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    root.classList.toggle('light', !isDark);
    root.style.colorScheme = isDark ? 'dark' : 'light';
  };

  const initTheme = () => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark') return applyTheme(true);
      if (saved === 'light') return applyTheme(false);
    } catch {
      // Ignore storage errors
    }
    applyTheme(getSystemDark());
  };

  const toggleTheme = () => {
    const nextDark = !document.documentElement.classList.contains('dark');
    applyTheme(nextDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  };

  initTheme();

  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = (event) => {
      try {
        const saved = localStorage.getItem(THEME_STORAGE_KEY);
        if (saved === 'dark' || saved === 'light') return;
      } catch {
        // Ignore storage errors
      }
      applyTheme(event.matches);
    };
    if (mq.addEventListener) mq.addEventListener('change', onSystemChange);
  }

  const ICONS = {
    sparkles:
      '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    download:
      '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    bookOpen:
      '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    scale:
      '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
    helpCircle:
      '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    layers:
      '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    shieldCheck:
      '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    newspaper:
      '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/>',
    info:
      '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    lock:
      '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    fileText:
      '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  };

  const svg = (name, className = '') => {
    const cls = className ? ` class="${className}"` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${cls} aria-hidden="true">${ICONS[name]}</svg>`;
  };

  const RESOURCE_ITEMS = [
    { href: '/verify.html', label: 'File Checker', description: 'Verify downloaded file checksums locally', icon: 'shieldCheck' },
    { href: '/guide.html', label: 'Transfer Guide', description: 'Plan large transfers & troubleshoot', icon: 'bookOpen' },
    { href: '/blog/', label: 'Blog', description: 'Tutorials & step-by-step guides', icon: 'newspaper' },
    { href: '/about.html', label: 'About', description: 'How Outbox is built & maintained', icon: 'info' },
    { href: '/contact.html', label: 'Contact Page', description: 'Support, bugs & feedback', icon: 'mail' },
    { href: '/privacy.html', label: 'Privacy Policy', description: 'How data, tokens & ads are handled', icon: 'lock' },
    { href: '/terms.html', label: 'Terms of Service', description: 'Usage terms, beta limits & license', icon: 'fileText' },
  ];

  const enhanceHeader = () => {
    const header = document.querySelector('header[data-obx-nav]');
    if (!header) return;

    const path = window.location.pathname;
    const isVerify = path === '/verify.html';
    const isBlog = path === '/blog' || path === '/blog/' || path.startsWith('/blog/');
    const isGuide = path === '/guide.html';
    const isAbout = path === '/about.html';
    const isContact = path === '/contact.html';
    const isPrivacy = path === '/privacy.html';
    const isTerms = path === '/terms.html';
    const isResourcesActive = isVerify || isBlog || isGuide || isAbout || isContact || isPrivacy || isTerms;

    const isItemActive = (href) =>
      (href === '/verify.html' && isVerify) ||
      (href === '/blog/' && isBlog) ||
      (href === '/guide.html' && isGuide) ||
      (href === '/about.html' && isAbout) ||
      (href === '/contact.html' && isContact) ||
      (href === '/privacy.html' && isPrivacy) ||
      (href === '/terms.html' && isTerms);

    const resourceDesktopHtml = RESOURCE_ITEMS.map((item) => {
      const active = isItemActive(item.href);
      return `<a href="${item.href}" role="menuitem" class="obx-nav-dropdown-item${active ? ' is-active' : ''}"${active ? ' aria-current="page"' : ''}>` +
        `<span class="obx-nav-dropdown-icon">${svg(item.icon)}</span>` +
        `<span class="obx-nav-dropdown-text">` +
        `<span class="obx-nav-dropdown-title">${item.label}</span><br>` +
        `<span class="obx-nav-dropdown-desc">${item.description}</span>` +
        `</span></a>`;
    }).join('');

    const resourceMobileHtml = RESOURCE_ITEMS.map((item) => {
      const active = isItemActive(item.href);
      return `<a href="${item.href}" class="obx-nav-mobile-link${active ? ' is-active' : ''}"${active ? ' aria-current="page"' : ''}>${svg(item.icon)}<span>${item.label}</span></a>`;
    }).join('');

    header.innerHTML =
      `<div class="obx-nav-inner">` +
        `<a href="/" class="obx-nav-brand" aria-label="Outbox Downloader - Home">` +
          `<span class="obx-nav-logo-wrap">` +
            `<span class="obx-nav-logo-glow" aria-hidden="true"></span>` +
            `<span class="obx-nav-logo-box"><img src="/outbox_icon.svg" alt="Outbox Icon" draggable="false"></span>` +
          `</span>` +
          `<span class="obx-nav-brand-text">` +
            `<span class="obx-nav-brand-row">` +
              `<span class="obx-nav-brand-name">Outbox</span>` +
              `<span class="obx-nav-beta">Beta</span>` +
            `</span>` +
            `<span class="obx-nav-brand-sub">Downloader</span>` +
          `</span>` +
        `</a>` +
        `<nav aria-label="Main navigation" class="obx-nav-links">` +
          `<a href="/#simulator" class="obx-nav-link">${svg('sparkles', 'obx-nav-sparkle')}<span>Demo</span></a>` +
          `<a href="/#features" class="obx-nav-link">Features</a>` +
          `<a href="/#comparison" class="obx-nav-link">Comparison</a>` +
          `<a href="/#quickstart" class="obx-nav-link">Setup</a>` +
          `<a href="/#faq" class="obx-nav-link">FAQ</a>` +
          `<a href="/#contact" class="obx-nav-link">Contact</a>` +
          `<div class="obx-nav-dropdown">` +
            `<button type="button" class="obx-nav-link${isResourcesActive ? ' is-active' : ''}" aria-expanded="false" aria-haspopup="menu">` +
              `<span>Resources</span>${svg('chevronDown', 'obx-nav-chevron')}` +
            `</button>` +
            `<div role="menu" class="obx-nav-dropdown-panel">` +
              `<div class="obx-nav-dropdown-card">${resourceDesktopHtml}</div>` +
            `</div>` +
          `</div>` +
        `</nav>` +
        `<div class="obx-nav-actions">` +
          `<button type="button" class="obx-nav-icon-btn" data-obx-theme title="Toggle theme" aria-label="Toggle Theme">` +
            `${svg('sun', 'obx-nav-sun')}${svg('moon', 'obx-nav-moon')}` +
          `</button>` +
          `<a href="/#quickstart" class="obx-nav-cta">` +
            `${svg('download')}<span>Download<span class="obx-nav-cta-extra"> Outbox</span></span>` +
          `</a>` +
          `<button type="button" class="obx-nav-icon-btn obx-nav-menu-btn" data-obx-menu aria-label="Toggle Navigation Menu" aria-expanded="false">` +
            `${svg('menu')}` +
          `</button>` +
        `</div>` +
      `</div>` +
      `<div class="obx-nav-mobile" data-obx-mobile>` +
        `<div class="obx-nav-mobile-group">` +
          `<div class="obx-nav-mobile-heading">Product</div>` +
          `<a href="/#simulator" class="obx-nav-mobile-link is-primary">${svg('sparkles')}<span>Interactive Demo</span></a>` +
          `<a href="/#features" class="obx-nav-mobile-link">${svg('layers')}<span>Features</span></a>` +
          `<a href="/#comparison" class="obx-nav-mobile-link">${svg('scale')}<span>Comparison</span></a>` +
          `<a href="/#quickstart" class="obx-nav-mobile-link">${svg('terminal')}<span>Setup</span></a>` +
          `<a href="/#faq" class="obx-nav-mobile-link">${svg('helpCircle')}<span>FAQ</span></a>` +
          `<a href="/#contact" class="obx-nav-mobile-link">${svg('mail')}<span>Contact</span></a>` +
        `</div>` +
        `<div class="obx-nav-mobile-group">` +
          `<div class="obx-nav-mobile-heading">Resources</div>` +
          `${resourceMobileHtml}` +
        `</div>` +
      `</div>`;

    header.classList.add('is-enhanced');

    // Scroll shadow
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Theme toggle
    header.querySelector('[data-obx-theme]').addEventListener('click', toggleTheme);

    // Resources dropdown
    const dropdown = header.querySelector('.obx-nav-dropdown');
    const dropdownBtn = dropdown.querySelector('button');
    const setDropdown = (open) => {
      dropdown.classList.toggle('is-open', open);
      dropdownBtn.setAttribute('aria-expanded', String(open));
    };
    dropdown.addEventListener('mouseenter', () => setDropdown(true));
    dropdown.addEventListener('mouseleave', () => setDropdown(false));
    dropdownBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setDropdown(!dropdown.classList.contains('is-open'));
    });

    // Mobile menu
    const menuBtn = header.querySelector('[data-obx-menu]');
    const mobileMenu = header.querySelector('[data-obx-mobile]');
    const setMobile = (open) => {
      mobileMenu.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.innerHTML = svg(open ? 'x' : 'menu');
    };
    menuBtn.addEventListener('click', () => setMobile(!mobileMenu.classList.contains('is-open')));

    document.addEventListener('click', (event) => {
      if (!dropdown.contains(event.target)) setDropdown(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setDropdown(false);
        setMobile(false);
      }
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', enhanceHeader);
  } else {
    enhanceHeader();
  }
})();
