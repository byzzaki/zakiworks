'use strict';
const base='assets/media/';
const projects=[
 {id:'mslab-cut',title:'MS Lab',type:'Engineering event',description:'The atmosphere of an engineering gathering — arrivals, technical presentations, the audience and the connections made in the room.',duration:5.03,format:'16:9',landscape:true},
 {id:'futtalks',title:'FutTalks — Future Dialogue',type:'Toyota • Event coverage',description:'A visual story from Toyota’s Future Dialogue event, following the space, speakers and the audience as ideas are shared.',duration:12.64,format:'9:16'},
 {id:'women-tech',title:'Women in Tech',type:'Zain • Graduation event',description:'A graduation event hosted at Zain, capturing the arrival, ceremony, audience and celebration of the Women in Tech course participants.',duration:5.90,format:'9:16'},
 {id:'hepiq',title:'HEPIQ',type:'Ministry of Higher Education',description:'Coverage of the HEPIQ event, from the entrance and institutional identity to the presentation and the people telling its story.',duration:6.00,format:'9:16'},
 {id:'itex',title:'ITEX',type:'Education & technology exhibition',description:'A journey across the exhibition floor, from robotics to interactive demonstrations and conversations around educational technology.',duration:5.30,format:'9:16'},
 {id:'fire-gym',title:'Fire Gym',type:'Cinematic fitness content',description:'An energetic visual study of athletic movement, boxing, resistance training and intentional blue-and-warm lighting.',duration:16.50,format:'9:16'}
].map(p=>({...p,poster:p.id+'.jpg',src:p.id+'.mp4',stills:[1,2,3].map(n=>p.id+'-still-'+n+'.jpg'),kind:'highlight'}));
const films=[
 {id:'ms-lab',title:'MS Lab Event',category:'event',type:'Engineering event coverage',duration:'00:19',featured:true},
 {id:'expo',title:'Iraq E-Gaming Expo',category:'event',type:'Technology & gaming coverage',duration:'00:37'},
 {id:'hire-ready',title:'HireReady',category:'event',type:'Professional event coverage',duration:'01:00'},
 {id:'engineering',title:'Engineering in Motion',category:'content',type:'Academic & technical content',duration:'00:19'},
 {id:'creative-direction',title:'Creative Direction',category:'content',type:'Narrative short-form film',duration:'00:25'},
 {id:'burj-al-jady',title:'Burj Al Jady',category:'content',type:'Commercial storytelling',duration:'00:59'},
 {id:'teachers-feedback',title:'Teachers’ Feedback',category:'content',type:'Interviews & testimonials',duration:'00:45'},
 {id:'outdoor-content',title:'Outdoor Content',category:'content',type:'Social-first storytelling',duration:'00:27'},
 {id:'explainer-content',title:'Explainer Content',category:'content',type:'Short-form motion & editing',duration:'00:45'},
 {id:'social-content',title:'Social Content',category:'content',type:'Social-first film',duration:'00:30'}
].map(f=>({...f,poster:f.id+'.jpg',src:f.id+'.mp4',kind:'film'}));
const showreel={id:'showreel',title:'Hassan Zaki — Showreel',type:'Showreel',description:'A selection of Hassan’s videography and creative production work.',src:'showreel-original.mp4',poster:'showreel-poster.jpg',duration:62.33,kind:'showreel'};
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const saveData=navigator.connection?.saveData===true;
const motionOff=reduced||saveData;
const state={active:-1,heroVisible:false,heroPaused:motionOff,modal:false,previous:null,raf:false,swap:0};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const stamp=s=>typeof s==='string'?s:Math.floor(s/60).toString().padStart(2,'0')+':'+Math.round(s%60).toString().padStart(2,'0');
const projectList=$('#project-list');
projects.forEach((p,i)=>{
 const el=document.createElement('article');el.className='project-row reveal-mobile';el.dataset.index=i;el.id='project-'+p.id;
 el.innerHTML='<div class="project-thumb'+(p.landscape?' landscape':'')+'"><img src="'+base+p.poster+'" alt="Frame from '+esc(p.title)+'" loading="lazy" decoding="async"><img src="'+base+p.stills[1]+'" alt="Additional project frame" loading="lazy" decoding="async"></div><span class="row-category">'+esc(p.type)+'</span><h3>'+esc(p.title)+'</h3><p>'+esc(p.description)+'</p><button class="row-link" data-open="'+p.id+'"><span class="triangle" aria-hidden="true"></span> Watch highlight <span class="row-duration">'+stamp(p.duration)+'</span></button>';
 projectList.append(el);
});
const filmGrid=$('#film-grid');
films.forEach((f,i)=>{
 const el=document.createElement('article');el.className='film-card reveal'+(f.featured?' featured':'');el.dataset.category=f.category;el.style.setProperty('--reveal-delay',Math.min(i%3,2)*65+'ms');
 el.innerHTML='<button data-open="'+f.id+'" aria-label="Play '+esc(f.title)+'"><div class="film-cover"><img src="'+base+f.poster+'" alt="Frame from '+esc(f.title)+'" loading="lazy" decoding="async"><span class="card-play"><span class="triangle"></span></span><div class="card-title"><strong>'+esc(f.title)+'</strong><span>'+f.duration+'</span></div></div><p>'+esc(f.type)+'</p></button>';filmGrid.append(el);
});
const stage=$('#stage-visual'),stageMain=$('#stage-main'),stageOne=$('#stage-side-one'),stageTwo=$('#stage-side-two'),stagePlay=$('#stage-play');
const rows=$$('.project-row');
function activate(index,immediate=false){
 if(index===state.active&&!immediate)return;
 const p=projects[index];if(!p)return;
 state.active=index;const token=++state.swap;
 rows.forEach((row,i)=>{row.classList.toggle('active',i===index);if(i===index)row.setAttribute('aria-current','true');else row.removeAttribute('aria-current')});
 $('#stage-index').textContent=String(index+1).padStart(2,'0');
 $('#stage-total').textContent=String(projects.length).padStart(2,'0');
 $('#stage-category').textContent=p.type;$('#stage-title').textContent=p.title;
 $('#stage-duration').textContent=stamp(p.duration)+' · '+p.format;
 stagePlay.dataset.open=p.id;
 $('#stage-prev').disabled=index===0;$('#stage-next').disabled=index===projects.length-1;
 $('.stage-meter i').style.transform='scaleX('+((index+1)/projects.length)+')';
 const swap=()=>{if(token!==state.swap)return;stage.classList.toggle('landscape',!!p.landscape);stageMain.src=base+p.poster;stageMain.alt='Graded frame from '+p.title;stageOne.src=base+p.stills[0];stageTwo.src=base+p.stills[1];stageOne.alt='Additional frame from '+p.title;stageTwo.alt='Additional frame from '+p.title;stage.classList.remove('switching')};
 if(immediate||motionOff){swap()}else{stage.classList.add('switching');setTimeout(swap,125)}
}
activate(0,true);
function navigateProject(direction){const i=Math.max(0,Math.min(rows.length-1,state.active+direction));rows[i].scrollIntoView({behavior:motionOff?'instant':'smooth',block:'center'});}
$('#stage-prev').addEventListener('click',()=>navigateProject(-1));$('#stage-next').addEventListener('click',()=>navigateProject(1));
function filterFilms(key){
 $$('[data-filter]').forEach(b=>{const on=b.dataset.filter===key;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
 let count=0;$$('.film-card').forEach(card=>{const on=key==='all'||card.dataset.category===key;card.classList.toggle('is-hidden',!on);if(on){count++;card.classList.add('visible')}});
 $('#film-count').textContent=count+' '+(count===1?'film':'films');
}
$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>filterFilms(b.dataset.filter)));
const hero=$('#hero-video'), heroToggle=$('#hero-toggle'), dialog=$('#project-dialog'), video=$('#dialog-video');
function setToggle(){heroToggle.innerHTML='<span aria-hidden="true">'+(state.heroPaused?'▶':'Ⅱ')+'</span>';heroToggle.setAttribute('aria-label',state.heroPaused?'Play preview':'Pause preview')}
function heroSync(){
 if(state.heroVisible&&!state.heroPaused&&!state.modal&&!document.hidden){
  if(!hero.getAttribute('src'))hero.src=hero.dataset.src;
  hero.play().catch(()=>{state.heroPaused=true;setToggle()});
 }else hero.pause();
}
setToggle();heroToggle.addEventListener('click',()=>{state.heroPaused=!state.heroPaused;setToggle();heroSync()});
new IntersectionObserver(([entry])=>{state.heroVisible=entry.isIntersecting;heroSync()},{threshold:.12}).observe(hero);
document.addEventListener('visibilitychange',heroSync);
function openFilm(id){
 const f=id==='showreel'?showreel:projects.find(p=>p.id===id)||films.find(p=>p.id===id);
 if(!f)return;state.previous=document.activeElement;state.modal=true;heroSync();
 $('#dialog-title').textContent=f.title;$('#dialog-type').textContent=f.type;
 $('#dialog-description').textContent=f.description||f.type;
 $('#dialog-note').textContent=f.kind==='highlight'?'Highlight edit from the original footage · '+stamp(f.duration)+' · '+f.format+' · silent visual cut.':f.kind==='showreel'?'Complete original showreel, optimized for web playback.':'Original film, optimized for web playback.';
 const stills=$('#dialog-stills');stills.replaceChildren();$('.dialog-body').classList.toggle('simple',!f.stills);
 if(f.stills)f.stills.forEach((s,i)=>{const img=document.createElement('img');img.src=base+s;img.alt=f.title+', graded frame '+(i+1);img.loading='lazy';stills.append(img)});
 video.src=base+f.src;video.poster=base+f.poster;video.muted=f.kind==='highlight';
 dialog.showModal();document.body.classList.add('modal-open');video.play().catch(()=>{});
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)openFilm(b.dataset.open)});
$('#dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
dialog.addEventListener('close',()=>{video.pause();video.removeAttribute('src');video.load();$('#dialog-stills').replaceChildren();state.modal=false;document.body.classList.remove('modal-open');state.previous?.focus({preventScroll:true});heroSync()});
video.addEventListener('error',()=>{if(state.modal)$('#dialog-note').textContent='This film could not load. Please close the player and try again.'});
$('.copy-handle').addEventListener('click',async e=>{
 const handle=e.currentTarget.dataset.copy;let ok=false;
 try{if(navigator.clipboard){await navigator.clipboard.writeText(handle);ok=true}}catch{}
 if(!ok){const t=document.createElement('textarea');t.value=handle;t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.select();try{ok=document.execCommand('copy')}catch{}t.remove()}
 $('.copy-status').textContent=ok?'Handle copied.':'You can copy this handle: '+handle;
});
const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');reveal.unobserve(entry.target)}}),{threshold:.06});
$$('.reveal,.reveal-mobile').forEach(el=>reveal.observe(el));
const progress=$('.top-progress span'),navLinks=$$('.nav-links a'),sections=navLinks.map(a=>$(a.getAttribute('href'))),heroReel=$('.hero-reel'),rearLeft=$('.rear-left'),rearRight=$('.rear-right'),interlude=$('.featured-interlude'),interludeMedia=$('.interlude-media');
function scrollFrame(){
 if(state.raf)return;state.raf=true;
 requestAnimationFrame(()=>{
  const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;progress.style.transform='scaleX('+(max>0?Math.min(1,y/max):0)+')';
  if(!motionOff&&innerWidth>820){if(y<innerHeight*1.3){heroReel.style.setProperty('--hero-offset',Math.round(y*.038)+'px');rearLeft.style.setProperty('--rear-left',Math.round(y*-.064)+'px');rearRight.style.setProperty('--rear-right',Math.round(y*.055)+'px')}
   const r=interlude.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)interludeMedia.style.setProperty('--interlude-offset',Math.round((innerHeight/2-r.top-r.height/2)*.045)+'px');
  }
  if(innerWidth>820){const line=innerHeight*.50;let best=0,d=Infinity;rows.forEach((row,i)=>{const r=row.getBoundingClientRect(),dist=Math.abs(r.top+r.height*.5-line);if(dist<d){d=dist;best=i}});activate(best);}
  let current=-1;sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=innerHeight*.43)current=i});navLinks.forEach((a,i)=>a.classList.toggle('current',i===current));state.raf=false;
 });
}
addEventListener('scroll',scrollFrame,{passive:true});addEventListener('resize',scrollFrame,{passive:true});scrollFrame();
