{id:'p_therm2',subj:'phys',name:'Thermal Physics 2',sub:'Ice to water to steam: specific and latent heats',gen(){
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

  const ci=2100,cw=4200,Lf=3.34e5,Lv=2.26e6,m=RS(0.1,0.8,0.05),T1=-RS(5,25,1),last=Pick('water','steam');
  const E1=m*ci*(-T1),E2=m*Lf,T2=last==='water'?RS(20,80,5):100,E3=m*cw*T2,E4=last==='water'?0:m*Lv,Et=E1+E2+E3+E4,Pw=Pick(500,1000,1500,2000),tm=Et/Pw;
  return{q:[`A ${F(m,2)} kg block of ice at ${F(T1,0)} °C is heated until it becomes ${last==='water'?'water at '+T2+' °C':'steam at 100 °C'}. (specific heat capacity: ice 2100 J kg⁻¹ K⁻¹, water 4200 J kg⁻¹ K⁻¹; specific latent heat: fusion 3.34 × 10⁵ J kg⁻¹, vaporisation 2.26 × 10⁶ J kg⁻¹)`,
   {t:'a) Calculate the energy needed for each stage of the process.',m:4},
   {t:'b) Calculate the total energy needed.',m:1},
   {t:`c) The energy is supplied by a ${Pw} W heater with no losses. Calculate the time taken.`,m:1},
   {t:'d) Explain, in terms of molecules, why the temperature stays constant while the ice melts.',m:2}],
  p:[['A','Each stage',[`Warm the ice to 0 °C: $mc\\Delta\\theta = ${F(m,2)}\\times 2100\\times ${-T1} = ${L(E1,3)}\\text{ J}$ (1)`,`Melt: $mL = ${F(m,2)}\\times 3.34\\times 10^{5} = ${L(E2,3)}\\text{ J}$ (1)`,`Warm the water to ${T2} °C: $${F(m,2)}\\times 4200\\times ${T2} = ${L(E3,3)}\\text{ J}$ (1)`,last==='water'?'(No boiling stage.) (1)':`Boil: $mL = ${F(m,2)}\\times 2.26\\times 10^{6} = ${L(E4,3)}\\text{ J}$ (1)`]],
     ['B','Total',[`$E = ${L(Et,3)}\\text{ J}$ (1)`]],
     ['C','Time',[`$t = \\dfrac{E}{P} = \\dfrac{${L(Et,3)}}{${Pw}} = ${L(tm,3)}\\text{ s}$ (1)`]],
     ['D','Constant temperature',['The energy supplied breaks the bonds between molecules, increasing their potential energy (1)','The mean kinetic energy of the molecules does not change, so the temperature stays the same (1)']],
     ['X','Mistakes and misconceptions',['Missing a stage (most often warming the ice up to 0 °C).','Using the specific heat capacity of water for ice.','Thinking the temperature rises while a substance melts or boils.','Using latent heat of fusion for boiling: vaporisation needs about 7 times more energy per kg.']]]};
}}
