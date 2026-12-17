{id:'p_therm6',subj:'phys',name:'Thermal Physics 6',sub:'Electric shower: continuous-flow heating',gen(){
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

  const Pw=Pick(7.5,8.5,9.5,10.5)*1e3,T1=RS(8,14,1),fl=RS(3,8,0.5),mps=fl/60,dT=Pw/(mps*4200),T2=T1+dT,eff=RS(80,95,5),t=RS(5,12,1);
  return{q:[`An electric shower has a power of ${Pw/1000} kW. Cold water enters at ${T1} °C and flows at ${F(fl,1)} kg per minute. (specific heat capacity of water = 4200 J kg⁻¹ K⁻¹)`,
   {t:'a) Calculate the mass of water flowing through the heater each second.',m:1},
   {t:'b) Calculate the temperature of the water leaving the shower, assuming all the energy heats the water.',m:3},
   {t:`c) In fact only ${eff}% of the energy heats the water. Calculate the actual outlet temperature.`,m:1},
   {t:`d) Calculate the energy supplied in a ${t} minute shower, and the cost at 28p per kW h.`,m:2}],
  p:[['A','Mass per second',[`$\\dfrac{${F(fl,1)}}{60} = ${L(mps,3)}\\text{ kg s}^{-1}$ (1)`]],
     ['B','Outlet temperature',['$P = \\dfrac{m}{t}c\\Delta\\theta$ (1)',`$\\Delta\\theta = \\dfrac{${Pw}}{${L(mps,3)}\\times 4200} = ${F(dT,1)}\\text{ K}$ (1)`,`$\\theta = ${T1} + ${F(dT,1)} = ${F(T2,1)}\\text{ °C}$ (1)`]],
     ['C','Actual temperature',[`$\\Delta\\theta = ${eff/100}\\times ${F(dT,1)} = ${F(dT*eff/100,1)}$ K, so $\\theta = ${F(T1+dT*eff/100,1)}\\text{ °C}$ (1)`]],
     ['D','Energy and cost',[`$E = Pt = ${Pw}\\times ${t*60} = ${L(Pw*t*60,3)}\\text{ J}$ (1)`,`$= ${Pw/1000}\\times\\dfrac{${t}}{60} = ${F(Pw/1000*t/60,3)}$ kW h, costing ${F(Pw/1000*t/60*28,1)}p (1)`]],
     ['X','Mistakes and misconceptions',['Using kg per minute as if it were kg per second.','Giving the temperature rise as the outlet temperature (forgetting to add the inlet temperature).','Using kW instead of W in E = Pt when the answer is wanted in joules.']]]};
}}
