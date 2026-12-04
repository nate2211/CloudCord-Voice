import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { serveWebsite } from '../worker/site-routing.mjs';
const html = readFileSync(new URL('../public/index.html',import.meta.url),'utf8');
const assets={fetch: async request => {
  const p=new URL(request.url).pathname;
  if(p==='/index.html') return new Response(html,{headers:{'content-type':'text/html','etag':'old'}});
  if(p==='/privacy.html'||p==='/guides.html')return new Response('<html>Information</html>',{headers:{'content-type':'text/html'}});
  if(p==='/static/js/main.good.js')return new Response('console.log(1)',{headers:{'content-type':'application/javascript'}});
  if(p==='/ads.txt')return new Response('google.com, pub-7468131499712645, DIRECT, f08c47fec0942fa0',{headers:{'content-type':'text/plain'}});
  return new Response('missing',{status:404});
}};
const run=(p,method='GET')=>serveWebsite(new Request('https://cloud-cord.com'+p,{method}),assets);
test('known pages return current HTML without stale-cache validators',async()=>{for(const path of ['/','/about','/services','/projects']){const r=await run(path);assert.equal(r.status,200);assert.match(r.headers.get('cache-control'),/no-store/);assert.equal(r.headers.get('etag'),null);assert.match(await r.text(),/ca-pub-7468131499712645/);}});
test('missing hashed assets, random URLs and HTML aliases return 404',async()=>{for(const p of ['/static/js/main.da9c3123.js','/static/css/missing.css','/missing','/privacy.html']){const r=await run(p);assert.equal(r.status,404);assert.doesNotMatch(r.headers.get('content-type'),/html/);}});
test('valid JS retains its MIME type',async()=>{const r=await run('/static/js/main.good.js');assert.equal(r.status,200);assert.match(r.headers.get('content-type'),/javascript/);});
test('no ads in interactive pages, privacy page, or guide index',async()=>{for(const p of ['/voice-call?room=room-demo','/contact','/privacy','/guides']){const r=await run(p);assert.equal(r.status,200);assert.doesNotMatch(await r.text(),/adsbygoogle\.js/);}});
test('ads.txt returns actual plain text',async()=>{const r=await run('/ads.txt');assert.match(r.headers.get('content-type'),/text\/plain/);assert.match(await r.text(),/pub-7468131499712645/);});
test('HEAD and canonical redirects',async()=>{const r=await run('/','HEAD');assert.equal(r.status,200);assert.equal(await r.text(),'');assert.equal((await run('/about/')).status,308);assert.equal((await run('/index.html')).status,308);});

test('websites route has crawlable directory, distinct metadata and disclosed affiliate links', async () => {
  const r = await run('/websites');
  assert.equal(r.status, 200);
  const body = await r.text();
  assert.match(body, /<link rel="canonical" href="https:\/\/cloud-cord\.com\/websites"/);
  assert.match(body, /<title>Our Websites & Creator Network \| CloudCord Voice<\/title>/);
  assert.match(body, /name="description" content="Explore Cloud-Cord websites/);
  for (const name of ['MusicStudioLab','AudioMasterLab','ImageMasterLab','VideoMasterLab','SuiteOfficeLab','ResaleMasterLab','VoxelFrontier','Unusual Suspects Clothing Store','Unusual Suspects Music','Cloud-Cord Production']) assert.ok(body.includes(name), name);
  assert.ok(!body.toLowerCase().includes('waybacklab'), 'Undeployed WaybackLab must not appear');
  assert.match(body, /https:\/\/www\.depop\.com\/unusualsuspectsclothing\//);
  assert.match(body, /As an Amazon Associate I earn from qualifying purchases/);
  assert.match(body, /tag=thelab030-20" rel="sponsored noopener noreferrer"/);
  assert.match(body, /https:\/\/amzn\.to\/4oYIX1z/);
  assert.doesNotMatch(body, /<noscript>/);
  assert.equal((await run('/websites/')).status, 308);
  assert.equal(await (await run('/websites','HEAD')).text(),'');
});
