export const applyTheme = (newTheme) => {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = newTheme;
    try {
      localStorage.setItem('theme', newTheme);
    } catch (e) {
      // ignore errors (e.g., storage unavailable)
    }
  }
};

export const getInitialTheme = () => {
  if (typeof document !== 'undefined') {
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  }
  return 'light';
};
