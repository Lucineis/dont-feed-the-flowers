(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem("dftf-"+k))??d}catch{return d}},put=(k,v)=>{try{localStorage.setItem("dftf-"+k,JSON.stringify(v))}catch{}};
const by=Object.fromEntries(MEN.map(m=>[m.id,m])),has=p=>PICS.includes(p),link=id=>(BOT_LINKS[id]||"").trim();
const place=(id,alt="")=>has("places/"+id)?`<img src="img/places/${id}.webp" alt="${alt}" loading="lazy">`:ART.scene(id);
const face=id=>has("men/"+id)?`<img src="img/men/${id}.webp" alt="${by[id].name}" loading="lazy">`:place(id);
const dark=h=>{const n=parseInt(h.slice(1),16),t=.56,k=[12,16,24];return"rgb("+[n>>16,n>>8&255,n&255].map((v,i)=>Math.round(v*t+k[i]*(1-t))).join()+")"};
const men=MEN.filter(m=>!m.secret),cs=men.map(m=>dark(m.sky));
document.documentElement.style.setProperty("--c0",cs[0]);document.documentElement.style.setProperty("--cl",cs.at(-1));
let open=get("found",false);

/* the front of the hotel */
const S=ART.seq;
const vine=(d,w,c)=>`<path class="vine" pathLength="1" d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
const flora=(x,y,s,a,n)=>`<g class="trapbtn" data-n="${n}" transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0Q-8 90 10 220" stroke="#4f8a2f" stroke-width="13" fill="none"/>${ART.lobe(1,36,"#e0304a","#7fb53c")}${ART.lobe(-1,36,"#e0304a","#7fb53c")}<ellipse rx="10" ry="8" fill="#5c8f2c"/><rect x="-80" y="-120" width="160" height="150" fill="transparent"/></g>`;
const floor=(y,n,sp,h)=>S(n,i=>{const x=(i-(n-1)/2)*sp,on=(i*7+n)%5;return`<path ${on===2?'class="win"':""} d="M${x-9} ${y}v-${h}a9 9 0 0 1 18 0v${h}z" fill="${["#ffcf6b","#ffe3a0","#ffcf6b","#ff9a6b","#2f5a5e"][on]}"/>`});
// the painted front: one tall, one wide, and every trap still snaps
const HERO={tall:[1024,1536,[[15,940,300,1228],[312,1140,610,1360],[36,1235,302,1510],[515,1280,795,1518],[765,1120,1024,1398]]],wide:[1536,1024,[[12,665,316,940],[338,770,640,1008],[715,838,945,1024],[1034,765,1254,958],[1312,705,1536,945]]]};
const wide=matchMedia("(min-aspect-ratio:1/1)");
const front=()=>{const k=wide.matches?"wide":"tall",[w,h,T]=HERO[k];return`<svg class="painted ${k}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="${k==="wide"?"xMaxYMax":"xMidYMax"} slice"><image href="img/hero-${k}.webp" width="${w}" height="${h}"/>${T.map(([a,b,c,d],n)=>`<g class="trapbtn" role="button" aria-label="A flytrap" style="transform-origin:${(a+c)/2}px ${d}px"><image href="img/trap-${k}-${n}.webp" x="${a}" y="${b}" width="${c-a}" height="${d-b}"/><rect x="${a}" y="${b}" width="${c-a}" height="${d-b}" fill="transparent"/></g>`).join("")}</svg>`};
$("#front").innerHTML=has("hero")?front():`<svg viewBox="-500 0 1000 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="hs" x2="0" y2="1"><stop stop-color="#1c2c56"/><stop offset=".42" stop-color="#8a3f70"/><stop offset=".66" stop-color="#f0845a"/><stop offset=".78" stop-color="#ffc276"/></linearGradient><linearGradient id="hw" x2="0" y2="1"><stop stop-color="#c25a5c"/><stop offset="1" stop-color="#1c1a34"/></linearGradient></defs><rect x="-1500" width="3000" height="1000" fill="url(#hs)"/>${S(34,i=>`<circle cx="${(i*137)%1000-500}" cy="${(i*71)%330}" r="${1+i%3}" fill="#fff3dc" opacity=".7"/>`)}<circle class="hg" cx="0" cy="640" r="150" fill="#ffe9ae"/>
<g fill="#3a2350">${S(14,i=>{const x=-640+i*98,h=150+(i*67)%130;return`<path d="M${x-10} 800L${x-4} ${800-h}H${x+4}L${x+10} 800z"/><ellipse cx="${x}" cy="${800-h}" rx="${46+i%3*14}" ry="20"/>`})}</g>
<g class="hg"><g transform="translate(0 800)"><path d="M-215 0V-120H-160V-176H-92V-230L0 -318L92 -230V-176H160V-120H215V0z" fill="#0e2d25"/><path d="M0 -318V-366M-160 -176V-206M160 -176V-206M-215 -120V-144M215 -120V-144" stroke="#0e2d25" stroke-width="7"/><circle cy="-370" r="8" fill="#ffcf6b"/>${floor(-66,11,37,20)}${floor(-128,8,37,20)}${floor(-184,4,37,20)}<path d="M-16 -222a16 16 0 0 1 32 0v14h-32z" fill="#ffe3a0"/><path d="M-22 0V-30a22 22 0 0 1 44 0V0z" fill="#ffe3a0"/><path d="M-215 -120H215M-160 -176H160M-92 -230H92M-46 -274H46" stroke="#4f9a7a" stroke-width="4"/>${vine("M-205 0C-240 -60 -180 -90 -200 -130S-120 -170 -140 -200",7,"#4f8a2f")}${vine("M205 0C230 -50 180 -100 200 -150S110 -190 120 -240S50 -270 56 -300",7,"#4f8a2f")}</g></g>
<rect x="-1500" y="798" width="3000" height="202" fill="url(#hw)"/><g class="hg">${S(9,i=>`<rect x="${-90+i*7}" y="${812+i*17}" width="${180-i*14}" height="5" rx="2.500" fill="#ffd98a" opacity="${.8-i*.07}"/>`)}</g>
${flora(-150,900,1.15,-12,0)}${flora(140,912,1.3,10,1)}${flora(-330,900,1.5,-16,2)}${flora(340,890,1.45,14,3)}${flora(10,980,.85,2,4)}</svg>`;
// one touch is an accident. two, and he closes
let touches=0,forget;
const say=(t,ms=3400)=>{const b=$("#toast");b.textContent=t;b.classList.add("on");clearTimeout(say.t);say.t=setTimeout(()=>b.classList.remove("on"),ms)};
$("#front").addEventListener("click",e=>{const g=e.target.closest(".trapbtn");if(!g)return;
 g.classList.remove("snap");g.getBoundingClientRect();g.classList.add("snap");
 const L=$$(".lobe",g);L.forEach(l=>l.setAttribute("transform","rotate(22)"));setTimeout(()=>L.forEach(l=>l.setAttribute("transform","rotate(36)")),420);
 clearTimeout(forget);touches++;
 if(touches<2){$("#count").textContent="That’s one.";forget=setTimeout(()=>{touches=0;$("#count").textContent="He’s lost count. You’re very lucky."},20000);return}
 touches=0;$("#count").textContent="";const j=$("#jaws");j.classList.add("on");
 setTimeout(()=>{j.classList.remove("on");$("#count").textContent="Well, you were told."},1700)});
