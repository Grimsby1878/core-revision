{id:'p_x22_3_10',subj:'phys',name:'Fluids (Edexcel 2022 P3 Q10)',sub:'Based on Edexcel June 2022 Paper 3 Q10',gen(){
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

  const r=RS(4.5,6,0.05)*1e-3,rb=7750,rh=1360,etas=[RS(9,11,0.1),RS(11.8,13,0.1),RS(13.5,15,0.1)].map(x=>+x.toFixed(1)),k=Pick(0,1,2),d=RS(20,30,0.5),vt=2*r*r*g*(rb-rh)/(9*etas[k]),t0=d/100/vt,ts=[0,0,0,0].map(()=>+(t0*RS(0.99,1.01,0.002)).toFixed(2)),tm=ts.reduce((s,x)=>s+x,0)/4,v=d/100/tm,eta=2*r*r*g*(rb-rh)/(9*v),best=etas.reduce((b,e,i)=>Math.abs(e-eta)<Math.abs(etas[b]-eta)?i:b,0);
  return{q:['A student timed a ball bearing falling through honey in a tall glass cylinder. He started a stopwatch when the ball passed a rubber band near the top and stopped it at a second band near the bottom, repeating several times.',
   {t:'a) Criticise the student\'s method.',m:2},
   `The times for the ball to fall ${F(d,1)} cm between the bands were:`,TB(['Trial','1','2','3','4'],[['t / s',...ts.map(x=>F(x,2))]]),
   {t:`b) Show that the mean velocity of the ball bearing is about ${Sig(v,1)} m s⁻¹.`,m:3},
   `$\\eta = \\dfrac{2r^2g(\\rho_B - \\rho_H)}{9v}$, $r = ${L(r,3)}$ m, $\\rho_B = 7750$ kg m⁻³, $\\rho_H = 1360$ kg m⁻³.`,
   TB(['Honey','A','B','C'],[['Viscosity at 20 °C / Pa s',...etas.map(x=>F(x,1))]]),
   {t:'c) Deduce which honey the student used.',m:2}],
  p:[['A','Criticism',['The top band may be too near the top: the ball may not yet be at terminal velocity (1)','Human reaction time / parallax when judging when the ball passes the bands; use a longer distance or video (1)']],
     ['B','Mean velocity',[`Mean $t = ${F(tm,3)}$ s (1)`,`$v = \\dfrac{${F(d/100,3)}}{${F(tm,3)}}$ (1)`,`$v = ${Sig(v,3)}$ m s⁻¹ (1)`]],
     ['C','Which honey',[`$\\eta = ${Sig(eta,3)}$ Pa s (1)`,`Closest to honey ${'ABC'[best]} (${F(etas[best],1)} Pa s) (1)`]],
     ['X','Mistakes and misconceptions',['Starting the timing before the ball reaches terminal velocity.','Using the diameter as the radius.','Forgetting to convert the distance from cm to m.']]]};
}}
