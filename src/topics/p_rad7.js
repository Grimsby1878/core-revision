{id:'p_rad7',subj:'phys',name:'Radioactivity 7',sub:'Smoke detector: activity, number of nuclei and why alpha',gen(){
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

  const A=RS(20,45,1)*1e3,th=432*3.156e7,lam=Math.LN2/th,N=A/lam,m=N/6.02e23*241e-3,yrs=RS(10,50,10),Af=A*Math.exp(-Math.LN2*yrs/432);
  return{q:[`A smoke detector contains americium-241, an alpha emitter with a half-life of 432 years. The source has an activity of ${Sig(A/1000,3)} kBq. (1 year = 3.156 × 10⁷ s, N_A = 6.02 × 10²³ mol⁻¹, molar mass 241 g mol⁻¹)`,
   {t:'a) Calculate the decay constant in s⁻¹.',m:1},
   {t:'b) Calculate the number of americium nuclei and the mass of americium.',m:3},
   {t:`c) Calculate the activity after ${yrs} years, and comment on whether the detector needs a new source.`,m:2},
   {t:'d) Explain why an alpha source is used, and why it is safe in the home.',m:2}],
  p:[['A','Decay constant',[`$\\lambda = \\dfrac{0.693}{432\\times 3.156\\times 10^{7}} = ${L(lam,3)}\\text{ s}^{-1}$ (1)`]],
     ['B','Nuclei and mass',['$N = \\dfrac{A}{\\lambda}$ (1)',`$N = \\dfrac{${L(A,3)}}{${L(lam,3)}} = ${L(N,3)}$ (1)`,`$m = \\dfrac{${L(N,3)}}{6.02\\times 10^{23}}\\times 0.241 = ${L(m,3)}\\text{ kg}$ (1)`]],
     ['C','Later activity',[`$A = ${L(A,3)}\\times(\\tfrac12)^{${yrs}/432} = ${L(Af,3)}\\text{ Bq}$ (1)`,`Only ${F((1-Af/A)*100,1)}% lower, so the source does not need replacing (1)`]],
     ['D','Why alpha',['Alpha is strongly ionising, so it ionises the air to make a current that smoke interrupts (1)','It has a very short range (a few cm in air) and is stopped by the casing, so it does not reach people (1)']],
     ['X','Mistakes and misconceptions',['Thinking alpha is the most dangerous everywhere. It is most harmful inside the body, but cannot pass through skin.','Forgetting to convert years to seconds.','Thinking a long half-life means a high activity. Long half-life means few decays per second for the same number of nuclei.']]]};
}}
