/**
 * OZATI & Nave AI - Universal Theme Manager (Black & White / Dark & Light Mode)
 * Zero-FOUC, synchronized via localStorage('ozati_theme') & StorageEvent.
 */
(function() {
  var SUN_SVG = '<svg class="theme-icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
  var MOON_SVG = '<svg class="theme-icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

  // Base CSS injection for instant button styling and global theme switching transitions
  var style = document.createElement('style');
  style.id = 'ozati-theme-base-css';
  style.textContent = `
    html.light, [data-theme="light"] {
      color-scheme: light;
      --bg: #ffffff;
      --bg-surface: #ffffff;
      --bg-card: #ffffff;
      --bg-card-hover: #f8f8fa;
      --border: #e4e4e7;
      --border-subtle: #f0f0f2;
      --border-hover: #d4d4d8;
      --text: #09090b;
      --text-muted: #52525b;
      --text-dim: #71717a;
      --accent-green: #059669;
      --accent-green-glow: rgba(5, 150, 105, 0.15);
      --accent-blue: #2563eb;
    }
    html.dark, [data-theme="dark"] {
      color-scheme: dark;
      --bg: #000000;
      --bg-surface: #000000;
      --bg-card: #000000;
      --bg-card-hover: #080808;
      --border: #222222;
      --border-subtle: #161616;
      --border-hover: #3a3a3a;
      --text: #ffffff;
      --text-muted: #888888;
      --text-dim: #555555;
      --accent-green: #10b981;
      --accent-green-glow: rgba(16, 185, 129, 0.2);
      --accent-blue: #3b82f6;
    }
    .btn-theme-toggle {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 1px solid var(--border, #222222);
      background: var(--bg-card, rgba(20, 20, 20, 0.7));
      color: var(--text, #ffffff);
      cursor: pointer;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      padding: 0;
      outline: none;
      flex-shrink: 0;
      user-select: none;
      -webkit-user-select: none;
    }
    .btn-theme-toggle:hover {
      background: var(--bg-card-hover, rgba(255, 255, 255, 0.1));
      border-color: var(--border-hover, #444444);
      transform: scale(1.05);
    }
    .btn-theme-toggle:active {
      transform: scale(0.95);
    }
    .btn-theme-toggle svg {
      width: 17px;
      height: 17px;
      pointer-events: none;
      transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    html.light .btn-theme-toggle {
      border-color: #e4e4e7;
      background: #ffffff;
      color: #18181b;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
    }
    html.light .btn-theme-toggle:hover {
      background: #f4f4f5;
      border-color: #d4d4d8;
    }
    /* Logo invert for pages with dark logo svgs */
    html.light .brand-logo-svg path {
      fill: #000000 !important;
    }
    html.light .brand-lockup, html.light .brand-name {
      color: #000000 !important;
    }
    html.light header {
      background: rgba(255, 255, 255, 0.9) !important;
      border-bottom-color: #e4e4e7 !important;
    }
    html.light .btn-header-cta {
      background: #000000 !important;
      color: #ffffff !important;
      border-color: #000000 !important;
    }
    html.light .btn-header-cta:hover {
      background: #27272a !important;
      border-color: #27272a !important;
    }
    html.light .hero-prompt-card {
      background: #ffffff !important;
      box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.1), 0 12px 32px -4px rgba(0, 0, 0, 0.06) !important;
    }
    html.light .chat-input__textarea {
      color: #09090b !important;
    }
    html.light .chat-input__textarea::placeholder {
      color: #a1a1aa !important;
    }
    html.light .chat-input__grip {
      color: rgba(0, 0, 0, 0.3) !important;
    }
    html.light .chat-input__grip:hover {
      color: rgba(0, 0, 0, 0.85) !important;
    }
    html.light .dock-popover {
      background: #ffffff !important;
      border-color: #e4e4e7 !important;
      box-shadow: 0 12px 36px rgba(0,0,0,0.1) !important;
      color: #09090b !important;
    }
    html.light .dock-popover-header {
      border-bottom-color: #f0f0f2 !important;
    }
    html.light .dock-popover-title {
      color: #09090b !important;
    }
    html.light .dock-popover-search-box {
      background: #f4f4f6 !important;
      border-color: #e4e4e7 !important;
    }
    html.light .dock-popover-search-input {
      color: #09090b !important;
    }
    html.light .dock-popover-item {
      color: #3f3f46 !important;
    }
    html.light .dock-popover-item:hover {
      background: #f4f4f6 !important;
      color: #09090b !important;
    }
    html.light .dock-popover-item.active {
      background: #f0fdf4 !important;
      color: #059669 !important;
    }
    html.light .bento-card, html.light .tech-card, html.light .feature-card, html.light .pricing-card {
      background: #ffffff !important;
      border-color: #e4e4e7 !important;
      box-shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.04) !important;
    }
    html.light .bento-card:hover, html.light .tech-card:hover, html.light .pricing-card:hover {
      background: #fafafa !important;
      border-color: #d4d4d8 !important;
    }
    html.light footer {
      background: #fcfcfc !important;
      border-top-color: #e4e4e7 !important;
    }
  `;
  if (document.head) {
    document.head.appendChild(style);
  } else {
    document.addEventListener('DOMContentLoaded', function() {
      document.head.appendChild(style);
    });
  }

  function getPreferredTheme() {
    try {
      var saved = localStorage.getItem('ozati_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
    } catch (e) {}
    return 'dark'; // Default premium OZATI black
  }

  function applyTheme(theme) {
    try {
      var root = document.documentElement;
      root.classList.remove('dark', 'light');
      root.classList.add(theme);
      root.setAttribute('data-theme', theme);
      if (theme === 'dark') {
        root.style.colorScheme = 'dark';
      } else {
        root.style.colorScheme = 'light';
      }
      updateThemeButtons(theme);
    } catch (e) {}
  }

  function updateThemeButtons(theme) {
    var buttons = document.querySelectorAll('.btn-theme-toggle');
    buttons.forEach(function(btn) {
      if (!btn.querySelector('.theme-icon-sun') && !btn.querySelector('.theme-icon-moon')) {
        btn.innerHTML = SUN_SVG + MOON_SVG;
      }
      btn.setAttribute('data-current-theme', theme);
      btn.setAttribute('aria-label', theme === 'dark' ? 'Alternar para modo claro' : 'Alternar para modo escuro');
      btn.setAttribute('title', theme === 'dark' ? 'Alternar para modo claro' : 'Alternar para modo escuro');
      
      var sunIcon = btn.querySelector('.theme-icon-sun');
      var moonIcon = btn.querySelector('.theme-icon-moon');
      if (sunIcon && moonIcon) {
        if (theme === 'dark') {
          sunIcon.style.display = 'block';
          moonIcon.style.display = 'none';
        } else {
          sunIcon.style.display = 'none';
          moonIcon.style.display = 'block';
        }
      }
    });
  }

  // 1. Initial Immediate Execution (prevents FOUC flicker)
  var currentTheme = getPreferredTheme();
  applyTheme(currentTheme);

  // 2. Global Toggle Function
  window.toggleOzatiTheme = function() {
    var nextTheme = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
    try {
      localStorage.setItem('ozati_theme', nextTheme);
    } catch (e) {}
    
    applyTheme(nextTheme);

    // Haptic feedback
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try { navigator.vibrate(8); } catch (e) {}
    }

    // Dynamic GatewayFlow canvas update
    if (window.gatewayFlowInstance && typeof window.gatewayFlowInstance.setMode === 'function') {
      window.gatewayFlowInstance.setMode(nextTheme);
    }

    // Global custom event
    window.dispatchEvent(new CustomEvent('ozati-theme-change', { detail: { theme: nextTheme } }));
  };

  // 3. Document ready listener to bind clicks and sync button state
  function domReady() {
    applyTheme(getPreferredTheme());

    document.querySelectorAll('.btn-theme-toggle').forEach(function(btn) {
      btn.removeEventListener('click', window.toggleOzatiTheme);
      btn.addEventListener('click', window.toggleOzatiTheme);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', domReady);
  } else {
    domReady();
  }

  // 4. Multi-tab synchronization
  window.addEventListener('storage', function(e) {
    if (e.key === 'ozati_theme' && (e.newValue === 'dark' || e.newValue === 'light')) {
      applyTheme(e.newValue);
      if (window.gatewayFlowInstance && typeof window.gatewayFlowInstance.setMode === 'function') {
        window.gatewayFlowInstance.setMode(e.newValue);
      }
    }
  });
})();
