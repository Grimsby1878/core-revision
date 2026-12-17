{id:'p_emf4',subj:'phys',name:'EMF and Internal Resistance 4',sub:'Cells in series and in parallel',gen(){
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

  const E=Pick(1.2,1.5,2.0),r=RS(0.2,1.0,0.1),n=RI(2,4),R=RS(2,12,1),Is=n*E/(R+n*r),Ip=E/(R+r/n);
  return{q:[`${n} identical cells, each with e.m.f. ${F(E,1)} V and internal resistance ${F(r,1)} Ω, are used to power a ${R} Ω resistor.`,
   {t:'a) Calculate the current when the cells are connected in series.',m:2},
   {t:'b) Calculate the current when the cells are connected in parallel.',m:2},
   {t:'c) Suggest one advantage of connecting cells in parallel.',m:1}],
  p:[['A','Series',[`$\\varepsilon = ${n}\\times ${F(E,1)} = ${F(n*E,1)}\\text{ V}$, $r = ${n}\\times ${F(r,1)} = ${F(n*r,1)}\\ \\Omega$ (1)`,`$I = \\dfrac{${F(n*E,1)}}{${R} + ${F(n*r,1)}} = ${L(Is,3)}\\text{ A}$ (1)`]],
     ['B','Parallel',[`$\\varepsilon = ${F(E,1)}\\text{ V}$, $r = \\dfrac{${F(r,1)}}{${n}} = ${L(r/n,3)}\\ \\Omega$ (1)`,`$I = \\dfrac{${F(E,1)}}{${R} + ${L(r/n,3)}} = ${L(Ip,3)}\\text{ A}$ (1)`]],
     ['C','Advantage',['Each cell supplies only part of the current, so they last longer (and less energy is wasted in the lower internal resistance) (1)']],
     ['X','Mistakes and misconceptions',['Adding e.m.f.s for cells in parallel. Identical cells in parallel give the e.m.f. of one cell.','Forgetting that internal resistances add in series too.']]]};
}}
