/* Feature showcase: six "notebook pages" that write, circle and draw themselves as you scroll.
   Each chapter is a tall block with a sticky stage. Scroll progress p (0 to 1) drives every animated piece:
     data-in="a,b"    fades up      data-pop="a,b"  pops in       data-wipe="a,b"  writes itself left to right
     data-draw="a,b"  draws a line  data-out="a,b"  fades away    data-par="n"     drifts at its own speed (parallax)
   Edit the scenes below, the words are in index.html. With reduced motion every page just shows its finished state. */
(function(){
  var INK="#0F1B3D",COB="#2A44F5",PINK="#E8456B",MINT="#12A184",HI="#FFD93D",LINE="#E1E8F7",GREY="#C7D0E6";
  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var NS="http://www.w3.org/2000/svg";

  /* ---------- tiny drawing helpers (return SVG strings) ---------- */
  function page(extra){return '<rect x="6" y="6" width="548" height="428" rx="24" fill="#fff" stroke="'+INK+'" stroke-width="4"/><g stroke="'+LINE+'" stroke-width="2"><path d="M26 84H534M26 150H534M26 216H534M26 282H534M26 348H534M26 414H534"/></g>'+(extra||"")}
  function hw(x,y,s,t,col,a,w){return '<text class="hw" x="'+x+'" y="'+y+'" font-size="'+s+'" font-weight="700" fill="'+(col||INK)+'"'+(w?' data-wipe="'+a+'"':' data-in="'+a+'"')+'>'+t+'</text>'}
  function wipe(x,y,s,t,col,a){return '<text class="hw" x="'+x+'" y="'+y+'" font-size="'+s+'" font-weight="700" fill="'+(col||INK)+'" data-wipe="'+a+'">'+t+'</text>'}
  function stroke(d,col,w,a){return '<path d="'+d+'" pathLength="1" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" data-draw="'+a+'"/>'}
  function chip(x,y,w,t,bg,fg,a){return '<g data-pop="'+a+'" transform="translate('+x+' '+y+')"><rect width="'+w+'" height="32" rx="16" fill="'+bg+'" stroke="'+INK+'" stroke-width="2.5"/><text class="ui" x="'+w/2+'" y="21" text-anchor="middle" font-size="14.5" font-weight="700" fill="'+fg+'">'+t+'</text></g>'}
  function note(x,y,w,h,lines,a,head){
    var s='<g data-pop="'+a+'" transform="translate('+x+' '+y+')"><rect width="'+w+'" height="'+h+'" rx="12" fill="#fff" stroke="'+INK+'" stroke-width="3.5"/><rect width="11" height="'+h+'" rx="5.5" fill="'+COB+'"/>'
      +'<rect x="26" y="14" width="'+(head&&head.length>6?118:64)+'" height="26" rx="13" fill="'+INK+'"/><text class="ui" x="'+(26+(head&&head.length>6?59:32))+'" y="32" text-anchor="middle" font-size="13.5" font-weight="700" fill="#fff">'+(head||"Atlas")+'</text>';
    lines.forEach(function(l,i){s+='<text class="hw" x="26" y="'+(72+i*30)+'" font-size="25" font-weight="500" fill="'+(l[1]||INK)+'">'+l[0]+'</text>'});
    return s+'</g>'
  }
  function pencil(x,y,r){return '<g data-par=".7" transform="translate('+x+' '+y+') rotate('+r+')"><g stroke="'+INK+'" stroke-width="3.5" stroke-linejoin="round"><path d="M0 0L22 -9V9Z" fill="#F7D9B5"/><path d="M0 0L9 -3.6V3.6Z" fill="'+INK+'"/><rect x="22" y="-9" width="86" height="18" fill="'+HI+'"/><rect x="108" y="-9" width="14" height="18" rx="3" fill="'+PINK+'"/></g></g>'}

  /* ---------- the six scenes ---------- */
  var SC={
    write:page(
      '<g data-par=".25"><rect x="440" y="-6" width="86" height="30" rx="4" fill="'+HI+'" opacity=".85" transform="rotate(6 483 9)"/></g>'+
      wipe(34,68,46,"Newton's 2nd law",INK,".03,.26")+stroke("M34 82C150 94 260 72 410 84",COB,6,".26,.36")+
      wipe(34,148,62,"F = m · a",INK,".34,.5")+
      wipe(34,214,44,"m = 3 kg",INK,".48,.6")+wipe(230,214,44,"a = 4 m/s²",MINT,".58,.7")+
      wipe(34,282,44,"12 N",PINK,".68,.76")+stroke("M130 268H236M220 254L238 268L220 282",PINK,6,".74,.84")+
      chip(34,364,150,"✋ palm ignored","#fff",INK,".82,.9")+chip(196,364,168,"pressure aware","#fff",INK,".87,.95")+chip(376,364,146,"pinch to zoom","#fff",INK,".92,1")+
      pencil(400,300,-32)),
    ask:page(
      wipe(34,68,46,"3x − 4 = 2x + 9",INK,".03,.18")+wipe(34,138,46,"3x − 2x = 9 − 4",INK,".14,.28")+
      '<g data-pop=".3,.42"><rect x="22" y="94" width="380" height="62" rx="8" fill="rgba(42,68,245,.07)" stroke="'+COB+'" stroke-width="3.5" stroke-dasharray="10 7"/><g fill="#fff" stroke="'+COB+'" stroke-width="3"><rect x="16" y="88" width="12" height="12"/><rect x="396" y="88" width="12" height="12"/><rect x="16" y="150" width="12" height="12"/><rect x="396" y="150" width="12" height="12"/></g></g>'+
      '<g data-in=".46,.58" transform="translate(40 232)"><rect width="480" height="64" rx="32" fill="#fff" stroke="'+INK+'" stroke-width="4"/><text class="ui" x="30" y="40" font-size="20" fill="#7A86A6" data-out=".56,.6">Ask about the box…</text></g>'+
      '<text class="ui" x="70" y="272" font-size="20" fill="'+INK+'" data-wipe=".58,.76">Why did the 4 change sign?</text>'+
      '<g data-pop=".76,.84" transform="translate(498 264)"><circle r="22" fill="'+COB+'"/><path d="M-7 3L0 -6L7 3M0 -6V9" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'+
      chip(40,326,236,"Atlas only sees the boxed part",HI,INK,".86,.96")+
      pencil(430,380,-28)),
    read:page(
      wipe(34,68,48,"2Na + Cl₂ → 2NaCl",INK,".03,.22")+
      wipe(34,142,46,"M(NaCl) =",INK,".2,.32")+
      '<path d="M258 124c14-14 26 6 40-6s22 12 38-2" fill="none" stroke="'+INK+'" stroke-width="4.5" stroke-linecap="round" data-draw=".3,.38"/>'+wipe(352,142,44,"g/mol",INK,".36,.44")+
      '<ellipse cx="297" cy="124" rx="56" ry="28" fill="none" stroke="'+PINK+'" stroke-width="3.5" stroke-dasharray="9 7" data-pop=".42,.5"/>'+
      note(30,186,328,190,[["I read: 2Na + Cl₂ → 2NaCl"],["M(NaCl) = ?  I can't read"],["that number. Is it 58.44?",PINK]],".48,.62","Atlas · what I read")+
      '<g data-pop=".7,.8" transform="translate(30 388)"><rect width="330" height="32" rx="16" fill="#D4F4EC" stroke="'+MINT+'" stroke-width="2.5"/><text class="ui" x="165" y="21" text-anchor="middle" font-size="14.5" font-weight="700" fill="#0A5F4D">58.44 g/mol, looked up, not guessed</text></g>'+
      '<g data-par=".5" data-in=".05,.2" transform="translate(402 222)"><rect width="128" height="126" rx="14" fill="'+HI+'" stroke="'+INK+'" stroke-width="3.5" transform="rotate(4)"/><text class="hw" x="16" y="48" font-size="26" font-weight="700" fill="'+INK+'" transform="rotate(4)">messy pen?</text><text class="hw" x="16" y="82" font-size="26" font-weight="700" fill="'+INK+'" transform="rotate(4)">it reads it</text></g>'),
    fix:page(
      wipe(34,66,46,"2x + 6 = 14",INK,".03,.14")+wipe(34,132,46,"2x = 14 + 6",INK,".12,.24")+wipe(34,198,46,"2x = 20",INK,".22,.32")+wipe(34,264,46,"x = 10",INK,".3,.4")+
      stroke("M18 112C80 96 240 98 290 118C300 136 270 148 150 148C60 148 14 140 18 112Z",PINK,4.5,".4,.5")+
      note(302,108,236,150,[["Line 2: moving +6"],["across the = makes"],["it −6. Try again?"]],".5,.62")+
      chip(302,274,56,"Hint",HI,INK,".6,.66")+chip(366,274,92,"Next step","#fff",INK,".64,.7")+chip(466,274,70,"Full","#fff","#7A86A6",".68,.74")+
      wipe(34,330,46,"2x = 14 − 6",MINT,".72,.84")+stroke("M290 320l14 14l30 -34",MINT,7,".84,.9")+wipe(34,396,46,"x = 4",MINT,".88,.97")),
    draw:page(
      '<g data-in=".04,.14"><rect x="34" y="34" width="124" height="56" rx="12" fill="#E9EEFB" stroke="'+INK+'" stroke-width="4"/><text class="hw" x="96" y="72" text-anchor="middle" font-size="30" font-weight="700" fill="'+INK+'">light</text></g>'+
      stroke("M160 62H208M196 50L210 62L196 74",COB,5,".14,.22")+
      '<g data-in=".2,.3"><rect x="212" y="34" width="124" height="56" rx="12" fill="#FFF3A8" stroke="'+INK+'" stroke-width="4"/><text class="hw" x="274" y="72" text-anchor="middle" font-size="30" font-weight="700" fill="'+INK+'">glucose</text></g>'+
      stroke("M338 62H386M374 50L388 62L374 74",COB,5,".28,.36")+
      '<g data-in=".34,.44"><rect x="390" y="34" width="124" height="56" rx="12" fill="#D4F4EC" stroke="'+INK+'" stroke-width="4"/><text class="hw" x="452" y="72" text-anchor="middle" font-size="30" font-weight="700" fill="'+INK+'">O₂</text></g>'+
      stroke("M274 92V132M262 120L274 134L286 120",PINK,5,".42,.5")+
      '<g data-in=".48,.58"><rect x="212" y="134" width="124" height="52" rx="12" fill="#fff" stroke="'+INK+'" stroke-width="4"/><text class="hw" x="274" y="170" text-anchor="middle" font-size="30" font-weight="700" fill="'+INK+'">energy</text></g>'+
      stroke("M40 316H524",INK,3.5,".54,.6")+stroke("M280 212V412",INK,3.5,".56,.62")+
      stroke("M100 236Q280 524 460 236",COB,6,".62,.82")+
      '<g data-pop=".8,.88" fill="'+PINK+'" stroke="'+INK+'" stroke-width="3"><circle cx="160" cy="316" r="7"/><circle cx="400" cy="316" r="7"/><circle cx="280" cy="380" r="7"/></g>'+
      '<text class="hw" x="280" y="272" text-anchor="middle" font-size="32" font-weight="700" fill="'+INK+'" data-wipe=".8,.9">y = x² − 4</text>'+
      '<g data-pop=".9,.98" transform="translate(358 132)"><rect width="168" height="34" rx="17" fill="'+COB+'"/><text class="ui" x="84" y="22" text-anchor="middle" font-size="14.5" font-weight="700" fill="#fff">✦ drawn by Atlas</text></g>'),
    pages:
      '<g data-par=".5"><rect x="26" y="40" width="300" height="372" rx="16" fill="#E9EEFB" stroke="'+INK+'" stroke-width="4" transform="rotate(-8 176 226)"/></g>'+
      '<g data-par=".25"><rect x="56" y="22" width="330" height="396" rx="16" fill="#fff" stroke="'+INK+'" stroke-width="4"/>'+
      '<rect x="80" y="46" width="64" height="28" rx="14" fill="'+PINK+'"/><text class="ui" x="112" y="66" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">PDF</text>'+
      '<g fill="'+GREY+'"><rect x="160" y="52" width="190" height="12" rx="6"/><rect x="80" y="100" width="270" height="9" rx="4.5"/><rect x="80" y="122" width="236" height="9" rx="4.5"/></g>'+
      '<text class="ui" x="80" y="170" font-size="17" font-weight="600" fill="'+INK+'">3. Balance the equation.</text>'+
      '<text class="ui" x="80" y="200" font-size="19" fill="#46526F">H₂ + O₂ → H₂O</text>'+
      '<g fill="'+GREY+'"><rect x="80" y="330" width="250" height="9" rx="4.5"/><rect x="80" y="352" width="200" height="9" rx="4.5"/></g>'+
      wipe(80,276,42,"2H₂ + O₂ → 2H₂O",COB,".08,.4")+stroke("M80 292C150 304 230 284 336 296",COB,4.5,".4,.5")+
      '<g data-pop=".5,.58" transform="translate(350 226) rotate(-8)"><circle r="22" fill="none" stroke="'+MINT+'" stroke-width="4"/><path d="M-9 1l7 8l13 -17" stroke="'+MINT+'" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>'+
      stroke("M392 226H442M428 212L444 226L428 240",COB,6,".58,.68")+
      '<g data-par=".4" data-pop=".66,.76"><path d="M458 86H508L534 112V330a10 10 0 0 1-10 10H458a10 10 0 0 1-10-10V96a10 10 0 0 1 10-10Z" fill="#fff" stroke="'+INK+'" stroke-width="4"/><rect x="460" y="212" width="62" height="34" rx="9" fill="'+PINK+'"/><text class="ui" x="491" y="235" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">PDF</text><g stroke="'+INK+'" stroke-width="3.5" stroke-linecap="round"><path d="M468 130H514M468 154H504M468 178H510"/></g></g>'+
      chip(384,360,150,"1 PDF, all pages","#fff",INK,".84,.94")
  };

  SC.lookup=page(
    '<g data-in=".02,.1"><rect x="34" y="30" width="206" height="32" rx="16" fill="#D4F4EC" stroke="'+MINT+'" stroke-width="2.5"/><text class="ui" x="137" y="51" text-anchor="middle" font-size="14.5" font-weight="700" fill="#0A5F4D">Atlas looked this up</text></g>'+
    wipe(34,128,70,"H₂SO₄",INK,".06,.22")+
    wipe(34,184,34,"H   2 × 1.008  =  2.016",INK,".2,.34")+wipe(34,226,34,"S   1 × 32.06  =  32.06",INK,".3,.44")+wipe(34,268,34,"O   4 × 15.999 =  63.996",INK,".4,.54")+
    stroke("M34 284H400",INK,3.5,".52,.58")+wipe(34,330,44,"98.07 g/mol",MINT,".56,.7")+
    '<g class="ui" font-size="14" font-weight="700" fill="#46526F"><text x="34" y="372" data-in=".68,.74">H</text><text x="34" y="396" data-in=".7,.76">S</text><text x="34" y="420" data-in=".72,.78">O</text></g>'+
    stroke("M58 368H70",PINK,9,".68,.74")+stroke("M58 392H186",COB,9,".72,.82")+stroke("M58 416H290",MINT,9,".76,.9")+
    '<g class="ui" font-size="13.5" font-weight="700" fill="#46526F"><text x="82" y="372" data-in=".74,.8">2.06%</text><text x="198" y="396" data-in=".8,.86">32.69%</text><text x="302" y="420" data-in=".86,.92">65.25%</text></g>');
  SC.together=page(
    wipe(34,66,46,"Chem revision",INK,".02,.2")+stroke("M34 80C120 90 220 70 330 82",COB,6,".2,.28")+
    wipe(34,148,40,"Ionic bond = e⁻ transfer",COB,".26,.5")+wipe(34,214,40,"Covalent = sharing",PINK,".34,.56")+
    wipe(34,282,40,"Metallic = sea of e⁻",COB,".52,.74")+wipe(34,350,40,"Test on Thursday!",PINK,".6,.84")+
    '<g data-par=".5" data-pop=".3,.4" transform="translate(500 120)"><path d="M0 0L14 36L22 22L36 18Z" fill="'+COB+'" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"/><rect x="18" y="38" width="48" height="24" rx="12" fill="'+COB+'"/><text class="ui" x="42" y="55" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">you</text></g>'+
    '<g data-par=".6" data-pop=".4,.5" transform="translate(470 240)"><path d="M0 0L14 36L22 22L36 18Z" fill="'+PINK+'" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"/><rect x="18" y="38" width="76" height="24" rx="12" fill="'+PINK+'"/><text class="ui" x="56" y="55" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">a friend</text></g>'+
    chip(34,380,236,"one page, two people, Atlas helps both","#fff",INK,".86,.96"));
  /* ---------- new pages (Dec 2026): Learn mode, the meter, Review, Present, Classes ---------- */
  function pill(x,y,w,t,on,a,col){col=col||COB;return '<g data-pop="'+a+'" transform="translate('+x+' '+y+')"><rect width="'+w+'" height="30" rx="15" fill="'+(on?col:"#fff")+'" stroke="'+(on?col:INK)+'" stroke-width="2.5"/><text class="ui" x="'+w/2+'" y="20" text-anchor="middle" font-size="14" font-weight="700" fill="'+(on?"#fff":INK)+'">'+t+'</text></g>'}
  function sticky(x,y,w,h,lines,a,rot,col){var s='<g data-pop="'+a+'" transform="translate('+x+' '+y+') rotate('+(rot||0)+')"><path d="M0 0H'+w+'V'+(h-22)+'L'+(w-22)+' '+h+'H0Z" fill="'+(col||HI)+'" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"/><path d="M'+(w-22)+' '+h+'V'+(h-22)+'H'+w+'" fill="rgba(0,0,0,.08)" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"/>';
    lines.forEach(function(l,i){s+='<text class="hw" x="14" y="'+(34+i*28)+'" font-size="25" font-weight="700" fill="'+INK+'">'+l+'</text>'});return s+'</g>'}
  SC.learn=page(
    wipe(34,70,50,"2x + 6 = 14",INK,".02,.14")+
    '<rect x="22" y="26" width="292" height="62" rx="9" fill="rgba(42,68,245,.06)" stroke="'+COB+'" stroke-width="3" stroke-dasharray="10 7" data-pop=".13,.2"/>'+
    note(336,30,204,150,[["Get x on its own."],["What's stuck to x?"],["You try first ✎",COB]],".18,.3","Atlas · hint 1")+
    '<text class="ui" x="338" y="212" font-size="12.5" font-weight="700" fill="#7A86A6" data-in=".26,.32">THE HINT LADDER</text>'+
    pill(338,222,62,"idea",1,".28,.34")+pill(406,222,66,"setup",0,".3,.36")+pill(478,222,62,"almost",0,".32,.38")+
    pill(406,222,66,"setup",1,".6,.66")+
    wipe(34,150,44,"2x = 14 + 6",INK,".36,.48")+
    '<ellipse cx="226" cy="136" rx="46" ry="26" fill="none" stroke="'+PINK+'" stroke-width="4" stroke-dasharray="9 6" data-pop=".48,.54"/>'+
    sticky(336,262,206,92,["+6 crosses as −6.","fix that line only"],".5,.6",-2,"#FFD9E2")+
    stroke("M34 140H290",PINK,4,".56,.62")+
    wipe(34,218,44,"2x = 14 − 6",COB,".62,.72")+
    wipe(34,284,44,"2x = 8",COB,".72,.8")+
    wipe(34,354,52,"x = 4",MINT,".8,.88")+stroke("M178 330l14 15l30 -36",MINT,7,".88,.93")+
    pill(338,382,198,"✎ explain it back",1,".92,.99",INK));
  (function(){
    var days=["S","S","M","T","W","T","F"],t=[0,3,4,0,3,4,5],pk=[0,1,1,0,1,1,1],x0=264,y0=372,w=28,gap=11,u=26,s="";
    s+=wipe(34,66,40,"my week",INK,".02,.12")+stroke("M34 78C90 88 150 70 200 80",COB,5,".12,.18");
    s+='<circle cx="120" cy="214" r="74" fill="none" stroke="#E1E8F7" stroke-width="20" data-in=".1,.18"/>';
    s+='<path d="M120 140A74 74 0 1 1 46 214" fill="none" stroke="'+COB+'" stroke-width="20" stroke-linecap="round" pathLength="1" data-draw=".18,.46"/>';
    s+='<text class="ui" x="120" y="222" text-anchor="middle" font-size="40" font-weight="800" fill="'+INK+'" data-in=".4,.48">75%</text><text class="ui" x="120" y="246" text-anchor="middle" font-size="14" font-weight="600" fill="#7A86A6" data-in=".42,.5">tried first</text>';
    s+='<path d="M'+(x0-8)+' '+y0+'H'+(x0+7*(w+gap))+'" stroke="'+INK+'" stroke-width="3.5" stroke-linecap="round" data-draw=".14,.22"/>';
    days.forEach(function(d,i){var x=x0+i*(w+gap)+w/2,a=.24+i*.045,b=a+.12;
      if(t[i])s+='<path d="M'+x+' '+(y0-4)+'V'+(y0-4-t[i]*u)+'" stroke="'+COB+'" stroke-width="'+w+'" pathLength="1" data-draw="'+a.toFixed(2)+','+b.toFixed(2)+'"/>';
      if(pk[i])s+='<path d="M'+x+' '+(y0-6-t[i]*u)+'V'+(y0-6-t[i]*u-pk[i]*u*.8)+'" stroke="'+HI+'" stroke-width="'+w+'" pathLength="1" data-draw="'+(b-.02).toFixed(2)+','+(b+.06).toFixed(2)+'"/>';
      s+='<text class="ui" x="'+x+'" y="'+(y0+24)+'" text-anchor="middle" font-size="14" font-weight="700" fill="#7A86A6" data-in=".16,.24">'+d+'</text>';
    });
    s+='<g data-pop=".62,.7" transform="translate(34 404)"><rect width="14" height="14" rx="4" fill="'+COB+'"/><text class="ui" x="22" y="12" font-size="14" font-weight="600" fill="'+INK+'">tried first</text><rect x="110" width="14" height="14" rx="4" fill="'+HI+'" stroke="'+INK+'" stroke-width="1.5"/><text class="ui" x="132" y="12" font-size="14" font-weight="600" fill="'+INK+'">peeked</text></g>';
    s+=chip(34,306,120,"16 problems","#fff",INK,".68,.74")+chip(162,306,86,"20 hints","#fff",INK,".72,.78")+chip(34,346,86,"15 tries","#fff",INK,".76,.82")+chip(128,346,120,"3 day streak",HI,INK,".8,.86");
    s+=sticky(388,40,150,74,["only I see","this"],".86,.96",5);
    SC.meter=page(s);
  })();
  SC.review=
    '<g data-par=".55"><rect x="60" y="70" width="400" height="270" rx="14" fill="#E9EEFB" stroke="'+INK+'" stroke-width="4" transform="rotate(-7 260 205)"/></g>'+
    '<g data-par=".35"><rect x="80" y="58" width="400" height="270" rx="14" fill="#FFF3A8" stroke="'+INK+'" stroke-width="4" transform="rotate(4 280 193)"/></g>'+
    '<g data-par=".15"><rect x="70" y="48" width="410" height="280" rx="14" fill="#fff" stroke="'+INK+'" stroke-width="4"/>'+
      '<g stroke="#E1E8F7" stroke-width="2"><path d="M86 130H464M86 178H464M86 226H464M86 274H464"/></g><path d="M124 56V320" stroke="#F3B2C1" stroke-width="2.5"/>'+
      '<rect x="230" y="34" width="96" height="30" rx="4" fill="'+HI+'" opacity=".85" transform="rotate(-4 278 49)"/>'+
      '<g data-out=".38,.44"><text class="hw" x="140" y="120" font-size="34" font-weight="700" fill="'+INK+'">Which colour does</text><text class="hw" x="140" y="168" font-size="34" font-weight="700" fill="'+INK+'">chlorophyll reflect?</text><text class="ui" x="140" y="262" font-size="15" font-weight="600" fill="#7A86A6">tap to see the answer</text></g>'+
      '<g data-in=".44,.5"><text class="hw" x="140" y="120" font-size="40" font-weight="700" fill="'+MINT+'">Green.</text><text class="hw" x="140" y="168" font-size="30" font-weight="700" fill="'+INK+'">It absorbs red and blue</text><text class="hw" x="140" y="212" font-size="30" font-weight="700" fill="'+INK+'">and reflects green.</text></g>'+
    '</g>'+
    pill(36,354,116,"again · 10 min",0,".52,.58")+pill(160,354,112,"hard · 2 days",0,".55,.61")+pill(280,354,116,"good · 4 days",1,".58,.64")+pill(404,354,120,"easy · 9 days",0,".61,.67")+
    '<text class="hw" x="396" y="428" text-anchor="middle" font-size="25" font-weight="700" fill="'+COB+'" data-wipe=".7,.9">↑ back right before I forget</text>';
  SC.present=page(
    wipe(34,74,52,"photosynthesis",INK,".02,.16")+stroke("M34 90C160 100 300 82 380 92",COB,6,".16,.22")+
    wipe(50,150,36,"light + water in",INK,".18,.3")+wipe(50,204,36,"glucose + O₂ out",INK,".26,.38")+
    stroke("M70 262C140 250 220 286 300 250S420 210 470 236",PINK,7,".4,.66")+
    '<g data-pop=".62,.68" transform="translate(470 236)"><circle r="12" fill="'+PINK+'" opacity=".35"/><circle r="6" fill="'+PINK+'"/><circle r="2.5" fill="#fff"/></g>'+
    '<g data-pop=".7,.8" transform="translate(150 350)"><rect width="260" height="48" rx="24" fill="'+INK+'"/><text class="ui" x="32" y="31" font-size="18" font-weight="700" fill="#fff">‹  2 / 9  ›</text><rect x="128" y="8" width="66" height="32" rx="16" fill="#fff"/><text class="ui" x="161" y="29" text-anchor="middle" font-size="14" font-weight="700" fill="'+INK+'">Laser</text><text class="ui" x="222" y="29" text-anchor="middle" font-size="14" font-weight="700" fill="#C7D0E6">Draw</text></g>'+
    '<text class="hw" x="300" y="314" font-size="24" font-weight="700" fill="'+PINK+'" data-in=".66,.74">fades, never saves</text>');
  (function(){
    var names=["Sara","Maryam","Omar","Lina","Yousef"],v=[27,27,16,11,6],s="";
    s+=wipe(34,68,42,"11B Chemistry",INK,".02,.14")+stroke("M34 84C130 94 230 76 300 86",COB,5,".14,.2");
    s+='<text class="ui" x="34" y="116" font-size="13" font-weight="700" fill="#7A86A6" data-in=".16,.22">QUESTIONS THIS WEEK</text>';
    names.forEach(function(n,i){var y=152+i*46,a=.2+i*.06;
      s+='<g data-in="'+a.toFixed(2)+','+(a+.06).toFixed(2)+'"><circle cx="48" cy="'+(y-8)+'" r="15" fill="'+["#FFD93D","#FFD9E2","#DCE5FF","#D4F4EC","#E7E0FF"][i]+'" stroke="'+INK+'" stroke-width="2.5"/><text class="ui" x="48" y="'+(y-3)+'" text-anchor="middle" font-size="13" font-weight="800" fill="'+INK+'">'+n[0]+'</text>'+
        '<text class="hw" x="74" y="'+y+'" font-size="28" font-weight="700" fill="'+INK+'">'+n+'</text></g>';
      s+='<path d="M180 '+(y-8)+'H'+(180+v[i]*7.5)+'" stroke="'+COB+'" stroke-width="18" stroke-linecap="round" pathLength="1" data-draw="'+(a+.04).toFixed(2)+','+(a+.2).toFixed(2)+'"/>';
      s+='<text class="ui" x="'+(192+v[i]*7.5)+'" y="'+(y-2)+'" font-size="16" font-weight="800" fill="'+INK+'" data-in="'+(a+.18).toFixed(2)+','+(a+.24).toFixed(2)+'">'+v[i]+'</text>';
    });
    s+=sticky(400,214,140,98,["numbers","only, never","content"],".62,.72",4);
    s+=chip(34,392,222,"share a board with all 5","#fff",INK,".74,.82")+chip(266,392,200,"weekly report → Ms Huda",HI,INK,".82,.9");
    SC.classes=page(s);
  })();
  SC.kit=
    '<g data-par=".2"><rect x="40" y="26" width="270" height="380" rx="6" fill="#fff" stroke="'+INK+'" stroke-width="4"/>'+
    '<text class="ui" x="52" y="50" font-size="12" font-weight="800" fill="#7A86A6" data-in=".02,.1">A4</text>'+
    wipe(64,104,36,"Cell parts",INK,".04,.16")+
    stroke("M64 130C140 150 210 120 280 136",INK,5,".14,.24")+
    '<path d="M64 130C140 150 210 120 280 136" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" pathLength="1" style="stroke-dasharray:.22 1;stroke-dashoffset:-.4" data-in=".28,.36"/>'+
    '<circle cx="182" cy="132" r="12" fill="none" stroke="'+PINK+'" stroke-width="3" stroke-dasharray="5 4" data-pop=".26,.34"/>'+
    wipe(64,196,30,"nucleus",INK,".2,.3")+wipe(64,240,30,"mitochondria",INK,".24,.34")+
    '</g>'+
    '<g data-par=".6" data-pop=".38,.48" transform="translate(240 300) rotate(-12)"><path d="M0 -34L10 -10L36 -8L16 8L22 34L0 20L-22 34L-16 8L-36 -8L-10 -10Z" fill="'+HI+'" stroke="'+INK+'" stroke-width="3.5" stroke-linejoin="round"/></g>'+
    '<g data-par=".45" data-pop=".46,.56" transform="translate(110 330) rotate(8)"><circle r="30" fill="#D4F4EC" stroke="'+INK+'" stroke-width="3.5"/><path d="M-12 1l8 9l16 -18" stroke="'+MINT+'" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'+
    '<g data-par=".8" data-pop=".56,.68" transform="translate(340 70) rotate(5)"><rect width="190" height="140" rx="10" fill="#fff" stroke="'+INK+'" stroke-width="4"/><rect x="12" y="12" width="166" height="92" rx="6" fill="#E9EEFB"/><ellipse cx="95" cy="58" rx="56" ry="32" fill="#FFD9E2" stroke="'+INK+'" stroke-width="3"/><circle cx="95" cy="58" r="12" fill="'+COB+'"/><text class="ui" x="16" y="128" font-size="13" font-weight="700" fill="'+INK+'">📌 pinned above the page</text></g>'+
    chip(340,250,190,"whole or part of a stroke","#fff",INK,".7,.78")+chip(340,292,140,"A4 or Letter",HI,INK,".76,.84")+chip(340,334,170,"stickers, my own too","#fff",INK,".82,.9");
  /* ---------- build ---------- */
  var chaps=[].slice.call(document.querySelectorAll(".chap[data-scene]")),cur=[];
  function make(key,host,alt){
    var svg=document.createElementNS(NS,"svg");svg.setAttribute("viewBox","0 0 560 440");svg.setAttribute("role","img");svg.setAttribute("aria-label",alt||"");
    svg.innerHTML='<defs></defs><g class="sc-root">'+SC[key]+'</g>';
    host.appendChild(svg);return {svg:svg,host:host,parts:null,last:-1};
  }
  chaps.forEach(function(ch){
    var key=ch.getAttribute("data-scene"),host=ch.querySelector(".sc");if(!host||!SC[key])return;
    var c=make(key,host,host.getAttribute("data-alt"));c.el=ch;cur.push(c);
  });
  /* the tool popups reuse these pages and play them on a loop */
  window.Law7Scene={make:make,paint:function(c,p){paint(c,p)},has:function(k){return !!SC[k]},reduce:reduce};
  function range(s){var a=s.split(",");return [parseFloat(a[0]),parseFloat(a[1])]}
  function setup(c){
    var defs=c.svg.querySelector("defs"),n=0,parts=[];
    [].forEach.call(c.svg.querySelectorAll("[data-wipe],[data-draw],[data-in],[data-pop],[data-par],[data-out]"),function(e){
      var o={e:e};
      if(e.hasAttribute("data-wipe")){
        var b;try{b=e.getBBox()}catch(x){b=null}
        if(b&&b.width){var id="cp"+(c.id=(c.id||Math.floor(Math.random()*1e6)))+"_"+(n++),cp=document.createElementNS(NS,"clipPath"),r=document.createElementNS(NS,"rect");
          cp.id=id;r.setAttribute("x",b.x-6);r.setAttribute("y",b.y-8);r.setAttribute("height",b.height+16);r.setAttribute("width",0);cp.appendChild(r);defs.appendChild(cp);e.setAttribute("clip-path","url(#"+id+")");o.rect=r;o.x=b.x-6;o.w=b.width+12}
        o.wipe=range(e.getAttribute("data-wipe"));
      }
      if(e.hasAttribute("data-draw")){o.draw=range(e.getAttribute("data-draw"));e.style.strokeDasharray="1";}
      if(e.hasAttribute("data-in"))o.inn=range(e.getAttribute("data-in"));
      if(e.hasAttribute("data-pop"))o.pop=range(e.getAttribute("data-pop"));
      if(e.hasAttribute("data-out"))o.out=range(e.getAttribute("data-out"));
      if(e.hasAttribute("data-par"))o.par=parseFloat(e.getAttribute("data-par"));
      o.base=e.getAttribute("transform")||"";
      if(o.pop){var m=o.base.match(/translate\(([-\d.]+)[ ,]([-\d.]+)\)/);if(m){o.px=+m[1];o.py=+m[2]}else{try{var bb=e.getBBox();o.cx=bb.x+bb.width/2;o.cy=bb.y+bb.height/2}catch(x){}}}
      parts.push(o);
    });
    c.parts=parts;
  }
  var sm=function(f){f=f<0?0:f>1?1:f;return f*f*(3-2*f)};
  function frac(r,p){return r[1]<=r[0]?(p>=r[0]?1:0):sm((p-r[0])/(r[1]-r[0]))}
  function paint(c,p){
    if(!c.parts)setup(c);
    c.parts.forEach(function(o){
      var e=o.e,op=1,ty=0,tr=null;
      if(o.wipe){var f=frac(o.wipe,p);if(o.rect)o.rect.setAttribute("width",(o.w*f).toFixed(1));else op=f>0?1:0}
      if(o.inn){var f1=frac(o.inn,p);op*=f1;ty+=(1-f1)*14}
      if(o.pop){var f2=frac(o.pop,p),s=.7+.3*f2;op*=f2;
        if(o.px!==undefined)tr=o.base.replace(/translate\([^)]*\)/,"translate("+o.px+" "+(o.py+(1-f2)*10).toFixed(1)+")")+" scale("+s.toFixed(3)+")";
        else if(o.cx!==undefined)tr="translate("+(o.cx*(1-s)).toFixed(1)+" "+(o.cy*(1-s)).toFixed(1)+") scale("+s.toFixed(3)+")"}
      if(o.out)op*=1-frac(o.out,p);
      if(o.par!==undefined&&!reduce)ty+=(.5-p)*o.par*70;
      if(o.inn||o.par!==undefined||o.pop){e.setAttribute("transform",((tr!==null?tr:o.base)+(ty?" translate(0 "+ty.toFixed(1)+")":"")).trim())}
      if(o.draw){var fd=frac(o.draw,p);e.style.strokeDashoffset=(1-fd).toFixed(4);op*=fd>0?1:0}
      e.style.opacity=op.toFixed(3);
    });
  }
  /* ---------- scroll driver ---------- */
  var ticking=false,vh=window.innerHeight,still=reduce;
  var short=window.matchMedia("(max-height:520px)");
  function isStatic(){return still||short.matches}
  function drive(){
    ticking=false;
    cur.forEach(function(c){
      var r=c.el.getBoundingClientRect();
      if(r.bottom<-vh*.3||r.top>vh*1.3)return;
      var p=isStatic()?1:Math.max(0,Math.min(1,(vh*.62-r.top)/Math.max(1,r.height-vh*.38)));
      if(Math.abs(p-c.last)<.0015)return;c.last=p;paint(c,p);c.el.style.setProperty("--p",p.toFixed(3));
      if(!isStatic()&&c.svg)c.svg.style.transform="perspective(1400px) rotateY("+((.5-p)*9).toFixed(2)+"deg) rotate("+((p-.5)*3.2).toFixed(2)+"deg)";
      c.el.classList.toggle("on",p>.02&&p<.98);
    });
  }
  function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(drive)}}
  window.addEventListener("scroll",onScroll,{passive:true});
  window.addEventListener("resize",function(){vh=window.innerHeight;cur.forEach(function(c){c.last=-1});onScroll()});
  short.addEventListener&&short.addEventListener("change",function(){cur.forEach(function(c){c.last=-1});onScroll()});
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){cur.forEach(function(c){c.parts=null;c.last=-1});drive()});
  if(isStatic())document.documentElement.classList.add("still");
  drive();
})();
