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

/* hero: magnetic field lines swirling around a galaxy; the cursor disturbs them */
const cv=$('#field');if(cv){const x=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;let W,H,mx=-999,my=-999,on=true,ps=[],t=0;
 const sp=p=>{p.x=Math.random()*W;p.y=Math.random()*H;p.l=80+Math.random()*160;return p};
 const rs=()=>{const d=devicePixelRatio||1;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);ps=Array.from({length:W<600?250:650},()=>sp({}))};
 const step=p=>{const cx=W*(W<700?.5:.74),cy=H*.5,dx=p.x-cx,dy=p.y-cy,r=Math.hypot(dx,dy)+1,v=2/(1+(r/180)**2)+.3;
  let vx=-dy/r*v-dx/r*.35,vy=dx/r*v-dy/r*.35;const ex=p.x-mx,ey=p.y-my,q=Math.hypot(ex,ey)+1,k=3*Math.exp(-q/110);
  vx+=-ey/q*k+Math.sin(p.y*.012+t)*.25;vy+=ex/q*k+Math.cos(p.x*.012+t)*.25;
  const ox=p.x,oy=p.y;p.x+=vx;p.y+=vy;if(--p.l<0||p.x<0||p.x>W||p.y<0||p.y>H)sp(p);else{x.beginPath();x.moveTo(ox,oy);x.lineTo(p.x,p.y);x.stroke()}};
 const fr=()=>{if(on){t+=.004;x.globalCompositeOperation='destination-out';x.fillStyle='rgba(0,0,0,.07)';x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over';x.strokeStyle=ac;x.globalAlpha=.6;ps.forEach(step)}requestAnimationFrame(fr)};
 rs();addEventListener('resize',rs);const h=cv.parentElement;
 h.onpointermove=e=>{const b=cv.getBoundingClientRect();mx=e.clientX-b.left;my=e.clientY-b.top};h.onpointerleave=()=>{mx=my=-999};
 new IntersectionObserver(e=>on=e[0].isIntersecting).observe(cv);
 if(still){x.strokeStyle=ac;x.globalAlpha=.35;for(let i=0;i<260;i++)ps.forEach(step)}else fr()}
})();
