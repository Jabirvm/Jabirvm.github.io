(()=>{
const S=SITE,$=s=>document.querySelector(s),R=document.documentElement;
try{const t=localStorage.getItem('th');if(t)R.dataset.theme=t}catch(e){}
const cur=location.pathname.split('/').pop()||'index.html';
const nav=[['index.html','About'],['publications.html','Publications'],['tools.html','Tools'],['cv.html','CV'],['contact.html','Contact']];
$('#hdr').className='site';$('#ftr').className='site';
$('#hdr').innerHTML=`<div class="wrap"><a class="brand" href="index.html">${S.name}</a><nav>${nav.map(n=>`<a href="${n[0]}"${n[0]===cur?' aria-current="page"':''}>${n[1]}</a>`).join('')}<button id="th" aria-label="Switch light or dark theme">◐</button></nav></div>`;
$('#ftr').innerHTML=`<div class="wrap">© ${new Date().getFullYear()} ${S.name}</div>`;
const col=()=>getComputedStyle(R).getPropertyValue('--acc').trim();let ac=col();
$('#th').onclick=()=>{const n=R.dataset.theme==='light'?'dark':'light';R.dataset.theme=n;try{localStorage.setItem('th',n)}catch(e){}ac=col()};

/* flat LambdaCDM */
const age=(z,H,Om)=>{const OL=1-Om;return 977.8/H*2/(3*Math.sqrt(OL))*Math.asinh(Math.sqrt(OL/Om)*Math.pow(1+z,-1.5))};
const dc=(z,H,Om)=>{const n=400,f=x=>1/Math.sqrt(Om*(1+x)**3+1-Om),h=z/n;let s=f(0)+f(z);for(let i=1;i<n;i++)s+=f(i*h)*(i%2?4:2);return 299792.458/H*s*h/3};

if($('#nm')){
 $('#nm').textContent=S.name;$('#role').textContent=S.role;
 if(S.open)$('#badge').textContent='Open to '+S.open;else $('#badge').remove();
 $('#links').innerHTML=[['GitHub',S.github],['ORCID',S.orcid],['ADS',S.ads],['Scholar',S.scholar],['Email',S.email&&'mailto:'+S.email],['CV','cv.html']].filter(l=>l[1]).map(l=>`<a href="${l[1]}">${l[0]}</a>`).join('');
 $('#research').innerHTML=S.research.map(r=>`<details><summary>${r.title}</summary><p>${r.text}</p></details>`).join('');
 $('#news').innerHTML=S.news.map(n=>`<li><span class="date">${n.date}</span>${n.text}</li>`).join('');
 const zs=$('#zs'),up=()=>{const z=+zs.value,t=age(z,67.4,.315),e=S.epochs.reduce((a,b)=>Math.abs(b.z-z)<Math.abs(a.z-z)?b:a);
  $('#zread').textContent=`Redshift ${z.toFixed(1)}: the universe is ${t<1?(t*1000).toFixed(0)+' million':t.toFixed(2)+' billion'} years old`;
  $('#zdesc').innerHTML=`<strong>${e.title}.</strong> ${e.text}`};zs.oninput=up;up();
}

const pb=$('#pubs');if(pb){const P=S.pubs,tags=[...new Set(P.flatMap(p=>p.tags||[]))],yrs=[...new Set(P.map(p=>p.year))].sort((a,b)=>b-a);let tag='',yr='';
 const draw=()=>{const L=P.filter(p=>(!tag||(p.tags||[]).includes(tag))&&(!yr||p.year==yr));
  pb.innerHTML=L.length?L.map(p=>`<li><strong>${p.title}</strong><br>${p.authors} (${p.year}). <em>${p.venue}</em>. ${(p.links||[]).map(l=>`<a href="${l[1]}">${l[0]}</a>`).join(' | ')}</li>`).join(''):`<li class="empty">${P.length?'No matches.':'No publications yet.'}</li>`};
 const f=$('#filters');if(P.length){f.innerHTML=`<select id="yr" aria-label="Year"><option value="">All years</option>${yrs.map(y=>`<option>${y}</option>`).join('')}</select>`+['',...tags].map(t=>`<button aria-pressed="${t===''}" data-t="${t}">${t||'All topics'}</button>`).join('');
  f.onclick=e=>{if(e.target.dataset.t===undefined)return;tag=e.target.dataset.t;f.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===e.target));draw()};
  $('#yr').onchange=e=>{yr=e.target.value;draw()}}
 draw()}

