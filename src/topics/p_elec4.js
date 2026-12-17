{id:'p_elec4',subj:'phys',name:'Circuits 4',sub:'Power, energy and cost of an appliance',gen(){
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

  const [ap,Pw]=Pick(['kettle',Pick(2000,2200,2500,2800)],['toaster',Pick(800,1000,1200)],['hair dryer',Pick(1200,1600,2000)],['heater',Pick(1000,1500,2000)]),V=230,I=Pw/V,R=V*V/Pw,t=RS(2,20,1),fz=[3,5,13].find(f=>f>I),pr=Pick(24,28,30,34);
  return{q:[`A ${ap} is rated at ${Pw} W, 230 V. It is used for ${t} minutes each day.`,
   {t:'a) Calculate the current in the appliance.',m:1},
   {t:'b) Calculate the resistance of its heating element.',m:2},
   {t:`c) Calculate the energy transferred each day in joules and in kW h, and the cost per year at ${pr}p per kW h.`,m:3},
   {t:'d) Fuses of 3 A, 5 A and 13 A are available. State which should be used.',m:1},
   {t:'e) The supply falls to 220 V. Calculate the new power, assuming the resistance is constant.',m:1}],
  p:[['A','Current',[`$I = \\dfrac{P}{V} = \\dfrac{${Pw}}{230} = ${L(I,3)}\\text{ A}$ (1)`]],
     ['B','Resistance',['$R = \\dfrac{V}{I}$ or $\\dfrac{V^2}{P}$ (1)',`$R = \\dfrac{230^2}{${Pw}} = ${L(R,3)}\\ \\Omega$ (1)`]],
     ['C','Energy and cost',[`$E = Pt = ${Pw}\\times ${t*60} = ${L(Pw*t*60,3)}\\text{ J}$ (1)`,`$= ${Pw/1000}\\text{ kW}\\times\\dfrac{${t}}{60}\\text{ h} = ${F(Pw/1000*t/60,3)}\\text{ kW h}$ (1)`,`Cost per year $= ${F(Pw/1000*t/60,3)}\\times 365\\times ${pr} = ${F(Pw/1000*t/60*365*pr/100,2)}$ pounds (1)`]],
     ['D','Fuse',[`${fz} A: the smallest rating above the normal current of ${Sig(I,3)} A (1)`]],
     ['E','New power',[`$P = \\dfrac{220^2}{${L(R,3)}} = ${L(220*220/R,3)}\\text{ W}$ (1)`]],
     ['X','Mistakes and misconceptions',['Using minutes instead of seconds (or hours for kW h).','Thinking the kW h is a unit of power. It is a unit of energy.','Choosing a fuse just below the working current. It would blow in normal use.','Assuming power is the same at a lower voltage. For a fixed resistance, power ∝ V².']]]};
}}
