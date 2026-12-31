(() => {
  'use strict';
  const ID = 'G-YS1GNH3RCQ';
  // Cloudflare Web Analytics: set the verified site beacon token after dashboard setup.
  const CF_TOKEN = '';
  const KEY = 'sbo_analytics_consent_v1', MAX_AGE = 180 * 86400000;
  const en = document.documentElement.lang === 'en';
  const section = location.pathname.startsWith('/hospitality/') ? 'hospitality' : 'main';
  const strings = en ? {
    title:'Analytics preferences', message:'With your permission, we use optional statistics to understand site visits and interest in our services. Advertising tracking is disabled. Your choice does not affect access to the site.',
    accept:'Accept analytics', reject:'Reject analytics', prefs:'Analytics preferences', privacy:'Privacy and cookies'
  } : {
    title:'Preferenze statistiche', message:'Con il tuo consenso usiamo statistiche facoltative per capire le visite al sito e l’interesse per i nostri servizi. Il tracciamento pubblicitario è disattivato. La scelta non limita l’accesso al sito.',
    accept:'Accetta statistiche', reject:'Rifiuta statistiche', prefs:'Preferenze statistiche', privacy:'Privacy e cookie'
  };
  let granted = false, started = false, panel;
  function readChoice() {
    try {
      const c = JSON.parse(localStorage.getItem(KEY) || 'null');
      return c && typeof c.value === 'boolean' && Number.isFinite(c.time) && Date.now() >= c.time && Date.now()-c.time < MAX_AGE ? c.value : null;
    } catch { return null; }
  }
  function saveChoice(value) {
    try { localStorage.setItem(KEY, JSON.stringify({value, time:Date.now()})); } catch {}
  }
  function clearGA() {
    for (const pair of document.cookie.split(';')) {
      const name = pair.split('=')[0].trim();
      if (!/^_ga(?:_|$)|^_gid$|^_gat(?:_|$)/.test(name)) continue;
      for (const domain of ['', location.hostname, '.showbizone.it']) {
        document.cookie = name+'=; Max-Age=0; Path=/; SameSite=Lax'+(domain?'; Domain='+domain:'');
      }
    }
  }
  function safeLocation() {
    const clean = new URL(location.origin + location.pathname);
    const raw = new URL(location.href);
    for (const key of ['utm_source','utm_medium','utm_campaign','utm_content']) {
      const value = raw.searchParams.get(key);
      if (value && /^[a-zA-Z0-9_-]{1,80}$/.test(value)) clean.searchParams.set(key,value);
    }
    return clean.href;
  }
  function safeReferrer() {
    try { return new URL(document.referrer).origin + '/'; } catch { return ''; }
  }
  function event(name, extra={}) {
    if (!granted || !started || typeof window.gtag !== 'function') return;
    window.gtag('event',name,{site_section:section,site_language:en?'en':'it',...extra});
  }
  function activate() {
    if (started || !granted) return;
    started = true;
    window['ga-disable-'+ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('js',new Date());
    window.gtag('config',ID,{send_page_view:true,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:safeLocation(),page_referrer:safeReferrer(),site_section:section,site_language:en?'en':'it'});
    const tag = document.createElement('script');
    tag.async = true; tag.src = 'https://www.googletagmanager.com/gtag/js?id='+ID;
    document.head.appendChild(tag);
    if (section==='hospitality') event('hospitality_view');
    if (/^[a-f0-9]{32}$/i.test(CF_TOKEN)) {
      const beacon=document.createElement('script'); beacon.defer=true;
      beacon.src='https://static.cloudflareinsights.com/beacon.min.js';
      beacon.setAttribute('data-cf-beacon',JSON.stringify({token:CF_TOKEN}));
      document.head.appendChild(beacon);
    }
  }
  function choose(value) {
    const wasStarted = started;
    granted = value;
    saveChoice(value);
    panel.hidden = true;
    if (value) activate();
    else {
      window['ga-disable-'+ID] = true;
      clearGA();
      if (wasStarted) location.reload();
    }
  }
  function classify(a) {
    let url;
    try { url = new URL(a.href, location.href); } catch { return null; }
    if (url.protocol === 'mailto:') return ['email_click',{}];
    if (url.protocol === 'tel:') return ['phone_click',{}];
    if (['wa.me','api.whatsapp.com','web.whatsapp.com'].includes(url.hostname)) return ['whatsapp_click',{}];
    if (url.origin !== location.origin) return null;
    const file = url.pathname.split('/').pop() || '';
    const match = /^(Kikko_Alfeo|Sabrina_Albano)_Resort_2027_(IT|EN)\.pdf$/i.exec(file);
    if (match) return ['cv_download_click',{cv_profile:match[1].toLowerCase(),cv_language:match[2].toLowerCase()}];
    if (/^brochure\.pdf$/i.test(file)) return [a.hasAttribute('download')?'brochure_download_click':'brochure_view_click',{}];
    if (section==='main' && url.pathname.startsWith('/hospitality/')) return ['hospitality_open_click',{}];
    return null;
  }
  function trackLink(e) {
    if (!granted || (e.type==='auxclick' && e.button!==1)) return;
    const a = e.target.closest?.('a[href]');
    if (!a) return;
    const found = classify(a);
    if (found) event(found[0],found[1]);
  }
  function init() {
    const css = document.createElement('style');
    css.textContent='.sbo-consent{position:fixed;z-index:10000;bottom:1rem;left:1rem;right:1rem;max-width:540px;padding:1.2rem;background:#15131a;color:#fff;border:1px solid #e0b973;border-radius:12px;box-shadow:0 6px 30px #0009;font:15px/1.5 system-ui,sans-serif}.sbo-consent[hidden]{display:none}.sbo-consent h2{font-size:1.15rem;margin:0 0 .45rem;color:#e0b973}.sbo-consent p{margin:0 0 .75rem}.sbo-consent a,.sbo-cookie-link{color:#e0b973;text-decoration:underline}.sbo-consent-actions{display:flex;flex-wrap:wrap;gap:.5rem}.sbo-consent button{flex:1;min-width:130px;padding:.65rem;background:#211e28;color:#fff;border:1px solid #e0b973;border-radius:6px;cursor:pointer;font:inherit}.sbo-consent button:focus-visible,.sbo-cookie-link:focus-visible{outline:2px solid #fff;outline-offset:3px}.sbo-cookie-link{background:none;border:0;padding:0;cursor:pointer;font:inherit}.sbo-cookie-footer{display:flex;justify-content:center;flex-wrap:wrap;gap:1rem;padding:1rem;text-align:center}';
    document.head.appendChild(css);
    panel = document.createElement('section');
    panel.className='sbo-consent'; panel.setAttribute('aria-label',strings.title);
    const title=document.createElement('h2'); title.textContent=strings.title;
    const message=document.createElement('p'); message.textContent=strings.message;
    const policy=document.createElement('a'); policy.href='/privacy.html'+(en?'#english':''); policy.textContent=strings.privacy;
    const actions=document.createElement('div'); actions.className='sbo-consent-actions';
    for (const [label,value] of [[strings.reject,false],[strings.accept,true]]) {
      const button=document.createElement('button'); button.type='button'; button.textContent=label;
      button.addEventListener('click',()=>choose(value)); actions.appendChild(button);
    }
    panel.append(title,message,policy,actions); document.body.appendChild(panel);
    const footer=document.createElement('div'); footer.className='sbo-cookie-footer';
    const footerPrivacy=policy.cloneNode(true);
    const prefs=document.createElement('button'); prefs.type='button'; prefs.className='sbo-cookie-link'; prefs.textContent=strings.prefs;
    prefs.addEventListener('click',()=>{ panel.hidden=false; actions.firstElementChild.focus(); });
    footer.append(footerPrivacy,prefs); (document.querySelector('footer')||document.body).appendChild(footer);
    const choice=readChoice();
    panel.hidden=choice!==null;
    granted=choice===true;
    if (granted) activate(); else { window['ga-disable-'+ID]=true; clearGA(); }
    document.addEventListener('click',trackLink,true);
    document.addEventListener('auxclick',trackLink,true);
    window.addEventListener('storage',e=>{if(e.key===KEY && readChoice()!==granted) location.reload();});
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true}); else init();
})();