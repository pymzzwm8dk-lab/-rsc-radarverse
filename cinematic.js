/* RSC RADARVERSE — cinematic scene director */
(()=>{"use strict";
const scenes=[
{key:"orbit",num:"01 / 05",kicker:"THE ARRIVAL / LEAVING ORBIT",title:"THE SIGNAL<br>CALLS.",copy:"Beyond the noise. Beyond the obvious. There is a whole world of undiscovered voices.",side:"ALTITUDE / 400 KM"},
{key:"cloud",num:"02 / 05",kicker:"THE DESCENT / ATMOSPHERE",title:"THROUGH<br>THE CLOUDS.",copy:"A new frequency cuts through the atmosphere. The city comes into view.",side:"ALTITUDE / 12 KM"},
{key:"surface",num:"03 / 05",kicker:"THE DESCENT / THE SURFACE",title:"BELOW<br>THE NOISE.",copy:"The brightest stories aren't always under the spotlight. Look deeper.",side:"ALTITUDE / 0 KM"},
{key:"tunnel",num:"04 / 05",kicker:"THE DESCENT / UNDERGROUND",title:"FOLLOW<br>THE SIGNAL.",copy:"The city fades. The walls close in. Something extraordinary is beneath us.",side:"DEPTH / UNKNOWN"},
{key:"reveal",num:"05 / 05",kicker:"THE DESCENT / SIGNAL FOUND",title:"YOU'VE<br>ARRIVED.",copy:"Welcome to the underground. The culture starts here.",side:"RADAR / LOCKED"}
];
function make(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function setup(){if(document.getElementById("rscCinema"))return;const anchor=document.getElementById("about");if(!anchor)return;
const wrap=make("div");wrap.id="rscCinema";wrap.setAttribute("aria-label","Cinematic journey into RSC Radarverse");
const sceneRoot=make("div");sceneRoot.className="cinema-journey";wrap.append(sceneRoot);
for(const s of scenes){const sec=make("section","cinema-scene");sec.dataset.scene=s.key;sec.id="cinema-"+s.key;const canvas=make("canvas");canvas.setAttribute("aria-hidden","true");sec.append(canvas);
if(s.key==="orbit")sec.append(make("div","cinema-planet"));
if(s.key==="cloud"){sec.append(make("div","cinema-cloud a"));sec.append(make("div","cinema-cloud b"))}
if(s.key==="surface")sec.append(make("div","cinema-horizon"));
if(s.key==="tunnel")sec.append(make("div","cinema-rings"));
if(s.key==="reveal")sec.append(make("div","cinema-portal"));
sec.append(make("div","cinema-num",s.num));
const copy=make("div","cinema-copy");copy.append(make("div","cinema-kicker",s.kicker));const h=make("h2");h.innerHTML=s.title;copy.append(h);copy.append(make("p","",s.copy));
if(s.key==="reveal"){const a=make("a","cinema-cta","ENTER THE UNDERGROUND ↗");a.href="#cinema-hub";copy.append(a)}
sec.append(copy);sec.append(make("div","cinema-side",s.side));sceneRoot.append(sec)}
const hub=make("section","cinema-hub");hub.id="cinema-hub";hub.innerHTML='<div class="cinema-kicker" style="text-align:center">RSC / THE UNDERGROUND DISTRICT</div><h2>THREE<br>CHAMBERS.</h2><p>Follow the signal. Discover the artists. Tune into the culture. Preserve the history.</p><div class="cinema-doors"><a href="#discover" class="cinema-door"><span>CHAMBER 001</span><strong>THE RADAR</strong><em>Fifteen founding artists. Endless discoveries. ↗</em></a><a href="#editorial" class="cinema-door"><span>CHAMBER 002</span><strong>THE FREQUENCY</strong><em>Music. Nightlife. Fashion. Cultural transmission. ↗</em></a><a href="#awards" class="cinema-door"><span>CHAMBER 003</span><strong>THE VAULT</strong><em>Recognition. Memory. The culture archive. ↗</em></a></div>';
wrap.append(hub);anchor.after(wrap);
const old=document.getElementById("rscDescent");if(old)old.remove();
document.querySelectorAll('a[href="#rscDescent"]').forEach(a=>a.href="#cinema-orbit");
const skip=document.querySelector(".rsc-skip");if(skip)skip.remove();
const nav=document.querySelector(".nav");if(nav&&!nav.querySelector('a[href="#cinema-orbit"]')){const a=make("a","","DESCENT");a.href="#cinema-orbit";nav.append(a)}
setupCanvases(sceneRoot);setupMotion(sceneRoot);
}
function setupCanvases(root){
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const instances=[];
const fract=n=>n-Math.floor(n);
const random=(n,seed=0)=>fract(Math.sin(n*127.1+seed*311.7)*43758.5453);
root.querySelectorAll(".cinema-scene").forEach((scene,i)=>{
 const c=scene.querySelector("canvas"),ctx=c.getContext("2d",{alpha:true});
 if(!ctx)return;
 const points=Array.from({length:i===0?260:i===3?190:100},(_,n)=>({x:random(n,2)*2-1,y:random(n,3)*2-1,z:.12+random(n,4)*.88,r:.5+random(n,5)*1.7}));
 instances.push({scene,c,ctx,points,i,w:0,h:0,visible:false});
});
function resize(v){const w=v.scene.clientWidth,h=v.scene.clientHeight,dpr=Math.min(devicePixelRatio||1,1.65);if(v.w===w&&v.h===h)return;v.w=w;v.h=h;v.c.width=Math.round(w*dpr);v.c.height=Math.round(h*dpr);v.ctx.setTransform(dpr,0,0,dpr,0,0)}
const obs=new IntersectionObserver(es=>es.forEach(e=>{const v=instances.find(x=>x.scene===e.target);if(v)v.visible=e.isIntersecting}),{rootMargin:"130px"});instances.forEach(v=>obs.observe(v.scene));
function fill(ctx,w,h,colors){const g=ctx.createLinearGradient(0,0,0,h);colors.forEach(([p,c])=>g.addColorStop(p,c));ctx.fillStyle=g;ctx.fillRect(0,0,w,h)}
function globe(ctx,w,h,p,t){
 const cx=w*.5,cy=h*(.53+p*.07),r=Math.max(w*.37,h*.24)*(.68+p*1.15);
 const halo=ctx.createRadialGradient(cx,cy,r*.85,cx,cy,r*1.33);halo.addColorStop(0,"#79d9e200");halo.addColorStop(.65,"#63e2ed26");halo.addColorStop(1,"#61cfe600");ctx.fillStyle=halo;ctx.beginPath();ctx.arc(cx,cy,r*1.33,0,Math.PI*2);ctx.fill();
 ctx.save();ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.clip();
 const sea=ctx.createRadialGradient(cx-r*.3,cy-r*.45,r*.1,cx,cy,r*1.3);sea.addColorStop(0,"#438da0");sea.addColorStop(.55,"#0b405f");sea.addColorStop(1,"#020a16");ctx.fillStyle=sea;ctx.fillRect(cx-r,cy-r,r*2,r*2);
 const drift=t*.000008;
 for(let k=0;k<25;k++){const lat=(random(k,21)-.5)*1.7,lon=(random(k,22)*6.28+drift+k*.1)%(Math.PI*2),depth=Math.cos(lon);if(depth<0)continue;const x=cx+Math.sin(lon)*r*.88*Math.cos(lat),y=cy+lat*r*.83;ctx.save();ctx.translate(x,y);ctx.rotate(random(k,24)*6);ctx.scale(.5+depth*.7,.45+depth*.4);ctx.beginPath();ctx.ellipse(0,0,r*(.07+random(k,25)*.12),r*(.035+random(k,26)*.075),0,0,Math.PI*2);ctx.fillStyle=k%4===0?"#a6bda180":"#387d6899";ctx.fill();ctx.restore()}
 for(let k=0;k<15;k++){const y=cy-r+random(k,34)*r*2,x=cx-r+random(k,35)*r*2;ctx.beginPath();ctx.ellipse(x,y,r*.3,r*.025,random(k,36),0,Math.PI*2);ctx.fillStyle="#d9eff238";ctx.fill()}
 const shade=ctx.createLinearGradient(cx-r,cy-r,cx+r,cy+r);shade.addColorStop(0,"#d6f9ff22");shade.addColorStop(.55,"#00000000");shade.addColorStop(1,"#000b1ddf");ctx.fillStyle=shade;ctx.fillRect(cx-r,cy-r,r*2,r*2);ctx.restore();
 ctx.strokeStyle="#a7e9ff77";ctx.lineWidth=Math.max(1,r*.007);ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.stroke();
}
function atmosphere(ctx,w,h,p,t){
 fill(ctx,w,h,[[0,"#06172b"],[.38,"#174b66"],[.7,"#6b9caa"],[1,"#c1d8d0"]]);
 const cx=w*.5,cy=h*.58;
 for(let k=0;k<26;k++){const z=((random(k,41)+p*1.6)%1),size=(.2+z*z*1.9)*Math.max(w,h)*.27;const x=cx+(random(k,42)-.5)*w*(.3+z*2.5)+Math.sin(t*.00015+k)*9,y=cy+(random(k,43)-.5)*h*(.3+z*2.3);const g=ctx.createRadialGradient(x,y,0,x,y,size);g.addColorStop(0,k%3===0?"#fffef7bc":"#e2f3f1aa");g.addColorStop(.55,"#d7f0ef50");g.addColorStop(1,"#d7f0ef00");ctx.fillStyle=g;ctx.fillRect(x-size,y-size,size*2,size*2)}
 const glow=ctx.createRadialGradient(w*.5,h*.8,0,w*.5,h*.8,w*.8);glow.addColorStop(0,"#fff4c74b");glow.addColorStop(1,"#ffffff00");ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
}
function city(ctx,w,h,p){
 fill(ctx,w,h,[[0,"#143d54"],[.48,"#4e7a7c"],[.7,"#91a79b"],[1,"#071d1e"]]);
 const vanX=w*.5,vanY=h*(.55-p*.12);
 ctx.fillStyle="#102f2f";ctx.beginPath();ctx.moveTo(0,h);ctx.lineTo(vanX,vanY);ctx.lineTo(w,h);ctx.fill();
 for(let side=0;side<2;side++)for(let k=0;k<22;k++){
  const z=(k+1)/23,depth=Math.pow(z,1.65)*(1+p*1.6),x=vanX+(side===0?-1:1)*(w*.06+depth*w*.54),bh=(.1+random(k,side+65)*.42)*h*depth,bw=(.015+random(k,side+66)*.06)*w*depth;
  ctx.fillStyle=k%3===0?"#142d31":"#1d3b3b";ctx.fillRect(x-bw*.5,vanY-bh,bw,bh);
  ctx.fillStyle="#d9d9aa77";for(let n=0;n<4;n++){const yy=vanY-bh*(.15+n*.19);ctx.fillRect(x-bw*.27,yy,Math.max(1,bw*.12),Math.max(1,bh*.022))}
 }
 ctx.strokeStyle="#b3d2c75a";ctx.lineWidth=2;for(let k=-3;k<=3;k++){ctx.beginPath();ctx.moveTo(vanX,vanY);ctx.lineTo(vanX+k*w*.36,h);ctx.stroke()}
}
function tunnel(ctx,w,h,p,t){
 fill(ctx,w,h,[[0,"#010605"],[1,"#071c18"]]);
 const cx=w*.5,cy=h*.53,base=Math.max(w,h)*.65,travel=p*1.5+(reduce?0:t*.000035);
 const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,base);glow.addColorStop(0,"#50e1c93c");glow.addColorStop(.3,"#164b4260");glow.addColorStop(1,"#00000000");ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
 for(let k=18;k>=0;k--){const z=((k/19+travel)%1),radius=base*Math.pow(z,2.2)*1.7+8;ctx.beginPath();ctx.ellipse(cx,cy,radius,radius*.83,0,0,Math.PI*2);ctx.strokeStyle=k%4===0?"rgba(112,230,203,"+(.08+z*.27)+")":"rgba(45,88,74,"+(.17+z*.5)+")";ctx.lineWidth=2+z*23;ctx.stroke()}
 for(let k=0;k<95;k++){const a=random(k,71)*Math.PI*2,z=((random(k,72)+travel*.55)%1),r=base*z*z*1.5,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*.83;ctx.fillStyle="rgba(140,239,212,"+(.1+z*.5)+")";ctx.fillRect(x,y,1+z*2,1+z*2)}
}
function portal(ctx,w,h,p,t){
 fill(ctx,w,h,[[0,"#020a09"],[.6,"#0a2420"],[1,"#020706"]]);const cx=w*.5,cy=h*.55,r=Math.min(w*.44,h*.37)*(1+p*.3);
 const g=ctx.createRadialGradient(cx,cy,r*.12,cx,cy,r*1.45);g.addColorStop(0,"#0e6a5b");g.addColorStop(.55,"#0c3832");g.addColorStop(.75,"#5ce1c822");g.addColorStop(1,"#00000000");ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,r*1.45,0,Math.PI*2);ctx.fill();
 for(let k=0;k<7;k++){ctx.beginPath();ctx.ellipse(cx,cy,r*(.45+k*.11),r*(.65+k*.1),0,Math.PI,0);ctx.strokeStyle="rgba(106,222,191,"+(.07+k*.045)+")";ctx.lineWidth=2+k*2;ctx.stroke()}
}
let last=0;function draw(t){if(document.hidden){requestAnimationFrame(draw);return}if(t-last<30){requestAnimationFrame(draw);return}last=t;for(const v of instances){if(!v.visible)continue;resize(v);const {ctx,w,h,i}=v;if(!w||!h)continue;const rect=v.scene.getBoundingClientRect(),p=Math.max(0,Math.min(1,(h-rect.top)/(h+rect.height)));ctx.clearRect(0,0,w,h);
 if(i===0){fill(ctx,w,h,[[0,"#02040c"],[1,"#07182b"]]);for(const star of v.points){const z=((star.z+p*.7+(reduce?0:t*.000008))%1),sx=w*.5+star.x*w*.7/(1.3-z),sy=h*.5+star.y*h*.7/(1.3-z);ctx.fillStyle="rgba(207,240,255,"+(.3+z*.65)+")";ctx.beginPath();ctx.arc(sx,sy,star.r*(.3+z),0,Math.PI*2);ctx.fill()}globe(ctx,w,h,p,t)}
 if(i===1)atmosphere(ctx,w,h,p,t);
 if(i===2)city(ctx,w,h,p);
 if(i===3)tunnel(ctx,w,h,p,t);
 if(i===4)portal(ctx,w,h,p,t);
 }if(!reduce)requestAnimationFrame(draw)}
 if(reduce){instances.forEach(v=>v.visible=true);draw(0)}else requestAnimationFrame(draw);
 addEventListener("resize",()=>instances.forEach(v=>v.w=0),{passive:true});
}
function setupMotion(root){const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;if(reduce)return;const scenes=[...root.querySelectorAll(".cinema-scene")];let pending=false;function update(){pending=false;const vh=innerHeight;for(const el of scenes){const r=el.getBoundingClientRect();if(r.bottom<0||r.top>vh)continue;const progress=Math.max(0,Math.min(1,(vh-r.top)/(vh+r.height)));const offset=(progress-.5)*-48;el.style.setProperty("--cinema-offset",offset.toFixed(1)+"px");el.style.setProperty("--cinema-opacity",Math.min(1,Math.max(.3,Math.min(progress,1-progress)*3.8)).toFixed(2));el.style.setProperty("--planet-scale",(0.75+progress*.65).toFixed(3));el.style.setProperty("--planet-rotate",(progress*24).toFixed(2)+"deg");el.style.setProperty("--cloud-x",((progress-.5)*140).toFixed(1)+"px");el.style.setProperty("--tunnel-scale",(.8+progress*.9).toFixed(3))}}
function schedule(){if(!pending){pending=true;requestAnimationFrame(update)}}addEventListener("scroll",schedule,{passive:true});addEventListener("resize",schedule,{passive:true});update()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",setup);else setup();
})();