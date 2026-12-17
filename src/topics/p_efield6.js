{id:'p_efield6',subj:'phys',name:'Electric Fields 6',sub:'Electron beam deflected between parallel plates',gen(){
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

  let Va,Lc,dc,Vp,y;do{Va=RS(1000,3000,100);Lc=RI(4,8);dc=RI(2,4);Vp=RS(50,400,10);y=Vp*(Lc/100)**2/(4*(dc/100)*Va)}while(y>0.4*dc/100||y<0.1*dc/100);
  const v=Math.sqrt(2*QE*Va/ME),t=(Lc/100)/v,a=QE*Vp/(ME*dc/100);
  return{q:[`Electrons are accelerated from rest through a p.d. of ${Va} V. They then travel horizontally into the gap between two horizontal parallel plates, ${Lc} cm long and ${dc} cm apart, with a p.d. of ${Vp} V between them. (electron mass = 9.11 × 10⁻³¹ kg, e = 1.60 × 10⁻¹⁹ C)`,
   {t:'a) Show that the speed of the electrons entering the plates is about '+Sig(v,2)+' m s⁻¹.',m:2},
   {t:'b) Calculate the time each electron spends between the plates.',m:1},
   {t:'c) Calculate the vertical acceleration of an electron between the plates.',m:2},
   {t:'d) Calculate the vertical deflection of an electron as it leaves the plates.',m:2},
   {t:'e) Explain why the path of the electrons between the plates is a parabola.',m:2}],
  p:[['A','Speed',['$eV = \\tfrac12mv^2$ (1)',`$v = \\sqrt{\\dfrac{2\\times 1.60\\times 10^{-19}\\times ${Va}}{9.11\\times 10^{-31}}} = ${L(v,3)}\\text{ m s}^{-1}$ (1)`]],
     ['B','Time between the plates',[`Horizontal speed is constant: $t = \\dfrac{${Lc/100}}{${L(v,3)}} = ${L(t,3)}\\text{ s}$ (1)`]],
     ['C','Vertical acceleration',['$a = \\dfrac{eE}{m}$ with $E = \\dfrac{V}{d}$ (1)',`$a = \\dfrac{1.60\\times 10^{-19}\\times ${Vp}}{9.11\\times 10^{-31}\\times ${dc/100}} = ${L(a,3)}\\text{ m s}^{-2}$ (1)`]],
     ['D','Deflection',['$s = \\tfrac12at^2$ (vertical speed starts at 0) (1)',`$s = \\tfrac12\\times ${L(a,3)}\\times (${L(t,3)})^2 = ${L(y,3)}\\text{ m}$ (${Sig(y*1000,3)} mm) (1)`]],
     ['E','Parabola',['Horizontally there is no force, so the velocity is constant (1)','Vertically there is a constant force and so a constant acceleration, like a projectile in a gravitational field (1)']],
     ['X','Mistakes and misconceptions',['Using the accelerating p.d. to find the deflecting field, or the deflecting p.d. to find the speed.','Mixing up the plate length (gives the time) with the plate separation (gives the field strength).','Thinking the horizontal speed changes between the plates. The force is vertical only.','Thinking the electron moves towards the negative plate. It is pulled towards the positive plate.']]]};
}}
