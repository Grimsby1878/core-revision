{id:'p_therm3',subj:'phys',name:'Thermal Physics 3',sub:'Mixing: hot drink, cold milk or an ice cube',gen(){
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

  const ice=Math.random()<0.5,m1=RS(0.20,0.35,0.01),T1=RS(70,90,1),m2=ice?RS(0.01,0.04,0.005):RS(0.02,0.06,0.005),T2=ice?0:RS(4,8,1),cw=4200,Lf=3.34e5;
  const Tf=ice?(m1*cw*T1-m2*Lf)/((m1+m2)*cw):(m1*T1+m2*T2)/(m1+m2);
  return{q:[`${ice?`An ice cube of mass ${F(m2,3)} kg at 0 °C is dropped into`:`${F(m2,3)} kg of milk at ${T2} °C is poured into`} ${F(m1,2)} kg of tea at ${T1} °C. Treat the tea${ice?'':' and milk'} as water (c = 4200 J kg⁻¹ K⁻¹${ice?', specific latent heat of fusion of ice 3.34 × 10⁵ J kg⁻¹':''}). Assume no energy is transferred to the cup or the surroundings.`,
   {t:'a) Write an energy equation for the mixing.',m:2},
   {t:'b) Calculate the final temperature.',m:3},
   {t:'c) State and explain whether the real final temperature would be higher or lower.',m:1}],
  p:[['A','Energy equation',['Energy lost by the hot tea = energy gained by the cold '+(ice?'ice (to melt, then to warm up)':'milk')+' (1)',ice?`$${F(m1,2)}\\times 4200\\times(${T1} - \\theta) = ${F(m2,3)}\\times 3.34\\times 10^{5} + ${F(m2,3)}\\times 4200\\times\\theta$ (1)`:`$${F(m1,2)}\\times 4200\\times(${T1} - \\theta) = ${F(m2,3)}\\times 4200\\times(\\theta - ${T2})$ (1)`]],
     ['B','Final temperature',[ice?`$${L(m1*cw*T1,3)} - ${L(m1*cw,3)}\\theta = ${L(m2*Lf,3)} + ${L(m2*cw,3)}\\theta$ (1)`:'c cancels: $'+F(m1,2)+'('+T1+' - \\theta) = '+F(m2,3)+'(\\theta - '+T2+')$ (1)',`$\\theta = ${ice?`\\dfrac{${L(m1*cw*T1-m2*Lf,3)}}{${L((m1+m2)*cw,3)}}`:`\\dfrac{${F(m1,2)}\\times ${T1} + ${F(m2,3)}\\times ${T2}}{${F(m1+m2,3)}}`}$ (1)`,`$\\theta = ${F(Tf,1)}\\text{ °C}$ (1)`]],
     ['C','Real value',['Lower: the tea also loses energy to the cup and the surroundings (1)']],
     ['X','Mistakes and misconceptions',[ice?'Forgetting the energy needed to melt the ice before the meltwater can warm up.':'Averaging the two temperatures without weighting by mass.','Getting the temperature differences the wrong way round, giving a negative energy.','Thinking "cold" is transferred from the cold liquid. Energy flows from hot to cold.']]]};
}}
