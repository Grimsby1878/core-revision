{id:'p_x23_1_17b',subj:'phys',name:'Momentum 2D (Edexcel 2023 P1 Q17)',sub:'Based on Edexcel June 2023 Paper 1 Q17',gen(){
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

  const m=RS(0.14,0.17,0.01),v=RS(20,28,0.1),a=RS(40,55,1),pb=RS(12,18,0.5),ab=RS(15,30,1),pi=RS(3.5,5,0.1),ai=RS(5,15,1),R=x=>x*Math.PI/180;
  const pa=m*v,ax=pb*Math.cos(R(ab))-pi*Math.cos(R(ai))-pa*Math.cos(R(a)),ay=pb*Math.sin(R(ab))-pi*Math.sin(R(ai))-pa*Math.sin(R(a)),mag=Math.hypot(ax,ay),ang=Math.atan2(ay,ax)*180/Math.PI;
  return{q:[`A cricket ball of mass ${F(m,2)} kg is bowled towards a batter. Just before the hit, the ball has momentum ${F(pi,1)} N s directed towards the batter, at ${ai}° below the horizontal. The bat has momentum ${F(pb,1)} N s at ${ab}° above the horizontal, moving towards the bowler. Just after the hit, the ball moves back towards the bowler at ${F(v,1)} m s⁻¹ at ${a}° above the horizontal. All motion is in one vertical plane.`,
   {t:'a) Calculate the magnitude of the momentum of the ball after it is hit.',m:1},
   {t:'b) Determine the momentum of the bat after it hits the ball (size and direction).',m:5}],
  p:[['A','Ball momentum',[`$p = ${F(m,2)}\\times ${F(v,1)} = ${Sig(pa,3)}$ N s (1)`]],
     ['B','Bat after',['Take the direction towards the bowler as positive. Total momentum is conserved (1)',`Horizontal: $${F(pb,1)}\\cos ${ab}° - ${F(pi,1)}\\cos ${ai}° = ${Sig(pa,3)}\\cos ${a}° + p_x$, so $p_x = ${F(ax,2)}$ N s (1)`,`Vertical: $${F(pb,1)}\\sin ${ab}° - ${F(pi,1)}\\sin ${ai}° = ${Sig(pa,3)}\\sin ${a}° + p_y$, so $p_y = ${F(ay,2)}$ N s (1)`,`$|p| = ${Sig(mag,2)}$ N s (1)`,`At ${F(Math.abs(ang),0)}° ${ang>=0?'above':'below'} the horizontal (1)`]],
     ['X','Mistakes and misconceptions',['Adding the momenta as numbers instead of as vectors.','Forgetting that the ball\'s initial momentum is in the opposite direction to the bat\'s.','Resolving with the wrong angle for one of the vectors.']]]};
}}
