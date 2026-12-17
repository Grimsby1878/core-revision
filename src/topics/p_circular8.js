{id:'p_circular8',subj:'phys',name:'Circular Motion 8',sub:'Car over a hump-back bridge',gen(){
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

  const r=RS(15,40,1),m=RS(800,1600,50),vmax=Math.sqrt(g*r),v=P(vmax*RS(0.4,0.9,0.05),2),N=m*g-m*v*v/r;
  return{q:[`A car of mass ${m} kg drives over a hump-back bridge. The top of the bridge is an arc of a vertical circle of radius ${r} m.`,
   {t:`a) Calculate the normal contact force on the car at the top of the bridge when it travels at ${v} m s⁻¹.`,m:3},
   {t:'b) Calculate the maximum speed at which the car can go over the top without losing contact with the road.',m:2},
   {t:'c) A passenger says they feel lighter at the top. Explain this.',m:2}],
  p:[['A','Contact force',['Resultant force towards the centre (down): $mg - N = \\dfrac{mv^2}{r}$ (1)',`$N = ${m}\\times 9.81 - \\dfrac{${m}\\times ${v}^2}{${r}}$ (1)`,`$N = ${L(N,3)}\\text{ N}$ (1)`]],
     ['B','Maximum speed',['Contact is just lost when N = 0: $mg = \\dfrac{mv^2}{r}$ (1)',`$v = \\sqrt{gr} = \\sqrt{9.81\\times ${r}} = ${L(vmax,3)}\\text{ m s}^{-1}$ (1)`]],
     ['C','Feeling lighter',['The seat pushes up on the passenger with less than their weight, because part of the weight provides the centripetal force (1)','We feel the contact force, not our weight, so they feel lighter; their weight has not changed (1)']],
     ['X','Mistakes and misconceptions',['Writing N − mg = mv²/r at the top. The centre is below the car, so the resultant must point down: mg − N.','Thinking weight changes at the top. Only the contact force changes.','Thinking the maximum speed depends on the mass of the car. The mass cancels.']]]};
}}
