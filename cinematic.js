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
function setupCanvases(root){const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;const instances=[];
root.querySelectorAll(".cinema-scene").forEach((scene,i)=>{const c=scene.querySelector("canvas");const ctx=c.getContext("2d",{alpha:true});if(!ctx)return;const stars=Array.from({length:i===0?155:i===3?32:65},(_,n)=>({x:fract(Math.sin(n*83.41+i*19.2)*43758.5453),y:fract(Math.sin(n*18.72+i*63.3)*12548.73),r:.35+fract(Math.sin(n*13.2)*3456)*1.5,a:.25+fract(Math.sin(n*23.1)*999)*.75}));instances.push({scene,c,ctx,stars,i,w:0,h:0,visible:false})});
function fract(x){return x-Math.floor(x)}
function size(v){const w=v.scene.clientWidth,h=v.scene.clientHeight,dpr=Math.min(devicePixelRatio||1,1.7);if(v.w===w&&v.h===h)return;v.w=w;v.h=h;v.c.width=Math.round(w*dpr);v.c.height=Math.round(h*dpr);v.ctx.setTransform(dpr,0,0,dpr,0,0)}
const obs=new IntersectionObserver(es=>es.forEach(e=>{const v=instances.find(x=>x.scene===e.target);if(v)v.visible=e.isIntersecting}),{rootMargin:"100px"});instances.forEach(v=>obs.observe(v.scene));
let frame=0,last=0;function draw(t){if(document.hidden){requestAnimationFrame(draw);return}if(t-last<40){requestAnimationFrame(draw);return}last=t;frame++;for(const v of instances){if(!v.visible)continue;size(v);const {ctx,w,h,i}=v;ctx.clearRect(0,0,w,h);for(const p of v.stars){const x=p.x*w,y=((p.y+(reduce?0:t*.000003*(i===0?1:.3)))%1)*h;ctx.fillStyle="rgba(211,239,244,"+(p.a*(reduce?1:.8+.2*Math.sin(t*.001+p.x*30)))+")";ctx.beginPath();ctx.arc(x,y,p.r,0,Math.PI*2);ctx.fill()}
if(i===1){for(let k=0;k<9;k++){const y=h*(.12+k*.095),x=w*(.5+Math.sin(k*9+t*.00013)*.32),rad=w*.33;const g=ctx.createRadialGradient(x,y,0,x,y,rad);g.addColorStop(0,"#d7f4f128");g.addColorStop(1,"#d7f4f100");ctx.fillStyle=g;ctx.fillRect(0,y-rad,w,rad*2)}}
if(i===4){const g=ctx.createRadialGradient(w/2,h*.56,10,w/2,h*.56,Math.min(w,h)*.65);g.addColorStop(0,"#6bffd31d");g.addColorStop(1,"#6bffd300");ctx.fillStyle=g;ctx.fillRect(0,0,w,h)}
}if(!reduce)requestAnimationFrame(draw)}
if(reduce){instances.forEach(v=>{v.visible=true});draw(0)}else requestAnimationFrame(draw);
addEventListener("resize",()=>instances.forEach(v=>{v.w=0}),{passive:true});
}
function setupMotion(root){const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;if(reduce)return;const scenes=[...root.querySelectorAll(".cinema-scene")];let pending=false;function update(){pending=false;const vh=innerHeight;for(const el of scenes){const r=el.getBoundingClientRect();if(r.bottom<0||r.top>vh)continue;const progress=Math.max(0,Math.min(1,(vh-r.top)/(vh+r.height)));const offset=(progress-.5)*-48;el.style.setProperty("--cinema-offset",offset.toFixed(1)+"px");el.style.setProperty("--cinema-opacity",Math.min(1,Math.max(.3,Math.min(progress,1-progress)*3.8)).toFixed(2));el.style.setProperty("--planet-scale",(0.75+progress*.65).toFixed(3));el.style.setProperty("--planet-rotate",(progress*24).toFixed(2)+"deg");el.style.setProperty("--cloud-x",((progress-.5)*140).toFixed(1)+"px");el.style.setProperty("--tunnel-scale",(.8+progress*.9).toFixed(3))}}
function schedule(){if(!pending){pending=true;requestAnimationFrame(update)}}addEventListener("scroll",schedule,{passive:true});addEventListener("resize",schedule,{passive:true});update()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",setup);else setup();
})();