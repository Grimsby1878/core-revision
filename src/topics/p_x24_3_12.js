{id:'p_x24_3_12',subj:'phys',name:'Fluids (Edexcel 2024 P3 Q12)',sub:'Based on Edexcel June 2024 Paper 3 Q12',gen(){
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

  const r=RS(3.5,5,0.05)*1e-3,rb=7750,rc=1330,dd=RS(20,25,0.5),pcs=[25,30,35,40,45],etas=(()=>{let e=RS(8,12,0.5);return pcs.map((p,i)=>+(i?(e+=RS(4,6,0.5)):e).toFixed(1))})(),k=Pick(0,1,2,3,4),ts0=2*r*r*g*(rb-rc)/(9*etas[k]),t0=dd/100/ts0,ts=[0,0,0].map(()=>+(t0*RS(0.97,1.03,0.01)).toFixed(1)),tm=(ts[0]+ts[1]+ts[2])/3,v=dd/100/tm,eta=2*r*r*g*(rb-rc)/(9*v),claim=Pick(30,35,40),ci=pcs.indexOf(claim),near=pcs[etas.reduce((b,e,i)=>Math.abs(e-eta)<Math.abs(etas[b]-eta)?i:b,0)];
  return{q:['A student measured the viscosity of melted chocolate with a falling-ball method. A thin rod was attached to the ball so its motion could be seen. The time for the ball to fall a distance at terminal velocity was measured three times.',
   TB(['Distance / cm','t₁ / s','t₂ / s','t₃ / s'],[[F(dd,1),F(ts[0],1),F(ts[1],1),F(ts[2],1)]]),
   '$v = \\dfrac{2r^2 g(\\rho_B - \\rho_C)}{9\\eta}$',
   TB(['Cocoa / %',...pcs.map(String)],[['η / Pa s',...etas.map(e=>F(e,1))]]),
   `$r = ${L(r,3)}$ m, $\\rho_B = 7750$ kg m⁻³, $\\rho_C = 1330$ kg m⁻³. The wrapper says the chocolate is ${claim}% cocoa.`,
   {t:`a) Assess whether the timing data supports a cocoa content of ${claim}%.`,m:5},
   {t:'b) Explain one reason why the data may lead to an inaccurate conclusion.',m:2}],
  p:[['A','Assess',[`Mean time $= ${F(tm,2)}$ s (1)`,`$v = \\dfrac{${F(dd/100,3)}}{${F(tm,2)}} = ${L(v,3)}$ m s⁻¹ (1)`,`$\\eta = \\dfrac{2r^2 g(\\rho_B - \\rho_C)}{9v}$ (1)`,`$\\eta = ${Sig(eta,3)}$ Pa s (1)`,near===claim?`This matches about ${claim}% in the table, so the data supports the claim (1)`:`This matches about ${near}% rather than ${claim}%, so the data does not support the claim (1)`]],
     ['B','Inaccuracy',['The rod adds mass and drag, so the ball is not falling freely as Stokes\' law assumes (1)','The measuring cylinder walls are close to the ball, which increases the drag; or the chocolate temperature may change, changing $\\eta$ (1)']],
     ['X','Mistakes and misconceptions',['Using the radius in mm or the distance in cm.','Forgetting to use the density difference $(\\rho_B - \\rho_C)$.','Timing before the ball reaches terminal velocity.']]]};
}}
