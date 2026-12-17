{id:'p_cap7',subj:'phys',name:'Capacitors 7',sub:'Where does the energy go when a capacitor charges?',gen(){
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

  const E=Pick(6,9,12,15,20,24),Cu=Pick(470,1000,2200,4700),Rk=Pick(1,2.2,4.7,10),C=Cu*1e-6,Q=C*E,Wb=Q*E,Ws=Wb/2,I0=E/(Rk*1e3),R2=Pick(2,3,4,5);
  return{q:[`An uncharged ${Cu} μF capacitor is charged through a ${Rk} kΩ resistor from a ${E} V supply of negligible internal resistance, until the current is zero.`,
   {t:'a) Calculate the final charge on the capacitor.',m:1},
   {t:'b) Calculate the energy transferred from the supply.',m:1},
   {t:'c) Calculate the energy stored in the capacitor.',m:1},
   {t:`d) A student says that using a resistor ${R2} times larger would waste ${R2} times as much energy. Explain whether the student is correct.`,m:2},
   {t:'e) The charge on the capacitor is plotted against time. Calculate the gradient of this graph at t = 0.',m:2}],
  p:[['A','Charge',[`$Q = CV = ${Cu}\\times 10^{-6}\\times ${E} = ${L(Q,3)}\\text{ C}$ (1)`]],
     ['B','Energy from supply',[`$W = QV = ${L(Q,3)}\\times ${E} = ${L(Wb,3)}\\text{ J}$ (1)`]],
     ['C','Energy stored',[`$W = \\tfrac12 QV = ${L(Ws,3)}\\text{ J}$ (1)`]],
     ['D','Larger resistor',[`The energy transferred in the resistor is $${L(Wb,3)} - ${L(Ws,3)} = ${L(Ws,3)}$ J, half the energy from the supply, whatever the resistance (1)`,'The student is wrong: a larger resistor only makes the capacitor charge more slowly (larger RC), and the same charge still flows through the same e.m.f. (1)']],
     ['E','Gradient at t = 0',['The gradient of a Q–t graph is the current, $I = \\dfrac{\\Delta Q}{\\Delta t}$ (1)',`$I_0 = \\dfrac{${E}}{${Rk}\\times 10^{3}} = ${L(I0,3)}\\text{ A}$, so the gradient is ${Sci(I0,3)} C s⁻¹ (1)`]],
     ['X','Mistakes and misconceptions',['Assuming all of the energy from the supply ends up in the capacitor. Exactly half is transferred as heat in the resistance.','Thinking a larger resistance wastes more energy. It changes the time taken, not the energy.','Forgetting that the gradient of a charge–time graph is current.']]]};
}}
