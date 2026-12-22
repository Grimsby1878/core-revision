{id:'uk_imc23_04',subj:'ukmt',name:'Shaded Part of a Square with Diagonals (IMC 2023-style Q4)',sub:'Practice question in the style of the Intermediate Challenge 2023, Q4',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const Shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>a/gcd(a,b)*b;
  const RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5+1e-9)/10**d;
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?'-':'')+Math.abs(v).toFixed(d)};
  const Fx=(x,d=6)=>{let s=F(x,d);if(s.includes('.'))s=s.replace(/0+$/,'').replace(/\.$/,'');return s==='-0'?'0':s};
  const Nc=x=>{const s=String(x),[i,f]=s.split('.');return (i.replace(/^-/,'').length<5?i:i.replace(/\B(?=(\d{3})+(?!\d))/g,'{,}'))+(f!==undefined?'.'+f:'')};
  const Nt=x=>Nc(x).replace(/\{,\}/g,','),Mo=x=>'£'+Nt(F(x,2));
  const PF=n=>{const f={};for(let p=2;p*p<=n;p++)while(n%p===0){f[p]=(f[p]||0)+1;n/=p}if(n>1)f[n]=(f[n]||0)+1;return f};
  const PFs=f=>Object.keys(f).map(Number).sort((a,b)=>a-b).filter(p=>f[p]>0).map(p=>f[p]>1?`${p}^{${f[p]}}`:`${p}`).join(' \\times ');
  const PFv=f=>Object.keys(f).reduce((s,p)=>s*Number(p)**f[p],1);
  const Fn=(n,d)=>{if(d<0){n=-n;d=-d}const k=gcd(n,d)||1;return[n/k,d/k]};
  const Fa=(a,b)=>Fn(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),Fs=(a,b)=>Fn(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),Fm=(a,b)=>Fn(a[0]*b[0],a[1]*b[1]),Fd=(a,b)=>Fn(a[0]*b[1],a[1]*b[0]);
  const Fr=(n,d)=>{[n,d]=Fn(n,d);return d===1?`${n}`:(n<0?'-':'')+`\\dfrac{${Math.abs(n)}}{${d}}`},Fl=a=>Fr(a[0],a[1]);
  const Mx=a=>{let [n,d]=Fn(a[0],a[1]);if(d===1)return`${n}`;const s=n<0?'-':'';n=Math.abs(n);const w=Math.floor(n/d);return s+(w?w:'')+`\\dfrac{${n%d}}{${d}}`};
  const Sci=(m,e)=>`${m}\\times 10^{${e}}`;
  const SciX=(x,sf)=>{let e=Math.floor(Math.log10(Math.abs(x))+1e-9),m=RDv(x/10**e,sf-1);if(Math.abs(m)>=10){m/=10;e++}return Sci(Fx(m,sf-1),e)};
  const SigN=(x,sf)=>{if(x===0)return 0;const e=Math.floor(Math.log10(Math.abs(x))+1e-9),k=10**(e-sf+1);return RDv(Math.round(x/k)*k,Math.max(0,sf-1-e))};
  const Sig=(x,sf)=>{const v=SigN(x,sf),e=Math.floor(Math.log10(Math.abs(v||1))+1e-9);return Nc(F(v,Math.max(0,sf-1-e)))};
  const TB=(head,rows)=>({html:'<table style="border-collapse:collapse;margin:6px 0;font-size:15px">'+(head?'<tr>'+head.map(h=>'<th style="border:1px solid currentColor;padding:4px 10px">'+h+'</th>').join('')+'</tr>':'')+rows.map(r=>'<tr>'+r.map(c=>'<td style="border:1px solid currentColor;padding:4px 10px;text-align:center">'+c+'</td>').join('')+'</tr>').join('')+'</table>'});
  const SV=(w,h,body)=>({html:`<svg viewBox="0 0 ${w} ${h}" style="width:${w}px;max-width:100%;display:block;margin:6px 0" fill="none" stroke="currentColor" stroke-width="1.6" font-family="inherit" font-size="16">${body}</svg>`});
  const TX=(x,y,s,o='middle')=>`<text x="${x}" y="${y}" fill="currentColor" stroke="none" text-anchor="${o}">${s}</text>`;
  const Pl=(...ts)=>{let s='';for(const [c,v] of ts){if(c===0)continue;const a=Math.abs(c),co=(a===1&&v)?'':Fx(a);s+=(s?(c<0?' - ':' + '):(c<0?'-':''))+co+v}return s||'0'};
  const Sg=v=>v<0?`- ${-v}`:`+ ${v}`,Bk=(a,b,v='x')=>`(${Pl([a,v],[b,''])})`,NZ=(a,b)=>{let v;do{v=RI(a,b)}while(v===0);return v};
  const Od=n=>n+((n%100>=11&&n%100<=13)?'th':({1:'st',2:'nd',3:'rd'}[n%10]||'th'));
  const PG=(pts,o={})=>{const n=pts.length,cx=pts.reduce((s,p)=>s+p[0],0)/n,cy=pts.reduce((s,p)=>s+p[1],0)/n,out=(x,y,d)=>{const dx=x-cx,dy=y-cy,L=Math.hypot(dx,dy)||1;return[x+dx/L*d,y+dy/L*d]};let b=`<polygon points="${pts.map(p=>p.join(',')).join(' ')}"/>`;
   (o.v||[]).forEach((t,i)=>{if(!t)return;const [x,y]=out(pts[i][0],pts[i][1],14);b+=TX(x,y+5,t)});
   (o.s||[]).forEach((t,i)=>{if(!t)return;const p=pts[i],q=pts[(i+1)%n],mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;let nx=-(q[1]-p[1]),ny=q[0]-p[0];const L=Math.hypot(nx,ny);nx/=L;ny/=L;if((mx-cx)*nx+(my-cy)*ny<0){nx=-nx;ny=-ny}b+=Math.abs(nx)>0.7?TX(mx+nx*7,my+ny*7+5,t,nx>0?'start':'end'):TX(mx+nx*16,my+ny*16+5,t)});
   (o.a||[]).forEach((t,i)=>{if(!t)return;const [x,y]=out(pts[i][0],pts[i][1],-30);b+=TX(x,y+5,t)});
   if(o.ra!==undefined){const i=o.ra,p=pts[i],a=pts[(i+n-1)%n],c=pts[(i+1)%n],u=(q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy);return[dx/L*12,dy/L*12]},[ax,ay]=u(a),[cx2,cy2]=u(c);b+=`<polyline points="${p[0]+ax},${p[1]+ay} ${p[0]+ax+cx2},${p[1]+ay+cy2} ${p[0]+cx2},${p[1]+cy2}"/>`}
   return b};
  const NDA={html:'<p class="ln" style="font-size:13px;opacity:.75">Diagram not drawn accurately</p>'};
  const R2D=Math.PI/180,sinD=x=>Math.sin(x*R2D),cosD=x=>Math.cos(x*R2D),tanD=x=>Math.tan(x*R2D),asinD=x=>Math.asin(x)/R2D,acosD=x=>Math.acos(x)/R2D,atanD=x=>Math.atan(x)/R2D;
  const ORI=(pts,pad=45)=>{const k=RI(0,7),m=pts.map(([x,y])=>{let a=x,b=y;if(k&1)a=-a;if(k&2)b=-b;if(k&4)[a,b]=[b,a];return[a,b]}),mx=Math.min(...m.map(p=>p[0])),my=Math.min(...m.map(p=>p[1])),r=m.map(([a,b])=>[a-mx+pad+30,b-my+pad]);r.w=Math.max(...r.map(p=>p[0]))+pad+50;r.h=Math.max(...r.map(p=>p[1]))+pad;return r};
  const GRID=(x0,x1,y0,y1,s=24,pad=24)=>{const W=(x1-x0)*s+2*pad,H=(y1-y0)*s+2*pad,X=x=>pad+(x-x0)*s,Y=y=>pad+(y1-y)*s;let b='';for(let x=x0;x<=x1;x++)b+=`<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" stroke-width="0.5" opacity=".35"/>`;for(let y=y0;y<=y1;y++)b+=`<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke-width="0.5" opacity=".35"/>`;if(x0<=0&&x1>=0)b+=`<line x1="${X(0)}" y1="${Y(y0)}" x2="${X(0)}" y2="${Y(y1)}"/>`;if(y0<=0&&y1>=0)b+=`<line x1="${X(x0)}" y1="${Y(0)}" x2="${X(x1)}" y2="${Y(0)}"/>`;for(let x=x0;x<=x1;x++)if(x)b+=`<text x="${X(x)}" y="${Y(0)+14}" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">${x<0?'−'+(-x):x}</text>`;for(let y=y0;y<=y1;y++)if(y)b+=`<text x="${X(0)-5}" y="${Y(y)+4}" fill="currentColor" stroke="none" text-anchor="end" font-size="11">${y<0?'−'+(-y):y}</text>`;b+=`<text x="${X(x1)+10}" y="${Y(0)+4}" fill="currentColor" stroke="none" font-style="italic">x</text><text x="${X(0)}" y="${Y(y1)-8}" fill="currentColor" stroke="none" text-anchor="middle" font-style="italic">y</text>`;return{W,H,X,Y,b}};
  const VENN=(reg,lab='')=>{const u='v'+Math.random().toString(36).slice(2,8);const A='<circle cx="62" cy="55" r="32"/>',B='<circle cx="98" cy="55" r="32"/>';let d=`<defs><clipPath id="${u}a">${A}</clipPath><clipPath id="${u}b">${B}</clipPath><mask id="${u}na"><rect x="0" y="0" width="160" height="110" fill="white"/><circle cx="62" cy="55" r="32" fill="black"/></mask><mask id="${u}nb"><rect x="0" y="0" width="160" height="110" fill="white"/><circle cx="98" cy="55" r="32" fill="black"/></mask></defs>`,sh='',f='fill="currentColor" fill-opacity=".28" stroke="none"';if(reg.includes('ab'))sh+=`<g clip-path="url(#${u}a)"><circle cx="98" cy="55" r="32" ${f}/></g>`;if(reg.includes('a_'))sh+=`<g mask="url(#${u}nb)"><circle cx="62" cy="55" r="32" ${f}/></g>`;if(reg.includes('_b'))sh+=`<g mask="url(#${u}na)"><circle cx="98" cy="55" r="32" ${f}/></g>`;if(reg.includes('__'))sh+=`<g mask="url(#${u}na)"><g mask="url(#${u}nb)"><rect x="8" y="10" width="144" height="92" ${f}/></g></g>`;return`<svg viewBox="0 0 160 125" style="width:150px;display:inline-block;margin:4px 10px 4px 0;vertical-align:top" fill="none" stroke="currentColor" stroke-width="1.4">${d}${sh}<rect x="8" y="10" width="144" height="92"/>${A}${B}<text x="40" y="30" fill="currentColor" stroke="none" font-size="13">A</text><text x="114" y="30" fill="currentColor" stroke="none" font-size="13">B</text><text x="12" y="8" fill="currentColor" stroke="none" font-size="12">ξ</text><text x="80" y="120" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">${lab}</text></svg>`};
  const UKO=(c,ds,f=x=>String(x))=>{const v=[c];for(const d of [...ds,c+1,c+2,c+3,c+4,c+5])if(v.length<5&&!v.some(x=>Math.abs(x-d)<1e-9))v.push(d);v.sort((a,b)=>a-b);return{o:v.map(f),a:v.findIndex(x=>Math.abs(x-c)<1e-9)}};
  const UKR=(stem,M,sol,mis)=>({q:[...stem,...M.o.map((s,i)=>'ABCDE'[i]+')  '+s)],n:stem.length,o:M.o,a:M.a,p:[['A','Answer',['ABCDE'[M.a]+')  '+M.o[M.a],...sol]],['X','Mistakes and misconceptions',mis]]});
  const UKL=(c,ds)=>{const v=[c];for(const d of ds)if(v.length<5&&!v.some(x=>Math.abs(x[0]-d[0])<1e-9||x[1]===d[1]))v.push(d);v.sort((a,b)=>a[0]-b[0]);return{o:v.map(x=>x[1]),a:v.indexOf(c)}};
  const UKF=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return[n/d,d===1?String(n):(n<0?'$-':'$')+'\\dfrac{'+Math.abs(n)+'}{'+d+'}$']};

  const C=[[[0.5,1],[1,1],[0.75,0.75]],[1,16],'This small triangle is half of the corner triangle cut off by the midpoint line. The corner triangle is ½ × ½ × ½ = ⅛ of the square, so the shaded part is 1/16.'],
   D2=[[[0,1],[0.5,1],[0.75,0.75],[0.5,0.5]],[3,16],'The diagonals split the square into four quarters. The shaded part is a quarter (4/16) with a small triangle (1/16) removed, so it is 3/16.'],
   E=[[[0.5,1],[1,1],[1,0.5]],[1,8],'The corner triangle has two sides of half the square, so its area is ½ × ½ × ½ = ⅛ of the square.'],
   G=[[[0.5,1],[1,1],[0.75,0.75],[0,0.5],[0,0],[0.25,0.25]],[1,8],'Each shaded small triangle is 1/16 of the square, and there are two of them, so 2/16 = 1/8.'];
  const [pts,fr,why]=Pick(C,D2,E,G),rot=RI(0,3),S=150,o=25,tr=([x,y])=>{for(let i=0;i<rot;i++)[x,y]=[1-y,x];return[o+x*S,o+y*S]};
  const polys=pts.length===6?[pts.slice(0,3),pts.slice(3)]:[pts],shp=polys.map(pl=>`<polygon points="${pl.map(tr).map(p=>p.join(',')).join(' ')}" fill="#c8c8c8"/>`).join('');
  const seg=(a,b)=>{const[p1,p2]=[tr(a),tr(b)];return`<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}"/>`};
  const d=shp+`<rect x="${o}" y="${o}" width="${S}" height="${S}"/>`+seg([0,0],[1,1])+seg([1,0],[0,1])+seg([0.5,1],[1,0.5])+seg([0,0.5],[0.5,0]);
  const c=UKF(...fr),ds=[[1,8],[1,10],[1,12],[1,16],[1,24],[3,16],[1,6],[1,4]].map(x=>UKF(...x));
  return UKR(['The diagram shows a square, its two diagonals and two line segments, each of which joins the midpoints of two sides of the square.',SV(200,200,d),'What fraction of the area of the square is shaded?'],UKL(c,ds),[why,`Answer: ${c[1]}`],['Counting pieces without checking they are the same size.','Thinking the corner triangle is a quarter of the square.','Forgetting that the diagonals cut the square into four equal quarters.']);
}}
