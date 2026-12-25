// Instant video: every clip has a short start clip in m/s/ that is loaded ahead of time,
// so a video is already moving before its first pixel scrolls into view.
// The full-length file fades in over it, at the same moment of the clip, once it can play.
window.Play=(()=>{
 const S={DdzQXtwM9A3:1.15,DdgSr_mKeW1:1.65,DeHuPdZMjCD:.7,DbLjXqBx7kT:.5,DSxg8hjjD1Z:.5,DdPEbyOxXO9:.7,DbqUp0Uh3JZ:1.4,DdwWd5FgBSJ:.4,swan_raw:1.65,swan_en:1.65,kabir_after:1.2,p_mahboub:.6,p_moharam:0,p_nazari:1.4,cong25:.4,congre:.6,dregai:0,dregev:.8,kafaee:.7,sarkarat:.9};
 const key=src=>(src||'').split('/').pop().replace('.mp4','').replace(/^(hq|m)_/,'');
 const has=k=>k in S,url=k=>`m/s/${k}.mp4`,still=k=>`m/s/${k}.jpg`;
 const save=navigator.connection&&navigator.connection.saveData;
 const blobs={},want=[];let busy=0,noBlob=false;
 const pump=()=>{while(!save&&!noBlob&&busy<4&&want.length){const k=want.shift();if(blobs[k])continue;busy++;blobs[k]='';
  fetch(url(k)).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{blobs[k]=URL.createObjectURL(b)}).catch(()=>{delete blobs[k]}).finally(()=>{busy--;pump()})}};
 const ahead=k=>{if(has(k)&&!(k in blobs)&&!want.includes(k)){want.push(k);pump()}};
 const go=v=>{const p=v.play();if(p)p.catch(()=>{})};
 const load=v=>{if(v._k&&!v.getAttribute('src')){v.preload='auto';v.src=(!noBlob&&blobs[v._k])||url(v._k)}};
 const drop=v=>{if(v.getAttribute('src')){v.pause();v.removeAttribute('src');v.load()}};
 // two rings around the screen: decode the first frame early, start moving well before it is seen
 const near=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;v._near=e.isIntersecting;tick(v)}),{rootMargin:'130% 40%'});
 const far=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;v._far=!e.isIntersecting;tick(v)}),{rootMargin:'250% 100%'});
 const tick=v=>{const f=v._full;
  if(v._far){if(!f||f.paused)drop(v)}else load(v);
  const on=v._near&&v._ok!==false;
  if(f){if(on){if(f._on){go(f);v.pause()}else{go(v);if(f._ok!==false&&!f._st){clearTimeout(f._tm);f._tm=setTimeout(()=>{if(v._near&&f._ok!==false)start(f)},700)}}}else{v.pause();if(!f._hold)f.pause()}}
  else if(on)go(v);else v.pause()};
 const reveal=f=>{const show=()=>{if(f.paused)return;f._on=true;f.style.opacity=1;setTimeout(()=>{if(f._on)f._lite.pause()},350)};
  f.requestVideoFrameCallback?f.requestVideoFrameCallback(show):setTimeout(show,120)};
 const start=f=>{if(f._st)return;f._st=1;f.preload='auto';
  const sync=()=>{if(f._on||!f.muted)return;f.currentTime=f._s+(f._lite.currentTime||0)+.12;if(f._lite._near&&f._ok!==false){go(f);reveal(f)}else f._st=0};
  if(f.readyState>2)sync();else{f.addEventListener('canplay',sync,{once:true});if(f.networkState!==2)f.load()}};
 const base=(v,k)=>{v._k=k;v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='none';
  v.addEventListener('error',()=>{if((v.getAttribute('src')||'').startsWith('blob:')){noBlob=true;v.src=url(k);tick(v)}});
  ahead(k);near.observe(v);far.observe(v);return v};
 return{key,has,still,
  // a short looping clip (hero wall, contact wall)
  loop(v,k){return base(v,k)},
  // a full-length video with its start clip underneath
  full(f,ok){const k=key(f.getAttribute('src'));if(!has(k))return;const v=document.createElement('video');v.className='lite';v.poster=f.dataset.cover||still(k);v.setAttribute('aria-hidden','true');v.tabIndex=-1;
   f.removeAttribute('poster');f.preload='none';f._s=S[k];f._lite=v;f._ok=ok;v._full=f;f.style.opacity=0;f.classList.add('fullv');f.after(v);
   f.loop=false;f.addEventListener('ended',()=>{f.currentTime=f._s;go(f)});return base(v,k)},
  // play state set by the page (coverflow): lite=visible, full=in the middle
  set(f,lite,full){const v=f._lite;if(!v)return;v._ok=lite;f._ok=full;tick(v)},
  // swap the file (sound on/off) without ever showing an empty box
  // keep=true: go on from the same moment instead of the start of the clip
  swap(f,src,sound,keep){const v=f._lite;if(keep&&f._on&&!f.paused&&src===f.getAttribute('src')){f._hold=!!sound;f.muted=!sound;return}
   const now=f._on?f.currentTime:f._s+(v.currentTime||0);f._on=false;f._st=1;f._hold=!!sound;f.style.opacity=0;load(v);go(v);if(src!==f.getAttribute('src')){f.src=src}
   f.muted=!sound;const t=keep?now:f._s;const at=()=>{f.currentTime=t};f.readyState?at():f.addEventListener('loadedmetadata',at,{once:true});go(f);f.addEventListener('playing',()=>reveal(f),{once:true});if(!f.paused&&f.readyState>2)reveal(f)}}
})();
