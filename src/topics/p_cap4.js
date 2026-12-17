{id:'p_cap4',subj:'phys',name:'Capacitors 4',sub:'Half-life of a discharging capacitor',gen(){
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

  const Cu=Pick(100,220,330,470,680,1000),Rk=Pick(10,15,22,33,47,68),tau=Cu*Rk*1e-3,th=P(tau*Math.LN2,3),Cc=th/(Rk*1e3*Math.LN2);
  const n=RI(2,4),fr=2**n,pc=Pick(5,10,20,30),tp=Cc*Rk*1e3*Math.log(100/pc);
  return{q:[`A capacitor is discharged through a ${Rk} kΩ resistor. A student finds that the potential difference across the capacitor halves every ${th} s.`,
   {t:'a) Show that the time for the p.d. to halve is about 0.69RC.',m:2},
   {t:'b) Calculate the capacitance of the capacitor.',m:2},
   {t:`c) State how long it takes for the p.d. to fall to 1/${fr} of its starting value.`,m:1},
   {t:`d) Calculate the time taken for the p.d. to fall to ${pc}% of its starting value.`,m:2}],
  p:[['A','Show that',['$V = V_0e^{-t/RC}$ with $V = \\tfrac12V_0$ gives $\\tfrac12 = e^{-t/RC}$ (1)','$\\ln 2 = \\dfrac{t}{RC}$, so $t_{1/2} = RC\\ln 2 = 0.693RC$ (1)']],
     ['B','Capacitance',['$C = \\dfrac{t_{1/2}}{R\\ln 2}$ (1)',`$C = \\dfrac{${th}}{${Rk}\\times 10^{3}\\times 0.693} = ${L(Cc,3)}\\text{ F}$ (about ${Sig(Cc*1e6,3)} μF) (1)`]],
     ['C','Whole number of halvings',[`1/${fr} = (½)${sup(n)}, so it takes ${n} half-lives $= ${n}\\times ${th} = ${Sig(n*th,3)}\\text{ s}$ (1)`]],
     ['D','Time to fall to '+pc+'%',[`$t = RC\\ln\\dfrac{V_0}{V} = RC\\ln\\dfrac{100}{${pc}}$, with $RC = \\dfrac{${th}}{0.693} = ${L(th/Math.LN2,3)}\\text{ s}$ (1)`,`$t = ${L(th/Math.LN2,3)}\\times ${F(Math.log(100/pc),3)} = ${L(tp,3)}\\text{ s}$ (1)`]],
     ['X','Mistakes and misconceptions',['Taking the half-life to be equal to RC. The time constant is the time to fall to 37% (1/e), not 50%.','"Two half-lives means it is empty." Each half-life halves what is left, so after two it is a quarter.','Using log₁₀ instead of ln on the calculator.']]]};
}}
