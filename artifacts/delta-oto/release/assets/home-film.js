// The film loops independently. Only a deliberate gesture changes the slide.
export function createHomeFilm(React) {
  const h = React.createElement;
  const stills = ["/images/delta-oto-hero-facility.webp", "/images/hero-aftermarket-parts.webp"];
  return function HomeFilm({lang, children}) {
    const tr = lang === 'tr';
    const video = React.useRef(null);
    const start = React.useRef(null);
    const [slide, setSlide] = React.useState(0);
    const next = n => setSlide(i => (i+n+3)%3);
    const names = tr ? ['Delta Oto Aksamı’nın dağıtım ağı','Dağıtım merkezi','Yedek parçalar']
                     : ['Delta Oto Aksamı distribution network','Distribution centre','Spare parts'];
    React.useEffect(() => {
      const el = video.current;
      if (slide !== 0) { el.pause(); return; }
      const play = () => {
        el.muted = true;
        el.defaultMuted = true;
        if (el.currentTime > 0) el.currentTime = 0;
        const retry = () => el.play().catch(()=>{});
        el.play().catch(()=>document.addEventListener('pointerdown', retry, {once:true,signal:ac.signal}));
      };
      const ac = new AbortController();
      const restore = event => { if (event.persisted) play(); };
      if (el.paused && el.readyState >= 2) play();
      window.addEventListener('pageshow', restore);
      return () => { ac.abort(); window.removeEventListener('pageshow', restore); };
    }, [slide]);
    const arrow = dir => h('button', {type:'button',onClick:()=>next(dir),
      'aria-label':dir<0?(tr?'Önceki görsel':'Previous slide'):(tr?'Sonraki görsel':'Next slide')},
      h('svg',{width:19,height:19,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.7,
      strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},
      h('path',{d:dir<0?'M15 5L8 12L15 19':'M9 5L16 12L9 19'})));
    return h('section',{className:'front-hero','aria-label':'Delta Oto'},
      h('div',{className:'front-film',
        onTouchStart:e=>{start.current=e.touches.length===1?e.touches[0]:null;},
        onTouchCancel:()=>{start.current=null;},
        onTouchEnd:e=>{
          const a=start.current, b=e.changedTouches[0]; start.current=null;
          if(!a || !b)return;
          const dx=b.clientX-a.clientX;
          if(Math.abs(dx)>48 && Math.abs(dx)>Math.abs(b.clientY-a.clientY)*1.45)next(dx<0?1:-1);
        },onKeyDown:e=>{if(e.key==='ArrowRight')next(1);if(e.key==='ArrowLeft')next(-1);}},
        h('video',{ref:video,autoPlay:true,muted:true,playsInline:true,preload:'auto',loop:true,
            disableRemotePlayback:true,disablePictureInPicture:true,controls:false,width:1600,height:900,
            'aria-label':names[0],'aria-hidden':slide!==0},
          h('source',{media:'(max-width: 760px)',src:'/media/v33/home-mobile.mp4',type:'video/mp4'}),
          h('source',{src:'/media/v33/home.mp4',type:'video/mp4'})),
        slide!==0 && h('img',{key:slide,src:stills[slide-1],alt:names[slide],fetchPriority:'high'}),
        h('div',{className:'front-intro'},
          h('h1',null,tr?'Otomotiv yedek parça dağıtımında ':'A steady force in automotive parts ',h('span',null,tr?'istikrarlı güç.':'distribution.')),
          h('p',null,
            h('span',null,tr?'1976’dan bu yana dünyanın önde gelen yedek parça markalarını Türkiye’nin dört bir yanına ulaştırıyoruz.':'Since 1976, we’ve delivered leading automotive parts brands to every corner of Türkiye.'),
            h('span',{className:'front-short'},tr?'1976’dan bu yana dünya markalarını Türkiye’nin dört bir yanına ulaştırıyoruz.':'Delivering global brands across Türkiye since 1976.')),
          h('div',{className:'front-actions'},children)),
        h('div',{className:'front-controls'},
          h('output',{'aria-live':'polite','aria-atomic':true},'0'+(slide+1),h('i',null),h('span',null,'03'),h('span',{className:'sr-only'},names[slide])),
          arrow(-1),arrow(1))));
  };
}
