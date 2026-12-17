{id:'p_gas1',subj:'phys',name:'Gas Laws 1',sub:'pV = nRT: moles, molecules and mass in a cylinder',gen(){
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

  const [gas,Mm]=Pick(['helium',4.0],['oxygen',32],['nitrogen',28],['carbon dioxide',44],['argon',40]),V=RS(5,50,5)*1e-3,p=RS(2,20,1)*1e5,T=RS(280,310,1),n=p*V/(8.31*T),N=n*6.02e23,mg=n*Mm/1000;
  return{q:[`A cylinder of volume ${Sig(V*1000,3)} litres (${Sci(V,2)} m³) contains ${gas} at a pressure of ${Sci(p,2)} Pa and a temperature of ${T} K. The molar mass of ${gas} is ${Mm} g mol⁻¹. (R = 8.31 J mol⁻¹ K⁻¹, N_A = 6.02 × 10²³ mol⁻¹)`,
   {t:'a) Calculate the number of moles of gas.',m:2},
   {t:'b) Calculate the number of molecules.',m:1},
   {t:'c) Calculate the mass of gas in the cylinder.',m:1},
   {t:`d) Some gas is released and the pressure falls to ${Sci(p/2,2)} Pa at the same temperature. State what fraction of the gas was released.`,m:1}],
  p:[['A','Moles',['$n = \\dfrac{pV}{RT}$ (1)',`$n = \\dfrac{${L(p,2)}\\times ${L(V,2)}}{8.31\\times ${T}} = ${L(n,3)}\\text{ mol}$ (1)`]],
     ['B','Molecules',[`$N = nN_A = ${L(n,3)}\\times 6.02\\times 10^{23} = ${L(N,3)}$ (1)`]],
     ['C','Mass',[`$m = ${L(n,3)}\\times ${Mm}\\times 10^{-3} = ${L(mg,3)}\\text{ kg}$ (1)`]],
     ['D','Fraction released',['At constant V and T, n ∝ p, so half the gas was released (1)']],
     ['X','Mistakes and misconceptions',['Using litres or cm³ instead of m³ (1 litre = 10⁻³ m³).','Using °C instead of kelvin.','Using molar mass in g instead of kg when finding the mass in kg.','Mixing up pV = nRT (moles) and pV = NkT (molecules).']]]};
}}
