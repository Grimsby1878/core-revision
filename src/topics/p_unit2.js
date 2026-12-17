{id:'p_unit2',subj:'phys',name:'Units and Uncertainties 2',sub:'Prefixes and conversions',gen(){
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

  const it=[[RS(400,700,10),'nm','m',1e-9],[RS(1.2,9.5,0.1),'MW','W',1e6],[RS(10,470,10),'µF','F',1e-6],[RS(2,90,1),'mA','A',1e-3],[RS(1.5,5.0,0.1),'GHz','Hz',1e9],[RS(10,900,10),'pF','F',1e-12],[RS(2,50,1),'cm²','m²',1e-4],[RS(20,500,10),'cm³','m³',1e-6],[RS(2,50,1),'kΩ','Ω',1e3]].sort(()=>Math.random()-0.5).slice(0,4),
   C=RS(100,470,10),V=RS(6,24,1),Q=C*1e-6*V,Pw=RS(2,9,0.5),tm=RS(2,10,1),E=Pw*1e-3*tm*60;
  return{q:['Convert each value to the SI unit shown, giving your answer in standard form.',
   {t:'a) '+it.map(x=>`${Sig(x[0],3)} ${x[1]} to ${x[2]}`).join('; ')+'.',m:4},
   {t:`b) A ${C} µF capacitor is charged to ${V} V. Calculate the charge stored, in C.`,m:1},
   {t:`c) A ${F(Pw,1)} mW laser is on for ${tm} minutes. Calculate the energy it transfers, in J.`,m:2},
   {t:'d) Explain why 1 cm³ is not equal to 10⁻² m³.',m:1}],
  p:[['A','Conversions',it.map(x=>`${Sig(x[0],3)} ${x[1]} = $${Sci(x[0]*x[3],3).replace(" × 10","\\times 10^{").replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+$/,s=>s.split("").map(c=>"-0123456789"["⁻⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)]).join("")+"}")}$ ${x[2]} (1)`)],
     ['B','Charge',[`$Q = CV = ${C}\\times 10^{-6}\\times ${V} = ${L(Q,3)}\\text{ C}$ (1)`]],
     ['C','Energy',[`$P = ${L(Pw*1e-3,2)}\\text{ W}$, $t = ${tm*60}\\text{ s}$ (1)`,`$E = Pt = ${Sig(E,3)}\\text{ J}$ (1)`]],
     ['D','Volume units',['1 cm = 10⁻² m, so 1 cm³ = (10⁻² m)³ = 10⁻⁶ m³: the prefix is cubed too (1)']],
     ['X','Mistakes and misconceptions',['Forgetting to square or cube the prefix for areas and volumes.','Mixing up m (milli, 10⁻³) and M (mega, 10⁶).','Mixing up p (pico, 10⁻¹²) and n (nano, 10⁻⁹).','Leaving time in minutes when using $E = Pt$.']]]};
}}
