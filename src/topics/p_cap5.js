{id:'p_cap5',subj:'phys',name:'Capacitors 5',sub:'Using a graph of ln V against t to find C',gen(){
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

  let Rk,Cu,tau,V0,st;do{Rk=Pick(10,22,33,47);Cu=Pick(470,1000,2200);tau=Rk*Cu*1e-3;V0=RI(8,12);st=Math.max(1,P(tau*2/5,1))}while(V0*Math.exp(-5*st/tau)<1.2);
  const ts=[0,1,2,3,4,5].map(i=>i*st),Vs=ts.map(t=>RDv(V0*Math.exp(-t/tau),2)),ln=Vs.map(v=>Math.log(v).toFixed(3));
  const miss=[2,4],rows=ts.map((t,i)=>[String(t),Vs[i].toFixed(2),miss.includes(i)?'?':ln[i]]);
  const gr=(+ln[5]-+ln[0])/ts[5],RC=-1/gr,Cf=RC/(Rk*1e3);
  return{q:[`A student discharges a capacitor through a ${Rk} kΩ resistor and records the p.d. V across the capacitor at regular times t.`,TB(['t / s','V / V','ln (V / V)'],rows),
   {t:'a) Explain why a graph of ln V against t should be a straight line.',m:2},
   {t:'b) Calculate the two missing values of ln (V / V).',m:2},
   {t:'c) Use the first and last rows of the table to find the gradient of the graph, and hence determine the capacitance.',m:4},
   {t:'d) Explain why drawing a line of best fit through all the points gives a more reliable value than using two rows.',m:1}],
  p:[['A','Straight line',['$V = V_0e^{-t/RC}$, so $\\ln V = \\ln V_0 - \\dfrac{t}{RC}$ (1)','This matches $y = mx + c$ with gradient $-\\dfrac{1}{RC}$ and intercept $\\ln V_0$, which are constants (1)']],
     ['B','Missing values',[`$\\ln ${Vs[2].toFixed(2)} = ${ln[2]}$ (1)`,`$\\ln ${Vs[4].toFixed(2)} = ${ln[4]}$ (1)`]],
     ['C','Gradient and C',[`gradient $= \\dfrac{${ln[5]} - ${ln[0]}}{${ts[5]} - 0} = ${L(gr,3)}\\text{ s}^{-1}$ (1)`,`gradient $= -\\dfrac{1}{RC}$ (1)`,`$RC = ${L(RC,3)}\\text{ s}$ (1)`,`$C = \\dfrac{${L(RC,3)}}{${Rk}\\times 10^{3}} = ${L(Cf,3)}\\text{ F}$ (about ${Sig(Cf*1e6,2)} μF) (1)`]],
     ['D','Best-fit line',['It uses all the readings, so the effect of random error in any single reading is reduced (and anomalous points can be spotted) (1)']],
     ['X','Mistakes and misconceptions',['Using log₁₀ instead of ln: the gradient is then −1/(2.303RC).','Forgetting the minus sign: the gradient is negative but RC is positive.','Using a gradient triangle that is too small, or reading points from the table that are not on the line.','Thinking the line passes through the origin. The intercept is ln V₀, not 0.']]]};
}}
