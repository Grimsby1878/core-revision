{id:'p_shm9',subj:'phys',name:'SHM 9',sub:'Is it SHM? Testing data for a = −ω²x',gen(){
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

  const f=RS(0.8,3.0,0.1),w=2*Math.PI*f,sc=Pick(0.5,1),xs=[-4,-2,1,3,5].map(x=>x*sc),as=xs.map(x=>P(-w*w*x,3)),ratio=-as[4]/xs[4];
  const T=2*Math.PI/Math.sqrt(ratio);
  return{q:[`A student uses a motion sensor to record the acceleration a of an oscillating glider at several displacements x from its equilibrium position.`,TB(['x / cm',...xs.map(x=>String(x))],[['a / cm s⁻²',...as.map(a=>Sig(a,3))]]),
   {t:'a) Explain how the data show that the motion is simple harmonic.',m:2},
   {t:'b) Use the data to calculate ω.',m:2},
   {t:'c) Calculate the period of the oscillations.',m:1},
   {t:'d) State what the gradient of a graph of a against x would be.',m:1}],
  p:[['A','Shows SHM',[`$a/x$ for each column: ${xs.map((x,i)=>Sig(as[i]/x,3)).join(', ')} s⁻² (the same, within rounding) (1)`,'a is proportional to x, and the minus sign shows a is always opposite to x (towards equilibrium), so the motion is SHM (1)']],
     ['B','ω',[`$\\omega^2 = -\\dfrac{a}{x} = ${L(ratio,3)}\\text{ s}^{-2}$ (1)`,`$\\omega = ${L(Math.sqrt(ratio),3)}\\text{ rad s}^{-1}$ (1)`]],
     ['C','Period',[`$T = \\dfrac{2\\pi}{\\omega} = ${L(T,3)}\\text{ s}$ (1)`]],
     ['D','Gradient',[`$-\\omega^2 = ${L(-ratio,3)}\\text{ s}^{-2}$ (a straight line through the origin with negative gradient) (1)`]],
     ['X','Mistakes and misconceptions',['Checking only that a gets bigger as x gets bigger. For SHM the ratio a/x must be constant and negative.','Forgetting to square root: the gradient is −ω², not −ω.','Mixing units: if x is in cm, a must be in cm s⁻² too. Then a/x has units s⁻².']]]};
}}
