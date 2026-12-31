'use strict';
const $=id=>document.getElementById(id);
const paths={
 grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 single:'M3 4.5h18v15H3z', list:'M3 5h3v3H3z M10 6.5h11 M3 11h3v3H3z M10 12.5h11 M3 17h3v3H3z M10 18.5h11',
 full:'M3 9V3h6 M15 3h6v6 M21 15v6h-6 M9 21H3v-6',
 cast:'M3 8V4h18v16h-6 M3 12a8 8 0 0 1 8 8 M3 16a4 4 0 0 1 4 4 M3 20h.2',
 play:'M7 4.5v15L20 12Z', x:'M5 5l14 14 M19 5L5 19',
 mute:'M11 4L5 9H2v6h3l6 5z M16 9l6 6m0-6-6 6',
 sound:'M11 4L5 9H2v6h3l6 5z M15 8q4 4 0 8 M18 5q7 7 0 14',
 zoom:'M14 4h6v6m0-6-6 6 M4 14v6h6m-6 0 6-6',shrink:'M20 10h-6V4m0 6 6-6 M4 14h6v6m0-6-6 6',
 switch:'M3 8h17l-4-4 M21 16H4l4 4',down:'M6 9l6 6 6-6',
 external:'M14 4h6v6m0-6L10 14 M10 5H4v15h15v-6'
};
function icon(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon)));
const target=Date.parse('2027-01-01T00:00:00+08:00');
const sydneyMidnight=Date.parse('2027-01-01T00:00:00+11:00');
const sydneyLink=new URLSearchParams(location.search).get('city')==='sydney';
// A saved YouTube layout must never activate a third-party player on the Free TV page.
const youtubeMode=new URLSearchParams(location.search).get('mode')==='youtube';
const shows=youtubeMode?youtubeShows:stations;
const prefsKey=youtubeMode?'worldtv-27':'worldtv-free-1';
const pad=n=>String(n).padStart(2,'0');
const timeAt=(t,z)=>{let d=new Date(t+z*3600000);return pad(d.getUTCHours())+':'+pad(d.getUTCMinutes())};
function eventTime(str){let [h,m]=str.split(':').map(Number);return target+((h>=16?h-24:h)*60+m)*60000}
function phase(c){if(!c.start)return '';if(Date.now()<eventTime(c.start))return c.start+' AWST';if(Date.now()>eventTime(c.end))return 'Replay';return 'On now'}
const watch=c=>c.site||'https://www.youtube.com/watch?v='+c.id;
const flag=c=>c.country?'<img class="flag" src="flags/'+c.country.toLowerCase()+'.png" alt="'+c.country+'">':icon('single');
function showLabel(c){
 const timing=phase(c);
 return timing?c.network+' · '+timing:c.network
}
function updateClock(){
 const now=Date.now(),t=Math.ceil((target-now)/1000);
 const syd=Math.ceil((sydneyMidnight-now)/1000);
 const showSydney=syd<=86400&&syd>-1500;
 if($('sydney').hidden===showSydney){
  $('sydney').hidden=!showSydney;
  $('banner').classList.toggle('dual',showSydney);
  window.dispatchEvent(new Event('resize'))
 }
 if(showSydney)$('sydneyTime').textContent=syd<=0?'Happy 2027!':[Math.floor(syd/3600),Math.floor(syd/60)%60,syd%60].map(pad).join(':');
 let clock=t<=-3600||t>86400,mid=t<=0&&!clock;
 $('title').textContent=clock?'Perth · AWST':mid?'Perth, Australia':'Midnight in Perth';
 $('greeting').hidden=!mid;document.querySelector('.digits').hidden=mid;
 let secs=clock?(Math.floor(now/1000)+28800)%86400:Math.max(0,t);
 $('hh').textContent=pad(Math.floor(secs/3600));$('mm').textContent=pad(Math.floor(secs/60)%60);$('ss').textContent=pad(secs%60);
 slots.forEach(s=>{const l=s.el.querySelector('.local');if(l)l.textContent=s.c.country?timeAt(now,s.c.offset)+' local':'Custom';
 if(!s.started&&s.c.start){
  const name=s.el.querySelector('.channel span'),when=phase(s.c);
  const value=when==='On now'?s.c.network:showLabel(s.c);
  if(name&&name.textContent!==value)name.textContent=value
 }});
}
const custom=id=>({id,city:'YouTube',show:'Custom stream',network:'YouTube',offset:8,country:'',photo:''});
let selected=0, single=false, audible=-1,activeModal=false,previousFocus;
const slots=[];
function setSelection(i){selected=i;slots.forEach((s,k)=>s.el.hidden=single&&k!==selected)}
function save(){
 if(sydneyLink)return;
 const p=slots.map(s=>s.c.id);
 try{localStorage.setItem(prefsKey,JSON.stringify({p,selected,single,day:Date.now()<target+15*3600000}))}catch(e){}
}
function setView(one,i=selected){
 single=one;setSelection(i);
 $('wall').classList.toggle('single',single);
 $('quad').setAttribute('aria-pressed',String(!single));$('solo').setAttribute('aria-pressed',String(single));
 slots.forEach((s,k)=>{
  if(single&&i!==k&&s.started)poster(k);
  const z=s.el.querySelector('.zoom');z.innerHTML=icon(single?'grid':'zoom');label(z,single?'Back to multiview':'Show only '+s.c.city)
 });save()
}
function label(el,name){el.title=name;el.setAttribute('aria-label',name)}
function speaker(){
 slots.forEach((s,i)=>{
  const on=i===audible,b=s.el.querySelector('.speaker');
  s.el.classList.toggle('sound',on);b.classList.toggle('on',on);
  b.innerHTML=icon(on?'sound':'mute');label(b,on?'Mute '+s.c.city:'Listen to '+s.c.city);b.setAttribute('aria-pressed',String(on))
 })
}
function sound(i){
 audible=i;
 slots.forEach((s,k)=>{if(s.player&&s.ready&&k!==i)s.player.mute()});
 if(i>=0&&slots[i].ready){const p=slots[i].player;p.unMute();if(!p.getVolume())p.setVolume(60)}
 speaker()
}
function poster(i){
 const s=slots[i],c=s.c;
 s.epoch++;s.started=false;s.ready=false;clearTimeout(s.timeout);
 const p=s.player;s.player=null;if(p)try{p.destroy()}catch(e){}
 if(audible===i)sound(-1);
 const image=c.photo?'images/'+c.photo+'.jpg':'';
 s.stage.innerHTML='<button class="poster"><span class="scenery"></span><span class="city">'+flag(c)+c.city+'</span><span class="local">'+timeAt(Date.now(),c.offset)+' local</span><span class="play">'+icon('play')+'</span></button>';
 const b=s.stage.firstChild;
 if(image)b.querySelector('.scenery').style.backgroundImage='url("'+image+'")';
 b.onclick=()=>play(i,true);
 label(b,'Play '+c.network+' · '+c.show);
 const a=s.el.querySelector('a');a.href=watch(c);label(a,'Open '+c.network+(c.site?' website':' on YouTube'));
 const ch=s.el.querySelector('.channel');
 ch.innerHTML='<span>'+c.network+'</span>'+icon('down');label(ch,c.show+' · Change channel');
 label(s.el.querySelector('.swap'),'Change '+c.city+' channel');
 label(s.el.querySelector('.zoom'),single?'Back to multiview':'Show only '+c.city);
}
function add(c,i){
 const el=document.createElement('article');el.className='tile';
 el.innerHTML='<div class="stage"></div><div class="bar"><button class="channel"></button><button class="action speaker"></button><button class="action swap">'+icon('switch')+'</button><a class="link" target="_blank" rel="noopener">'+icon('external')+'</a><button class="action zoom">'+icon('zoom')+'</button></div>';
 $('wall').appendChild(el);
 slots.push({el,stage:el.firstChild,c,epoch:0});
 el.querySelector('.speaker').onclick=()=>{
  const s=slots[i];setSelection(i);
  if(!s.started)return play(i,true);
  sound(audible===i?-1:i);
  if(audible===i&&s.ready&&s.player.getPlayerState()!==1)s.player.playVideo()
 };
 el.querySelector('.zoom').onclick=()=>setView(!single,i);
 el.querySelector('.channel').onclick=el.querySelector('.swap').onclick=()=>channels(i);
 poster(i)
}
function failed(i,epoch){
 const s=slots[i];if(s.epoch!==epoch)return;
 poster(i);
 s.stage.innerHTML='<div class="error"><b>'+s.c.city+' · '+s.c.network+'</b><span>Can’t load this broadcast here.</span><a target="_blank" rel="noopener" href="'+watch(s.c)+'">'+(s.c.site?'Visit broadcaster':'Open on YouTube')+' ↗</a><button>Try again</button></div>';
 s.stage.querySelector('button').onclick=()=>play(i,true)
}
// Match the small set of audio and lifecycle controls shared by both players.
function playStation(i,epoch){
 const s=slots[i],video=document.createElement('video');
 video.className='player';video.controls=true;video.playsInline=true;
 video.muted=audible!==i;label(video,s.c.city+' · '+s.c.network);
 s.stage.replaceChildren(video);
 let hls;
 const fail=()=>failed(i,epoch);
 function start(){
  video.play().catch(e=>{
   if(s.epoch!==epoch||e.name==='AbortError')return;
   // Some TV browsers require a second press on the native controls.
   if(e.name!=='NotAllowedError')fail()
  })
 }
 s.player={
  mute(){video.muted=true},unMute(){video.muted=false},isMuted(){return video.muted||video.volume===0},
  getVolume(){return video.volume*100},setVolume(level){video.volume=level/100},
  getPlayerState(){return video.paused?2:1},playVideo:start,
  destroy(){
   video.onerror=video.onloadeddata=video.onvolumechange=null;
   if(hls)hls.destroy();
   video.pause();video.removeAttribute('src');video.load()
  }
 };
 video.onloadeddata=()=>{
  if(s.epoch!==epoch)return;
  clearTimeout(s.timeout);s.ready=true;video.muted=audible!==i
 };
 video.onvolumechange=()=>{
  if(s.epoch!==epoch||!s.ready)return;
  if(s.player.isMuted()){if(audible===i)sound(-1)}
  else if(audible!==i)sound(i)
 };
 video.onerror=fail;
 // Some Chrome versions report native HLS support but fail on live playlists.
 const native=video.canPlayType('application/vnd.apple.mpegurl');
 if(window.Hls&&Hls.isSupported()&&(!native||/Chrome|Chromium/.test(navigator.userAgent))){
  hls=new Hls({capLevelToPlayerSize:true,maxBufferLength:12,backBufferLength:8});
  hls.on(Hls.Events.ERROR,(_,data)=>{if(data.fatal)fail()});
  hls.loadSource(s.c.src);hls.attachMedia(video)
 }else if(native){video.src=s.c.src}
 else{return fail()}
 start()
}
function play(i,listen){
 const s=slots[i],c=s.c;setSelection(i);
 if(s.started)return;
 s.started=true;const epoch=++s.epoch;
 s.stage.innerHTML='<div class="player" style="display:grid;place-items:center">Loading '+c.network+'…</div>';
 s.el.querySelector('.channel').innerHTML=flag(c)+'<span>'+c.city+' · '+c.network+'</span>'+icon('down');
 if(listen)sound(i);
 s.timeout=setTimeout(()=>{if(!s.ready)failed(i,epoch)},32000);
 if(c.src)return playStation(i,epoch);
 if(!youtubeMode)return failed(i,epoch);
 if(!$('yt-api')){
  const script=document.createElement('script');script.id='yt-api';
  script.src='https://www.youtube.com/iframe_api';script.onerror=()=>script.remove();document.head.appendChild(script)
 }
 function init(){
  if(s.epoch!==epoch)return;
  if(!window.YT||!YT.Player){setTimeout(init,120);return}
  s.player=new YT.Player(s.stage.firstChild,{width:'100%',height:'100%',videoId:c.id,playerVars:{playsinline:1,controls:1,rel:0,origin:location.origin},events:{
   onReady(e){if(s.epoch!==epoch)return;clearTimeout(s.timeout);s.ready=true;
    e.target.getIframe().title=c.city+' · '+c.network;
    if(i===audible)e.target.unMute();else e.target.mute();
    e.target.playVideo()
   },
   onStateChange(e){
    if(s.epoch!==epoch)return;
    if(e.data===1&&!e.target.isMuted()&&audible!==i)sound(i);
    if(e.data===0&&audible===i)sound(-1)
   },
   onError(e){if([2,5,100,101,150,153].includes(e.data))failed(i,epoch)}
  }})
 }init()
}
// Keep the site controls in sync when the built-in player volume is used.
if(youtubeMode)setInterval(()=>{
 if(document.hidden)return;
 for(let i=0;i<slots.length;i++){
  const s=slots[i];
  if(!s.ready||!s.player||s.player.getPlayerState()!==1)continue;
  if(!s.player.isMuted()&&audible!==i){sound(i);break}
  if(s.player.isMuted()&&audible===i){audible=-1;speaker()}
 }
},700);
function dialog(title,markup){
 if(!activeModal)previousFocus=document.activeElement;
 activeModal=true;$('panelTitle').textContent=title;$('content').innerHTML=markup;$('shade').hidden=false;
 $('content').scrollTop=0;document.querySelector('main').inert=true;document.querySelector('header').inert=true;$('close').focus()
}
function closePanel(){
 $('shade').hidden=true;activeModal=false;
 document.querySelector('main').inert=false;document.querySelector('header').inert=false;
 if(previousFocus&&previousFocus.isConnected)previousFocus.focus({preventScroll:true})
}
function parseId(str){
 str=str.trim();if(/^[\w-]{11}$/.test(str))return str;
 try{let u=new URL(str);const host=u.hostname.replace(/^(www|m|music)\./,'');
 let id=host==='youtu.be'?u.pathname.slice(1):host==='youtube.com'?(u.pathname==='/watch'?u.searchParams.get('v'):u.pathname.match(/^\/(live|embed|shorts)\/([\w-]{11})/)?.[2]):'';
 return id&&/^[\w-]{11}$/.test(id)?id:null}catch(e){return null}
}
function sydneyOptions(){
 const source=slots.findIndex(s=>s.c.city==='Sydney');
 channels(source>=0&&!single?source:selected,'Sydney')
}
$('sydney').onclick=sydneyOptions;
function channels(index,query=''){
 let dest=index,filter='All';
 const hint=youtubeMode?'Search or paste a YouTube link':'Search by city or station';
 dialog(youtubeMode?'YouTube · Ads possible':'Free TV','<div class="row"><strong>Choose a screen</strong><span class="muted">Perth time</span></div><div class="target">'+slots.map((s,k)=>'<button title="'+s.c.city+'">'+(k+1)+'</button>').join('')+'</div><p id="replacing"></p><input aria-label="'+hint+'" placeholder="'+hint+'" id="search" type="search" autocomplete="off"><div class="filters">'+(youtubeMode?['All','New Year','Live TV']:[]).map(f=>'<button>'+f+'</button>').join('')+'</div><div id="results"></div>');
 function choose(c){
  closePanel();const s=slots[dest];s.c=c;poster(dest);setView(single,dest);speaker();save();
  s.stage.firstChild.focus({preventScroll:true});s.el.scrollIntoView({block:'nearest'});updateClock();
  if(!phase(c).includes('AWST'))play(dest,true)
 }
 function refresh(){
  $('replacing').textContent='Screen '+(dest+1)+' · '+slots[dest].c.city+' / '+slots[dest].c.network;
  document.querySelectorAll('.target button').forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===dest));b.onclick=()=>{dest=i;refresh()}});
  document.querySelectorAll('.filters button').forEach(b=>{b.setAttribute('aria-pressed',String(filter===b.textContent));b.onclick=()=>{filter=b.textContent;refresh()}});
  let input=$('search').value.trim(),id=youtubeMode&&parseId(input),q=input.toLowerCase();
  let matches=id?[shows.find(c=>c.id===id)||custom(id)]:shows.filter(c=>(filter==='All'||(filter==='New Year'?c.start:!c.start))&&[c.city,c.network,c.show,c.country].join(' ').toLowerCase().includes(q));
  let list=$('results');list.innerHTML='';
  if(youtubeMode&&eventDay&&!id&&filter!=='Live TV'&&(!q||'singapore mediacorp sentosa'.includes(q))){
   const link=document.createElement('a');link.className='choice special';link.target='_blank';link.rel='noopener';link.href='https://www.youtube.com/@MediacorpEntertainment/streams';
   link.innerHTML=flag(shows[1])+'<span><b>Singapore · Mediacorp</b><small>Sentosa show · Open live listings</small></span><em>22:00 ↗</em>';
   list.appendChild(link)
  }
  for(const c of matches){
   if(c.id==='eU_FmspT3F4'){
    const link=document.createElement('a');link.className='choice special';link.href=watch(c);link.target='_blank';link.rel='noopener';
    link.innerHTML=flag(c)+'<span><b>Taipei 101 · TTV News</b><small>Fireworks · Watch on YouTube</small></span><em>23:50 ↗</em>';
    list.appendChild(link);continue
   }
   let b=document.createElement('button');b.className='choice';
   b.innerHTML=flag(c)+'<span><b>'+c.city+' · '+c.network+'</b><small>'+c.show+'</small></span><em>'+phase(c)+'</em>';b.onclick=()=>choose(c);list.appendChild(b)
  }
  if(!list.childElementCount)list.innerHTML='<p>No matches. Try a city or broadcaster.</p>';
  if(!youtubeMode)list.insertAdjacentHTML('beforeend','<p>WorldTV adds no advertising. Stations control their own commercial breaks. Availability varies by region.</p>')
 }
 $('search').value=query;
 $('search').oninput=refresh;$('search').onkeydown=e=>{if(e.key==='Enter'&&$('results').querySelector('button, a'))$('results').querySelector('button, a').click()};refresh()
}
function guide(){
 if(!youtubeMode){
  dialog('Tonight’s guide',`<p>31 December 2026 · Perth time. Live video can run behind the clock. Count down with the timer above the screens.</p>
  <h3>9 pm · Sydney fireworks</h3>
  <p>Choose ABC TV NSW for the Sydney Harbour concert and midnight fireworks. You can also watch on <a href="${stations[0].site}" target="_blank" rel="noopener">ABC iview ↗</a>.</p>
  <button class="primary" id="pickSydney">Choose ABC TV NSW</button>
  <h3>10 pm · Singapore</h3>
  <p><a href="https://www.mediacorp.sg/letscelebrate" target="_blank" rel="noopener">Let’s Celebrate 2027 ↗</a> is Mediacorp’s Sentosa show. Check the broadcaster’s viewing options. Access from Australia may vary.</p>
  <h3>Midnight · Perth, Singapore & Taipei</h3>
  <p>CNA and TTV News carry regular programming. The Taipei feed may be delayed by hours. For the countdown, use the Perth timer. Choose ABC TV WA for the local schedule.</p>
  <h3>1 am · Bangkok</h3>
  <p>Try MCOT HD, TV5 HD or NBT 2 for Thai broadcasts.</p>
  <button id="browse" class="primary">Browse free TV</button>
  <p>WorldTV adds no ads. Broadcasts may include commercial breaks. The arrow beside a channel opens the broadcaster’s own site.</p>
  <a class="source" href="?mode=youtube">Optional YouTube events · May show ads ↗</a>`);
  $('pickSydney').onclick=sydneyOptions;$('browse').onclick=()=>channels(selected);
  return
 }
 dialog('Tonight’s guide',`<p>31 December 2026 · All times in Perth (AWST). Videos may lag behind the clock. Check your device’s automatic time setting.</p>
 <h3>7 pm · Auckland</h3><p>Start with the first fireworks from New Zealand. Sky News and ABC News in the US also begin their world coverage.</p>
 <h3>9 pm · Sydney</h3><p>Join ABC iview for the Harbour Bridge fireworks. The dedicated fireworks feed is scheduled from 8:55 pm.</p><button id="pickSydney" class="primary">Choose Sydney broadcast</button>
 <h3>10 pm · Singapore</h3><p><a target="_blank" rel="noopener" href="https://www.mediacorp.sg/letscelebrate">Let’s Celebrate 2027</a> at Sentosa is a separate show from CNA’s regular news. Find the event on <a target="_blank" rel="noopener" href="https://www.youtube.com/@MediacorpEntertainment/streams">Mediacorp Entertainment ↗</a>. Paste its YouTube link into Channels to put it on a screen.</p>
 <h3>Midnight · Perth, Taipei & Singapore</h3><p>Watch TVBS on screen 3 or open <a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=eU_FmspT3F4">TTV’s Taipei 101 fireworks ↗</a> from 11:50 pm. Use the Perth timer for your countdown.</p>
 <h3>1 am · Bangkok</h3><p>Catch ICONSIAM on the Chao Phraya River. Dubai follows at 4 am, London at 8 am and New York at 1 pm.</p>
 <button id="browse" class="primary">Browse channels</button><p>Programming and regional availability can change. For a blocked player, use the arrow next to its speaker to open YouTube.</p>`);
 $('pickSydney').onclick=sydneyOptions;
 $('browse').onclick=()=>channels(selected)
}
$('cast').onclick=()=>dialog('Watch on TV',`<h3>Smart TV browser</h3><p>Open <a href="./">zacism1.github.io/WorldTV</a> in the TV browser. Choose Single if the TV struggles with several videos.</p>
<h3>iPhone or iPad</h3><p>On the same Wi-Fi as your AirPlay TV, open Control Centre → Screen Mirroring and choose the TV. Rotate your phone sideways.</p>
<h3>Android</h3><p>Open Google Home, select your compatible TV and choose Cast my screen. Return to WorldTV.</p>
<h3>Multiview</h3><p>Mirror the whole screen to show the layout. A player’s own Cast button sends just that channel. Some devices limit playback to one video or block mirroring.</p><p>Tap each screen to start it. Use its speaker to switch sound. If playback pauses, press play in the video.</p>`);
$('channels').onclick=()=>channels(selected);$('guide').onclick=guide;
$('quad').onclick=()=>setView(false);$('solo').onclick=()=>setView(true,audible>=0?audible:selected);
$('full').onclick=async()=>{
 try{if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
 else await (document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen).call(document.documentElement)}
 catch(e){dialog('Fullscreen','<p>This browser doesn’t offer page fullscreen. Rotate your phone, or use the fullscreen button inside a playing video.</p>')}
};
function updateFull(){const active=!!(document.fullscreenElement||document.webkitFullscreenElement);$('full').innerHTML=icon(active?'shrink':'full');label($('full'),active?'Exit fullscreen':'Fullscreen')}
document.addEventListener('fullscreenchange',updateFull);document.addEventListener('webkitfullscreenchange',updateFull);
$('shade').onclick=e=>{if(e.target===$('shade'))closePanel()};$('close').onclick=closePanel;
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(activeModal)closePanel();else if(single)setView(false);return}
 if(activeModal&&e.key==='Tab'){
 const all=Array.from($('panel').querySelectorAll('button,input,a'));
 if(e.shiftKey&&document.activeElement===all[0]){e.preventDefault();all[all.length-1].focus()}
 if(!e.shiftKey&&document.activeElement===all[all.length-1]){e.preventDefault();all[0].focus()}return}
 if(e.key.startsWith('Arrow')&&!e.altKey&&!e.metaKey&&!e.ctrlKey){
  const a=document.activeElement,vertical=/Up|Down/.test(e.key),dir=/Up|Left/.test(e.key)?-1:1;
  if(a.tagName==='INPUT'&&!vertical)return;
  const buttons=Array.from((activeModal?$('panel'):document).querySelectorAll('button,input,a')).filter(b=>b.offsetWidth&&b.offsetHeight);
  if(!buttons.includes(a)){e.preventDefault();if(buttons[0])buttons[0].focus();return}
  const box=a.getBoundingClientRect(),x=box.x+box.width/2,y=box.y+box.height/2;
  let next,score=Infinity;
  for(const b of buttons){
   const rect=b.getBoundingClientRect(),dx=rect.x+rect.width/2-x,dy=rect.y+rect.height/2-y;
   const forward=dir*(vertical?dy:dx),cross=Math.abs(vertical?dx:dy);
   if(forward<4||(!vertical&&cross>Math.max(55,forward*.6)))continue;
   const cost=forward+cross*1.4;
   if(cost<score){score=cost;next=b}
  }
  if(next){e.preventDefault();next.focus();next.scrollIntoView({block:'nearest'})}
  return
 }
 if(activeModal||e.metaKey||e.altKey||e.ctrlKey)return;
 if('1234'.includes(e.key)&&e.key.length===1){let i=Number(e.key)-1;if(single)setView(true,i);slots[i].el.querySelector('.speaker').click()}
});
const eventDay=Date.now()<target+15*3600000;
let prefs;try{prefs=JSON.parse(localStorage.getItem(prefsKey))}catch(e){}
if(youtubeMode)$('tip').innerHTML='YouTube may show ads. <a href="./">Return to Free TV</a>';
const initial=youtubeMode&&!eventDay?[16,1,18,19]:[0,1,2,3];
initial.forEach((k,i)=>{
 if(i===0&&sydneyLink&&youtubeMode){
  const feed=shows.find(c=>c.id==='AqN4OWOlQkA');
  add(phase(feed)==='On now'?feed:shows[0],0);return
 }
 const id=!sydneyLink&&prefs&&prefs.day===eventDay&&prefs.p&&prefs.p[i];
 const saved=id&&(shows.find(c=>c.id===id)||(youtubeMode&&/^[\w-]{11}$/.test(id)&&custom(id)));
 add(saved||shows[k],i)
});
speaker();setView(sydneyLink||!!(prefs&&prefs.single),!sydneyLink&&prefs&&Number.isInteger(prefs.selected)&&prefs.selected>=0&&prefs.selected<4?prefs.selected:0);
updateClock();setInterval(updateClock,500);
if(sydneyLink)document.title='Sydney Harbour · WorldTV';
if(!eventDay){document.title='WorldTV · Live multiview';$('guide').hidden=true}
