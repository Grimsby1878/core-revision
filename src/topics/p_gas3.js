{id:'p_gas3',subj:'phys',name:'Gas Laws 3',sub:'Pressure law: heating a sealed container',gen(){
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

  const [obj,pmax]=Pick(['aerosol can',8e5],['pressure cooker',2e5],['car tyre',3.5e5],['gas cylinder',15e5]),T1=RS(10,25,1),p1=P(pmax*RS(0.5,0.75,0.05),2),T2=T1+RS(20,60,5),p2=p1*(T2+273)/(T1+273),Tm=pmax/p1*(T1+273);
  return{q:[`A sealed ${obj} contains gas at ${Sci(p1,2)} Pa at ${T1} °C. Its volume stays constant.`,
   {t:`a) Calculate the pressure if the temperature rises to ${T2} °C.`,m:2},
   {t:`b) The ${obj} is unsafe above ${Sci(pmax,2)} Pa. Calculate the temperature, in °C, at which this pressure is reached.`,m:2},
   {t:'c) A student uses °C in the calculation and gets a very different answer. Explain why kelvin must be used.',m:1},
   {t:'d) Use kinetic theory to explain why the pressure rises when the gas is heated.',m:2}],
  p:[['A','New pressure',[`$\\dfrac{p_1}{T_1} = \\dfrac{p_2}{T_2}$ with $T_1 = ${T1+273}$ K, $T_2 = ${T2+273}$ K (1)`,`$p_2 = ${L(p1,2)}\\times\\dfrac{${T2+273}}{${T1+273}} = ${L(p2,3)}\\text{ Pa}$ (1)`]],
     ['B','Unsafe temperature',[`$T = ${T1+273}\\times\\dfrac{${L(pmax,2)}}{${L(p1,2)}} = ${F(Tm,0)}\\text{ K}$ (1)`,`$= ${F(Tm-273,0)}\\text{ °C}$ (1)`]],
     ['C','Kelvin',['Pressure is proportional to absolute temperature; the Celsius scale has its zero in the wrong place (0 °C is not zero energy) (1)']],
     ['D','Kinetic theory',['Heating increases the mean kinetic energy, so the molecules move faster (1)','They hit the walls more often and with greater change in momentum, so the force on the walls (and pressure) increases (1)']],
     ['X','Mistakes and misconceptions',['Using °C in p/T = constant.','Forgetting to convert the final temperature back to °C when asked.','Thinking molecules expand or get "hotter" individually. They move faster.']]]};
}}
