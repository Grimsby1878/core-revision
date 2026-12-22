{id:'p_x17_1_12',subj:'phys',name:'Projectiles (Edexcel 2017 P1 Q12)',sub:'Based on Edexcel June 2017 Paper 1 Q12',gen(){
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

  const u=RS(12,15,0.1),th=RS(35,42,0.5),r=th*Math.PI/180,uy=u*Math.sin(r),ux=u*Math.cos(r),h=RS(1.6,2.2,0.05),t=(uy+Math.sqrt(uy*uy+2*g*h))/g,tt=+t.toFixed(2),hh=-(uy*tt-0.5*g*tt*tt),R=ux*tt;
  return{q:[`A shot is thrown from a height $h$ above the ground with an initial velocity of ${F(u,1)} m s⁻¹ at ${F(th,1)}° to the horizontal. It takes ${F(tt,2)} s to reach the ground. Ignore air resistance.`,
   {t:`a) Show that the vertical component of the initial velocity is about ${Sig(uy,2)} m s⁻¹.`,m:2},
   {t:'b) Calculate the height $h$.',m:3},
   {t:'c) Calculate the horizontal distance travelled.',m:3}],
  p:[['A','Vertical component',[`$u_v = ${F(u,1)}\\sin ${F(th,1)}°$ (1)`,`$u_v = ${F(uy,2)}$ m s⁻¹ (1)`]],
     ['B','Height',['Take up as positive: $s = ut + \\tfrac12at^2$ with $a = -9.81$ (1)',`$s = ${F(uy,2)}\\times${F(tt,2)} - 4.905\\times${F(tt,2)}^2 = ${F(-hh,2)}$ m (1)`,`So $h = ${F(hh,2)}$ m (1)`]],
     ['C','Range',[`$u_h = ${F(u,1)}\\cos ${F(th,1)}° = ${F(ux,2)}$ m s⁻¹ (1)`,`$R = ${F(ux,2)}\\times${F(tt,2)}$ (1)`,`$R = ${F(R,1)}$ m (1)`]],
     ['X','Mistakes and misconceptions',['Getting a positive displacement for a shot that ends lower than it started.','Using the total speed instead of the horizontal component for the range.','Using $\\cos$ for the vertical component.']]]};
}}
