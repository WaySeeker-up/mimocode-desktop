// Theme preload script - applies theme before render to prevent flash
(function() {
  try {
    const stored = localStorage.getItem('mimocode-theme');
    if (stored) {
      const theme = JSON.parse(stored);
      if (theme.mode === 'dark') {
        document.documentElement.classList.add('dark');
      }
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.add('dark');
    }
  } catch(e) {}
})();
