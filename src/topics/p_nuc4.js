{id:'p_nuc4',subj:'phys',name:'Nuclear Energy 4',sub:'E = mc²: how much mass a star converts each second',gen(){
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

  const k=Pick(1,1,2,5,0.5,10),Lum=P(3.83e26*k,3),c=3.00e8,dm=Lum/(c*c),Q=26.7*1.6e-13,n=Lum/Q,Msun=P(1.99e30*Math.pow(k,0.28),3),yrs=1e10;
  return{q:[`A star has a luminosity (power output) of ${Sci(Lum,3)} W. Its energy comes from fusing hydrogen into helium; each complete reaction releases 26.7 MeV. (c = 3.00 × 10⁸ m s⁻¹, 1 MeV = 1.60 × 10⁻¹³ J)`,
   {t:'a) Calculate the mass converted into energy each second.',m:2},
   {t:'b) Calculate the number of fusion reactions each second.',m:2},
   {t:`c) The star has mass ${Sci(Msun,3)} kg. Calculate the fraction of this mass converted to energy in 10¹⁰ years. (1 year = 3.156 × 10⁷ s)`,m:2},
   {t:'d) Explain where the "lost" mass goes.',m:1}],
  p:[['A','Mass per second',['$\\Delta E = c^2\\Delta m$ (1)',`$\\Delta m = \\dfrac{${L(Lum,3)}}{(3.00\\times 10^{8})^2} = ${L(dm,3)}\\text{ kg s}^{-1}$ (1)`]],
     ['B','Reactions per second',[`$26.7\\text{ MeV} = ${L(Q,3)}\\text{ J}$ (1)`,`$n = \\dfrac{${L(Lum,3)}}{${L(Q,3)}} = ${L(n,3)}\\text{ s}^{-1}$ (1)`]],
     ['C','Fraction',[`Mass converted $= ${L(dm,3)}\\times 10^{10}\\times 3.156\\times 10^{7} = ${L(dm*yrs*3.156e7,3)}\\text{ kg}$ (1)`,`Fraction $= ${L(dm*yrs*3.156e7/Msun,2)}$ (1)`]],
     ['D','Lost mass',['It is not lost: the mass is equivalent to the energy carried away as radiation (and neutrinos) (1)']],
     ['X','Mistakes and misconceptions',['Forgetting to square c.','Thinking mass is "destroyed". Mass and energy are equivalent; the total is conserved.','Thinking the star loses most of its mass this way. Only a small fraction is converted over its lifetime.']]]};
}}
