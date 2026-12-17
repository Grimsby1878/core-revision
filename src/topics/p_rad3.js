{id:'p_rad3',subj:'phys',name:'Radioactivity 3',sub:'Medical tracer: activity after a time, and time to fall',gen(){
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

  const [iso,th,un]=Pick(['technetium-99m',6.0,'hours'],['iodine-123',13.2,'hours'],['fluorine-18',110,'minutes'],['iodine-131',8.02,'days']),A0=RS(20,800,10)*1e6,t=RS(0.5,4,0.5)*th,pc=Pick(1,5,10,20),lam=Math.LN2/th,At=A0*Math.exp(-lam*t),tp=Math.log(100/pc)/lam;
  return{q:[`A patient is injected with ${iso}, which has a half-life of ${th} ${un}. The initial activity is ${Sci(A0,2)} Bq.`,
   {t:`a) Calculate the decay constant in ${un}⁻¹.`,m:1},
   {t:`b) Calculate the activity ${Sig(t,3)} ${un} after the injection.`,m:2},
   {t:`c) Calculate how long it takes for the activity to fall to ${pc}% of its initial value.`,m:2},
   {t:'d) Give two reasons why a short half-life gamma emitter is used as a medical tracer.',m:2}],
  p:[['A','Decay constant',[`$\\lambda = \\dfrac{\\ln 2}{${th}} = ${L(lam,3)}\\ \\text{${un}}^{-1}$ (1)`]],
     ['B','Activity',['$A = A_0e^{-\\lambda t}$ (1)',`$A = ${L(A0,2)}\\times e^{-${L(lam,3)}\\times ${Sig(t,3)}} = ${L(At,3)}\\text{ Bq}$ (1)`]],
     ['C','Time',[`$\\ln\\dfrac{A_0}{A} = \\lambda t$, so $t = \\dfrac{\\ln(100/${pc})}{${L(lam,3)}}$ (1)`,`$t = ${L(tp,3)}$ ${un} (1)`]],
     ['D','Why',['Gamma rays pass out of the body to be detected, and are weakly ionising (1)','Short half-life: activity soon falls, so the patient receives a small dose; but long enough to complete the scan (1)']],
     ['X','Mistakes and misconceptions',['Mixing time units: λ and t must use the same unit.','Thinking the activity falls by the same amount each hour. It falls by the same fraction.','Thinking the patient becomes radioactive in the sense of contaminating others for a long time. The activity falls quickly.']]]};
}}
