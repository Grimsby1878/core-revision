{id:'p_unit4',subj:'phys',name:'Units and Uncertainties 4',sub:'Repeat readings and half range',gen(){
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

  const T=RS(1.2,2.0,0.01),b=10*T,r=[0,1,2,3,4].map(()=>RDv(b+(Math.random()-0.5)*0.4,2)),ia=Math.floor(Math.random()*5),sg=Pick(1,-1);r[ia]=RDv(r[ia]+sg*T,2);
  const gd=r.filter((x,i)=>i!==ia),mean=gd.reduce((a,c)=>a+c,0)/4,hr=(Math.max(...gd)-Math.min(...gd))/2,pc=hr/mean*100;
  return{q:['A student times 10 oscillations of a pendulum five times with a stopwatch.',
   TB(['Reading','1','2','3','4','5'],[['Time for 10 oscillations / s',...r.map(x=>F(x,2))]]),
   {t:'a) Identify the anomalous reading and suggest a cause.',m:2},
   {t:'b) Calculate the mean time for 10 oscillations, leaving out the anomaly.',m:1},
   {t:'c) Calculate the uncertainty in the mean using half the range, and the percentage uncertainty.',m:2},
   {t:'d) Calculate the period with its absolute uncertainty.',m:2},
   {t:'e) Explain why 10 oscillations are timed rather than one.',m:1}],
  p:[['A','Anomaly',[`Reading ${ia+1} (${F(r[ia],2)} s) is about one period away from the others (1)`,`The student probably counted ${sg>0?'one oscillation too many':'one oscillation too few'} (1)`]],
     ['B','Mean',[`mean $= ${Sig(mean,4)}\\text{ s}$ (1)`]],
     ['C','Uncertainty',[`half range $= \\dfrac{${F(Math.max(...gd),2)} - ${F(Math.min(...gd),2)}}{2} = ${F(hr,2)}\\text{ s}$ (1)`,`percentage $= ${F(pc,1)}\\%$ (1)`]],
     ['D','Period',[`$T = ${F(mean/10,3)}\\text{ s}$ (1)`,`uncertainty $= \\pm ${F(hr/10,3)}\\text{ s}$ (same percentage) (1)`]],
     ['E','Ten oscillations',['The reaction-time uncertainty is spread over 10 periods, so the percentage uncertainty in the period is 10 times smaller (1)']],
     ['X','Mistakes and misconceptions',['Including the anomaly in the mean.','Using the full range instead of half the range.','Thinking more repeats remove systematic errors such as a slow reaction at the start and end.']]]};
}}
