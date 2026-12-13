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
 $('#nm').textContent=S.name;$('#role').textContent=S.role;$('#bio').textContent=S.bio;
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

/* hero: the cosmic web. Zel'dovich approximation: position = q + D*psi(q). Dark matter collapses into sheets, filaments and nodes as D grows. A new random universe each cycle. */
const cv=$('#field');if(cv){const x=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,TT=1500,GR=900;
 let W,H,on=true,M=0,qx,qy,ux,uy,n=0,mx=-999,my=-999,a1=ac,fc=0;
 const rs=()=>{const d=devicePixelRatio||1;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0)};
 const init=()=>{const A=W/H,tot=W<600?12000:36000,g=Math.sqrt((A+.2)*1.2/tot),nx=Math.ceil((A+.2)/g),ny=Math.ceil(1.2/g);M=nx*ny;
  qx=new Float32Array(M);qy=new Float32Array(M);ux=new Float32Array(M);uy=new Float32Array(M);
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*nx+i;qx[k]=-.1+(i+Math.random())*g;qy[k]=-.1+(j+Math.random())*g}
  for(let m=0;m<16;m++){const th=Math.random()*6.283,nn=1+Math.random()*5,d=1.1/Math.pow(nn,.9),ph=Math.random()*6.283,w=2*Math.PI*nn,c=Math.cos(th),s=Math.sin(th),a=d/w;
   for(let k=0;k<M;k++){const v=Math.sin(w*(c*qx[k]+s*qy[k])+ph)*a;ux[k]+=c*v;uy[k]+=s*v}}};
 const draw=()=>{x.clearRect(0,0,W,H);const lt=R.dataset.theme==='light',u=Math.min(n/GR,1),D=1.5*(1-(1-u)*(1-u)),f=Math.max(0,Math.min(1,n/60,(TT-n)/90));
  x.globalCompositeOperation=lt?'source-over':'lighter';x.fillStyle=a1;x.globalAlpha=(lt?.3:.4)*f;
  for(let k=0;k<M;k++){let sx=(qx[k]+D*ux[k])*H,sy=(qy[k]+D*uy[k])*H;const ex=mx-sx,ey=my-sy,q=ex*ex+ey*ey;
   if(q<14400){const d=Math.sqrt(q)+1,g=(1-d/120)**2*30;sx+=ex/d*g;sy+=ey/d*g}x.fillRect(sx,sy,1.6,1.6)}};
 const fr=()=>{if(on){if(!(fc++%30))a1=ac;draw();if(++n>TT){n=0;init()}}requestAnimationFrame(fr)};
 rs();addEventListener('resize',rs);init();const h=cv.parentElement;
 h.onpointermove=e=>{const b=cv.getBoundingClientRect();mx=e.clientX-b.left;my=e.clientY-b.top};h.onpointerleave=()=>{mx=my=-999};
 new IntersectionObserver(e=>on=e[0].isIntersecting).observe(cv);
 if(still){n=GR;draw()}else fr()}
})();
