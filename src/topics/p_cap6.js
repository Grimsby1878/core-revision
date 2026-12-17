{id:'p_cap6',subj:'phys',name:'Capacitors 6',sub:'Charging through a resistor',gen(){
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

  const E=RI(6,12),Rk=Pick(4.7,10,22,33,47),Cu=Pick(100,220,470,1000),tau=Rk*Cu*1e-3;
  const t=P(tau*RS(0.3,1.8,0.1),2),Vc=E*(1-Math.exp(-t/tau)),k=Pick(50,60,75,80,90,95),tk=-tau*Math.log(1-k/100),VR=E*(1-k/100),I=VR/(Rk*1e3),I0=E/(Rk*1e3);
  return{q:[`An uncharged ${Cu} μF capacitor is connected in series with a ${Rk} kΩ resistor, a switch and a battery of e.m.f. ${E} V and negligible internal resistance. The switch is closed at t = 0.`,
   {t:'a) Calculate the current in the circuit just after the switch is closed.',m:2},
   {t:`b) Calculate the p.d. across the capacitor at t = ${Sig(t,2)} s.`,m:2},
   {t:`c) Calculate the time taken for the p.d. across the capacitor to reach ${k}% of the battery e.m.f.`,m:3},
   {t:'d) Calculate the current in the circuit at this time.',m:2}],
  p:[['A','Initial current',['The capacitor is uncharged, so the p.d. across it is 0 and the whole e.m.f. is across the resistor (1)',`$I_0 = \\dfrac{${E}}{${Rk}\\times 10^{3}} = ${L(I0,3)}\\text{ A}$ (1)`]],
     ['B','p.d. across C',['$V_C = \\varepsilon\\left(1 - e^{-t/RC}\\right)$ (1)',`$RC = ${L(tau,3)}\\text{ s}$, so $V_C = ${E}\\left(1 - e^{-${Sig(t,2)}/${L(tau,3)}}\\right) = ${L(Vc,3)}\\text{ V}$ (1)`]],
     ['C','Time to reach '+k+'%',[`$${k/100} = 1 - e^{-t/RC}$, so $e^{-t/RC} = ${RDv(1-k/100,2)}$ (1)`,`$t = -RC\\ln ${RDv(1-k/100,2)}$ (1)`,`$t = ${L(tau,3)}\\times ${F(-Math.log(1-k/100),3)} = ${L(tk,3)}\\text{ s}$ (1)`]],
     ['D','Current then',[`p.d. across the resistor $= ${E} - ${L(E*k/100,3)} = ${L(VR,3)}\\text{ V}$ (1)`,`$I = \\dfrac{${L(VR,3)}}{${Rk}\\times 10^{3}} = ${L(I,3)}\\text{ A}$ (1)`]],
     ['X','Mistakes and misconceptions',['Using the discharge equation $V = V_0e^{-t/RC}$ for the capacitor p.d. while it is charging.','Thinking the current is constant while charging. It falls exponentially as the capacitor p.d. rises.','Thinking the capacitor p.d. equals the e.m.f. straight away. At t = 0 it is zero.','Forgetting that, at every moment, V across C plus V across R equals the e.m.f.']]]};
}}
