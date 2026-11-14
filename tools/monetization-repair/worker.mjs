const LISTENING_GUIDE = "<section id=\"entertainment\"><div class=\"section-head\"><div><span class=\"eyebrow\">GET MORE FROM THE FREQUENCY</span><h2>Your High Life listening guide.</h2></div></div><div class=\"cards editorial\" style=\"align-items:start\"><article style=\"padding:24px;border:1px solid currentColor;border-radius:18px\"><h3>Choose a time. Follow the rotation.</h3><p>High Life Radio brings New York energy and Caribbean music culture into one station, with dancehall, reggae, soca, hip-hop and R&amp;B in its musical direction. The daily rotation gives listeners a way to plan a visit without confusing a programming block with the name of an individual DJ show.</p><p>Open the Schedule section and select a rotation name to see its time and description. All times use New York time. The station\u2019s current programming plan includes Sunshine Morning Show, Motion Hour, Lock-in Hour, Icing Hour and High Life Shift, with news blocks and replays elsewhere in the day.</p><p>The schedule describes the station\u2019s programming plan. The live player\u2019s current track and show information comes from the stream and can differ from a rotation label. Use the player for what is playing now, and the schedule to explore the rest of the day.</p><a href=\"#schedule\">Explore the daily rotation \u2197</a></article><article style=\"padding:24px;border:1px solid currentColor;border-radius:18px\"><h3>Start listening and stay in control.</h3><p>Select Listen Live or the play button to begin audio. The persistent player gives you a volume control and a mute button while you browse the station page. A page opening or a moving visual does not mean audio has started; check the player\u2019s status and your device volume.</p><p>Track and show labels depend on information supplied by the station stream. If a title has not arrived yet, a waiting message should not be read as an announced song or presenter. The station picture and daily rotation label provide context while that information loads.</p><p>If playback is interrupted, check your connection, device sound and browser audio permissions, then use the play control again. The <a href=\"/contact/\">contact page</a> is the place to report a persistent listening problem. Include your device, browser and what happened so the station can investigate.</p><a href=\"#listen\">Go to the live player \u2197</a></article><article style=\"padding:24px;border:1px solid currentColor;border-radius:18px\"><h3>Know the source behind a story.</h3><p>The World News section brings together video reports from the official Reuters and Associated Press channels. Each item identifies its publisher, title and publication time, and links to the report on YouTube. Those source labels help you distinguish the publisher\u2019s reporting from the station\u2019s own programming.</p><p>A feed-check time describes when the website last checked for updates. It is different from the date of an event and the publication time of an individual report. For a developing story, read those labels and follow the original publisher\u2019s link for its latest context.</p><p>The station also keeps reviewed background material separate from current video reports. Visit the source standards and editorial pages to understand how that material is presented, and use the station\u2019s contact page to flag a broken link or request a correction.</p><a href=\"/news/world/\">Browse reports and source standards \u2197</a> \u00b7 <a href=\"/editorial/\">Editorial standards</a></article></div></section>\n";
const PUBLISHER = 'ca-pub-8318737447418102';
const SELLER = 'google.com, pub-8318737447418102, DIRECT, f08c47fec0942fa0\n';
const radioPaths = ['/', '/about/', '/contact/', '/privacy/', '/terms/', '/editorial/', '/the-winning-team/', '/the-winning-team/smokey-gwallaz/', '/news/', '/news/world/'];
const recordPaths = ['/', '/about.html', '/contact.html', '/music.html', '/artists.html', '/radio.html', '/privacy.html'];
const hosts = new Set(['nychighliferadio.com', 'richrowrecords.com', 'assetsxray.com', 'yinggfu.com']);
function textResponse(body, type='text/plain; charset=utf-8', head=false) {
  return new Response(head?null:body,{headers:{'Content-Type':type,'Cache-Control':'public, max-age=300','X-Content-Type-Options':'nosniff'}});
}
export function repairPublicHtml(html, host, path) {
  if (host==='nychighliferadio.com' && (radioPaths.includes(path)||path==='/index.html')) {
    html=html.replace(/<meta\s+name=["']robots["']\s+content=["']noindex,?\s*nofollow["']\s*\/?\s*>/gi,'<meta name="robots" content="index,follow">');
    html=html.replace('The first staging preview for NYC High Life Entertainment.','Music, radio shows and community stories from NYC High Life Entertainment.');
    html=html.replace('© 2026 High Life Radio · Staging preview','© 2026 High Life Radio');
    html=html.replace('Music submissions are not collected on this preview.','Music submissions are not collected through this page.');
    if (!html.includes('name="google-adsense-account"')) html=html.replace('</head>',`<meta name="google-adsense-account" content="${PUBLISHER}"></head>`);
    if (path==='/'||path==='/index.html') {
      html=html.replace(/src="app\.js\?v=[^"]+"/,'src="app.js?v=20261114-monetization"');
      html=html.replace('FIRST LOOK / STAGING PREVIEW','NYC HIGH LIFE RADIO').replace('Station rotation & editorial preview','Listen live · Explore the daily rotation');
      html=html.replace(/<section id="entertainment">[\s\S]*?<\/section>/,LISTENING_GUIDE);
      html=html.replace('<div id="footer-links"></div>','<div id="footer-links"><nav aria-label="Station information"><a href="/about/">About the station</a> · <a href="/contact/">Contact</a> · <a href="/editorial/">Editorial standards</a> · <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a></nav></div>');
    }
  }
  if(host==='richrowrecords.com'&&path==='/'&&!html.includes('name="google-adsense-account"'))html=html.replace('</head>',`<meta name="google-adsense-account" content="${PUBLISHER}"></head>`);
  return html;
}
export default {
  async fetch(request, env, ctx) {
    const url=new URL(request.url), host=url.hostname, path=url.pathname, head=request.method==='HEAD';
    if(!hosts.has(host)||!['GET','HEAD'].includes(request.method))return fetch(request);
    if(path==='/app-ads.txt'||(host==='nychighliferadio.com'&&path==='/ads.txt'))return textResponse(SELLER,undefined,head);
    if(path==='/sitemap.xml'&&['nychighliferadio.com','richrowrecords.com'].includes(host)) {
      const paths=host==='nychighliferadio.com'?radioPaths:recordPaths;
      return textResponse('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<url><loc>https://'+host+p+'</loc></url>').join('')+'</urlset>\n','application/xml; charset=utf-8',head);
    }
    const response=await fetch(request);
    if(host==='nychighliferadio.com'&&path==='/app.js'&&response.status===200&&!head){
      let js=await response.text();
      const nav=[["Home", "home"], ["Listen Live", "listen"], ["Schedule", "schedule"], ["Shows & DJs", "shows"], ["The Winning Team", "/the-winning-team/"], ["Listening guide", "entertainment"], ["Events", "events"], ["News", "/news/"], ["World News", "/news/world/"], ["Advertise", "connect"], ["About", "/about/"], ["Contact", "/contact/"], ["Privacy", "/privacy/"], ["Terms", "/terms/"], ["DJ Connect", "/dj/"]];
      js=js.replace(/^const nav=.*;$/m,'const nav='+JSON.stringify(nav)+';');
      const headers=new Headers(response.headers);headers.delete('Content-Length');headers.delete('ETag');headers.set('Cache-Control','no-cache');
      return new Response(js,{status:200,headers});
    }
    // Only known public pages are altered; account, admin, preview and API responses pass through.
    if(head||response.status!==200||url.search||!response.headers.get('Content-Type')?.includes('text/html')||!(host==='nychighliferadio.com'&&(radioPaths.includes(path)||path==='/index.html')||host==='richrowrecords.com'&&path==='/'))return response;
    const before=await response.text(), after=repairPublicHtml(before,host,path);
    const headers=new Headers(response.headers);headers.delete('Content-Length');headers.delete('ETag');headers.set('Cache-Control','no-cache');
    return new Response(after,{status:response.status,headers});
  }
};
