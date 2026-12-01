// Only real application documents may fall back to index.html.
const appPages = new Set(['/', '/index.html', '/about', '/services', '/projects', '/voice-call', '/contact']);
const adPages = new Set(['/', '/about', '/services', '/projects']);
const pageTitles = {'/about':'About CloudCord Voice','/services':'VoIP, AWS and Automation Services','/projects':'CloudCord Voice Projects','/voice-call':'Free Browser Voice Rooms','/contact':'Contact CloudCord Voice'};
const staticPages = new Set(['/guides', '/guides/voice-troubleshooting', '/guides/dns-troubleshooting', '/guides/business-phone-checklist', '/privacy', '/terms']);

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
