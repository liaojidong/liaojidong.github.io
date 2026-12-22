import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import base from './locale-base.mjs';
import iberian from './locale-iberian.mjs';
import other from './locale-other.mjs';
import asian from './locale-asian.mjs';
import appleServices from './locale-apple-services.mjs';

const languages = JSON.parse(readFileSync(new URL('./locales.json', import.meta.url), 'utf8'));
const existingTranslations = { ...base, ...iberian, ...other, ...asian };
assert.deepEqual(Object.keys(appleServices).sort(), Object.keys(existingTranslations).sort(), 'Apple service disclosures must be available for every policy locale.');
const translations = Object.fromEntries(Object.entries(existingTranslations).map(([code, policy]) => [code, {
    ...policy,
    sections: [policy.sections[0], ...appleServices[code].sections, ...policy.sections.slice(1)],
    links: { ...policy.links, ...appleServices[code].links },
}]));
const policyDirectory = new URL('../privacy/', import.meta.url);
const effectiveDate = '2026-12-22';
const publicEmail = '850008128@qq.com';
const publisher = '<bdi lang="zh-Hans">廖计东</bdi>';

const expectedTokens = [
    [''],
    ['', 'icloudSettings icloudStorage'],
    ['', '', 'gameCenterPrivacy gameCenterSettings appleDataPrivacy'],
    ['', ''],
    ['googlePartner', 'applePrivacy googleIdfa', '', ''],
    ['', 'publisher email support'],
    ['githubData githubPrivacy'],
];

const externalLinks = {
    googlePartner: 'https://policies.google.com/technologies/partner-sites',
    applePrivacy: 'https://developer.apple.com/support/user-privacy-and-data-use/',
    googleIdfa: 'https://developers.google.com/admob/ios/privacy/idfa',
    icloudSettings: 'https://support.apple.com/118225',
    icloudStorage: 'https://support.apple.com/108922',
    gameCenterPrivacy: 'https://www.apple.com/legal/privacy/data/en/game-center/',
    gameCenterSettings: 'https://support.apple.com/guide/iphone/iph3b2f23e83/ios',
    appleDataPrivacy: 'https://privacy.apple.com/',
    githubData: 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection',
    githubPrivacy: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
};

