{id:'e23m_6',name:'Moments (Edexcel 2023 P3 Q6)',sub:'Based on Edexcel June 2023 Paper 3 (Mechanics) Q6',gen(){
  const RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);let E=Ex(x);if(Math.abs(RDv(x,sf-1-E))>=10**(E+1))E++;const dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const L=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000){let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1).replace(mn,'-')+'\\times 10^{'+E+'}'}return Sig(x,sf).replace(mn,'-')};
  const P=(x,s)=>+(+x).toPrecision(s);
  const RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const KC=8.99e9,QE=1.60e-19,ME=9.11e-31,MP=1.67e-27,GG=6.67e-11,g=9.81;
  const TB=(head,rows)=>({html:'<table style="border-collapse:collapse;margin:6px 0;font-size:15px">'+'<tr>'+head.map(h=>'<th style="border:1px solid currentColor;padding:4px 10px">'+h+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(c=>'<td style="border:1px solid currentColor;padding:4px 10px;text-align:center">'+c+'</td>').join('')+'</tr>').join('')+'</table>'});
  const Phi=z=>{const t=1/(1+0.2316419*Math.abs(z)),d=0.3989422804014327*Math.exp(-z*z/2),q=d*t*(0.319381530+t*(-0.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return z>=0?1-q:q};
  const invN=p=>{let lo=-9,hi=9;for(let j=0;j<70;j++){const m=(lo+hi)/2;if(Phi(m)<p)lo=m;else hi=m}return (lo+hi)/2};
  const lnC=(n,r)=>{let s=0;for(let i=1;i<=r;i++)s+=Math.log(n-r+i)-Math.log(i);return s};
  const binP=(n,p,x)=>x<0||x>n?0:Math.exp(lnC(n,x)+x*Math.log(p)+(n-x)*Math.log(1-p)),binC=(n,p,x)=>{let s=0;for(let i=0;i<=x;i++)s+=binP(n,p,i);return Math.min(1,s)};
  const rcrit=(n,al)=>{const k=(n-4)/2,f=r=>Math.pow(Math.max(0,1-r*r),k),I=(a,b)=>{const N=2000,h=(b-a)/N;let s=f(a)+f(b);for(let i=1;i<N;i++)s+=(i%2?4:2)*f(a+i*h);return s*h/3},tot=I(0,1);let lo=0,hi=1;for(let j=0;j<40;j++){const m=(lo+hi)/2;if(I(m,1)/tot>2*al)lo=m;else hi=m}return (lo+hi)/2};
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),Fq=(n,d)=>{const k=gcd(n,d);return d/k===1?String(n/k):`\\dfrac{${n/k}}{${d/k}}`};
  const D4=x=>F(x,4),Lm=s=>String(s).split(mn).join('-');
  const SV=(w,h,body)=>({html:`<svg viewBox="0 0 ${w} ${h}" style="width:${w}px;max-width:100%;display:block;margin:6px 0" fill="none" stroke="currentColor" stroke-width="1.6" font-family="inherit" font-size="16">${body}</svg>`});
  const TX=(x,y,s,o)=>`<text x="${x}" y="${y}" fill="currentColor" stroke="none" text-anchor="middle" dominant-baseline="middle"${o?' font-style="italic"':''}>${s}</text>`;
  const venn2=(la,lb,v)=>SV(400,220,`<rect x="10" y="10" width="380" height="200"/><circle cx="150" cy="112" r="82"/><circle cx="245" cy="112" r="82"/>${TX(70,30,la,1)}${TX(325,30,lb,1)}${TX(110,112,v[0])}${TX(197,112,v[1])}${TX(285,112,v[2])}${TX(360,190,v[3])}`);
  const venn3=(la,lb,lc,v)=>SV(400,290,`<rect x="10" y="10" width="380" height="270"/><circle cx="150" cy="110" r="78"/><circle cx="245" cy="110" r="78"/><circle cx="197" cy="185" r="78"/>${TX(70,30,la,1)}${TX(325,30,lb,1)}${TX(300,262,lc,1)}${TX(118,90,v[0])}${TX(277,90,v[1])}${TX(197,225,v[2])}${TX(197,80,v[3])}${TX(150,160,v[4])}${TX(245,160,v[5])}${TX(197,135,v[6])}${TX(360,262,v[7])}`);
  const Tidy=o=>{const f=x=>typeof x==='string'?x.replace(/(^|[^\d.])1(\\mathbf|t\b)/g,'$1$2'):Array.isArray(x)?x.map(f):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,f(v)])):x;return f(o)};

  const [s,c]=Pick([5,4],[4,3],[3,2],[7,4],[2,1],[5,2],[12,5],[8,5]),q=4*s*s+c*c,rq=Math.round(Math.sqrt(q)),sq=rq*rq===q,RF=sq?Fq(rq,2*s):`\\dfrac{\\sqrt{${q}}}{${2*s}}`,hh=Math.hypot(s,c);
  const ax=60,ay=150;const bx=ax+170*c/hh,by=ay-170*s/hh,wx=bx+2;
  const d=`<line x1="20" y1="${ay}" x2="${wx+20}" y2="${ay}"/><line x1="${wx}" y1="${ay}" x2="${wx}" y2="10"/><line x1="${ax}" y1="${ay}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke-width="4"/>`+TX(ax-8,ay+12,'A',1)+TX((bx-12).toFixed(1),(by-4).toFixed(1),'B',1)+TX(ax+32,ay-8,'θ',1);
  return{q:['A rod $AB$ has mass $M$ and length $2a$. The end $A$ is on rough horizontal ground and the end $B$ rests against a smooth vertical wall. The rod makes an angle $\\theta$ with the ground and is at rest in limiting equilibrium.',SV(Math.round(wx+40),ay+20,d),
   {t:'a) State the direction (towards or away from the wall) of the friction on the rod at $A$, giving a reason.',m:1},
   'The normal reaction of the wall on the rod at $B$ has magnitude $S$. In an initial model the rod is uniform.',
   {t:'b) By taking moments about $A$, show that $S = \\tfrac12 Mg\\cot\\theta$.',m:3},
   `The coefficient of friction between the rod and the ground is $\\mu$, and $\\tan\\theta = \\tfrac{${s}}{${c}}$.`,
   {t:'c) Find the value of $\\mu$.',m:5},
   {t:'d) Find, in terms of $M$ and $g$, the magnitude of the resultant force on the rod at $A$.',m:3},
   'In a new model the rod is non-uniform, with its centre of mass closer to $B$ than to $A$.',
   {t:'e) State whether the new value of $S$ is larger, smaller or equal to the value in the initial model, giving a reason.',m:1}],
  p:[['A','Direction of friction',['Towards the wall: the rod would slip with $A$ moving away from the wall, so friction opposes this B1']],
     ['B','Moments about A',['$S \\times 2a\\sin\\theta = Mg \\times a\\cos\\theta$ M1 A1','$S = \\tfrac12 Mg\\cot\\theta$ * A1']],
     ['C','Find μ',['Resolve vertically: $R = Mg$ B1','Resolve horizontally: $F = S$ M1',`$S = \\tfrac12 Mg \\times \\tfrac{${c}}{${s}} = ${Fq(c,2*s)}Mg$ A1`,`$F = \\mu R$: $${Fq(c,2*s)}Mg = \\mu Mg$ M1`,`$\\mu = ${Fq(c,2*s)}$ A1`]],
     ['D','Resultant at A',[`$\\sqrt{R^2 + F^2} = \\sqrt{(Mg)^2 + \\left(${Fq(c,2*s)}Mg\\right)^2}$ M1 A1`,`$= ${RF}Mg$ A1`]],
     ['E','Non-uniform rod',['Larger: the weight now acts further from $A$, so its moment about $A$ is bigger and $S$ must increase to balance it B1']],
     ['X','Mistakes and misconceptions',['Putting friction at the wall: the wall is smooth.','Taking the weight to act at $B$ instead of the middle of the rod.','Giving only the normal reaction for part (d) instead of combining it with friction.']]]};
}}
