{id:'p_grat1',subj:'phys',name:'Diffraction 1',sub:'Diffraction grating: angles and highest order',gen(){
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

  const N=Pick(100,300,500,600,1000),lam=Pick(405,450,532,589,633,650),d=1e-3/N,s1=lam*1e-9/d,th1=Math.asin(s1)*180/Math.PI,nmax=Math.floor(d/(lam*1e-9)),n2=Math.min(2,nmax);
  return{q:[`Light of wavelength ${lam} nm falls normally on a diffraction grating with ${N} lines per mm.`,
   {t:'a) Calculate the grating spacing d.',m:1},
   {t:'b) Calculate the angle of the first-order maximum.',m:2},
   {t:'c) Calculate the highest order that can be seen.',m:2},
   {t:'d) Explain why a grating gives sharper, brighter maxima than a double slit.',m:1}],
  p:[['A','Spacing',[`$d = \\dfrac{1\\times 10^{-3}}{${N}} = ${L(d,3)}\\text{ m}$ (1)`]],
     ['B','First order',['$n\\lambda = d\\sin\\theta$ (1)',`$\\sin\\theta = \\dfrac{${lam}\\times 10^{-9}}{${L(d,3)}} = ${F(s1,3)}$, so $\\theta = ${F(th1,1)}°$ (1)`]],
     ['C','Highest order',['$\\sin\\theta \\le 1$, so $n \\le \\dfrac{d}{\\lambda}$ (1)',`$\\dfrac{d}{\\lambda} = ${F(d/(lam*1e-9),2)}$, so the highest order is ${nmax} (1)`]],
     ['D','Sharper maxima',['Many slits contribute: light from them reinforces only at precise angles and cancels almost everywhere else (1)']],
     ['X','Mistakes and misconceptions',['Using N (lines per mm) as d. d = 1/N, in metres.','Rounding the highest order up. Round down: sin θ cannot exceed 1.','Forgetting nm = 10⁻⁹ m.']]]};
}}
