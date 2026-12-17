{id:'p_emf6',subj:'phys',name:'EMF and Internal Resistance 6',sub:'Solar cell: finding e.m.f. and r from two loads',gen(){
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

  const E=RS(0.5,0.7,0.02),r=RS(2,10,0.5),R1=Pick(5,10,15),R2=Pick(30,50,100),V1=RDv(E*R1/(R1+r),3),V2=RDv(E*R2/(R2+r),3),I1=V1/R1,I2=V2/R2,rc=(V2-V1)/(I1-I2),Ec=V1+I1*rc;
  return{q:[`A solar cell in steady light gives a p.d. of ${V1.toFixed(3)} V across a ${R1} Ω resistor and ${V2.toFixed(3)} V across a ${R2} Ω resistor.`,
   {t:'a) Calculate the current in each case.',m:2},
   {t:'b) Write two equations using ε = V + Ir and solve them to find r and ε.',m:3},
   {t:'c) Explain why the terminal p.d. is higher with the larger resistor.',m:1}],
  p:[['A','Currents',[`$I_1 = \\dfrac{${V1.toFixed(3)}}{${R1}} = ${L(I1,3)}\\text{ A}$ (1)`,`$I_2 = \\dfrac{${V2.toFixed(3)}}{${R2}} = ${L(I2,3)}\\text{ A}$ (1)`]],
     ['B','Solve',[`$\\varepsilon = ${V1.toFixed(3)} + ${L(I1,3)}r$ and $\\varepsilon = ${V2.toFixed(3)} + ${L(I2,3)}r$ (1)`,`$r = \\dfrac{${V2.toFixed(3)} - ${V1.toFixed(3)}}{${L(I1,3)} - ${L(I2,3)}} = ${L(rc,3)}\\ \\Omega$ (1)`,`$\\varepsilon = ${L(Ec,3)}\\text{ V}$ (1)`]],
     ['C','Why higher',['A larger load means a smaller current, so fewer "lost volts" (Ir) across the internal resistance (1)']],
     ['X','Mistakes and misconceptions',['Setting ε equal to one of the measured p.d.s.','Subtracting the equations in a muddled order: subtract like terms on each side.']]]};
}}
