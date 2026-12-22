{id:'p_x21_1_12',subj:'phys',name:'Impulse (Edexcel 2021 P1 Q12)',sub:'Based on Edexcel June 2021 Paper 1 Q12',gen(){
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

  const Fm=RS(4,8,0.5),tc=RS(0.4,0.6,0.05),m=0.046,I=0.5*Fm*1000*tc/1000,v=I/m,th=RS(25,40,1),r=th*Math.PI/180,hg=RS(5,9,0.5),uy=v*Math.sin(r),tf=Math.max(1,Math.round(10*(uy+Math.sqrt(Math.max(0,uy*uy-2*g*hg)))/g)/10),h=uy*tf-0.5*g*tf*tf,x=v*Math.cos(r)*tf,far=Pick(false,true),dg=Math.round(x/5)*5+(far?(x<40?25:Pick(-25,25)):0),ok=Math.abs(h-hg)<1.5&&Math.abs(x-dg)<6;
  const W=300,H=150,d=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="max-width:100%;font-size:11px" fill="none" stroke="currentColor"><line x1="40" y1="120" x2="280" y2="120"/><line x1="40" y1="120" x2="40" y2="15"/><polyline points="40,120 ${40+200*tc/1.2/0.5*0.6},25 ${40+200*tc/0.6},120" stroke-width="2"/><text x="44" y="22" fill="currentColor" stroke="none">${F(Fm,1)}</text><text x="${40+200*tc/0.6}" y="134" text-anchor="middle" fill="currentColor" stroke="none">${F(tc,2)}</text><text x="40" y="134" text-anchor="middle" fill="currentColor" stroke="none">0</text><text x="250" y="145" fill="currentColor" stroke="none">t / ms</text><text x="44" y="12" fill="currentColor" stroke="none">F / kN</text></svg>`;
  return{q:[`A golf ball of mass 0.046 kg is hit by a club. The graph shows the force on the ball, which rises to ${F(Fm,1)} kN and falls back to zero over ${F(tc,2)} ms (treat it as a triangle).`,{html:d},
   {t:'a) State why the area under the graph represents impulse.',m:1},
   {t:`b) Show that the speed of the ball just after it is hit is about ${Sig(v,1)} m s⁻¹.`,m:3},
   `The ball leaves the ground at ${th}° to the horizontal and is in flight for ${F(tf,1)} s. The green is ${F(hg,1)} m above the point where the ball was hit, about ${dg} m away horizontally.`,
   {t:'c) Ignoring air resistance, deduce whether the ball could land on the green after this time.',m:5}],
  p:[['A','Area',['Area = force × time, and impulse = $F\\Delta t$ (= change in momentum) (1)']],
     ['B','Speed',[`Impulse $= \\tfrac12\\times ${F(Fm*1000,0)}\\times ${F(tc/1000,5)} = ${Sig(I,3)}$ N s (1)`,`$v = \\dfrac{\\Delta p}{m} = \\dfrac{${Sig(I,3)}}{0.046}$ (1)`,`$v = ${Sig(v,3)}$ m s⁻¹ (1)`]],
     ['C','Green?',[`$u_v = ${Sig(v,3)}\\sin ${th}° = ${F(v*Math.sin(r),2)}$ m s⁻¹, $u_h = ${F(v*Math.cos(r),2)}$ m s⁻¹ (1)`,`$s_v = u_vt - \\tfrac12gt^2 = ${F(h,1)}$ m (1)(1)`,`$s_h = u_ht = ${F(x,0)}$ m (1)`,ok?`The ball is about ${F(h,1)} m up and ${F(x,0)} m away, which matches the green, so it could land on it (1)`:`The ball would be ${F(h,1)} m up and ${F(x,0)} m away, which does not match the green (${F(hg,1)} m up, about ${dg} m away), so it could not land on it (1)`]],
     ['X','Mistakes and misconceptions',['Using force × time for a triangle without the $\\tfrac12$.','Leaving the force in kN or the time in ms.','Using the total speed in $s = ut + \\tfrac12at^2$ instead of the vertical component.']]]};
}}
