{id:'p_circular7',subj:'phys',name:'Circular Motion 7',sub:'Fairground swing ride (conical pendulum)',gen(){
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

  const th=Pick(25,30,35,40,45,50),r=RS(4.0,9.0,0.5),m=RS(50,90,5),t=Math.tan(th*Math.PI/180),v=Math.sqrt(r*g*t),T=2*Math.PI*r/v,Tn=m*g/Math.cos(th*Math.PI/180);
  return{q:[`On a fairground swing ride, a rider of total mass (with seat) ${m} kg moves in a horizontal circle of radius ${F(r,1)} m. The chain makes an angle of ${th}° with the vertical.`,
   {t:'a) Show that tan θ = v²/(rg), where θ is the angle of the chain to the vertical.',m:3},
   {t:'b) Calculate the speed of the rider.',m:2},
   {t:'c) Calculate the time for one revolution.',m:1},
   {t:'d) Calculate the tension in the chain.',m:2}],
  p:[['A','Show that',['Vertically: $T\\cos\\theta = mg$ (1)','Horizontally: $T\\sin\\theta = \\dfrac{mv^2}{r}$ (1)','Dividing: $\\tan\\theta = \\dfrac{v^2}{rg}$ (1)']],
     ['B','Speed',[`$v = \\sqrt{rg\\tan\\theta} = \\sqrt{${F(r,1)}\\times 9.81\\times\\tan ${th}°}$ (1)`,`$v = ${L(v,3)}\\text{ m s}^{-1}$ (1)`]],
     ['C','Period',[`$\\text{period} = \\dfrac{2\\pi r}{v} = ${L(T,3)}\\text{ s}$ (1)`]],
     ['D','Tension',['$T = \\dfrac{mg}{\\cos\\theta}$ (1)',`$T = \\dfrac{${m}\\times 9.81}{\\cos ${th}°} = ${L(Tn,3)}\\text{ N}$ (1)`]],
     ['X','Mistakes and misconceptions',['Mixing up sin and cos: check which side of the angle each component is on.','Adding a separate centripetal force. The horizontal component of the tension is the centripetal force.','Thinking the angle depends on the mass of the rider. The mass cancels, so heavy and light riders swing out to the same angle.','Leaving the calculator in radians.']]]};
}}
