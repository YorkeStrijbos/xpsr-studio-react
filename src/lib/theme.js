/** Het lichte thema staat aan (data-theme="light" op <html>, gezet in main.jsx vóór de eerste render). */
export const isLight = () => typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light';
