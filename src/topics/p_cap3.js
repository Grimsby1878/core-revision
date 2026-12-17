{id:'p_cap3',subj:'phys',name:'Capacitors 3',sub:'Discharge: time constant, current, charge and energy left',gen(){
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

  const Cu=Pick(220,470,1000,2200,4700),Rk=Pick(10,22,33,47,68,100),V0=RI(6,12);
  const tau=Cu*1e-6*Rk*1e3,t=P(tau*RS(0.4,2.5,0.1),2),I0=V0/(Rk*1e3),Q0=Cu*1e-6*V0,x=Math.exp(-t/tau),Q=Q0*x,f=x*x;
  return{q:[`A ${Cu} μF capacitor is charged to ${V0} V. At time t = 0 it starts to discharge through a ${Rk} kΩ resistor.`,
   {t:'a) Calculate the time constant of the circuit.',m:2},
   {t:'b) Calculate the initial discharge current.',m:2},
   {t:`c) Calculate the charge remaining on the capacitor at t = ${Sig(t,2)} s.`,m:3},
   {t:`d) Calculate the percentage of the initial stored energy that remains at t = ${Sig(t,2)} s.`,m:2}],
  p:[['A','Time constant',['$\\tau = RC$ (1)',`$\\tau = ${Rk}\\times 10^{3}\\times ${Cu}\\times 10^{-6} = ${L(tau,3)}\\text{ s}$ (1)`]],
     ['B','Initial current',['At t = 0 the full p.d. is across the resistor: $I_0 = \\dfrac{V_0}{R}$ (1)',`$I_0 = \\dfrac{${V0}}{${Rk}\\times 10^{3}} = ${L(I0,3)}\\text{ A}$ (1)`]],
     ['C','Charge remaining',[`$Q_0 = CV_0 = ${Cu}\\times 10^{-6}\\times ${V0} = ${L(Q0,3)}\\text{ C}$ (1)`,`$Q = Q_0e^{-t/RC} = ${L(Q0,3)}\\times e^{-${Sig(t,2)}/${L(tau,3)}}$ (1)`,`$Q = ${L(Q,3)}\\text{ C}$ (1)`]],
     ['D','Energy remaining',['$W = \\dfrac{Q^2}{2C}$, so $\\dfrac{W}{W_0} = \\left(\\dfrac{Q}{Q_0}\\right)^2$ (1)',`$\\dfrac{W}{W_0} = ${F(x,3)}^2 = ${F(f,3)}$, so ${Sig(f*100,3)}% of the energy remains (1)`]],
     ['X','Mistakes and misconceptions',['Powers of ten: kΩ is × 10³ and μF is × 10⁻⁶, so RC in seconds is (kΩ value × μF value) ÷ 1000.','Writing $e^{-RC/t}$ instead of $e^{-t/RC}$.','Assuming energy falls by the same fraction as charge. Energy depends on Q², so it falls faster.','"The capacitor is empty after one time constant." After one time constant 37% of the charge is still there.']]]};
}}
