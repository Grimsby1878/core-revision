{id:'p_efield1',subj:'phys',name:'Electric Fields 1',sub:'Uniform field between parallel plates',gen(){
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

  const pt=Pick(['an electron',ME,QE,'electron'],['a proton',MP,QE,'proton'],['an alpha particle',6.64e-27,2*QE,'alpha particle']);
  const [nm,m,q,sh]=pt,V=RS(200,2000,50),dmm=RI(10,40),d=dmm/1000,E=V/d,Fo=E*q,a=Fo/m,v=Math.sqrt(2*q*V/m);
  return{q:[`Two parallel metal plates are ${dmm} mm apart in a vacuum. The p.d. between them is ${V} V. ${nm[0].toUpperCase()+nm.slice(1)} is released from rest next to one plate. (mass = ${Sci(m,3)} kg, charge = ${Sci(q,3)} C)`,
   {t:'a) Calculate the electric field strength between the plates.',m:2},
   {t:`b) Calculate the force on the ${sh}.`,m:2},
   {t:`c) Calculate the acceleration of the ${sh}.`,m:1},
   {t:`d) Calculate the speed of the ${sh} when it reaches the other plate.`,m:2},
   {t:`e) State how the force on the ${sh} changes as it crosses the gap.`,m:1}],
  p:[['A','Field strength',['$E = \\dfrac{V}{d}$ (1)',`$E = \\dfrac{${V}}{${dmm}\\times 10^{-3}} = ${L(E,3)}\\text{ V m}^{-1}$ (1)`]],
     ['B','Force',['$F = EQ$ (1)',`$F = ${L(E,3)}\\times ${L(q,3)} = ${L(Fo,3)}\\text{ N}$ (1)`]],
     ['C','Acceleration',[`$a = \\dfrac{F}{m} = \\dfrac{${L(Fo,3)}}{${L(m,3)}} = ${L(a,3)}\\text{ m s}^{-2}$ (1)`]],
     ['D','Final speed',['Work done by the field $= QV = \\tfrac12mv^2$ (1)',`$v = \\sqrt{\\dfrac{2QV}{m}} = \\sqrt{\\dfrac{2\\times ${L(q,3)}\\times ${V}}{${L(m,3)}}} = ${L(v,3)}\\text{ m s}^{-1}$ (1)`]],
     ['E','Force across the gap',['It stays the same, because the field between parallel plates is uniform (1)']],
     ['X','Mistakes and misconceptions',['Not converting mm to m before using E = V/d.','Thinking the field is stronger near one plate. Between parallel plates it is uniform (away from the edges).','Units: V m⁻¹ and N C⁻¹ are the same unit; both are fine.','Including the weight: here it is tiny compared with the electric force, so it is ignored.']]]};
}}
