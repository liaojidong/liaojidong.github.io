(() => {
    const pages = new Map([...document.querySelectorAll('[data-policy-locale]')].map(link => [
        link.dataset.policyLocale.toLowerCase(), link.href,
    ]));
    const defaults = {
        zh: 'zh-cn', en: 'en-us', es: 'es-es', fr: 'fr-fr', pt: 'pt-br', de: 'de-de',
        it: 'it-it', ja: 'ja-jp', ko: 'ko-kr', ru: 'ru-ru', ar: 'ar', hi: 'hi-in', id: 'id-id', in: 'id-id',
    };

    function matchLanguage(language) {
        const tag = language.toLowerCase().replaceAll('_', '-');
        if (pages.has(tag)) return tag;
        const [base, ...rest] = tag.split('-');
        const extension = rest.findIndex(part => part.length === 1);
        const parts = extension < 0 ? rest : rest.slice(0, extension);
        const region = parts.find(part => /^[a-z]{2}$|^[0-9]{3}$/.test(part));
        if (base === 'zh' && parts.includes('hans')) return 'zh-cn';
        if (base === 'zh' && (region === 'hk' || region === 'mo')) return 'zh-hk';
        if (base === 'zh' && parts.includes('hant')) return 'zh-tw';
        if (region && pages.has(base + '-' + region)) return base + '-' + region;
        if (base === 'en' && ['au', 'nz', 'ie', 'za', 'in'].includes(region)) return 'en-gb';
        if (base === 'es' && region) return 'es-419';
        if (base === 'pt' && region) return 'pt-pt';
        if (base === 'de' && region === 'li') return 'de-ch';
        return defaults[base];
    }

    const legacy = { '#chinese': 'zh-cn', '#english': 'en-us' }[location.hash];
    const preferences = navigator.languages?.length ? navigator.languages : [navigator.language];
    const locale = legacy ?? preferences.filter(Boolean).map(matchLanguage).find(code => pages.has(code)) ?? 'en-us';
    if (pages.has(locale)) location.replace(pages.get(locale));
})();
