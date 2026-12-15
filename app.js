const app=document.getElementById('app'),Q=new URLSearchParams(location.search),c=COUPONS.find(x=>x.id===Q.get('c'));
const K=id=>'cb_'+id;
if(Q.get('reset')&&c){localStorage.removeItem(K(c.id))}
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
function drag(el,thumb,cb,end){let x0=0,on=0,max=()=>el.clientWidth-thumb.offsetWidth-(el.dataset.pad|0);
el.onpointerdown=e=>{on=1;x0=e.clientX-(parseFloat(thumb.dataset.x)||0);el.setPointerCapture(e.pointerId)};
el.onpointermove=e=>{if(!on)return;const x=Math.max(0,Math.min(max(),e.clientX-x0));thumb.dataset.x=x;thumb.style.transform=`translateX(${x}px)`;cb(x/max())};
el.onpointerup=el.onpointercancel=()=>{if(!on)return;on=0;const p=(parseFloat(thumb.dataset.x)||0)/max();if(!end(p)){thumb.dataset.x=0;thumb.style.transition='transform .25s';thumb.style.transform='';setTimeout(()=>thumb.style.transition='',260);cb(0)}}}
function fly(){for(let i=0;i<32;i++){const s=document.createElement('span');s.className='fly';s.textContent=['🌸','🍜','💖','🧋','✨'][i%5];s.style.left=Math.random()*100+'vw';s.style.animationDelay=Math.random()*.8+'s';document.body.append(s);setTimeout(()=>s.remove(),3200)}}
function lockedScreen(n){app.innerHTML=`<div class="center px">🔒<br><br>THE FINAL BOSS<br>IS STILL LOCKED<br><br>${n}/${TOTAL} QUESTS CLEARED<br><br><small style="font-size:14px;color:#e8a9bb">Redeem every coupon to unlock</small></div>`}
if(!c){app.innerHTML='<div class="center px">COUPON NOT FOUND<br><br>Scan the QR on a ticket</div>'}
else if(c.lockUntil&&!Q.get('force')&&Date.now()<new Date(c.lockUntil+'T00:00:00')){const u=new Date(c.lockUntil+'T00:00:00');app.innerHTML=`<div class="center px" style="font-size:22px">🔒<br><br>NOT YET ♡<br><br>THIS OPENS ON<br>${u.toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'})}<br><br>${Math.ceil((u-Date.now())/864e5)} DAYS TO GO</div>`}
else if(c.final&&!Q.get('force')&&COUPONS.filter(x=>!x.final&&!lsGet(K(x.id))).length){lockedScreen(COUPONS.filter(x=>!x.final&&lsGet(K(x.id))).length)}
else build();
function build(){
let st=lsGet(K(c.id)),choice='';
const kind=c.reveal&&c.reveal!=='random'?c.reveal:['tear','scratch','stamp'][Math.random()*3|0];
app.innerHTML=`<div class="ticket"><div class="top px"><span>ADMIT ONE</span><span>${c.final?'BOSS':'No. '+String(c.n).padStart(2,'0')+'/'+TOTAL}</span></div>
<div class="perf"></div><div class="body">${c.img?`<img class="ph" src="${esc(c.img)}" alt="">`:''}<div class="ic">${c.ic}</div><div class="px" style="font-size:15px;color:#a05a70">${esc(c.cat.toUpperCase())}</div><h1>${esc(c.title)}</h1><p class="tag">${esc(c.tag)}</p><p class="desc">${esc(c.desc)}</p><div class="valid">${esc(c.valid)}</div>
<div class="opts" id="opts"></div><input class="note" id="note" maxlength="140" placeholder="${esc(c.note||'Add a note (optional)')}">
<div class="cover" id="cover"></div></div><div class="badge" id="badge">REDEEMED<br>♡</div></div>
<p class="hint" id="hint"></p>
<div class="bar"><div class="slide" id="slide"><span class="px">SLIDE TO REDEEM &gt;&gt;</span><div class="thumb" id="st">🎟️</div></div><div class="done px" id="done"></div></div>`;
const ticket=app.querySelector('.ticket');ticket.style.setProperty('--py','52px');
const cover=document.getElementById('cover'),slide=document.getElementById('slide'),st_=document.getElementById('st'),hint=document.getElementById('hint');
const opts=document.getElementById('opts');
c.opts.forEach(o=>{const b=document.createElement('button');b.className='chip';b.textContent=o;b.onclick=()=>{choice=o;[...opts.children].forEach(x=>x.classList.toggle('on',x===b))};opts.append(b)});
if(!c.opts.length)opts.remove();
function reveal(){cover.classList.add('gone');navigator.vibrate&&navigator.vibrate(30)}
function showDone(){slide.style.display='none';const d=document.getElementById('done');d.style.display='block';
d.innerHTML=`SENT TO ${esc(CONFIG.from).toUpperCase()}!<br>REDEEMED ${new Date(st.t).toLocaleDateString()}${st.o?'<br>'+esc(st.o):''}`;
document.getElementById('badge').style.display='block';document.getElementById('note').style.display='none';opts.style.pointerEvents='none';hint.textContent=''}
if(st){cover.remove();[...opts.children].forEach(b=>b.classList.toggle('on',b.textContent===st.o));showDone();return}
// reveals
if(kind==='scratch'){const r=cover.getBoundingClientRect(),cv=document.createElement('canvas');cv.width=r.width;cv.height=r.height;cover.append(cv);const x=cv.getContext('2d'),g=x.createLinearGradient(0,0,r.width,r.height);
g.addColorStop(0,'#e8b4c4');g.addColorStop(.5,'#fbe3ea');g.addColorStop(1,'#d58fa8');x.fillStyle=g;x.fillRect(0,0,r.width,r.height);x.fillStyle='#7a2d45';x.font='22px Gaegu,cursive';x.textAlign='center';x.fillText('SCRATCH HERE',r.width/2,r.height/2);x.globalCompositeOperation='destination-out';
let on=0,n=0;const pt=e=>{const b=cv.getBoundingClientRect();x.beginPath();x.arc(e.clientX-b.left,e.clientY-b.top,24,0,7);x.fill();if(++n%10==0){const d=x.getImageData(0,0,cv.width,cv.height).data;let k=0,t=0;for(let i=3;i<d.length;i+=64){t++;if(!d[i])k++}if(k/t>.5)reveal()}};
cv.onpointerdown=e=>{on=1;cv.setPointerCapture(e.pointerId);pt(e)};cv.onpointermove=e=>on&&pt(e);cv.onpointerup=()=>on=0;hint.textContent='Scratch the card to reveal it'}
else if(kind==='tear'){cover.innerHTML='<div class="sheet s1">TEAR ALONG THE LINE</div><div class="sheet s2">&gt;&gt;&gt;</div><div class="track" id="trk"><div class="thumb" id="tt">✂️</div></div>';
const trk=document.getElementById('trk'),tt=document.getElementById('tt'),a=cover.querySelector('.s1'),b=cover.querySelector('.s2');
drag(trk,tt,p=>{a.style.transition=b.style.transition='none';a.style.transform=`translateY(${-p*70}%) rotate(${-p*5}deg)`;b.style.transform=`translateY(${p*70}%) rotate(${p*5}deg)`},p=>{if(p>.8){a.style.transition=b.style.transition='transform .4s';a.style.transform='translateY(-110%)';b.style.transform='translateY(110%)';setTimeout(reveal,150);return 1}a.style.transition=b.style.transition='transform .3s';a.style.transform=b.style.transform='';return 0});hint.textContent='Drag the scissors across to tear it open'}
else{cover.innerHTML='<button class="stampbtn" id="sb"><b>OPEN</b>TAP TO STAMP</button>';const sb=document.getElementById('sb');sb.onclick=()=>{sb.classList.add('hit');setTimeout(reveal,650)};hint.textContent='Tap the stamp to open it'}
// redeem
const pad=slide.clientWidth-st_.offsetWidth-8;slide.dataset.pad=8;
drag(slide,st_,()=>{},p=>{if(p<.9)return 0;
if(c.opts.length&&!choice){opts.classList.remove('shake');void opts.offsetWidth;opts.classList.add('shake');hint.textContent='Pick an option first';return 0}
if(!cover.classList.contains('gone')){hint.textContent='Reveal the coupon first';return 0}
st_.style.transform=`translateX(${pad}px)`;hint.textContent='Sending...';send();return 1});
async function send(){
const note=document.getElementById('note').value.trim();
try{const r=await fetch('https://ntfy.sh',{method:'POST',body:JSON.stringify({topic:CONFIG.topic,title:`${CONFIG.to} redeemed #${c.n}: ${c.title}`,message:`${c.title}\nWhen/how: ${choice||'-'}\nNote: ${note||'-'}`,tags:['tada','ticket'],priority:4})});
if(!r.ok)throw 0;st={t:Date.now(),o:choice};lsSet(K(c.id),st);showDone();fly()}
catch(e){hint.textContent='No signal. Try again in a moment.';st_.style.transform='';st_.dataset.x=0}}}
