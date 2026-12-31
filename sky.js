// Deterministic light trails in the countdown strip. The canvased area never covers a player.
(()=>{
const canvas=document.getElementById('sparks'),c=canvas.getContext('2d');
let last=0;
function draw(){
 let w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio||1,2);
 canvas.width=w*d;canvas.height=h*d;c.scale(d,d);
 let seed=91;const rand=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 const burst=(x,y,r,color,count)=>{
 const glow=c.createRadialGradient(x,y,0,x,y,r*1.45);glow.addColorStop(0,color+'4d');glow.addColorStop(.2,color+'1c');glow.addColorStop(1,color+'00');
 c.fillStyle=glow;c.fillRect(x-r*1.5,y-r*1.5,r*3,r*3);
 for(let k=0;k<count;k++){
  const ang=k/count*6.283+rand()*.03,reach=(.34+rand()*.74)*r,dx=Math.cos(ang)*reach,dy=Math.sin(ang)*reach,drift=(.05+rand()*.28)*r;
  const length=14+Math.floor(rand()*14);
  const hue=rand()>.78?'#fff2ff':color;
  c.fillStyle=hue;c.strokeStyle=hue;c.lineWidth=.35+rand()*.45;
  for(let j=1;j<=length;j++){
   let t=j/length,t0=(j-.94)/length;
   c.globalAlpha=(rand()*.65+.35)*(.08+.92*t*t);
   c.beginPath();c.moveTo(x+dx*t0,y+dy*t0+drift*t0*t0);c.lineTo(x+dx*t,y+dy*t+drift*t*t);c.stroke();
   if(rand()<.26||j===length){c.beginPath();c.arc(x+dx*t,y+dy*t+drift*t*t,rand()*.85+.2,0,7);c.fill()}
  }
 }
 c.globalAlpha=1
 };
 c.globalCompositeOperation='lighter';
 for(let i=0;i<w*.49;i++){
  const x=rand()*w,y=rand()*h;c.globalAlpha=rand()*.7;c.fillStyle=rand()>.5?'#dfc0ff':'#9ba6ff';
  let r=rand()*.95;c.fillRect(x,y,r,r);if(i%33===0){c.fillRect(x-2,y,5,.8);c.fillRect(x,y-2,.8,5)}
 }
 c.globalAlpha=1;
 const dual=canvas.parentElement.classList.contains('dual');
 const pos=dual?Math.max(w*.104,w*.5-480):Math.max(w*.205,w*.5-370),size=Math.min(h*.78,w*.135);
 burst(pos,h*.68,size,'#9d76ff',108);
 burst(pos-size*.98,h*.33,size*.42,'#ff9bd7',52);
 burst(w-pos,h*.69,size*.95,'#ba84ff',106);
 burst(w-pos+size*.94,h*.36,size*.47,'#719aff',55);
 if(w>850){burst(w-pos-size*.83,h*.39,size*.32,'#ff94c6',38);burst(pos+size*.77,h*.36,size*.37,'#83bcff',36)}
 if(Date.now()>=target&&Date.now()<target+3600000){
  burst(w*.1,h*.55,size*.7,'#ffbc65',82);burst(w*.9,h*.48,size*.76,'#ffb16b',80)
 }
}
draw();window.addEventListener('resize',()=>{clearTimeout(last);last=setTimeout(draw,100)});
if(target>Date.now()&&target-Date.now()<86400000)setTimeout(draw,target-Date.now()+100);
})();