function escapeHtml(text) {
    return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

function tokenNames(text) {
    return [...text.matchAll(/\{([a-zA-Z]+)\}/g)].map(match => match[1]).sort();
}

function validatePolicy(code, policy) {
    for (const field of ['policyTitle', 'supportTitle', 'languageLabel', 'homeLabel', 'publisher', 'effective']) {
        assert(policy[field]?.trim(), code + ' is missing ' + field);
    }
    assert.deepEqual(tokenNames(policy.publisher), ['publisher'], code + ' publisher');
    assert.deepEqual(tokenNames(policy.effective), ['date'], code + ' effective date');
    assert.equal(policy.sections.length, expectedTokens.length, code + ' section count');
    for (const [index, [heading, ...body]] of policy.sections.entries()) {
        assert(heading.trim(), code + ' section heading ' + index);
        assert.equal(body.length, expectedTokens[index].length, code + ' paragraph count ' + index);
        for (const [paragraph, text] of body.entries()) {
            assert(text.trim(), code + ' empty paragraph ' + index + '/' + paragraph);
            const expected = expectedTokens[index][paragraph].split(' ').filter(Boolean).sort();
            assert.deepEqual(tokenNames(text), expected, code + ' links in paragraph ' + index + '/' + paragraph);
        }
    }
    for (const key of [...Object.keys(externalLinks), 'support']) {
        assert(policy.links[key]?.trim(), code + ' is missing the link label for ' + key);
    }
}

function fillTokens(text, values) {
    return escapeHtml(text).replace(/\{([a-zA-Z]+)\}/g, (_, key) => {
        assert(Object.hasOwn(values, key), 'Unknown policy token: ' + key);
        return values[key];
    });
}

function link(href, label) {
    return '<a href="' + escapeHtml(href) + '">' + escapeHtml(label) + '</a>';
}

function languageMenu(code, policy, relativePolicy) {
    const rows = languages.map(({ code: locale, name }) => {
        const current = locale === code ? ' aria-current="page"' : '';
        const href = relativePolicy + locale + '/';
        return '        <li><a href="' + href + '" lang="' + locale + '" hreflang="' + locale
            + '" data-policy-locale="' + locale + '"' + current + '><bdi>' + escapeHtml(name) + '</bdi></a></li>';
    });
    const current = languages.find(language => language.code === code).name;
    return [
        '    <details class="language-menu">',
        '      <summary>' + escapeHtml(policy.languageLabel) + ' <bdi>' + escapeHtml(current) + '</bdi></summary>',
        '      <ul>',
        ...rows,
        '      </ul>',
        '    </details>',
    ].join('\n');
}

function renderPolicy(code, root = false) {
    const policy = translations[code];
    const site = root ? '../' : '../../';
    const relativePolicy = root ? './' : '../';
    const support = site + 'support/' + (code.startsWith('zh-') ? '' : '#english');
    const date = new Intl.DateTimeFormat(code, { calendar: 'gregory', timeZone: 'UTC', dateStyle: 'long' })
        .format(new Date(effectiveDate + 'T00:00:00Z'));
    const values = {
        publisher,
        date: '<time datetime="' + effectiveDate + '">' + escapeHtml(date) + '</time>',
        email: '<bdi>' + link('mailto:' + publicEmail, publicEmail) + '</bdi>',
        support: link(support, policy.links.support),
    };
    for (const [key, href] of Object.entries(externalLinks)) values[key] = link(href, policy.links[key]);
    const sections = policy.sections.flatMap(([heading, ...paragraphs]) => [
        '',
        '    <h2>' + escapeHtml(heading) + '</h2>',
        ...paragraphs.map(text => '    <p>' + fillTokens(text, values) + '</p>'),
    ]);
    const direction = code === 'ar' ? ' dir="rtl"' : '';
    return [
        '<!doctype html>',
        '<html lang="' + code + '"' + direction + '>',
        '<head>',
        '  <meta charset="utf-8">',
        '  <meta name="viewport" content="width=device-width, initial-scale=1">',
        '  <title>' + escapeHtml(policy.policyTitle + ' | ' + policy.homeLabel) + '</title>',
        '  <link rel="stylesheet" href="' + site + 'styles.css">',
        ...(root ? ['  <script defer src="select-language.js"></script>'] : []),
        '</head>',
        '<body>',
        '  <nav class="site-nav">',
        '    ' + link(site, policy.homeLabel),
        '    ' + link(support, policy.supportTitle),
        '  </nav>',
        '  <main>',
        '    <header class="page-header">',
        '      <h1>' + escapeHtml(policy.policyTitle) + '</h1>',
        '      <p>' + fillTokens(policy.publisher, values) + '<br>' + fillTokens(policy.effective, values) + '</p>',
        '    </header>',
        languageMenu(code, policy, relativePolicy),
        ...sections,
        '  </main>',
        '</body>',
        '</html>',
        '',
    ].join('\n');
}

const codes = languages.map(language => language.code);
assert.deepEqual(Object.keys(translations).sort(), codes.slice().sort(), 'Privacy locales must match the game language list.');
for (const code of codes) validatePolicy(code, translations[code]);

for (const code of codes) {
    const directory = new URL(code + '/', policyDirectory);
    mkdirSync(fileURLToPath(directory), { recursive: true });
    writeFileSync(new URL('index.html', directory), renderPolicy(code));
}
writeFileSync(new URL('index.html', policyDirectory), renderPolicy('en-US', true));
console.log('Generated ' + codes.length + ' privacy policy pages and the language-aware entry page.');
