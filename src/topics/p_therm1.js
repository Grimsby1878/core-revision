{id:'p_therm1',subj:'phys',name:'Thermal Physics 1',sub:'Core practical: specific heat capacity of a metal block',gen(){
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

  const [met,c]=Pick(['aluminium',900],['copper',385],['iron',450],['brass',380]),loss=RS(0.05,0.20,0.01);let m,V,I,t,E,dT;do{m=RS(0.5,2.0,0.5);V=Pick(12,24);I=RS(2.0,4.5,0.5);t=RS(120,900,60);E=V*I*t;dT=RDv(E*(1-loss)/(m*c),1)}while(dT<8||dT>40);const cm=E/(m*dT);
  return{q:[`A student heats a ${F(m,1)} kg block of ${met} with a ${V} V electric heater. The current is ${F(I,1)} A. After ${t/60} minutes the temperature of the block has risen by ${F(dT,1)} °C.`,
   {t:'a) Calculate the energy supplied by the heater.',m:2},
   {t:`b) Calculate the specific heat capacity of ${met} from these results.`,m:2},
   {t:`c) The accepted value is ${c} J kg⁻¹ K⁻¹. Explain why the student's value is higher.`,m:2},
   {t:'d) Suggest two ways to make the result more accurate.',m:2}],
  p:[['A','Energy supplied',['$E = IVt$ (1)',`$E = ${F(I,1)}\\times ${V}\\times ${t} = ${L(E,3)}\\text{ J}$ (1)`]],
     ['B','Specific heat capacity',['$\\Delta E = mc\\Delta\\theta$, so $c = \\dfrac{\\Delta E}{m\\Delta\\theta}$ (1)',`$c = \\dfrac{${L(E,3)}}{${F(m,1)}\\times ${F(dT,1)}} = ${L(cm,3)}\\text{ J kg}^{-1}\\text{ K}^{-1}$ (1)`]],
     ['C','Why too high',['Some energy is transferred to the surroundings (and to heat the heater and thermometer) (1)','So the temperature rise is smaller than it would be, and $c = E/(m\\Delta\\theta)$ comes out too large (1)']],
     ['D','Improvements',['Any two: insulate the block (lagging); put oil in the thermometer and heater holes for good thermal contact; use a joulemeter or data logger; record the highest temperature reached after switching off; start below room temperature and finish the same amount above it (1)(1)']],
     ['X','Mistakes and misconceptions',['Using time in minutes instead of seconds.','Thinking a change of 1 °C is different from a change of 1 K. Temperature changes are the same on both scales.','Mixing up heat and temperature: the same energy gives a smaller temperature rise to a larger mass.','Saying "heat is lost" without saying how this changes the value calculated.']]]};
}}
