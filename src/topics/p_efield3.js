{id:'p_efield3',subj:'phys',name:'Electric Fields 3',sub:'Van de Graaff dome: charge, field, breakdown and work done',gen(){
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

  const r=RS(0.10,0.25,0.01),top=Math.floor(2.4e6*r/1e4)*10,V=RS(50,top,10)*1e3,Q=V*r/KC,Es=V/r,Vm=3.0e6*r,qn=RI(2,9),W=qn*1e-9*V/2;
  return{q:[`The spherical dome of a Van de Graaff generator has a radius of ${F(r,2)} m and is at a potential of ${Sig(V/1000,3)} kV. Treat the charge on the dome as a point charge at its centre.`,
   {t:'a) Calculate the charge on the dome.',m:2},
   {t:'b) Calculate the electric field strength at the surface of the dome.',m:2},
   {t:'c) Air breaks down (sparks) when the field strength reaches 3.0 × 10⁶ V m⁻¹. Calculate the maximum potential the dome can reach.',m:2},
   {t:`d) Calculate the work done to bring a small charge of +${qn} nC from a long way away to a point ${F(2*r,2)} m from the centre of the dome.`,m:2}],
  p:[['A','Charge',['$V = \\dfrac{kQ}{r}$, so $Q = \\dfrac{Vr}{k}$ (1)',`$Q = \\dfrac{${L(V,3)}\\times ${r}}{8.99\\times 10^{9}} = ${L(Q,3)}\\text{ C}$ (1)`]],
     ['B','Field at the surface',['$E = \\dfrac{kQ}{r^2}$ (or $E = V/r$ for a sphere) (1)',`$E = \\dfrac{${L(V,3)}}{${r}} = ${L(Es,3)}\\text{ V m}^{-1}$ (1)`]],
     ['C','Maximum potential',['At the surface $V = Er$ (1)',`$V_{max} = 3.0\\times 10^{6}\\times ${r} = ${L(Vm,3)}\\text{ V}$ (1)`]],
     ['D','Work done',[`At ${F(2*r,2)} m the potential is half the dome potential: $V = ${L(V/2,3)}\\text{ V}$ (1)`,`$W = Q\\Delta V = ${qn}\\times 10^{-9}\\times ${L(V/2,3)} = ${L(W,3)}\\text{ J}$ (1)`]],
     ['X','Mistakes and misconceptions',['Measuring r from the surface instead of from the centre of the sphere.','Mixing up the laws: potential goes as 1/r, but field strength goes as 1/r².','"Potential is the same as potential energy." Potential is energy per unit charge, so multiply by the charge to get energy.','Thinking the work needed depends on the path taken. It only depends on the change in potential.']]]};
}}
