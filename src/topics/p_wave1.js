{id:'p_wave1',subj:'phys',name:'Waves 1',sub:'Wave equation, period and phase difference',gen(){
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

  const [ty,v,fu,fs]=Pick(['sound in air',340,'Hz',[200,250,400,500,680,850,1000]],['sound in water',1500,'Hz',[500,750,1000,1500,3000]],['waves on a pond',0.30,'Hz',[1.5,2,2.5,3]],['a radio wave',3e8,'MHz',[88,95,100,105]]);
  const f=Pick(...fs)*(fu==='MHz'?1e6:1),lam=v/f,T=1/f,fr=Pick(0.25,0.5,0.75,1/3,1/6),dx=lam*fr,ph=360*fr;
  return{q:[`This question is about ${ty}, which travels at ${Sig(v,2)} m s⁻¹, with a frequency of ${fu==='MHz'?f/1e6+' MHz':f+' Hz'}.`,
   {t:'a) Calculate the wavelength.',m:2},
   {t:'b) Calculate the period.',m:1},
   {t:`c) Two points on the wave are ${Sig(dx,3)} m apart along the direction of travel. Calculate the phase difference between them in degrees and in radians.`,m:2},
   {t:'d) State what happens to the wavelength if the frequency is doubled and the speed stays the same.',m:1}],
  p:[['A','Wavelength',['$v = f\\lambda$ (1)',`$\\lambda = \\dfrac{${L(v,2)}}{${L(f,3)}} = ${L(lam,3)}\\text{ m}$ (1)`]],
     ['B','Period',[`$T = \\dfrac1f = ${L(T,3)}\\text{ s}$ (1)`]],
     ['C','Phase difference',[`$\\phi = \\dfrac{\\Delta x}{\\lambda}\\times 360° = ${F(ph,0)}°$ (1)`,`$= ${F(ph*Math.PI/180,2)}\\text{ rad}$ (1)`]],
     ['D','Doubling f',['The wavelength halves (1)']],
     ['X','Mistakes and misconceptions',['Thinking a higher frequency makes the wave travel faster. The speed depends on the medium.','Forgetting MHz = 10⁶ Hz.','Mixing up period and frequency.']]]};
}}
