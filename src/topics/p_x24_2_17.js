{id:'p_x24_2_17',subj:'phys',name:'Fluids (Edexcel 2024 P2 Q17)',sub:'Based on Edexcel June 2024 Paper 2 Q17',gen(){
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

  const V=RS(2400,3200,100),T1=RS(15,22,1),T2=RS(100,130,5),r1=1.2,r2=r1*(T1+273)/(T2+273),mb=RS(300,450,10),mp=RS(200,400,20),U=RS(30000,36000,500),ma=r2*V,Wt=(ma+mb+mp)*g,can=U>Wt;
  return{q:['A hot air balloon is filled with air that is heated so that it expands to fill the envelope. The envelope is open at the bottom, so the air pressure inside equals the pressure outside. The balloon takes off when the upthrust is more than the total weight of the balloon, the hot air inside and the passengers.',
   TB(['Quantity','Value'],[['volume of hot air in envelope',`${V} m³`],['temperature of hot air',`${T2} °C`],['density of air at '+T1+' °C','1.2 kg m⁻³'],['mass of balloon',`${mb} kg`],['mass of passengers',`${mp} kg`],['upthrust when full',`${U} N`]]),
   {t:'a) Deduce whether the balloon can take off.',m:6},
   {t:'b) Explain why the upthrust on the balloon is equal to the weight of the air it displaces.',m:2}],
  p:[['A','Take off?',['At constant pressure $\\rho \\propto \\dfrac{1}{T}$ (from $pV = NkT$) (1)',`$\\rho = 1.2\\times\\dfrac{${T1+273}}{${T2+273}} = ${Sig(r2,3)}$ kg m⁻³ (1)`,`Mass of hot air $= ${Sig(r2,3)}\\times ${V} = ${Sig(ma,3)}$ kg (1)`,`Total mass $= ${Sig(ma+mb+mp,3)}$ kg (1)`,`Weight $= ${Sig(Wt,3)}$ N (1)`,can?`${U} N > ${Sig(Wt,3)} N, so the balloon can take off (1)`:`${U} N < ${Sig(Wt,3)} N, so the balloon cannot take off (1)`]],
     ['B','Upthrust',['The pressure in a fluid increases with depth, so there is a greater upward force on the bottom than downward force on the top (1)','This difference equals the weight of fluid that would fill the same volume (Archimedes\' principle) (1)']],
     ['X','Mistakes and misconceptions',['Using temperatures in °C in the density ratio: use kelvin.','Leaving out the weight of the hot air itself.','Comparing a mass with a force: multiply masses by $g$.']]]};
}}