if(has("hero"))wide.addEventListener("change",()=>$("#front").innerHTML=front());

/* the register */
const who=$("#who");who.value=get("name","");
$("#book").addEventListener("submit",e=>e.preventDefault());
$$("#book [data-a]").forEach(b=>b.addEventListener("click",()=>{
 $$("#book [data-a]").forEach(x=>x.setAttribute("aria-pressed",x===b));
 const n=who.value.trim()||"Nobody in Particular",a=b.dataset.a,f=FATES[a],m=men[Math.random()*men.length|0],I=$("#ink");put("name",who.value.trim());
 I.className="ink "+(a==="no"?"g":"");I.innerHTML=`<p class="sig"></p><p>${f[Math.random()*f.length|0]}</p><p>You’ll be looked after tonight by <a href="#r-${m.id}">${m.name}</a>. Try not to be alone with him.</p>`;$(".sig",I).textContent=n}));

/* who's where */
const cell=(id,c="",t=by[id].name,s=0)=>`<button class="cell ${c}" data-go="${id}">${s?face(id):place(id)}<span>${t}</span></button>`;
const rooms=[["fitz","top","Room 13"],["septimus","","The west wing"],["clement","","The Cream Parlor"],["quinton","","The ballroom"],["vincent","","The luggage room"],["vikram","","The surgery"],["bellamy","","The Baths"],["lafe","","The Lip"],["winslow","","The front desk"],["dato","","The dining room"],["nando","out","The shed"],["merritt","out","The front steps"],["luka","out","The meadow"],["enoch","out","The landing"],["adam","out","The garden"],["corin","out","The lake"],["amaro","under","The Deep Cellars"]];
const house=()=>$("#house").innerHTML=rooms.map(([i,c,t])=>i==="adam"&&!open?`<button class="cell out" data-go="adam">${has("places/adam")?place("adam","A quiet garden before sunrise"):ART.scene("gone")}<span>The garden</span></button>`:cell(i,c,t)).join("");house();
document.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(!g)return;const t=g.dataset.go==="adam"?$("#morning"):$("#r-"+g.dataset.go);if(g.closest("dialog"))$("#card").close();t.scrollIntoView()});

