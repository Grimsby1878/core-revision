{id:'p_elec5',subj:'phys',name:'Circuits 5',sub:'Series and parallel: currents and p.d.s in a network',gen(){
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

  const E=Pick(6,9,12,24),R1=Pick(2,4,5,10,12,15,20),R2=Pick(10,20,30,40,60),R3=Pick(10,20,30,40,60),Rp=R2*R3/(R2+R3),Rt=R1+Rp,I=E/Rt,V1=I*R1,Vp=I*Rp,I2=Vp/R2,I3=Vp/R3;
  return{q:[`A ${E} V battery of negligible internal resistance is connected to a ${R1} Ω resistor in series with a parallel pair of resistors, ${R2} Ω and ${R3} Ω.`,
   {t:'a) Calculate the total resistance of the circuit.',m:2},
   {t:'b) Calculate the current from the battery.',m:1},
   {t:`c) Calculate the p.d. across the ${R1} Ω resistor and across the parallel pair.`,m:2},
   {t:'d) Calculate the current in each resistor of the parallel pair.',m:2},
   {t:`e) The ${R3} Ω resistor is removed. State and explain what happens to the p.d. across the ${R1} Ω resistor.`,m:2}],
  p:[['A','Total resistance',[`Parallel: $\\dfrac{1}{R} = \\dfrac{1}{${R2}} + \\dfrac{1}{${R3}}$, so $R = ${L(Rp,3)}\\ \\Omega$ (1)`,`$R_{total} = ${R1} + ${L(Rp,3)} = ${L(Rt,3)}\\ \\Omega$ (1)`]],
     ['B','Current',[`$I = \\dfrac{${E}}{${L(Rt,3)}} = ${L(I,3)}\\text{ A}$ (1)`]],
     ['C','p.d.s',[`$V_1 = ${L(I,3)}\\times ${R1} = ${L(V1,3)}\\text{ V}$ (1)`,`$V_{parallel} = ${E} - ${L(V1,3)} = ${L(Vp,3)}\\text{ V}$ (1)`]],
     ['D','Branch currents',[`$I_{${R2}} = \\dfrac{${L(Vp,3)}}{${R2}} = ${L(I2,3)}\\text{ A}$ (1)`,`$I_{${R3}} = \\dfrac{${L(Vp,3)}}{${R3}} = ${L(I3,3)}\\text{ A}$ (they add to ${Sig(I,3)} A) (1)`]],
     ['E','Removing a resistor',['The total resistance increases, so the current from the battery decreases (1)',`So the p.d. across the ${R1} Ω resistor decreases (and the p.d. across the ${R2} Ω resistor increases) (1)`]],
     ['X','Mistakes and misconceptions',['Adding parallel resistances directly. The combined resistance is less than the smallest one.','Thinking the current is the same in both parallel branches. It splits in inverse proportion to the resistances.','Thinking the p.d. across each component equals the battery e.m.f. in a series circuit.']]]};
}}
