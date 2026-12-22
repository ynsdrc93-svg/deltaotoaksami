import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root = fileURLToPath(new URL('../release/',import.meta.url));
const files = [...readdirSync(resolve(root,'assets')).filter(x=>/\.(js|css)$/.test(x)).map(x=>'assets/'+x),
 ...['partners.js','partners.css','tedarik.js','tedarik.css','markalar.css'].map(x=>'delta-50/'+x),
 ...['groupauto-concorde-2025.webp','spart-logo.png','reasons/urun-cesitliligi-otomobil.webp','reasons/delta-koli-tek.webp','reasons/parcabul-spart-ekran.webp'].map(x=>'images/'+x)];
const shared = JSON.parse(readFileSync(new URL('./public-v18.json',import.meta.url),'utf8'));
files.push('images/delta-ekip-0398.webp','images/delta-satis-toplantisi.webp','images/delta-oto-hero-facility.webp', 'images/reasons/portfoy.webp',
  ...readdirSync(resolve(root,'images/v21')).filter(x=>x.endsWith('.webp')).sort().map(x=>'images/v21/'+x));
files.push('images/operations-izmir-interior.webp','images/izmir-distrigo-bayrak-uygulamasi.webp',
 'images/groupauto-turkiye-logo-color.webp','images/opar-logo.svg','images/distrigo-wordmark.svg',
 ...readdirSync(resolve(root,'images/v22')).filter(x=>/\.(webp|jpg|png)$/.test(x)).sort().map(x=>'images/v22/'+x));
files.push('images/groupauto-turkiye-logo.webp','images/opar-logo-white.svg',
 ...readdirSync(resolve(root,'images/v23')).sort().map(name=>'images/v23/'+name),
 ...['home','home-mobile','partners'].map(name=>'media/v33/'+name+'.mp4'),
 'media/v35/partners-en.mp4', ...['partners-mobile','partners-en-mobile'].map(name=>'media/v36/'+name+'.mp4'),
 'images/operations-gebze-interior.webp','images/iletisim-hero-bosphorus.webp','images/kariyer-hero-team.webp',
 'images/hero-aftermarket-application.webp','images/hero-aftermarket-parts.webp','images/hero-aftermarket-selection.webp','images/reasons/dijital-kolaylik.webp' );
const checks=Object.fromEntries(files.map(x=>{
 const path=x.startsWith('assets/') || x==='delta-50/partners.js' || x==='delta-50/tedarik.js' ? 'v41/'+x : x;
 return [path, shared[x] || createHash('sha256').update(readFileSync(resolve(root,x))).digest('hex')];
}));
const page=`<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>Delta Oto · Sürüm kontrolü</title>
<style>*{box-sizing:border-box}body{margin:0;background:#f4f7fc;color:#0f203f;font:16px/1.5 system-ui}main{margin:7vh auto;max-width:720px;padding:24px}small{color:#28468a;letter-spacing:.13em;font-weight:700}h1{line-height:1.14;letter-spacing:-.04em}#summary{padding:16px;background:#193a89;color:white;border-radius:10px}#summary.error{background:#842626}a{display:block;padding:.95rem .2rem;border-bottom:1px solid #ced7e8;text-decoration:none;font-weight:600;color:#17419c}a:hover{text-decoration:underline}pre{white-space:pre-wrap;overflow-wrap:anywhere}details{margin-top:1rem;cursor:pointer}</style>
<main><small>DELTA OTO AKSAMI</small><h1>Sürüm kontrolü · v41</h1><p id="host"></p><p id="summary" role="status">Dosyalar kontrol ediliyor…</p>
<a href="/#ortakliklar">Ana sayfa · Stratejik İş Birliklerimiz</a>
<a href="/tedarikciler/groupauto">GROUPAUTO Türkiye · İş ortaklığımız</a>
<a href="/tedarikciler/opar">OPAR · Ege Bölge Bayiliği</a>
<a href="/tedarikciler/distrigo">DISTRIGO · Stellantis Ege Bölge Bayiliği</a>
<a href="/haberler">Haberler · Görsel arşiv</a>
<a href="/kariyer#kariyer-platformlari">Kariyer · Başvuru kanalları</a>
<a href="/kariyer#yan-haklar">Kariyer · Yan Haklar ve İmkânlar</a>
<a href="/operasyon">Operasyon ve Lojistik · Dağıtım aracı</a>
<a href="/operasyon#depolar">Gebze Ana Depo ve İzmir Dağıtım Merkezi</a>
<a href="/tedarikciler">İş Ortaklarımız · 50. yıl filmi ve stratejik iş birlikleri</a>
<a href="/tedarikciler#neden-delta">Neden Delta Oto Aksamı? · 7 kart</a>
<a href="/tedarikciler#spart">SPART ve B2B Portal · Eşit yükseklikte şeritler</a>
<a href="/hakkimizda#groupauto">Hakkımızda · GROUPAUTO Türkiye</a>
<a href="/iletisim">İletişim · Genel iletişim ve depo adresleri</a>
<details><summary>Dosya kontrolü</summary><pre id="report"></pre></details></main>
<script type="module">
const checks=${JSON.stringify(checks)};
const summary=document.getElementById('summary');
document.getElementById('host').textContent=location.host;
const entries=Object.entries(checks);
const results=await Promise.all(entries.map(async ([file,expected])=>{
 try{
 const r=await fetch('/'+file,{cache:'no-store'});
 if(!r.ok)return false;
 const bytes=await r.arrayBuffer();
 const hash=await crypto.subtle.digest('SHA-256',bytes);
 return Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('')===expected;
 } catch{return false}
}));
const n=results.filter(Boolean).length;
summary.textContent=n+' / '+entries.length+(n===entries.length?' dosya bu sürümle eşleşiyor.':' dosya eşleşiyor. Ayrıntılar için dosya kontrolünü açın.');
summary.classList.toggle('error',n!==entries.length);
document.getElementById('report').textContent=entries.map(([file],i)=>(results[i]?'✓ ':'× ')+file).join('\\n');
</script></html>`;
writeFileSync(resolve(root,'surum.html'),page);
