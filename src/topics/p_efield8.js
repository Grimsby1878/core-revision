{id:'p_efield8',subj:'phys',name:'Electric Fields 8',sub:'Potential around a charged sphere: table, Q and field from the gradient',gen(){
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

  const Qn=RS(20,90,5),s=Pick(0.05,0.1),rs=[1,1.5,2,3,4].map(k=>RDv(k*s,3)),Vs=rs.map(r=>P(KC*Qn*1e-9/r,3)),pr=rs.map((r,i)=>r*Vs[i]);
  const kQ=pr.reduce((a,b)=>a+b)/5,Q=kQ/KC,rm=RDv(2.5*s,3),Eest=(Vs[2]-Vs[3])/(rs[3]-rs[2]),Ecalc=KC*Qn*1e-9/(rm*rm);
  return{q:[`A small charged sphere is supported on an insulating stand. The table shows the electric potential V at distances r from its centre.`,TB(['r / m',...rs.map(r=>r)],[['V / V',...Vs.map(v=>Sig(v,3))]]),
   {t:'a) Show that the data are consistent with V being inversely proportional to r.',m:2},
   {t:'b) Calculate the charge on the sphere.',m:2},
   {t:`c) Use the readings at ${rs[2]} m and ${rs[3]} m to estimate the electric field strength at ${rm} m from the centre.`,m:2},
   {t:`d) Calculate the field strength at ${rm} m using E = kQ/r², and explain why it is different from your estimate.`,m:2}],
  p:[['A','Inverse proportion',[`Work out V × r for each column: ${pr.map(x=>Sig(x,3)).join(', ')} V m (1)`,'V × r is constant (within rounding), so V ∝ 1/r (1)']],
     ['B','Charge',['$Vr = kQ$ (1)',`$Q = \\dfrac{${Sig(kQ,3)}}{8.99\\times 10^{9}} = ${L(Q,3)}\\text{ C}$ (1)`]],
     ['C','Field from the gradient',['$E = -\\dfrac{\\Delta V}{\\Delta r}$ (1)',`$E = \\dfrac{${Sig(Vs[2],3)} - ${Sig(Vs[3],3)}}{${rs[3]} - ${rs[2]}} = ${L(Eest,3)}\\text{ V m}^{-1}$ (1)`]],
     ['D','Compare',[`$E = \\dfrac{8.99\\times 10^{9}\\times ${L(Q,3)}}{${rm}^2} = ${L(KC*Q/(rm*rm),3)}\\text{ V m}^{-1}$ (1)`,'The V–r graph is a curve, so the gradient of the chord between the two points is not exactly the gradient (tangent) at the middle point (1)']],
     ['X','Mistakes and misconceptions',['Mixing up the laws: potential goes as 1/r, field strength as 1/r².','Dropping the minus sign in E = −ΔV/Δr: the field points the way the potential falls.','Units: V m⁻¹ and N C⁻¹ are the same.','Thinking potential is zero where the field is zero (or the other way round). Field is the gradient of potential, not its value.']]]};
}}