const cz=$('#cz');if(cz){const up=()=>{const z=Math.max(0,+cz.value),H=+$('#ch').value||67.4,Om=Math.min(.99,Math.max(.01,+$('#co').value||.315)),d=dc(z,H,Om),a=age(z,H,Om),A=d/(1+z);
 $('#cout').innerHTML=[['Age of the universe',a.toFixed(3)+' Gyr'],['Lookback time',(age(0,H,Om)-a).toFixed(3)+' Gyr'],['Comoving distance',d.toFixed(1)+' Mpc'],['Luminosity distance',((1+z)*d).toFixed(1)+' Mpc'],['Angular diameter distance',A.toFixed(1)+' Mpc'],['Scale',(A*1000*Math.PI/648000).toFixed(3)+' kpc per arcsec']].map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')};
 document.querySelectorAll('#calc input').forEach(i=>i.oninput=up);up()}

const m=$('#mail');if(m)m.innerHTML=`<a href="mailto:${S.email}">${S.email}</a>`;

/* hero: two galaxies collide. Restricted N-body (test particles orbiting two massive centres). Move the cursor to tilt the view. */
const cv=$('#field');if(cv){const x=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,EPS=.08,DT=.012,T=40,g2=()=>getComputedStyle(R).getPropertyValue('--acc2').trim()||ac;
 let W,H,on=true,t=0,C=[],ps=[],tx=0,ty=0,vx=0,vy=0,a1=ac,a2=g2(),fc=0;
 const rs=()=>{const d=devicePixelRatio||1;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0)};
 const init=()=>{t=0;C=[];ps=[];const M=W<600?420:900,mk=(cx,cy,ux,uy,g)=>{C.push({x:cx,y:cy,vx:ux,vy:uy});
  for(let i=0;i<M;i++){const r=.15+.65*Math.random(),a=Math.random()*6.283,v=Math.sqrt(r*r/Math.pow(r*r+EPS*EPS,1.5));
   ps.push({x:cx+r*Math.cos(a),y:cy+r*Math.sin(a),z:(Math.random()-.5)*.08,vx:ux-v*Math.sin(a),vy:uy+v*Math.cos(a),g})}};
  mk(-3.1,0,.35,-.1975,0);mk(3.1,0,-.35,.1975,1)};
 const step=()=>{const a=C[0],b=C[1],dx=b.x-a.x,dy=b.y-a.y,q=Math.pow(dx*dx+dy*dy+EPS*EPS,1.5),fx=dx/q*DT,fy=dy/q*DT;
  a.vx+=fx;a.vy+=fy;b.vx-=fx;b.vy-=fy;
  for(const p of ps){let ax=0,ay=0;for(const c of C){const ex=c.x-p.x,ey=c.y-p.y,r=Math.pow(ex*ex+ey*ey+EPS*EPS,1.5);ax+=ex/r;ay+=ey/r}p.vx+=ax*DT;p.vy+=ay*DT}
  for(const p of ps){p.x+=p.vx*DT;p.y+=p.vy*DT}for(const c of C){c.x+=c.vx*DT;c.y+=c.vy*DT}t+=DT};
 const draw=()=>{x.clearRect(0,0,W,H);vx+=(tx-vx)*.05;vy+=(ty-vy)*.05;
  const f=Math.max(0,Math.min(1,t/2,(T-t)/2)),th=.9+vy*.5,ph=.3+vx*.9,cp=Math.cos(ph),sn=Math.sin(ph),ct=Math.cos(th),st=Math.sin(th),
   s=Math.min(W*(W<700?.5:.4),H*1.1)/4.5,ox=W<700?W*.5:W*.62,oy=H*.5;
  for(let g=0;g<2;g++){x.fillStyle=g?a2:a1;x.globalAlpha=.7*f;for(const p of ps)if(p.g===g)x.fillRect(ox+s*(p.x*cp-p.y*sn),oy+s*((p.x*sn+p.y*cp)*ct-p.z*st),1.5,1.5)}
  C.forEach((c,g)=>{x.fillStyle=g?a2:a1;const X=ox+s*(c.x*cp-c.y*sn),Y=oy+s*(c.x*sn+c.y*cp)*ct;for(let i=1;i<=4;i++){x.globalAlpha=.08*f;x.beginPath();x.arc(X,Y,i*7,0,6.283);x.fill()}})};
 const fr=()=>{if(on){if(!(fc++%30)){a1=ac;a2=g2()}step();step();if(t>T)init();draw()}requestAnimationFrame(fr)};
 rs();addEventListener('resize',rs);init();const h=cv.parentElement;
 h.onpointermove=e=>{const b=cv.getBoundingClientRect();tx=(e.clientX-b.left)/b.width-.5;ty=(e.clientY-b.top)/b.height-.5};h.onpointerleave=()=>{tx=ty=0};
 new IntersectionObserver(e=>on=e[0].isIntersecting).observe(cv);
 if(still){while(t<22)step();draw()}else fr()}
})();
