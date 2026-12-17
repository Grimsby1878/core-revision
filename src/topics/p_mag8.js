{id:'p_mag8',subj:'phys',name:'Magnetic Fields 8',sub:'Alternating current: oscilloscope trace, r.m.s. and power',gen(){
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

  const yg=Pick(1,2,5,10),pd=RI(2,4),V0=yg*pd,tb=Pick(1,2,5,10),cd=Pick(2,4,5,8),T=tb*cd*1e-3,f=1/T,R=Pick(10,22,47,100,220),Vr=V0/Math.SQRT2,Ir=Vr/R,Pm=Vr*Ir;
  return{q:[`An oscilloscope is connected across a resistor of ${R} Ω in an a.c. circuit. The y-gain is ${yg} V/div and the time-base is ${tb} ms/div. The sine-wave trace has a peak-to-peak height of ${2*pd} divisions, and one complete cycle covers ${cd} divisions.`,
   {t:'a) Determine the peak p.d. and the frequency of the supply.',m:3},
   {t:'b) Calculate the r.m.s. p.d. across the resistor.',m:1},
   {t:'c) Calculate the r.m.s. current and the mean power in the resistor.',m:3},
   {t:'d) Explain what is meant by the r.m.s. value of an alternating p.d.',m:1}],
  p:[['A','Peak p.d. and frequency',[`Peak height = ${pd} div, so $V_0 = ${pd}\\times ${yg} = ${V0}\\text{ V}$ (1)`,`$T = ${cd}\\times ${tb}\\text{ ms} = ${L(T,3)}\\text{ s}$ (1)`,`$f = \\dfrac1T = ${L(f,3)}\\text{ Hz}$ (1)`]],
     ['B','r.m.s. p.d.',[`$V_{rms} = \\dfrac{V_0}{\\sqrt2} = \\dfrac{${V0}}{\\sqrt2} = ${L(Vr,3)}\\text{ V}$ (1)`]],
     ['C','Current and power',[`$I_{rms} = \\dfrac{V_{rms}}{R} = \\dfrac{${L(Vr,3)}}{${R}} = ${L(Ir,3)}\\text{ A}$ (1)`,'$P = I_{rms}V_{rms}$ (1)',`$P = ${L(Ir,3)}\\times ${L(Vr,3)} = ${L(Pm,3)}\\text{ W}$ (1)`]],
     ['D','Meaning of r.m.s.',['The value of steady (d.c.) p.d. that would transfer energy in a resistor at the same average rate (1)']],
     ['X','Mistakes and misconceptions',['Using the peak-to-peak height as the peak value. The peak is half the peak-to-peak height.','Using peak values in P = IV to get the mean power. Use r.m.s. values (peak values give twice the mean power).','Reading the time for half a cycle as the period.','Thinking r.m.s. is the average value. The average of a sine wave over a cycle is zero.']]]};
}}
