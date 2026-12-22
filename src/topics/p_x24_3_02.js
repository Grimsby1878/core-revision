{id:'p_x24_3_02',subj:'phys',name:'Fluids (Edexcel 2024 P3 Q2)',sub:'Based on Edexcel June 2024 Paper 3 Q2',gen(){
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

  const t=RS(1.4,2.4,0.01),d=RS(18,26,0.01),V=Math.PI*(d/2)**2*t*1e-9,pu=(2*0.01/d+0.01/t)*100,pure=Math.random()<0.5,rho=pure?19300*RS(0.98,1.02,0.005):Pick(16000,17200,15500),m=+(rho*V*1000).toFixed(1),den=m/1000/V,lo=den*(1-pu/100-0.05/m),hi=den*(1+pu/100+0.05/m),ok=19300>=lo&&19300<=hi;
  return{q:['A student wants to find out whether a gold coin is pure gold. Digital calipers (resolution 0.01 mm) were used to measure its thickness $t$ and diameter $d$.',
   `$t = ${F(t,2)}$ mm, $d = ${F(d,2)}$ mm`,
   {t:'a) Calculate the volume $V$ of the coin and the percentage uncertainty in $V$.',m:7},
   `The mass of the coin was ${F(m,1)} g, measured on a balance with a resolution of 0.1 g. The density of pure gold is $1.93\\times 10^4$ kg m⁻³.`,
   {t:'b) Assess whether the coin could be made from pure gold.',m:4},
   {t:'c) Explain two changes that would improve the method.',m:4}],
  p:[['A','Volume',[`$V = \\pi\\left(\\dfrac{d}{2}\\right)^2 t = \\pi\\times(${F(d/2,3)}\\times10^{-3})^2\\times ${F(t,2)}\\times10^{-3}$ (1)`,`$V = ${L(V,3)}$ m³ (1)`,'Uncertainty in each reading = ±0.01 mm (resolution) (1)',`%U in $d = ${Sig(0.01/d*100,2)}\\%$, so in $d^2$ it is ${Sig(0.02/d*100,2)}% (1)`,`%U in $t = ${Sig(0.01/t*100,2)}\\%$ (1)`,`Add: %U in $V = ${Sig(pu,2)}\\%$ (1)(1)`]],
     ['B','Pure gold?',[`$\\rho = \\dfrac{${F(m/1000,4)}}{${L(V,3)}} = ${Sig(den,3)}$ kg m⁻³ (1)`,`%U in mass $= ${Sig(0.05/m*100,2)}\\%$ (using half the resolution), total about ${Sig(pu+0.05/m*100,2)}% (1)`,`Range ${Sig(lo,3)} to ${Sig(hi,3)} kg m⁻³ (1)`,ok?'$1.93\\times 10^4$ lies in this range, so the coin could be pure gold (1)':'$1.93\\times 10^4$ is outside this range, so the coin is not pure gold (1)']],
     ['C','Improvements',['Measure the thickness and diameter at several places and average, to reduce random error / allow for the coin not being uniform (1)(1)','Measure a stack of identical coins (or use displacement of water for the volume) to reduce the percentage uncertainty (1)(1)']],
     ['X','Mistakes and misconceptions',['Using the diameter instead of the radius in $\\pi r^2$.','Forgetting to double the percentage uncertainty in $d$ because it is squared.','Not converting mm to m and g to kg before calculating the density.']]]};
}}
