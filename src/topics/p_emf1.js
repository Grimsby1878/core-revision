{id:'p_emf1',subj:'phys',name:'EMF and Internal Resistance 1',sub:'Terminal p.d., lost volts and wasted power',gen(){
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

  const E=Pick(1.5,3,4.5,6,9,12),r=RS(0.2,2.0,0.1),R=RS(2,20,1),I=E/(R+r),V=I*R,lv=I*r,Pw=I*I*r;
  return{q:[`A battery of e.m.f. ${E} V and internal resistance ${F(r,1)} Ω is connected to a ${R} Ω resistor.`,
   {t:'a) Calculate the current.',m:2},
   {t:'b) Calculate the terminal p.d. and the "lost volts".',m:2},
   {t:'c) Calculate the power wasted inside the battery.',m:1},
   {t:'d) Explain the difference between e.m.f. and terminal p.d.',m:2}],
  p:[['A','Current',['$\\varepsilon = I(R + r)$ (1)',`$I = \\dfrac{${E}}{${R} + ${F(r,1)}} = ${L(I,3)}\\text{ A}$ (1)`]],
     ['B','Terminal p.d.',[`$V = IR = ${L(V,3)}\\text{ V}$ (1)`,`Lost volts $= Ir = ${L(lv,3)}\\text{ V}$ (1)`]],
     ['C','Wasted power',[`$P = I^2r = ${L(Pw,3)}\\text{ W}$ (1)`]],
     ['D','e.m.f. vs p.d.',['e.m.f. is the energy transferred to each coulomb of charge by the source (1)','Terminal p.d. is the energy per coulomb transferred to the external circuit; it is less because some energy is transferred in the internal resistance (1)']],
     ['X','Mistakes and misconceptions',['Thinking the terminal p.d. always equals the e.m.f. It only does when no current flows.','Using V = IR with only the external resistance to find the current.','Thinking e.m.f. is a force. It is energy per unit charge, measured in volts.']]]};
}}
