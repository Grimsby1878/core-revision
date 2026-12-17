{id:'p_efield7',subj:'phys',name:'Electric Fields 7',sub:'Oil drop held still between charged plates',gen(){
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

  let rho,r,n,dmm,m,V;do{rho=RS(850,950,10);r=RS(0.8,2.0,0.1);n=RI(1,6);dmm=RI(5,15);m=4/3*Math.PI*(r*1e-6)**3*rho;V=P(m*g*dmm/1000/(n*QE),3)}while(V<100||V>5000);
  const q=m*g*dmm/1000/V,ne=q/QE;
  return{q:[`A charged oil drop of radius ${F(r,1)} μm is held stationary between two horizontal plates ${dmm} mm apart when the p.d. between them is ${Sig(V,3)} V. The density of the oil is ${rho} kg m⁻³. The drop has gained extra electrons.`,
   {t:'a) Calculate the mass of the oil drop.',m:2},
   {t:'b) State which plate must be positive. Give a reason.',m:1},
   {t:'c) Calculate the charge on the drop.',m:3},
   {t:'d) Deduce how many extra electrons the drop carries.',m:1}],
  p:[['A','Mass',['$m = \\rho V = \\rho\\times\\tfrac43\\pi r^3$ (1)',`$m = ${rho}\\times\\tfrac43\\pi\\times (${F(r,1)}\\times 10^{-6})^3 = ${L(m,3)}\\text{ kg}$ (1)`]],
     ['B','Which plate',['The top plate: the electric force on the negative drop must be upwards to balance its weight (1)']],
     ['C','Charge',['Electric force = weight: $\\dfrac{QV}{d} = mg$ (1)',`$Q = \\dfrac{mgd}{V} = \\dfrac{${L(m,3)}\\times 9.81\\times ${dmm}\\times 10^{-3}}{${Sig(V,3)}}$ (1)`,`$Q = ${L(q,3)}\\text{ C}$ (1)`]],
     ['D','Number of electrons',[`$\\dfrac{${L(q,3)}}{1.60\\times 10^{-19}} = ${F(ne,2)}$, so ${n} extra electron${n>1?'s':''} (1)`]],
     ['X','Mistakes and misconceptions',['Cubing only the number and not the 10⁻⁶ (μm) in the volume.','Using the diameter as the radius.','Thinking the drop is held still because there is no force on it. The electric force and the weight are equal and opposite.','Expecting a whole number exactly: rounding in the data means you round to the nearest whole number of electrons.']]]};
}}