/* what are you hungry for */
$("#chips").innerHTML=MOODS.map((m,i)=>`<button data-m="${i}" aria-pressed="false">${m[0]}</button>`).join("");
$("#chips").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;$$("#chips button").forEach(x=>x.setAttribute("aria-pressed",x===b));$("#picks").innerHTML=MOODS[b.dataset.m][1].map(i=>cell(i,"",by[i].name,1)).join("")});

/* the night, room by room */
const MANS={hero:"left:9%;bottom:19%",luka:"left:3%;top:27%",bellamy:"left:4%;bottom:14%",dato:"left:3%;bottom:13%",septimus:"left:66%;top:11%",vincent:"right:4%;top:21%",corin:"left:20%;top:6%"};
let seen=get("seen",[]);
const man=k=>MANS[k]&&!open&&!seen.includes(k)?`<button class="man" data-man="${k}" style="${MANS[k]}" aria-label="A man in a brown coat">${ART.man}</button>`:"";
const txt=m=>`<div class="txt"><p class="at">${m.at}</p><h2>${m.name}</h2><p class="role" data-room="${m.room}">${m.as}</p><p class="hook">${m.hook}</p><p>${m.tale}</p><button class="btn" data-open="${m.id}">Let him in</button>${link(m.id)?`<a class="btn play" href="${link(m.id)}" target="_blank" rel="noopener">Play ${m.name.split(" ")[0]==="Dr."?"Vikram":m.name.split(" ")[0]}</a>`:""}`;
const extra={lafe:"",septimus:`<div class="exits">${[1,2,3,4].map(i=>`<button>The way out</button>`).join("")}</div>`,amaro:`<button class="up">Go back up the stairs</button>`};
const room=(m,i)=>`<section class="room" id="r-${m.id}" data-air="${m.air}" data-at="${m.at}" style="--a:${cs[i]};--b:${cs[i+1]||cs[i]}"><div class="in"><div class="pane"><button class="frame ${has("men/"+m.id)?"pic":""}" data-open="${m.id}" aria-label="Open ${m.name}">${face(m.id)}</button>${man(m.id)}</div>${txt(m)}${extra[m.id]||""}</div></div>${m.id==="lafe"?'<i class="marble"></i>':""}</section>`;
$("#night").innerHTML=men.map(room).join("");
if(man("hero"))$(".hero").insertAdjacentHTML("beforeend",man("hero"));
$$(".exits button").forEach((b,i)=>b.addEventListener("click",()=>{b.classList.add("off");say(["That’s a window.","That’s also a window.","You’re getting colder. It’s a very nice one, though.","I never said that it was a door."][$$(".exits .off").length-1]||"It’s a window.")}));
$(".up").addEventListener("click",()=>{say("It isn’t locked. It only goes one way.");$("#r-vincent").scrollIntoView()});

