{id:'p_rad6',subj:'phys',name:'Radioactivity 6',sub:'Gamma rays: inverse square law and background',gen(){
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

  const bg=RS(15,40,1),r1=RS(10,30,5),k=RS(2,4,0.5),r2=r1*k,C1=RS(400,2000,50),C2=(C1-bg)/(k*k)+bg;
  return{q:[`A gamma source is placed ${r1} cm from a Geiger–Müller tube, and the count rate is ${C1} counts per minute. The background count rate is ${bg} counts per minute.`,
   {t:`a) Calculate the count rate you would expect at ${Sig(r2,3)} cm.`,m:3},
   {t:'b) Explain why gamma rays obey an inverse square law but alpha and beta particles do not.',m:2},
   {t:'c) State one safety precaution when handling the source, and explain how it reduces the dose.',m:1}],
  p:[['A','Count rate',[`Corrected count rate $= ${C1} - ${bg} = ${C1-bg}\\text{ min}^{-1}$ (1)`,`Distance × ${F(k,1)}, so intensity ÷ ${Sig(k*k,3)}: $${C1-bg}\\div ${Sig(k*k,3)} = ${F((C1-bg)/(k*k),0)}$ (1)`,`Add background back: ${F(C2,0)} counts per minute (1)`]],
     ['B','Why inverse square',['Gamma rays spread out from a point and are hardly absorbed by air, so the same energy spreads over an area ∝ r² (1)','Alpha and beta particles are absorbed by air (alpha within a few cm), so they also fall off due to absorption (1)']],
     ['C','Safety',['Any one: handle with long tongs (increases distance, intensity ∝ 1/r²); keep exposure time short; store in a lead-lined box (absorbs gamma) (1)']],
     ['X','Mistakes and misconceptions',['Applying the inverse square law to the measured count including background.','Halving the count rate when the distance doubles. It should be quartered.','Thinking gamma rays are completely stopped by lead. Lead reduces the intensity but does not stop all of it.']]]};
}}
