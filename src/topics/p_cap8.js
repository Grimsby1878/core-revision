{id:'p_cap8',subj:'phys',name:'Capacitors 8',sub:'Core practical: finding C from current readings and uncertainties',gen(){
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

  const Rk=Pick(22,33,47,68,100),Cu=Pick(470,680,1000),tau=Rk*Cu*1e-3,V0=RI(6,12),I0=P(V0/(Rk*1e3)*1e6,3);
  const t=RDv(tau*RS(0.8,1.6,0.1),1),I=P(I0*Math.exp(-t/tau),3),RC=t/Math.log(I0/I),Cf=RC/(Rk*1e3),ut=Pick(0.2,0.3,0.5),pt=ut/t*100,pc=5+pt;
  return{q:[`In a core practical, a charged capacitor discharges through a ${Rk} kΩ resistor. A student uses a microammeter and a stopwatch. The current at t = 0 is ${I0} μA and at t = ${t} s it is ${I} μA.`,
   {t:'a) Show that the time constant is given by RC = t ÷ ln(I₀ ÷ I).',m:2},
   {t:'b) Determine the capacitance.',m:3},
   {t:`c) The resistor has a tolerance of ±5% and the student estimates the uncertainty in each time reading as ±${ut} s. Estimate the percentage uncertainty in the capacitance, ignoring uncertainty in the currents.`,m:2},
   {t:'d) Suggest one advantage of using a data logger instead of a stopwatch and microammeter.',m:1}],
  p:[['A','Show that',['$I = I_0e^{-t/RC}$, so $\\ln\\dfrac{I_0}{I} = \\dfrac{t}{RC}$ (1)','Rearranging gives $RC = \\dfrac{t}{\\ln(I_0/I)}$ (1)']],
     ['B','Capacitance',[`$RC = \\dfrac{${t}}{\\ln(${I0}/${I})} = \\dfrac{${t}}{${F(Math.log(I0/I),3)}}$ (1)`,`$RC = ${L(RC,3)}\\text{ s}$ (1)`,`$C = \\dfrac{${L(RC,3)}}{${Rk}\\times 10^{3}} = ${L(Cf,3)}\\text{ F}$ (about ${Sig(Cf*1e6,3)} μF) (1)`]],
     ['C','Percentage uncertainty',[`% uncertainty in t $= \\dfrac{${ut}}{${t}}\\times 100 = ${F(pt,1)}\\%$ (1)`,`Percentage uncertainties add: $5 + ${F(pt,1)} \\approx ${F(pc,0)}\\%$ (1)`]],
     ['D','Data logger',['Any one: it takes many readings at short, exact time intervals; no reaction-time error; readings can be taken for very short time constants; the graph is drawn automatically (1)']],
     ['X','Mistakes and misconceptions',['Writing the ratio upside down: ln(I ÷ I₀) is negative, giving a negative time constant.','Adding absolute uncertainties instead of percentage uncertainties when quantities are divided.','Thinking the microammeter reading stays the same while you read it. With a short time constant the current falls quickly, which is why reaction time matters.']]]};
}}