/* the garden */
const total=Object.keys(MANS).length;
function morning(){const m=by.adam,M=$("#morning");
 M.innerHTML=open?`<div class="in" id="r-adam"><div class="pane"><button class="frame ${has("men/adam")?"pic":""}" data-open="adam" aria-label="Open Adam">${face("adam")}</button></div>${txt(m)}</div></div>`
 :`<div class="shut"><div class="pane"><div class="frame">${has("places/adam")?place("adam","A quiet garden before sunrise"):ART.scene("gone")}</div></div><h2>It’s morning</h2><p>Somebody keeps this garden. He’s left his shears out. You asked at the desk, and they all agreed that he’s a very nice man, and nobody could tell you his name.</p><p><b>${seen.length?`You’ve met him ${["","once","twice","three times","four times","five times","six times"][seen.length]||seen.length+" times"} tonight. You’ve forgotten.`:"You walked right past him tonight. More than once."}</b> He’s in the background, in a brown coat and a hat. Go back and say good morning to him in all ${["","","","three","four","five","six","seven"][total]} places.</p><p>He gives away everybody else’s secrets, so he’s meant for last.</p><button class="skip">I’ve met the others. Let me in.</button></div>`;
 const s=$(".skip",M);if(s)s.onclick=remember}
function remember(){open=true;put("found",true);$$(".man").forEach(x=>x.remove());morning();house();$("#morning").scrollIntoView()}
morning();
document.addEventListener("click",e=>{const b=e.target.closest(".man");if(!b)return;e.stopPropagation();const k=b.dataset.man;if(seen.includes(k))return;seen.push(k);put("seen",seen);b.classList.add("gone");
 if(seen.length>=total){say("“Good morning,” he says. He looks at you. He takes off his hat. “Oh,” he says. “You *know* me.”".replace(/\*/g,""),5200);setTimeout(remember,3600)}
 else{say("“Good morning,” he says. “I don’t think that we’ve met.”"+(seen.length>2?" It’s the way he holds his hands. You’re nearly sure.":""),4200);morning()}});

/* the sign out front */
const sign=$(".marquee video");if(sign){if(calm){sign.removeAttribute("autoplay");sign.pause()}else{sign.muted=true;sign.play().catch(()=>{});new IntersectionObserver(([e])=>e.isIntersecting?sign.play().catch(()=>{}):sign.pause()).observe(sign)}}

