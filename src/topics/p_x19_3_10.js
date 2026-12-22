{id:'p_x19_3_10',subj:'phys',name:'Materials (Edexcel 2019 P3 Q10)',sub:'Based on Edexcel June 2019 Paper 3 Q10',gen(){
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

  const v=RS(22,32,1),m=RS(60,85,1),A=RS(0.7,1.0,0.05),Lb=RS(1.6,2.4,0.1),Vb=A*1e-4*Lb,Ek=0.5*m*v*v,u=Ek/Vb,em=Pick(0.075,0.08,0.1),sm=2*u*RS(0.6,1.5,0.05)/em/1e6,Wv=0.5*sm*1e6*em,enough=Wv>=u;
  return{q:[`A car moving at ${v} m s⁻¹ crashes into a wall and stops. A crash-test dummy of mass ${m} kg wears a seat belt with cross-sectional area ${F(A,2)} cm² and total length ${F(Lb,1)} m. A student suggests that the seat belt absorbs all the kinetic energy of the dummy.`,
   {t:`a) Show that the energy per unit volume that the belt would have to absorb is about ${Sci(u,1)} J m⁻³.`,m:3},
   {t:'b) Show that the area under a stress-strain graph represents energy stored per unit volume.',m:2},
   `For this belt, stress rises roughly linearly with strain up to ${Sig(sm,2)} MPa at the maximum strain of ${em} reached in the collision.`,
   {t:'c) Determine whether the seat belt absorbs all the kinetic energy of the dummy.',m:3}],
  p:[['A','Energy density',[`$E_k = \\tfrac12\\times${m}\\times${v}^2 = ${Sig(Ek,3)}$ J (1)`,`Volume $= ${F(A,2)}\\times10^{-4}\\times${F(Lb,1)} = ${L(Vb,3)}$ m³ (1)`,`$\\dfrac{E}{V} = ${L(u,2)}$ J m⁻³ (1)`]],
     ['B','Area',['Area = stress × strain $= \\dfrac{F}{A}\\times\\dfrac{\\Delta x}{x}$ (1)','$= \\dfrac{F\\Delta x}{Ax} = \\dfrac{\\text{work done}}{\\text{volume}}$ (1)']],
     ['C','All the energy?',[`Area $= \\tfrac12\\times ${Sig(sm,2)}\\times10^6\\times ${em}$ (1)`,`$= ${L(Wv,2)}$ J m⁻³ (1)`,enough?`This is more than ${Sci(u,2)} J m⁻³, so the belt could absorb all the kinetic energy (1)`:`This is less than ${Sci(u,2)} J m⁻³, so the belt does not absorb all the kinetic energy (1)`]],
     ['X','Mistakes and misconceptions',['Forgetting to convert cm² to m² (× 10⁻⁴).','Leaving out the ½ for the triangular area.','Using MPa as Pa.']]]};
}}
