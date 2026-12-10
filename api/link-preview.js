// Vercel Serverless Function: GET /api/link-preview?url=<product link>
const MAX_BYTES=1500000,TIMEOUT_MS=8000;
const ENT={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",'#39':"'",nbsp:' '};
const decode=s=>String(s||'').replace(/&(#x[0-9a-f]+|#\d+|[a-z0-9]+);/gi,(m,e)=>{if(e[0]==='#'){const n=e[1]==='x'||e[1]==='X'?parseInt(e.slice(2),16):parseInt(e.slice(1),10);return Number.isFinite(n)?String.fromCodePoint(n):m}return ENT[e.toLowerCase()]??m}).replace(/\s+/g,' ').trim();
function badHost(h){h=String(h||'').toLowerCase();return !h||h==='localhost'||h.endsWith('.local')||h.endsWith('.internal')||h.endsWith('.localhost')||/^\d{1,3}(\.\d{1,3}){3}$/.test(h)||h.includes(':')||h.startsWith('[')||!h.includes('.')}
function shopOf(h){h=String(h||'').toLowerCase();if(/(^|\.)shopee\.|(^|\.)shp\.ee$|(^|\.)shope\.ee$/.test(h))return 'Shopee';if(/(^|\.)lazada\./.test(h))return 'Lazada';if(/(^|\.)tiktok\.com$/.test(h))return 'TikTok Shop';return ''}
function nameFromUrl(u){try{const p=decodeURIComponent(new URL(u).pathname);let m=p.match(/^\/(?:product\/)?(.+?)-i\.\d+\.\d+/);if(!m)m=p.match(/\/products\/(.+?)-i\d+(?:-s\d+)?\.html/);if(!m)return '';return m[1].replace(/[-_]+/g,' ').replace(/\s+/g,' ').trim().slice(0,120)}catch{return ''}}
const GENERIC=/^(shopee|lazada|shopee thailand|lazada\.co\.th|online shopping|ช้อปปี้|ลาซาด้า)\b/i;
function cleanTitle(t){t=decode(t).replace(/\s*[|｜]\s*(shopee|lazada|tiktok)[^|]*$/i,'').replace(/\s*-\s*(shopee|lazada)[^-]*$/i,'').replace(/^ซื้อ\s*/,'').trim();if(!t||GENERIC.test(t)||t.length<3)return '';return t.slice(0,120)}
function meta(html,names){for(const n of names){const a=new RegExp(`<meta[^>]+(?:property|name|itemprop)=["']${n}["'][^>]*content=["']([^"']*)["']`,'i'),b=new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*(?:property|name|itemprop)=["']${n}["']`,'i');const m=html.match(a)||html.match(b);if(m&&m[1].trim())return decode(m[1])}return ''}
function priceFrom(html){let p=meta(html,['product:price:amount','og:price:amount','price']);if(!p){for(const b of html.match(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)||[]){const m=b.match(/"(?:lowPrice|price)"\s*:\s*"?([\d.,]+)"?/);if(m){p=m[1];break}}}if(!p)return null;const n=Number(String(p).replace(/,/g,''));return Number.isFinite(n)&&n>0&&n<10000000?Math.round(n*100)/100:null}
module.exports=async(req,res)=>{
  res.setHeader('Content-Type','application/json; charset=utf-8');
  let url;try{url=new URL(String((req.query&&req.query.url)||''))}catch{res.statusCode=400;return res.end(JSON.stringify({ok:false,error:'bad_url'}))}
  if(!/^https?:$/.test(url.protocol)||badHost(url.hostname)){res.statusCode=400;return res.end(JSON.stringify({ok:false,error:'bad_url'}))}
  const out={ok:false,url:url.href,name:nameFromUrl(url.href),price:null,image:'',shop:shopOf(url.hostname)};
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),TIMEOUT_MS);
  try{
    const r=await fetch(url.href,{redirect:'follow',signal:ctrl.signal,headers:{'user-agent':'Mozilla/5.0 (compatible; facebookexternalhit/1.1; +http://www.facebook.com/externalhit_uatext.php)','accept':'text/html,application/xhtml+xml','accept-language':'th-TH,th;q=0.9,en;q=0.8'}});
    const finalUrl=r.url||url.href;let fh='';try{fh=new URL(finalUrl).hostname}catch{}
    if(!badHost(fh)){out.url=finalUrl;out.shop=shopOf(fh)||out.shop;out.name=nameFromUrl(finalUrl)||out.name;
      const html=new TextDecoder('utf-8').decode((await r.arrayBuffer()).slice(0,MAX_BYTES));
      const title=cleanTitle(meta(html,['og:title','twitter:title'])||(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)||[])[1]||'');if(title)out.name=title;
      const img=meta(html,['og:image','og:image:secure_url','twitter:image']);if(/^https:\/\//.test(img))out.image=img;
      out.price=priceFrom(html)}
  }catch(e){}finally{clearTimeout(timer)}
  out.ok=!!out.name;res.setHeader('Cache-Control','public, s-maxage=86400, stale-while-revalidate=604800');res.statusCode=200;res.end(JSON.stringify(out));
};