/* his card */
const D=$("#card");
const ban=(id,m)=>{const b="img/banners/"+(id==="vikram"?"vikram-no-spoilers":id);return calm?`<img class="ban" src="${b}.jpg?v=4" alt="">`:`<video class="ban" src="${b}.mp4?v=4" poster="${b}.jpg?v=4" autoplay muted loop playsinline aria-hidden="true"></video>`};
function show(id,push=1){const m=by[id];if(!m||(m.secret&&!open))return;const k=x=>[...x].map(c=>MOODKEY[c].join(" ")).join(", ");
 D.innerHTML=`${ban(id,m)}<button class="x" aria-label="Close">×</button>${has("places/"+id)?`<div class="lid">${place(id)}</div>`:""}<div class="guts"><p class="role" data-room="${m.kind}">${m.as}</p><h2 id="cname">${m.name}</h2><blockquote>“${m.say}”</blockquote><p>${m.tale}</p>${link(id)?`<div class="row"><a class="btn" href="${link(id)}" target="_blank" rel="noopener">Play ${m.name}</a></div>`:""}<h3>Ten ways to start</h3><ol>${m.ch.map(c=>{const[t,x]=c.split("|");return`<li><span>${t}</span><small>${k(x)}</small></li>`}).join("")}</ol><details><summary>${m.secret?"One thing before you go":"What he isn’t telling you"}</summary><p>${m.keep}</p>${has("men/"+id+"-secret")?`<img class="bloom" src="img/men/${id}-secret.webp" alt="${m.name}, covered in flowers" loading="lazy">`:""}</details>${has("men/"+id+"-bloom")?`<h3>In full bloom</h3><img class="bloom" src="img/men/${id}-bloom.webp?v=4" alt="${m.name} in full bloom" loading="lazy">`:""}</div>`;
 D.showModal();D.scrollTop=0;const v=$("video",D);if(v){v.muted=true;v.play().catch(()=>{})}if(push)history.replaceState(null,"","#"+id)}
document.addEventListener("click",e=>{const o=e.target.closest("[data-open]");if(o)show(o.dataset.open);if(e.target.closest(".x")||e.target===D)D.close()});
D.addEventListener("close",()=>{$("video",D)?.pause()});
D.addEventListener("close",()=>history.replaceState(null,"",location.pathname+location.search));
const deep=()=>{const h=location.hash.slice(1);if(by[h]&&!by[h].secret){$("#r-"+h).scrollIntoView({behavior:"instant"});show(h,0)}else if(h==="adam")$("#morning").scrollIntoView({behavior:"instant"})};
addEventListener("hashchange",deep);setTimeout(deep,60);

/* Gary. Don't touch Gary. */
const G=$("#gary");G.innerHTML=`<div class="thread"></div><svg class="fly" viewBox="0 0 24 20" aria-hidden="true"><ellipse cx="7" cy="6" rx="6" ry="4" fill="#e8f4ff" opacity=".9" transform="rotate(24 7 6)"/><ellipse cx="17" cy="6" rx="6" ry="4" fill="#e8f4ff" opacity=".9" transform="rotate(-24 17 6)"/><ellipse cx="12" cy="11" rx="5" ry="7" fill="#1c1830"/><circle cx="9.500" cy="16" r="2.400" fill="#e0304a"/><circle cx="14.500" cy="16" r="2.400" fill="#e0304a"/></svg><button aria-label="Gary, a baby flytrap in a coffee can"><svg viewBox="0 0 66 104" aria-hidden="true"><g transform="translate(33 66) scale(.5)">${ART.lobe(1,20,"#e0304a","#7fb53c")}${ART.lobe(-1,20,"#e0304a","#7fb53c")}</g><path d="M33 64V76" stroke="#5c8f2c" stroke-width="6"/><path d="M13 70H53L50 103H16z" fill="#d23a34"/><path d="M13 70H53v5H13z" fill="#e9e2d2"/><path d="M14.500 82H51.500l-1 12H15.500z" fill="#fff3dc"/><text x="33" y="92" text-anchor="middle" font-family="Hand,cursive" font-size="10" fill="#2c1a10">gary</text></svg></button>`;
let pets=0;$("button",G).onclick=()=>say(["Don’t touch Gary.","I said, don’t touch Gary.","Okay, you can touch Gary.","He likes you. He tried to bite you. It’s the same thing.","He’s a baby. He’s doing his best."][Math.min(pets++,4)]);
let full=false,tick=0;const GL=$$(".lobe",G),fly=$(".fly",G),th=$(".thread",G),mar=$(".marble");
function onScroll(){tick=0;const max=document.documentElement.scrollHeight-innerHeight,p=Math.min(1,scrollY/max),H=G.clientHeight-88,y=Math.max(0,p*H);
 const ate=p>.995;if(ate!==full){full=ate;if(ate)setTimeout(()=>full&&say("Gary got it. Everybody’s very proud."),250);else say("Gary’s spat it out. You can go again.",2200)}
 fly.style.display=ate?"none":"";fly.style.top=y-8+"px";th.style.height=y-4+"px";GL.forEach(l=>l.setAttribute("transform",`rotate(${ate?2:10+p*32})`));
 const r=mar.parentElement.getBoundingClientRect(),q=(innerHeight-r.top)/(innerHeight+r.height);mar.style.transform=`translateX(${Math.max(-.1,Math.min(1.1,q*1.3-.15))*r.width}px) rotate(${q*1400}deg)`;
 let best="gnats";for(const s of ROOMS){const b=s.getBoundingClientRect();if(b.top<innerHeight*.55&&b.bottom>innerHeight*.45){best=s.dataset.air;break}}air=best}
