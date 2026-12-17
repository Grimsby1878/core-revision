{id:'p_gas6',subj:'phys',name:'Gas Laws 6',sub:'Weather balloon: combined gas law and internal energy',gen(){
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

  const V1=RS(2.0,6.0,0.5),p1=1.01e5,T1=RS(285,295,1),p2=P(RS(0.2,0.6,0.05)*1e5,2),T2=RS(220,250,5),V2=V1*p1*T2/(p2*T1),N=p1*V1/(1.38e-23*T1),U1=1.5*p1*V1,U2=1.5*p2*V2;
  return{q:[`A weather balloon contains ${F(V1,1)} m³ of helium at ${Sci(p1,3)} Pa and ${T1} K at ground level. It rises to a height where the pressure is ${Sci(p2,2)} Pa and the temperature is ${T2} K. Treat helium as an ideal gas. (k = 1.38 × 10⁻²³ J K⁻¹)`,
   {t:'a) Calculate the volume of the balloon at this height.',m:2},
   {t:'b) Calculate the number of helium atoms in the balloon.',m:2},
   {t:'c) Calculate the total internal energy of the helium at ground level.',m:2},
   {t:'d) State and explain whether the internal energy is larger or smaller at the greater height.',m:1}],
  p:[['A','Volume',['$\\dfrac{p_1V_1}{T_1} = \\dfrac{p_2V_2}{T_2}$ (1)',`$V_2 = ${F(V1,1)}\\times\\dfrac{${L(p1,3)}}{${L(p2,2)}}\\times\\dfrac{${T2}}{${T1}} = ${L(V2,3)}\\text{ m}^3$ (1)`]],
     ['B','Number of atoms',['$N = \\dfrac{pV}{kT}$ (1)',`$N = \\dfrac{${L(p1,3)}\\times ${F(V1,1)}}{1.38\\times 10^{-23}\\times ${T1}} = ${L(N,3)}$ (1)`]],
     ['C','Internal energy',['For an ideal monatomic gas the internal energy is all kinetic: $U = N\\times\\tfrac32kT$ (1)',`$U = ${L(N,3)}\\times 1.5\\times 1.38\\times 10^{-23}\\times ${T1} = ${L(U1,3)}\\text{ J}$ (1)`]],
     ['D','At height',[`Smaller ($${L(U2,3)}$ J): U depends only on N and T, and T has fallen (1)`]],
     ['X','Mistakes and misconceptions',['Thinking a bigger balloon means more internal energy. For an ideal gas U depends only on temperature and the number of particles.','Using °C instead of kelvin.','Forgetting that an ideal gas has no potential energy between particles.']]]};
}}
