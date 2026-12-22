{id:'p_x23_1_17a',subj:'phys',name:'Projectiles (Edexcel 2023 P1 Q17)',sub:'Based on Edexcel June 2023 Paper 1 Q17',gen(){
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

  const u=RS(20,26,0.1),th=RS(40,55,1),r=th*Math.PI/180,ux=u*Math.cos(r),uy=u*Math.sin(r),h0=RS(0.5,5.5,0.1),D=Math.round(2*ux*(uy+Math.sqrt(uy*uy-2*g*h0))/g)/2,t=D/ux,h=uy*t-0.5*g*t*t,ok=h<3&&h>-1.5;
  return{q:[`In cricket a fielder stands on the boundary, ${F(D,1)} m from the batter. The fielder can catch the ball if it is less than 3 m above the height at which it was hit (and has not yet hit the ground). The ball is hit at ${F(u,1)} m s⁻¹ at ${th}° to the horizontal. Ignore air resistance.`,
   {t:'a) Deduce whether the fielder can catch the ball.',m:5},
   {t:'b) Calculate the maximum height reached above the point where the ball was hit.',m:2}],
  p:[['A','Catch?',[`$u_h = ${F(u,1)}\\cos ${th}° = ${F(ux,2)}$ m s⁻¹ and $u_v = ${F(uy,2)}$ m s⁻¹ (1)`,`Time to reach the fielder: $t = \\dfrac{${F(D,1)}}{${F(ux,2)}} = ${F(t,2)}$ s (1)`,`$s = u_v t - \\tfrac12 gt^2$ (1)`,`$s = ${F(uy,2)}\\times${F(t,2)} - 4.905\\times${F(t,2)}^2 = ${F(h,2)}$ m (1)`,ok?`${F(h,2)} m is less than 3 m, so the fielder can catch it (1)`:(h>=3?`${F(h,2)} m is more than 3 m, so the ball goes over the fielder (1)`:`The ball has already landed (s is well below zero), so it cannot be caught on the full (1)`)]],
     ['B','Maximum height',[`$v^2 = u^2 - 2gs$ with $v = 0$ (1)`,`$s = \\dfrac{${F(uy,2)}^2}{2\\times 9.81} = ${F(uy*uy/(2*g),2)}$ m (1)`]],
     ['X','Mistakes and misconceptions',['Using the full speed for the horizontal motion instead of the horizontal component.','Using $\\sin$ and $\\cos$ the wrong way round.','Forgetting that vertical acceleration acts downwards ($-9.81$).']]]};
}}
