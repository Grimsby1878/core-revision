{id:'p_emf3',subj:'phys',name:'EMF and Internal Resistance 3',sub:'Car battery: why lights dim when the starter motor runs',gen(){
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

  const E=12.0+Pick(0,0.2,0.4,0.6),r=RS(0.010,0.050,0.005),Il=RS(5,15,1),Is=RS(100,250,10),V1=E-Il*r,V2=E-(Il+Is)*r,Rl=V1/Il,Pl1=V1*V1/Rl,Pl2=V2*V2/Rl;
  return{q:[`A car battery has an e.m.f. of ${F(E,1)} V and an internal resistance of ${F(r,3)} Ω. The headlights draw ${Il} A. When the engine is started, the starter motor draws an extra ${Is} A.`,
   {t:'a) Calculate the terminal p.d. with only the headlights on.',m:1},
   {t:'b) Calculate the terminal p.d. while the starter motor is running.',m:2},
   {t:'c) Calculate the power of the headlights in each case (assume constant resistance), and explain why they dim.',m:3},
   {t:'d) Explain why a car battery must have a very low internal resistance.',m:1}],
  p:[['A','Lights only',[`$V = ${F(E,1)} - ${Il}\\times ${F(r,3)} = ${L(V1,3)}\\text{ V}$ (1)`]],
     ['B','With starter',[`Total current $= ${Il+Is}$ A (1)`,`$V = ${F(E,1)} - ${Il+Is}\\times ${F(r,3)} = ${L(V2,3)}\\text{ V}$ (1)`]],
     ['C','Headlight power',[`$R = \\dfrac{${L(V1,3)}}{${Il}} = ${L(Rl,3)}\\ \\Omega$; $P = ${L(Pl1,3)}$ W (1)`,`With starter: $P = \\dfrac{${L(V2,3)}^2}{${L(Rl,3)}} = ${L(Pl2,3)}$ W (1)`,'The large current gives large lost volts, so the terminal p.d. across the lights falls (1)']],
     ['D','Low r',['So that it can supply a very large current to the starter motor without a large loss of p.d. (and without overheating) (1)']],
     ['X','Mistakes and misconceptions',['Using only the starter current when finding lost volts. The headlight current flows through the battery too.','Thinking the e.m.f. falls when the starter runs. The e.m.f. is the same; the lost volts increase.']]]};
}}
