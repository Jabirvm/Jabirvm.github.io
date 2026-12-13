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

/* hero: a living cosmic web. Particles stream along filaments into halos; the cursor pulls them */
const cv=$('#field');if(cv){const x=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;let W,H,mx=-999,my=-999,on=true,N=[],E=[],ps=[],t=0,sd=7;
 const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const sp=p=>{p.e=E[Math.floor(Math.random()*E.length)];p.d=Math.random()<.5?1:-1;p.u=p.d>0?0:1;p.o=(Math.random()+Math.random()-1)*14;p.v=.002+Math.random()*.004;return p};
 const rs=()=>{const d=devicePixelRatio||1;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);sd=7;
  N=Array.from({length:W<600?8:15},()=>({hx:rnd()*W,hy:rnd()*H,s:.2+rnd()*.4,ph:rnd()*6,r:10+rnd()*16}));
  const k={};E=[];N.forEach((a,i)=>N.map((b,j)=>[j,Math.hypot(a.hx-b.hx,a.hy-b.hy)]).filter(q=>q[0]!==i).sort((p,q)=>p[1]-q[1]).slice(0,2).forEach(q=>{const id=Math.min(i,q[0])+'-'+Math.max(i,q[0]);if(!k[id]){k[id]=1;E.push([N[i],N[q[0]]])}}));
  ps=Array.from({length:W<600?300:800},()=>{const p=sp({});p.u=Math.random();return p})};
 const draw=()=>{x.clearRect(0,0,W,H);N.forEach(n=>{n.x=n.hx+Math.sin(t*n.s+n.ph)*18;n.y=n.hy+Math.cos(t*n.s*.8+n.ph)*18});
  x.fillStyle=ac;x.globalAlpha=.05;N.forEach(n=>{for(let i=1;i<=4;i++){x.beginPath();x.arc(n.x,n.y,n.r*i*.8,0,6.283);x.fill()}});
  x.globalAlpha=.6;
  ps.forEach(p=>{const a=p.e[0],b=p.e[1],dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)+1;let px=a.x+dx*p.u-dy/l*p.o,py=a.y+dy*p.u+dx/l*p.o;
   const ex=mx-px,ey=my-py,q=Math.hypot(ex,ey)+1;if(q<150){const g=(1-q/150)**2*40;px+=ex/q*g;py+=ey/q*g}
   x.fillRect(px,py,1.6,1.6);const w=p.d>0?p.u:1-p.u;p.u+=p.d*p.v*(.5+1.5*w);if(p.u<0||p.u>1)sp(p)})};
 const fr=()=>{if(on){t+=.01;draw()}requestAnimationFrame(fr)};
 rs();addEventListener('resize',rs);const h=cv.parentElement;
 h.onpointermove=e=>{const b=cv.getBoundingClientRect();mx=e.clientX-b.left;my=e.clientY-b.top};h.onpointerleave=()=>{mx=my=-999};
 new IntersectionObserver(e=>on=e[0].isIntersecting).observe(cv);
 if(still)draw();else fr()}
})();
