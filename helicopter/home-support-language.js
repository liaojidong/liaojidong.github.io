(() => {
    const chinese = document.getElementById('chinese');
    const preferred = navigator.language || navigator.languages?.[0] || '';
    const language = preferred.toLowerCase().split(/[-_]/)[0];
    // English stays first. Browsers using other languages receive English by default.
    chinese.open = language === 'en' || language === 'zh' || location.hash === '#chinese';
    window.addEventListener('hashchange', () => {
        if (location.hash === '#chinese') chinese.open = true;
    });
})();
