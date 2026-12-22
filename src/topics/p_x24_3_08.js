{id:'p_x24_3_08',subj:'phys',name:'Momentum (Edexcel 2024 P3 Q8)',sub:'Based on Edexcel June 2024 Paper 3 Q8',gen(){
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

  const mc=RS(10,30,1)/1000,mb=RS(80,200,10)/1000,u=RS(3,8,0.5),v=mc*u/(mc+mb),h=v*v/(2*g),loss=0.5*mc*u*u-0.5*(mc+mb)*v*v,Lp=RS(0.8,1.6,0.05),tq=Math.PI/2*Math.sqrt(Lp/g),Tp=4*tq,ks=RS(0.1,0.3,0.01),ms=ks*Tp*Tp/(4*Math.PI**2);
  return{q:[`A small ball of modelling clay of mass ${F(mc*1000,0)} g is fired horizontally at ${F(u,1)} m s⁻¹ at a wooden pendulum bob of mass ${F(mb*1000,0)} g. The clay sticks to the bob, which swings to one side.`,
   {t:'a) Describe how the principles of conservation of momentum and conservation of energy apply, from firing to the bob reaching its maximum height.',m:6},
   {t:'b) Calculate the speed of the bob just after the impact and the height it rises.',m:4},
   {t:'c) Calculate the kinetic energy lost in the impact.',m:2},
   {t:`d) The effective length of the pendulum is ${F(Lp,2)} m. Show that the time for the bob to move from its lowest to its highest position is about ${Sig(tq,1)} s.`,m:3},
   {t:`e) The bob is hung from a spring of stiffness ${F(ks,2)} N m⁻¹ and oscillates vertically with the same period as the pendulum. Calculate the mass that would give this period.`,m:2}],
  p:[['A','Principles',['Elastic potential energy in the spring gun is transferred to kinetic energy of the clay (1)','Momentum of the clay before the collision = momentum of clay + bob just after (1)','The collision is inelastic: kinetic energy is not conserved; some becomes thermal energy/sound/deforming the clay (1)','Total energy is still conserved (1)','After the impact, kinetic energy is transferred to gravitational potential energy as the bob rises (1)','Momentum of the bob is not conserved as it rises, because a resultant force (weight and tension) acts (1)']],
     ['B','Speed and height',[`$${F(mc,3)}\\times ${F(u,1)} = ${F(mc+mb,3)}v$ (1)`,`$v = ${Sig(v,3)}$ m s⁻¹ (1)`,`$\\tfrac12 v^2 = gh$ (1)`,`$h = ${Sig(h*100,2)}$ cm (1)`]],
     ['C','KE lost',[`$\\tfrac12(${F(mc,3)})(${F(u,1)})^2 - \\tfrac12(${F(mc+mb,3)})(${Sig(v,3)})^2$ (1)`,`$= ${Sig(loss,2)}$ J (1)`]],
     ['D','Quarter period',[`$T = 2\\pi\\sqrt{\\dfrac{l}{g}} = ${Sig(Tp,3)}$ s (1)`,'Lowest to highest is a quarter of an oscillation (1)',`$\\dfrac{T}{4} = ${Sig(tq,2)}$ s (1)`]],
     ['E','Mass',[`$m = \\dfrac{kT^2}{4\\pi^2}$ (1)`,`$m = ${Sig(ms,2)}$ kg (1)`]],
     ['X','Mistakes and misconceptions',['Using conservation of kinetic energy in the impact: it is inelastic.','Using the clay\'s mass alone after it has stuck to the bob.','Using half a period for lowest to highest: it is a quarter.']]]};
}}
