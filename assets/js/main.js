document.addEventListener('DOMContentLoaded', () => {
  // Open external HTTP(S) links safely in a new tab
  document.querySelectorAll('a[href]').forEach((link) => {
    const isHttp = link.protocol === 'http:' || link.protocol === 'https:';
    if (isHttp && link.hostname && link.hostname !== window.location.hostname) {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    }
  });

  // Theme toggle logic
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  const getStoredTheme = () => {
    try {
      const value = localStorage.getItem('theme');
      return value === 'dark' || value === 'light' ? value : null;
    } catch {
      return null;
    }
  };

  const setStoredTheme = (theme) => {
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Ignore storage failures in restricted browsing modes
    }
  };

  const syncToggleState = (theme) => {
    const isDark = theme === 'dark';
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  };

  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    syncToggleState(theme);
  };

  const initialTheme = document.documentElement.getAttribute('data-theme') || 'light';
  syncToggleState(initialTheme);

  themeToggle.addEventListener('click', () => {
    const activeTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const nextTheme = activeTheme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
    setStoredTheme(nextTheme);
  });

  // Follow OS theme changes when the user has not chosen an explicit preference
  if (window.matchMedia) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = (event) => {
      if (!getStoredTheme()) {
        applyTheme(event.matches ? 'dark' : 'light');
      }
    };
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleSystemChange);
    }
  }
});
