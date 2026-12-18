/* more.js (Dec 2026): the extra motion on top of the original page, in the same paper-and-ink spirit.
     set      - section headings start narrow and light and settle into the bold display face as they reach you (--p)
     ticks    - the "For schools" list ticks itself off as its notebook page fills in
     builds   - my other projects: on desktop a strip that slides sideways while you scroll down; on a phone a swipeable row
     margins  - wide screens only: doodles in the empty margins draw themselves and drift at their own speed
     tilt     - desktop only: tool cards lean towards the pointer
     deal     - phones only: cards are dealt in from alternating sides; a small "Apply" pill follows you after the hero
   Reduced motion: everything shows finished and nothing moves. */
(function(){
  "use strict";
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var phone=matchMedia("(max-width:760px)"),wide=matchMedia("(min-width:1360px)"),fine=matchMedia("(hover:hover) and (pointer:fine)");
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var cfg=window.LAW7||{};
  var vh=innerHeight,jobs=[];
  function tick(){vh=innerHeight;jobs.forEach(function(f){try{f()}catch(e){}})}
  var queued=false;function q(){if(!queued){queued=true;requestAnimationFrame(function(){queued=false;tick()})}}
  addEventListener("scroll",q,{passive:true});addEventListener("resize",q);

  /* ---------- set: lock each heading's line breaks at its final bold width ----------
     The weight/width grows as you scroll; without this the lines get longer and words jump to the next line mid-animation.
     So the breaks are measured once with the final face (.set-final), then every line is pinned on its own (nowrap). */
  var allSets=$$("h2.set,h3.set"),lastW=0;
  function lockLines(){
    var w=innerWidth;if(w===lastW)return;lastW=w;
    allSets.forEach(function(h){
      var text=h.getAttribute("data-text")||h.textContent.trim();h.setAttribute("data-text",text);
      if(!h.getAttribute("aria-label"))h.setAttribute("aria-label",text);
      h.classList.add("set-final");
      h.innerHTML=text.split(/\s+/).map(function(wd){return "<span class=\"wd\">"+wd.replace(/&/g,"&amp;").replace(/</g,"&lt;")+"</span>"}).join(" ");
      var lines=[],top=null;
      [].forEach.call(h.querySelectorAll(".wd"),function(sp){var t=sp.offsetTop;if(top===null||Math.abs(t-top)>4){lines.push([]);top=t}lines[lines.length-1].push(sp.textContent)});
      h.innerHTML=lines.map(function(l){return "<span class=\"ln\" aria-hidden=\"true\">"+l.join(" ").replace(/&/g,"&amp;").replace(/</g,"&lt;")+"</span>"}).join("");
      h.classList.remove("set-final");
    });
  }
  lockLines();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){lastW=0;lockLines();q()});
  var lb=0;addEventListener("resize",function(){clearTimeout(lb);lb=setTimeout(function(){lockLines();q()},150)});

  /* ---------- set: headings outside the scroll chapters ---------- */
  var sets=allSets.filter(function(h){return !h.closest(".chap")});
  jobs.push(function(){sets.forEach(function(h){
    if(reduce){h.style.setProperty("--p",1);return}
    var r=h.getBoundingClientRect(),p=Math.max(0,Math.min(1,(vh*.95-r.top)/(vh*.45)));
    h.style.setProperty("--p",(p/5).toFixed(3));   // .set reaches full weight at --p .2
  })});

  /* ---------- ticks: the schools list follows its page ---------- */
  var ch=$('.chap[data-scene="classes"]'),lis=$$(".ticklist li");
  if(ch&&lis.length)jobs.push(function(){
    var p=reduce?1:parseFloat(getComputedStyle(ch).getPropertyValue("--p"))||0;
    lis.forEach(function(li,i){li.classList.toggle("ticked",p>.14+i*.15)});
  });

  /* ---------- builds: my other projects ---------- */
  var track=$("#track"),builds=$("#builds");
  if(track&&builds){
    var TINT={yellow:"#FFF3A8",blue:"#DCE5FF",mint:"#D4F4EC",pink:"#FFD9E2",lilac:"#E7E0FF"};
    var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
    (cfg.projects||[]).forEach(function(p,i){
      var el=document.createElement(p.url?"a":"article");el.className="bcard"+(p.media?"":" text")+(p.layout==="old"?" old":"");el.setAttribute("role","listitem");
      if(p.url){el.href=p.url;el.target="_blank";el.rel="noopener"}
      el.style.setProperty("--tint",TINT[p.tint]||"#DCE5FF");el.style.setProperty("--r",((i%2?1:-1)*(.6+i%3*.4)).toFixed(1)+"deg");
      var pic=p.media?'<span class="bpic" style="background:'+esc(p.bg||"#0F1B3D")+'"><img src="'+esc(p.media)+'" alt="'+esc(p.alt||p.name)+'" loading="lazy" decoding="async"'+(p.hover?' data-still="'+esc(p.media)+'" data-hover="'+esc(p.hover)+'"':'')+'></span>'
        :'<span class="bpic none"><b>'+esc(p.name)+'</b>'+(p.serves?'<i>runs '+esc(p.serves.slice(0,3).join(", "))+' and more</i>':'<i>an idea, for now</i>')+'</span>';
      el.innerHTML=pic+'<span class="bbody"><span class="btop"><strong>'+esc(p.name)+'</strong><em>'+esc(p.status||"")+'</em></span><span class="bblurb">'+esc(p.blurb)+'</span>'+(p.url?'<span class="bgo">'+esc(p.go||"Open")+' ↗</span>':'')+'</span>';
      track.appendChild(el);
      var im=el.querySelector("img[data-hover]");
      if(im&&fine.matches){el.addEventListener("mouseenter",function(){im.src=im.dataset.hover});el.addEventListener("mouseleave",function(){im.src=im.dataset.still})}
    });
    /* desktop: the strip moves sideways as the page scrolls down (the section is tall and its inside is sticky) */
    jobs.push(function(){
      var side=!phone.matches&&!reduce;
      builds.classList.toggle("side",side);
      if(!side){track.style.transform="";return}
      var r=builds.getBoundingClientRect(),len=builds.offsetHeight-vh,p=Math.max(0,Math.min(1,-r.top/Math.max(1,len)));
      var max=Math.max(0,track.scrollWidth-track.parentNode.clientWidth+40);
      track.style.transform="translate3d("+(-p*max).toFixed(1)+"px,0,0)";
      $$(".bcard",track).forEach(function(c,i){c.style.setProperty("--lean",((p*2-1)*(i%2?1.2:-1.2)).toFixed(2)+"deg")});
    });
    /* phone: tilt the card that is in the middle of the row, hide the hint after the first swipe */
    var tw=track.parentNode;
    tw.addEventListener("scroll",function(){var h=$(".swipe-hint");if(h)h.classList.add("gone")},{passive:true});
  }

  /* ---------- margins: doodles in the gutters of wide screens ---------- */
  var DOODLES=[
    {at:"#watch",side:"l",y:.18,d:'<path d="M10 70C40 20 90 20 110 60S170 110 190 60"/><path d="M176 52l14 8l-6 14"/>',w:200,h:120,c:"#2A44F5"},
    {at:"#how",side:"r",y:.05,d:'<path d="M60 8l12 32l34 2l-27 21l10 33l-29-19l-29 19l10-33l-27-21l34-2z"/>',w:120,h:120,c:"#FFD93D",fill:1},
    {at:'.chap[data-scene="learn"]',side:"l",y:.3,t:"x = 4 ✓",c:"#12A184"},
    {at:'.chap[data-scene="meter"]',side:"r",y:.35,t:"try first!",c:"#E8456B"},
    {at:'.chap[data-scene="review"]',side:"l",y:.4,d:'<rect x="10" y="20" width="110" height="74" rx="8"/><rect x="22" y="8" width="110" height="74" rx="8"/><path d="M38 36h70M38 54h50"/>',w:150,h:110,c:"#0F1B3D"},
    {at:"#small",side:"r",y:.1,t:"E = mc²",c:"#2A44F5"},
    {at:"#small",side:"l",y:.6,d:'<circle cx="60" cy="60" r="44"/><path d="M60 16v88M16 60h88"/><circle cx="60" cy="60" r="12"/>',w:120,h:120,c:"#E8456B"},
    {at:"#story",side:"r",y:.2,t:"made at 2am",c:"#2A44F5"},
    {at:"#builds",side:"l",y:.08,d:'<path d="M20 100V30a20 20 0 0140 0v60a12 12 0 01-24 0V40"/>',w:80,h:130,c:"#0F1B3D"},
    {at:"#schools",side:"r",y:.15,d:'<path d="M20 90h120M30 90V40l50-26l50 26v50M60 90V60h40v30"/>',w:160,h:110,c:"#12A184"},
    {at:"#test",side:"l",y:.2,t:"10 spots!",c:"#E8456B"},
    {at:"#apply",side:"r",y:.3,d:'<path d="M14 60c30-40 70-40 100 0"/><path d="M100 46l14 14l-18 8"/>',w:130,h:90,c:"#2A44F5"}
  ];
  var dood=[];
  function buildDoodles(){
    dood.forEach(function(o){o.el.remove()});dood=[];
    if(!wide.matches)return;
    var W=document.documentElement.clientWidth,gut=(W-1180)/2;
    if(gut<130)return;
    DOODLES.forEach(function(D,i){
      var host=$(D.at);if(!host)return;
      var el=document.createElement("div");el.className="doodle";el.setAttribute("aria-hidden","true");
      var top=host.getBoundingClientRect().top+scrollY+host.offsetHeight*D.y;
      var x=D.side==="l"?Math.max(14,gut*.5-(D.w||150)/2):W-gut*.5-(D.w||150)/2;
      el.style.left=x+"px";el.style.top=top+"px";el.style.color=D.c;el.style.setProperty("--r",(i%2?6:-7)+"deg");
      if(D.t)el.innerHTML='<span class="dw">'+D.t+'</span>';
      else el.innerHTML='<svg viewBox="0 0 '+D.w+' '+D.h+'" width="'+Math.min(D.w,gut*.8)+'" fill="'+(D.fill?"currentColor":"none")+'" fill-opacity="'+(D.fill?.35:0)+'" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">'+D.d+'</svg>';
      document.body.appendChild(el);
      $$("path,rect,circle",el).forEach(function(s){s.setAttribute("pathLength","1")});
      dood.push({el:el,top:top,speed:.12+(i%4)*.06});
    });
  }
  jobs.push(function(){dood.forEach(function(o){
    var r=o.top-scrollY,on=r<vh*.88&&r>-200;
    o.el.classList.toggle("on",on||o.el.classList.contains("seen"));if(on)o.el.classList.add("seen");
    if(!reduce)o.el.style.transform="translate3d(0,"+((r-vh/2)*o.speed*-1).toFixed(1)+"px,0) rotate(var(--r))";
  })});
  var rb=0;addEventListener("resize",function(){clearTimeout(rb);rb=setTimeout(function(){buildDoodles();q()},200)});
  addEventListener("load",function(){setTimeout(function(){buildDoodles();q()},300)});

  /* ---------- tilt: tool cards lean towards the pointer (desktop) ---------- */
  if(fine.matches&&!reduce){
    document.addEventListener("pointermove",function(e){
      var t=e.target.closest&&e.target.closest(".tile,.bcard");if(!t)return;
      var r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      t.style.setProperty("--tx",(x*8).toFixed(2)+"deg");t.style.setProperty("--ty",(-y*8).toFixed(2)+"deg");t.classList.add("tilting");
    });
    document.addEventListener("pointerout",function(e){var t=e.target.closest&&e.target.closest(".tile,.bcard");if(t&&!t.contains(e.relatedTarget)){t.classList.remove("tilting");t.style.removeProperty("--tx");t.style.removeProperty("--ty")}});
  }

  /* ---------- deal: phones get cards dealt in, and a pill that follows ---------- */
  function deal(){
    var items=$$(".road article,.path li,.tile,.ticklist li,.promise li,.faq details");
    if(!phone.matches||reduce||!("IntersectionObserver" in window)){items.forEach(function(n){n.classList.remove("deal","dealt")});return}
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("dealt");io.unobserve(e.target)}})},{rootMargin:"0px 0px -10% 0px"});
    items.forEach(function(n,i){n.classList.add("deal");n.style.setProperty("--from",(i%2?1:-1));io.observe(n)});
  }
  deal();
  var pill=document.createElement("a");pill.className="follow";pill.href="#apply";pill.innerHTML='<span>Apply to test</span><i data-slots-mini></i>';
  document.body.appendChild(pill);
  var total=cfg.slotsTotal||10,taken=cfg.slotsTaken||0;pill.querySelector("i").textContent=Math.max(0,total-taken)+" spots left";
  var hero=$(".hero"),apply=$("#apply"),door=$("#door");
  jobs.push(function(){
    if(!phone.matches){pill.classList.remove("show");return}
    var past=hero.getBoundingClientRect().bottom<0,ar=apply.getBoundingClientRect(),near=ar.top<vh&&ar.bottom>0,dr=door?door.getBoundingClientRect().top<vh:false;
    pill.classList.toggle("show",past&&!near&&!dr);
  });
  q();
})();
