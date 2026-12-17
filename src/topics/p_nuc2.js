{id:'p_nuc2',subj:'phys',name:'Nuclear Energy 2',sub:'Fission of uranium-235: energy released and fuel use',gen(){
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

  const [r,P1,A1,b1,P2,A2,b2,n]=Pick(['Ba-141 + Kr-92 + 3n','Ba',141,8.326,'Kr',92,8.513,3],['Xe-140 + Sr-94 + 2n','Xe',140,8.291,'Sr',94,8.594,2]),bu=7.591,Q=A1*b1+A2*b2-235*bu,QJ=Q*1.6e-13,N1=1/0.235*6.02e23,E1=N1*QJ,Pw=Pick(500,800,1000,1200)*1e6,ef=Pick(30,33,35,38),mday=Pw/(ef/100)*86400/E1;
  return{q:[`One possible fission of uranium-235 is: U-235 + n → ${r}. Binding energies per nucleon: U-235 7.591 MeV, ${P1}-${A1} ${b1} MeV, ${P2}-${A2} ${b2} MeV.`,
   {t:'a) Calculate the energy released in one fission, in MeV and in joules.',m:3},
   {t:'b) Calculate the energy released by the fission of 1.0 kg of uranium-235.',m:2},
   {t:`c) A ${Pw/1e6} MW power station has an efficiency of ${ef}%. Calculate the mass of uranium-235 used per day.`,m:2},
   {t:'d) Explain how the neutrons released can lead to a chain reaction.',m:1}],
  p:[['A','Energy per fission',[`Binding energy after $= ${A1}\\times ${b1} + ${A2}\\times ${b2} = ${F(A1*b1+A2*b2,1)}\\text{ MeV}$; before $= 235\\times 7.591 = ${F(235*bu,1)}\\text{ MeV}$ (1)`,`Energy released $= ${F(Q,1)}\\text{ MeV}$ (1)`,`$= ${L(QJ,3)}\\text{ J}$ (1)`]],
     ['B','Per kg',[`Nuclei in 1 kg $= \\dfrac{1000}{235}\\times 6.02\\times 10^{23} = ${L(N1,3)}$ (1)`,`$E = ${L(N1,3)}\\times ${L(QJ,3)} = ${L(E1,3)}\\text{ J}$ (1)`]],
     ['C','Fuel per day',[`Input power $= \\dfrac{${Pw/1e6}}{${ef/100}} = ${F(Pw/1e6/(ef/100),0)}\\text{ MW}$; energy per day $= ${L(Pw/(ef/100)*86400,3)}\\text{ J}$ (1)`,`Mass $= \\dfrac{${L(Pw/(ef/100)*86400,3)}}{${L(E1,3)}} = ${F(mday,2)}\\text{ kg}$ (1)`]],
     ['D','Chain reaction',['Each fission releases 2 or 3 neutrons, which can be absorbed by other U-235 nuclei and cause further fissions (1)']],
     ['X','Mistakes and misconceptions',['Forgetting that the free neutrons have zero binding energy.','Thinking the products have less binding energy. They have more, which is why energy is released.','Using the output power instead of the input power when finding the fuel used.']]]};
}}
