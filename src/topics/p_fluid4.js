{id:'p_fluid4',subj:'phys',name:'Fluids 4',sub:'Falling-ball viscometer (core practical)',gen(){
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

  const rs=7800,rf=RS(860,960,10),eta=RS(0.4,1.4,0.1),r=RS(1.0,2.5,0.25)*1e-3,v0=2*r*r*(rs-rf)*g/(9*eta),d=RS(20,40,5),t=RDv(d/100/v0,2),v=d/100/t,et=2*r*r*(rs-rf)*g/(9*v);
  return{q:[`A steel ball of radius ${F(r*1000,2)} mm and density ${rs} kg m⁻³ is released in a tall tube of oil of density ${rf} kg m⁻³. Once it has reached terminal velocity, it takes ${F(t,2)} s to fall between two rubber bands ${d} cm apart.`,
   {t:'a) Name the three forces on the ball and write an equation linking them at terminal velocity.',m:2},
   {t:'b) Calculate the terminal velocity.',m:1},
   {t:'c) Show that the viscosity of the oil is given by $\\eta = \\dfrac{2r^2(\\rho_s - \\rho_f)g}{9v}$ and calculate its value.',m:3},
   {t:'d) Explain why the top band is placed well below the surface of the oil.',m:1},
   {t:'e) State one condition needed for Stokes’ law to apply.',m:1}],
  p:[['A','Forces',['Weight down; upthrust and viscous drag up (1)','$W = U + F_d$ (1)']],
     ['B','Terminal velocity',[`$v = \\dfrac{${F(d/100,2)}}{${F(t,2)}} = ${L(v,3)}\\text{ m s}^{-1}$ (1)`]],
     ['C','Viscosity',['$\\tfrac43\\pi r^3\\rho_s g = \\tfrac43\\pi r^3\\rho_f g + 6\\pi\\eta r v$ (1)','Rearranging: $\\eta = \\dfrac{2r^2(\\rho_s-\\rho_f)g}{9v}$ (1)',`$\\eta = \\dfrac{2\\times (${L(r,3)})^2\\times ${rs-rf}\\times 9.81}{9\\times ${L(v,3)}} = ${Sig(et,2)}\\text{ Pa s}$ (1)`]],
     ['D','Band position',['So the ball has reached terminal velocity before timing starts (1)']],
     ['E','Stokes’ law',['Laminar (streamline) flow around a small sphere, with the tube wide enough that the walls do not affect the flow (1)']],
     ['X','Mistakes and misconceptions',['Using the diameter instead of the radius.','Forgetting the upthrust, so using $\\rho_s$ instead of $\\rho_s - \\rho_f$.','Thinking viscosity is the same as density. Viscosity is about resistance to flow.','Forgetting that viscosity of oil falls a lot as temperature rises, so temperature must be controlled.']]]};
}}
