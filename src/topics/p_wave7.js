{id:'p_wave7',subj:'phys',name:'Waves 7',sub:'Speed of a wave on a stretched string',gen(){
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

  const m=RS(1.0,8.0,0.5),Lm=RS(1.0,2.0,0.1),mu=m/1000/Lm,T=RS(20,120,5),v=Math.sqrt(T/mu),k=Pick(2,4,9);
  return{q:[`A ${F(Lm,1)} m length of string has a mass of ${F(m,1)} g. It is stretched with a tension of ${T} N.`,
   {t:'a) Calculate the mass per unit length μ.',m:1},
   {t:'b) Calculate the speed of transverse waves on the string, using v = √(T/μ).',m:2},
   {t:`c) The tension is increased by a factor of ${k}. Calculate the new speed.`,m:1},
   {t:'d) State the effect on the wave speed of using a thicker string of the same material at the same tension.',m:1}],
  p:[['A','μ',[`$\\mu = \\dfrac{${F(m,1)}\\times 10^{-3}}{${F(Lm,1)}} = ${L(mu,3)}\\text{ kg m}^{-1}$ (1)`]],
     ['B','Speed',['$v = \\sqrt{\\dfrac{T}{\\mu}}$ (1)',`$v = \\sqrt{\\dfrac{${T}}{${L(mu,3)}}} = ${L(v,3)}\\text{ m s}^{-1}$ (1)`]],
     ['C','New speed',[`$v \\propto \\sqrt T$: speed × ${F(Math.sqrt(k),2)} $= ${L(v*Math.sqrt(k),3)}\\text{ m s}^{-1}$ (1)`]],
     ['D','Thicker string',['μ is larger, so the speed is lower (1)']],
     ['X','Mistakes and misconceptions',['Forgetting to convert g to kg.','Thinking doubling the tension doubles the speed. Speed ∝ √T.','Using the total mass instead of the mass per unit length.']]]};
}}