const ROOMS=$$(".room");let air="gnats";addEventListener("scroll",()=>{if(!tick)tick=requestAnimationFrame(onScroll)},{passive:true});addEventListener("resize",onScroll);onScroll();

/* what's in the air */
if(!calm){const c=$("#air"),x=c.getContext("2d");let w,h;const fit=()=>{const d=Math.min(2,devicePixelRatio);w=innerWidth;h=innerHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0)};fit();addEventListener("resize",fit);
 const P=Array.from({length:26},(_,i)=>({x:Math.random(),y:Math.random(),s:Math.random(),t:Math.random()*9}));let last=0;
 const loop=t=>{requestAnimationFrame(loop);if(document.hidden||t-last<32||D.open)return;const dt=Math.min(.06,(t-last)/1000);last=t;x.clearRect(0,0,w,h);if(air==="none")return;
  for(const p of P){p.t+=dt;const up={fire:.012,bubbles:.09,steam:.045,dust:-.012,bees:0,gnats:.006}[air]||0;p.y-=up*dt*(1+p.s);p.x+=Math.sin(p.t*(air==="bees"?2.400:.7)+p.s*9)*dt*(air==="bees"?.09:.018);if(p.y<-.05)p.y=1.05;if(p.y>1.05)p.y=-.05;if(p.x<-.05)p.x=1.05;if(p.x>1.05)p.x=-.05;
   const X=p.x*w,Y=(p.y+(air==="bees"?Math.sin(p.t*3)*.012:0))*h,g=.5+.5*Math.sin(p.t*2+p.s*6);
   if(air==="fire"||air==="gnats"){x.fillStyle=`rgba(255,220,110,${g*.22})`;x.beginPath();x.arc(X,Y,8,0,7);x.fill();x.fillStyle=`rgba(255,240,170,${g})`;x.beginPath();x.arc(X,Y,2,0,7);x.fill()}
   else if(air==="bees"){if(p.s>.55)continue;x.fillStyle="#f8c22e";x.beginPath();x.ellipse(X,Y,5,3.500,0,0,7);x.fill();x.fillStyle="#2a1710";x.fillRect(X-1,Y-3,2,6);x.fillStyle="rgba(255,255,255,.75)";x.beginPath();x.ellipse(X,Y-4,3.500,2.200,0,0,7);x.fill()}
   else if(air==="bubbles"){x.strokeStyle="rgba(220,255,248,.6)";x.lineWidth=1.500;x.beginPath();x.arc(X,Y,3+p.s*8,0,7);x.stroke()}
   else if(air==="steam"){x.fillStyle="rgba(255,235,240,.05)";x.beginPath();x.arc(X,Y,30+p.s*50,0,7);x.fill()}
   else{x.fillStyle=`rgba(255,240,210,${.15+g*.3})`;x.beginPath();x.arc(X,Y,1.300,0,7);x.fill()}}};
 requestAnimationFrame(loop)}
})();
