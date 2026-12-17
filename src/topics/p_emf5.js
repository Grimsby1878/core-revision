{id:'p_emf5',subj:'phys',name:'EMF and Internal Resistance 5',sub:'Efficiency and the load that gets most power',gen(){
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

  const E=Pick(6,9,12),r=RS(0.5,4.0,0.5),R=RS(1,20,1),I=E/(R+r),eff=R/(R+r),Pmax=E*E/(4*r),tgt=Pick(75,80,90),Rt=tgt/(100-tgt)*r;
  return{q:[`A supply of e.m.f. ${E} V and internal resistance ${F(r,1)} Ω is connected to a load of resistance R.`,
   {t:`a) Calculate the efficiency (useful power ÷ total power) when R = ${R} Ω.`,m:2},
   {t:`b) Calculate the value of R that gives an efficiency of ${tgt}%.`,m:2},
   {t:'c) The power in the load is greatest when R = r. Calculate this maximum power, and the efficiency then.',m:2}],
  p:[['A','Efficiency',['Same current through R and r, so efficiency $= \\dfrac{I^2R}{I^2(R + r)} = \\dfrac{R}{R + r}$ (1)',`$= \\dfrac{${R}}{${R} + ${F(r,1)}} = ${F(eff*100,1)}\\%$ (1)`]],
     ['B','R for '+tgt+'%',[`$\\dfrac{R}{R + ${F(r,1)}} = ${tgt/100}$ (1)`,`$R = ${L(Rt,3)}\\ \\Omega$ (1)`]],
     ['C','Maximum power',[`$I = \\dfrac{${E}}{2\\times ${F(r,1)}}$, $P = I^2r = \\dfrac{\\varepsilon^2}{4r} = ${L(Pmax,3)}\\text{ W}$ (1)`,'Efficiency is then only 50% (1)']],
     ['X','Mistakes and misconceptions',['Thinking maximum power means maximum efficiency. At maximum power, half the energy is wasted.','Using the e.m.f. as the p.d. across the load.']]]};
}}
