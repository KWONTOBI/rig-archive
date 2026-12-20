window.Book=(()=>{
 const book=document.getElementById('book'),flow=document.getElementById('flow'),fx=document.getElementById('bkfx');
 const pprev=document.getElementById('pprev'),pnext=document.getElementById('pnext'),pnum=document.getElementById('pnum'),pfill=document.getElementById('pfill');
 const end=document.createElement('i');end.id='bk-end';end.setAttribute('aria-hidden','true');end.style.cssText='display:block;height:1px';flow.appendChild(end);
 const RM=matchMedia('(prefers-reduced-motion: reduce)');
 let W=0,H=0,cps=1,PX=16,N=1,p=0,colW=300,busy=false,raf=0,swallow=false,hooks=[];
 const PT=14,PB=18;
 function layout(){
  const r=book.getBoundingClientRect();W=Math.max(1,Math.round(r.width));H=Math.max(1,Math.round(r.height));
  cps=W>=1000&&H>=420?2:1;const half=W/cps;PX=half<480?16:half<760?26:34;colW=half-2*PX;
  const de=document.documentElement;[[860,774],[700,630],[640,576],[600,540]].forEach(([n,t])=>de.classList.toggle('w'+n,colW<=t));
  de.classList.toggle('spread',cps===2);
  flow.style.cssText=`width:${W}px;height:${H}px;padding:${PT}px ${PX}px ${PB}px;${cps===1?`column-count:auto;column-width:${W-2*PX-1}px;`:'column-count:2;'}column-gap:${2*PX}px;--bh:${H-PT-PB}px;transform:translate3d(${-p*W}px,0,0)`;
  const fr=flow.getBoundingClientRect(),er=end.getBoundingClientRect();
  const col=Math.max(0,Math.floor((er.left-fr.left+1)/(W/cps)));
  N=Math.max(1,Math.ceil((col+1)/cps));if(p>N-1)p=N-1;place();
 }
 function place(){
  flow.style.transform=`translate3d(${-p*W}px,0,0)`;
  pnum.textContent=`${p+1} / ${N}`;pprev.disabled=p<=0;pnext.disabled=p>=N-1;
  pfill.style.width=(N>1?(p+1)/N*100:100)+'%';
  for(const f of hooks)try{f(p,N)}catch(e){}
 }
 function sched(){cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{if(!busy)layout()})}
 new MutationObserver(rs=>{if(rs.some(r=>r.target!==flow))sched()}).observe(flow,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','style','open','hidden','data-cs']});
 flow.addEventListener('load',sched,true);flow.addEventListener('toggle',sched,true);
 if(document.fonts){document.fonts.ready.then(sched);document.fonts.addEventListener?.('loadingdone',sched)}
 let lastWH='';
 new ResizeObserver(()=>{const r=book.getBoundingClientRect(),k=Math.round(r.width)+'x'+Math.round(r.height);if(k===lastWH)return;lastWH=k;const ratio=N>1?p/(N-1):0;layout();if(N>1){p=Math.round(ratio*(N-1));place()}}).observe(book);

 /* ---- page turning ---- */
 function snap(page,half){
  const box=document.createElement('div');box.className='bk-face';
  box.style.width=(half?W/2:W)+'px';box.style.height=H+'px';
  const c=flow.cloneNode(true);c.removeAttribute('id');c.setAttribute('aria-hidden','true');c.inert=true;
  c.querySelectorAll('img[loading]').forEach(i=>i.removeAttribute('loading'));
  c.style.transform=`translate3d(${-(page*W+(half==='R'?W/2:0))}px,0,0)`;
  box.appendChild(c);const sh=document.createElement('b');sh.className='bk-sh';box.appendChild(sh);return box;
 }
 function paper(){const b=document.createElement('div');b.className='bk-face bk-paper';b.style.width=W+'px';b.style.height=H+'px';const sh=document.createElement('b');sh.className='bk-sh';b.appendChild(sh);return b}
 function scene(t){
  busy=true;const fwd=t>p,sp=cps===2;fx.innerHTML='';fx.style.display='block';
  const leaf=document.createElement('div');leaf.className='bk-leaf';
  const cast=document.createElement('b');cast.className='bk-cast';fx.appendChild(cast);cast.style.left=(sp&&fwd?W/2:0)+'px';cast.style.width=(sp?W/2:W)+'px';
  let front,back,stat=null,x,w,origin,ang,under=t;
  if(sp){w=W/2;
   if(fwd){stat=snap(p,'L');stat.style.left='0';front=snap(p,'R');back=snap(t,'L');x=W/2;origin='left';ang=k=>-180*k}
   else{stat=snap(p,'R');stat.style.left=W/2+'px';front=snap(p,'L');back=snap(t,'R');x=0;origin='right';ang=k=>180*k}
  }else{w=W;x=0;origin='left';back=paper();
   if(fwd){front=snap(p);ang=k=>-96*k}
   else{front=snap(t);ang=k=>-96*(1-k);under=p}
  }
  if(stat)fx.appendChild(stat);
  front.classList.add('bk-front');back.classList.add('bk-back');leaf.append(front,back);
  leaf.style.cssText=`left:${x}px;width:${w}px;height:${H}px;transform-origin:${origin} center`;
  fx.style.perspective=(sp?2600:1500)+'px';fx.style.perspectiveOrigin=(sp?W/2:0)+'px 50%';
  fx.appendChild(leaf);
  flow.style.transform=`translate3d(${-under*W}px,0,0)`;
  const fs=front.querySelector('.bk-sh'),bs=back.querySelector('.bk-sh');
  if(origin==='right'){fs.classList.add('r');}else{bs.classList.add('r')}
  let k0=0;
  function set(k){k0=k;const a=ang(k),aa=Math.abs(a);leaf.style.transform=`rotateY(${a}deg)`;
   fs.style.opacity=Math.min(1,aa/90)*.55;bs.style.opacity=Math.max(0,(180-aa)/90)*.45;
   const reveal=sp?Math.min(1,aa/180):(fwd?k:1-k);
   cast.style.opacity=(1-reveal)*.5;
  }
  function finish(ok,done){
   const from=k0,to=ok?1:0,dur=Math.max(160,Math.abs(to-from)*(sp?620:480));const t0=performance.now();
   const ease=u=>1-Math.pow(1-u,3);
   (function step(now){const u=Math.min(1,(now-t0)/dur);set(from+(to-from)*ease(u));if(u<1){requestAnimationFrame(step);return}
    if(ok)p=t;fx.style.display='none';fx.innerHTML='';busy=false;place();layout();done&&done()})(performance.now());
  }
  set(0);return {set,finish};
 }
 function go(t,o={}){
  if(busy)return;layout();t=Math.max(0,Math.min(N-1,Math.round(t)||0));if(t===p)return;
  if(o.anim===false||RM.matches||document.hidden||!W){p=t;place();return}
  scene(t).finish(true);
 }
 function colOf(el){const fr=flow.getBoundingClientRect(),r=el.getBoundingClientRect();return Math.max(0,Math.floor((r.left-fr.left+1)/(W/cps)))}
 function reveal(el,o={}){if(!el||busy)return;layout();if(!el.getClientRects().length)return;const s=Math.floor(colOf(el)/cps);if(s!==p)go(s,o)}
 const next=()=>go(p+1),prev=()=>go(p-1);
 pprev.addEventListener('click',prev);pnext.addEventListener('click',next);

 /* drag */
 let ds=null;
 const inX=el=>{for(let e=el;e&&e!==book;e=e.parentElement){if(e.scrollWidth>e.clientWidth+2){const s=getComputedStyle(e).overflowX;if(s==='auto'||s==='scroll')return true}}return false};
 book.addEventListener('pointerdown',e=>{if(busy||e.button>0||!e.isPrimary)return;if(e.target.closest('input,textarea,select,[data-noswipe],.cbl'))return;if(inX(e.target))return;
  ds={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId,on:false,edge:false}});
 book.addEventListener('pointermove',e=>{if(!ds||e.pointerId!==ds.id)return;const dx=e.clientX-ds.x,dy=e.clientY-ds.y;
  if(!ds.on){if(Math.abs(dx)<12)return;if(Math.abs(dx)<Math.abs(dy)*1.3){ds=null;return}
   ds.on=true;swallow=true;ds.dir=dx<0?1:-1;const t=p+ds.dir;try{book.setPointerCapture(e.pointerId)}catch(_){}
   try{getSelection().removeAllRanges()}catch(_){}
   if(t<0||t>=N)ds.edge=true;else ds.sc=scene(t)}
  if(ds.edge){flow.style.transform=`translate3d(${-p*W+dx*.18}px,0,0)`;return}
  const k=Math.max(0,Math.min(1,(ds.dir>0?-dx:dx)/(W*(cps===2?.62:.82))));ds.k=k;ds.sc.set(k);
  const now=performance.now();ds.v=(e.clientX-(ds.lx??ds.x))/Math.max(1,now-(ds.lt??ds.t));ds.lx=e.clientX;ds.lt=now});
 function up(e,cancel){if(!ds||e.pointerId!==ds.id)return;const d=ds;ds=null;
  if(!d.on)return;setTimeout(()=>{swallow=false},60);
  if(d.edge){flow.style.transition='transform .2s';place();setTimeout(()=>flow.style.transition='',220);return}
  const fling=d.dir>0?(d.v||0)<-.45:(d.v||0)>.45;d.sc.finish(!cancel&&((d.k||0)>.33||fling))}
 book.addEventListener('pointerup',e=>up(e,false));book.addEventListener('pointercancel',e=>up(e,true));
 document.addEventListener('click',e=>{if(swallow){e.stopPropagation();e.preventDefault();swallow=false}},true);

 /* wheel & trackpad */
 let wAcc=0,wLock=false,wT=0;
 const canY=(el,dy)=>{for(let e=el;e&&e!==book;e=e.parentElement){if(e.scrollHeight>e.clientHeight+2){const s=getComputedStyle(e).overflowY;if((s==='auto'||s==='scroll')&&(dy>0?e.scrollTop+e.clientHeight<e.scrollHeight-1:e.scrollTop>0))return true}}return false};
 book.addEventListener('wheel',e=>{if(e.ctrlKey)return;const hz=Math.abs(e.deltaX)>Math.abs(e.deltaY);
  if(!hz&&canY(e.target,e.deltaY))return;if(hz&&inX(e.target))return;e.preventDefault();
  const d=(hz?e.deltaX:e.deltaY)*(e.deltaMode===1?40:e.deltaMode===2?400:1);
  clearTimeout(wT);wT=setTimeout(()=>{wLock=false;wAcc=0},200);
  if(wLock||busy)return;wAcc+=d;if(Math.abs(wAcc)>60){wLock=true;const s=wAcc>0?1:-1;wAcc=0;go(p+s)}},{passive:false});

 /* keys */
 addEventListener('keydown',e=>{if(e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey)return;const ov=document.getElementById('ov');if(ov&&ov.classList.contains('on'))return;
  const t=e.target,k=e.key;if(t&&t.closest&&t.closest('input,textarea,select,[contenteditable=true],[role=listbox],.cbl'))return;
  if(k===' '&&t&&t.closest&&t.closest('button,a,summary'))return;
  if(k==='ArrowRight'||k==='PageDown'||(k===' '&&!e.shiftKey)){e.preventDefault();next()}
  else if(k==='ArrowLeft'||k==='PageUp'||(k===' '&&e.shiftKey)){e.preventDefault();prev()}
  else if(k==='Home'&&t===document.body){e.preventDefault();go(0)}else if(k==='End'&&t===document.body){e.preventDefault();go(N-1)}});
 flow.addEventListener('focusin',e=>{if(busy||ds)return;const el=e.target;if(!el.getClientRects().length)return;const s=Math.floor(colOf(el)/cps);if(s!==p){p=s;place()}});

 layout();
 return {go,next,prev,reveal,top(){if(busy){fx.style.display='none';fx.innerHTML='';busy=false}p=0;layout()},page:()=>p,count:()=>N,colW:()=>colW||innerWidth,relayout:layout,onPage(f){hooks.push(f)}};
})();
