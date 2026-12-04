import { websites, directoryTitle, directoryDescription, depopUrl, gearCategories, affiliateLinks, amazonSearch } from '../src/website-directory.mjs';

// Only real application documents may fall back to index.html.
const appPages = new Set(['/', '/index.html', '/about', '/services', '/projects', '/websites', '/voice-call', '/contact']);
const adPages = new Set(['/', '/about', '/services', '/projects', '/websites']);
const pageTitles = {'/about':'About CloudCord Voice','/services':'VoIP, AWS and Automation Services','/projects':'CloudCord Voice Projects','/voice-call':'Free Browser Voice Rooms','/contact':'Contact CloudCord Voice','/websites':directoryTitle};
const staticPages = new Set(['/guides', '/guides/voice-troubleshooting', '/guides/dns-troubleshooting', '/guides/business-phone-checklist', '/privacy', '/terms']);

// Server-rendered directory remains useful to crawlers and visitors without JS.
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function directoryFallback() {
    const link = (url, label, paid = false) => `<a href="${escapeHtml(url)}"${paid ? ' rel="sponsored noopener noreferrer"' : ''}>${escapeHtml(label)}</a>`;
    const cards = websites.map(site => `<article><h2>${escapeHtml(site.name)}</h2><p>${escapeHtml(site.category)} — ${escapeHtml(site.description)}</p>${site.url ? link(site.url, 'Visit ' + site.name) : site.alternateUrl ? link(site.alternateUrl, site.alternateLabel) : '<p>Website address not yet listed</p>'}</article>`).join('');
    const gear = gearCategories.map(item => `<li>${link(amazonSearch(item.query), item.name + ' (paid link)', true)} — ${escapeHtml(item.description)}</li>`).join('');
    const saved = affiliateLinks.map(item => `<li>${link(item.url, item.name + ' (paid link)', true)}</li>`).join('');
    return `<main style="max-width:1050px;margin:auto;padding:32px 20px;background:#171923;color:#f4f5fa;font:16px/1.65 system-ui,sans-serif"><style>#root a{color:#c7b7ff;text-decoration:underline}#root article{border:1px solid #414457;border-radius:12px;padding:16px}#root article h2{font-size:1.15rem;margin:0}</style><nav aria-label="Main navigation">${link('/', 'Home')} · ${link('/projects','Projects')} · ${link('/websites','Websites')} · ${link('/contact','Contact')}</nav><h1>${escapeHtml(directoryTitle)}</h1><p>${escapeHtml(directoryDescription)}</p><section aria-label="Website directory" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px">${cards}</section><section><h2>Studio gear &amp; creator equipment</h2><p>As an Amazon Associate I earn from qualifying purchases. These are paid affiliate links.</p><ul>${gear}</ul><h3>Previously saved Amazon gear links</h3><p>Individual product names have not been verified.</p><ul>${saved}</ul></section><section><h2>Creator spotlight: Unusual Suspects Clothing</h2><p>An independent clothing reseller, collector and coder working with Cloud-Cord. Discover his designer, graphic and secondhand clothing finds and his creative software projects.</p><p>${link(depopUrl,'Shop @unusualsuspectsclothing on Depop')} · ${link('https://unusualsuspectsclothingstore.cloud-cord.com/','Visit clothing store')}</p></section><footer>${link('/privacy','Privacy & advertising')} · ${link('/terms','Terms')}</footer></main>`;
}

function setMeta(html, attribute, key, value) {
    const pattern = new RegExp(`<meta\\s+${attribute}="${key}"\\s+content="[^"]*"\\s*/?>`, 'i');
    return html.replace(pattern, `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`);
}

function documentHeaders(response) {
    const headers = new Headers(response.headers);
    headers.set('Cache-Control', 'no-store, max-age=0');
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.delete('ETag');
    headers.delete('Last-Modified');
    return headers;
}

export async function serveWebsite(request, assets) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';
    if (!['GET', 'HEAD'].includes(request.method)) {
        return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
    }
    if (path === '/index.html') {
        url.pathname = '/';
        return Response.redirect(url.toString(), 308);
    }
    if (appPages.has(path) || staticPages.has(path)) {
        if (url.pathname !== path) {
            url.pathname = path;
            return Response.redirect(url.toString(), 308);
        }
        const assetUrl = new URL(url);
        assetUrl.pathname = appPages.has(path) ? '/index.html' : `${path}.html`;
        assetUrl.search = '';
        const upstream = await assets.fetch(new Request(assetUrl, { method: 'GET' }));
        if (!upstream.ok || !upstream.headers.get('Content-Type')?.includes('text/html')) {
            return new Response('Website document unavailable', { status: 503, headers: { 'Cache-Control': 'no-store' } });
        }
        const headers = documentHeaders(upstream);
        let html = await upstream.text();
        if (appPages.has(path) && path !== '/') {
            const canonical = `https://cloud-cord.com${path}`;
            html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/?\s*>/i, `<link rel="canonical" href="${canonical}" />`)
                .replace(/<title>[^<]*<\/title>/i, `<title>${pageTitles[path]} | CloudCord Voice</title>`)
                .replace(/(<meta property="og:url" content=")[^"]*(")/i, `$1${canonical}$2`);
        }
        if (path === '/websites') {
            html = setMeta(html, 'name', 'description', directoryDescription);
            html = setMeta(html, 'name', 'keywords', 'Cloud-Cord websites, creative tools, music production, clothing resale, productivity, gaming, creator equipment');
            html = setMeta(html, 'property', 'og:title', `${directoryTitle} | CloudCord Voice`);
            html = setMeta(html, 'property', 'og:description', directoryDescription);
            html = setMeta(html, 'name', 'twitter:title', directoryTitle);
            html = setMeta(html, 'name', 'twitter:description', directoryDescription);
            // Remove home-specific structured data and no-script copy on this route.
            html = html.replace(/<script\b[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi, '')
                .replace(/<noscript>[\s\S]*?<\/noscript>/gi, '')
                .replace('<div id="root"></div>', `<div id="root">${directoryFallback()}</div>`);
        }
        // No advertising code on private/interactive or policy pages.
        if (appPages.has(path) && !adPages.has(path)) {
            html = html.replace(/<script\b[^>]*\bsrc=["'][^"']*pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^"']*["'][^>]*>\s*<\/script>/gi, '');
        }
        headers.delete('Content-Length');
        headers.delete('Content-Encoding');
        return new Response(request.method === 'HEAD' ? null : html, { status: 200, headers });
    }
    const response = await assets.fetch(request);
    if (response.status === 404 || response.headers.get('Content-Type')?.includes('text/html')) {
        return new Response(request.method === 'HEAD' ? null : 'Not found. Visit https://cloud-cord.com/ to return home.', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
    }
    const headers = new Headers(response.headers);
    headers.set('X-Content-Type-Options', 'nosniff');
    if (path === '/ads.txt' || path === '/robots.txt' || path === '/sitemap.xml') headers.set('Cache-Control', 'public, max-age=300');
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
