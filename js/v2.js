(function(){
  var cfg=window.LAW7||{},reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

  /* tester spots */
  var total=cfg.slotsTotal||10,taken=Math.max(0,Math.min(total,cfg.slotsTaken||0)),open=total-taken;
  $$("[data-dots]").forEach(function(d){for(var i=0;i<total;i++){var s=document.createElement("i");if(i<taken)s.className="on";d.appendChild(s)}});
  var st=$("[data-slots-text]");if(st)st.textContent=open>0?("Only "+total+" testers. "+open+" "+(open===1?"spot":"spots")+" open."):"All "+total+" spots are taken. Apply to join the waiting list.";
  var ot=$("[data-open-text]");if(ot)ot.textContent=open>0?(open+" of "+total+" spots open"):"All "+total+" spots are taken";
  $$("[data-board]").forEach(function(a){a.href=cfg.boardUrl||"#";a.target="_blank";a.rel="noopener"});

  /* top bar: frosted once you scroll */
  var bar=$("#bar");
  function onBar(){bar.classList.toggle("solid",(window.scrollY||0)>12)}
  window.addEventListener("scroll",onBar,{passive:true});onBar();
  /* phone / tablet menu */
  var mb=$("#menuB"),mp=$("#menuP");
  if(mb&&mp){
    var shut=function(){mp.hidden=true;mb.setAttribute("aria-expanded","false")};
    mb.addEventListener("click",function(){var o=mp.hidden;mp.hidden=!o;mb.setAttribute("aria-expanded",o?"true":"false")});
    mp.addEventListener("click",function(e){if(e.target.closest("a"))shut()});
    document.addEventListener("keydown",function(e){if(e.key==="Escape")shut()});
    document.addEventListener("pointerdown",function(e){if(!mp.hidden&&!e.target.closest("#menuP,#menuB"))shut()});
    window.addEventListener("resize",function(){if(window.innerWidth>900)shut()});
  }
  /* the hero iPad lies back a little and stands up as you scroll (the one big scroll moment) */
  var dev=$("#heroDevice .ipad");
  function tilt(){if(!dev||reduce)return;var r=dev.getBoundingClientRect(),vh=window.innerHeight,k=Math.max(0,Math.min(1,(vh-r.top)/(vh*0.9)));
    dev.style.setProperty("--tilt",(18*(1-k)).toFixed(2)+"deg");dev.style.setProperty("--sc",(0.94+0.06*k).toFixed(3))}
  window.addEventListener("scroll",tilt,{passive:true});window.addEventListener("resize",tilt);tilt();
  /* the statement lights up word by word as it crosses the middle of the screen */
  var words=$("#words");
  if(words){
    var parts=words.textContent.split(/(\s+)/);words.textContent="";
    parts.forEach(function(p){if(/^\s+$/.test(p)){words.appendChild(document.createTextNode(p));return}var s=document.createElement("span");s.className="w";s.textContent=p;words.appendChild(s)});
    var ws=$$(".w",words);
    var lite=function(){var r=words.getBoundingClientRect(),vh=window.innerHeight,k=reduce?1:Math.max(0,Math.min(1,(vh*0.85-r.top)/(r.height+vh*0.35)));var n=Math.round(k*ws.length);ws.forEach(function(w,i){w.classList.toggle("lit",i<n)})};
    window.addEventListener("scroll",lite,{passive:true});window.addEventListener("resize",lite);lite();
  }
  /* pictures come in once, gently; videos play only while on screen */
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});
    $$(".reveal").forEach(function(n){io.observe(n)});
    var vo=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting&&!reduce){v.play&&v.play().catch(function(){})}else{v.pause&&v.pause()}})},{threshold:.35});
    $$("video").forEach(function(v){vo.observe(v)});
  }else $$(".reveal").forEach(function(n){n.classList.add("in")});
  /* the review card you can try */
  var dc=$("#dcard"),dr=$("#drate"),dn=$("#dnote");
  if(dc){
    var NOTES={again:"Again: you'll see it in 10 minutes.",hard:"Hard: back in 2 days.",good:"Good: back in 4 days.",easy:"Easy: back in 9 days. That's spaced repetition."};
    dc.addEventListener("click",function(){var b=!dc.classList.contains("back");dc.classList.toggle("back",b);dr.hidden=!b;dc.setAttribute("aria-label",b?"The answer. Tap to see the question":"A review card. Tap to see the answer");dn.textContent=b?"How well did you know it?":"Try it. Tap the card."});
    $$(".r",dr).forEach(function(r){r.addEventListener("click",function(){var k=r.className.split(" ")[1];dn.textContent=NOTES[k];dc.classList.remove("back");dr.hidden=true})});
  }

  /* apply form */
  var form=$("#applyForm"),msg=$("#formMsg"),btn=$("#sendBtn");
  function esc(s){return String(s).replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}
  var cIn=$("#contactIn"),spam=$("#spamNote"),wi=$("#whereIn"),conf=$("#confirmAcct");
  var isMail=function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v||"").trim())};
  function syncContact(){spam.hidden=!isMail(cIn.value)}
  cIn.addEventListener("input",syncContact);syncContact();
  var SPAM='<div class="spamnote"><strong>Check your spam or junk folder.</strong> My reply can land there. If you see it, press “Not spam”.</div>';
  /* The popup. It cannot be closed, by button, Escape or backdrop, until 10 seconds have passed, so the person reads that the email must belong to their own Claude.ai account. */
  var dlg=$("#acctDlg"),dMail=$("#acctMail"),dYes=$("#acctYes"),dNo=$("#acctNo"),dSec=$("#acctSec"),dWait=$("#acctWait");
  var HOLD_MS=10000,holdEnd=0,holdTimer=null,pending=null;
  function holdLeft(){return Math.max(0,Math.ceil((holdEnd-Date.now())/1000))}
  function tick(){
    var left=holdLeft();dSec.textContent=left;
    if(left<=0){clearInterval(holdTimer);holdTimer=null;dYes.disabled=false;dNo.disabled=false;dWait.classList.add("done");dWait.textContent="You can choose now.";if(document.activeElement===document.body||dlg.contains(document.activeElement))dNo.focus()}
  }
  function askEmail(email,go){
    pending=go;dMail.textContent=email;dYes.disabled=true;dNo.disabled=true;dWait.classList.remove("done");
    dWait.innerHTML='Please read this. The buttons unlock in <b id="acctSec">10</b> seconds.';dSec=$("#acctSec");
    holdEnd=Date.now()+HOLD_MS;
    if(typeof dlg.showModal==="function"){if(!dlg.open)dlg.showModal()}else dlg.setAttribute("open","");
    clearInterval(holdTimer);holdTimer=setInterval(tick,250);tick();
  }
  /* Escape, or anything else that closes it early, just opens it again */
  dlg.addEventListener("cancel",function(e){e.preventDefault()});
  dlg.addEventListener("close",function(){if(holdLeft()>0&&typeof dlg.showModal==="function")dlg.showModal()});
  dlg.addEventListener("click",function(e){if(e.target===dlg&&holdLeft()>0)e.stopPropagation()});
  function closeDlg(){holdEnd=0;if(dlg.open&&dlg.close)dlg.close();else dlg.removeAttribute("open")}
  dNo.addEventListener("click",function(){if(holdLeft()>0)return;closeDlg();pending=null;cIn.focus();cIn.select&&cIn.select()});
  dYes.addEventListener("click",function(){if(holdLeft()>0)return;var go=pending;pending=null;closeDlg();if(go)go()});
  form.addEventListener("submit",function(e){
    e.preventDefault();var f=new FormData(form),name=(f.get("name")||"").trim(),contact=(f.get("contact")||"").trim(),extra=(wi.value||"").trim();
    if(!name){msg.innerHTML='<div class="msg warn">Add your first name.</div>';return}
    if(!isMail(contact)){msg.innerHTML='<div class="msg warn">Type the email of your Claude.ai account, for example you@example.com.</div>';cIn.focus();return}
    if(!conf.checked){msg.innerHTML='<div class="msg warn">Tick the box to say this is the email of your own Claude.ai account.</div>';return}
    msg.innerHTML="";
    askEmail(contact,function(){send(f,name,contact,extra)});
  });
  function send(f,name,contact,extra){
    var lines=["Law7 tester application","Name: "+name,"Claude.ai account email: "+contact+" (confirmed by the applicant in the popup)"].concat(extra?["Other way to reach: "+extra]:[],["I study: "+(f.get("study")||"").trim(),"Device: "+f.get("device"),"I'd use it for: "+(f.get("why")||"").trim()]),text=lines.join("\n");
    var ap=cfg.apply||{};
    if(ap.emailjs&&ap.emailjs.key&&ap.emailjs.service&&ap.emailjs.notify){
      btn.disabled=true;var ej=ap.emailjs;
      var send=function(tpl,extra){var pr={name:name,contact:contact,study:f.get("study")||"",device:f.get("device")||"",why:f.get("why")||"",message:text};for(var k in extra)pr[k]=extra[k];
        return fetch("https://api.emailjs.com/api/v1.0/email/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({service_id:ej.service,template_id:tpl,user_id:ej.key,template_params:pr})}).then(function(r){if(!r.ok)throw 0})};
      var jobs=[send(ej.notify,{})];
      if(ej.reply&&isMail(contact))jobs.push(send(ej.reply,{to_email:contact}).catch(function(){}));
      Promise.all(jobs).then(function(){msg.innerHTML='<div class="msg ok">Thanks, '+esc(name)+'. '+(jobs.length>1?"A confirmation is on its way to <b>"+esc(contact)+"</b>. ":"")+'I read every application myself. If there is a spot, <b>I will email an invitation link to that address</b>. Open it, accept on Claude.ai, and the board opens.'+(jobs.length>1?SPAM:"")+'</div>';form.reset();syncContact()})
        .catch(function(){msg.innerHTML='<div class="msg warn">That did not send. Check your connection and try again.</div>'})
        .then(function(){btn.disabled=false});
    }else if(ap.formEndpoint){
      btn.disabled=true;
      fetch(ap.formEndpoint,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({name:name,contact:contact,study:f.get("study"),device:f.get("device"),why:f.get("why"),message:text})})
        .then(function(r){if(!r.ok)throw 0;msg.innerHTML='<div class="msg ok">Thanks, '+esc(name)+'. I read every application myself. If there is a spot, I will email an invitation link to <b>'+esc(contact)+'</b>.</div>';form.reset()})
        .catch(function(){msg.innerHTML='<div class="msg warn">That did not send. Check your connection and try again.</div>'})
        .then(function(){btn.disabled=false});
    }else if(ap.email){
      location.href="mailto:"+ap.email+"?subject="+encodeURIComponent("Law7 tester application")+"&body="+encodeURIComponent(text);
      msg.innerHTML='<div class="msg ok">Your mail app should open with your answers filled in. Press send there to finish.</div>';
    }else{
      var done=function(ok){msg.innerHTML='<div class="msg ok">'+(ok?"Copied. ":"")+'Send this message to the person who shared this page:<pre>'+esc(text)+'</pre></div>'};
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(function(){done(true)},function(){done(false)});else done(false);
    }
  }
})();
