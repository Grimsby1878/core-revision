{id:'p_x17_1_17',subj:'phys',name:'SUVAT (Edexcel 2017 P1 Q17)',sub:'Based on Edexcel June 2017 Paper 1 Q17',gen(){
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

  const thr=RS(3,6,0.5),Lw=2.0,Vc=1.5,a=g*Math.sin(thr*Math.PI/180),ts=[0,0.5,1.0,1.5,2.0],Vs=ts.map(t=>Math.min(Vc,Vc*(0.5*a*t*t)/Lw)),tq=1.5,vq=a*tq,thm=Pick(3,4,5),ok=Math.abs(thr-thm)<=1,t2=2.0,v2=a*t2;
  return{q:['A friction-free trolley accelerates from rest down a ramp. A metal loop on the trolley slides along a uniform resistance wire AB fixed above the ramp. A 1.5 V cell is connected across AB, and a data logger records the p.d. between the loop and the negative end A as the trolley moves.',
   {t:'a) Explain how the p.d. recorded changes as the loop moves along the wire.',m:3},
   `1.5 V corresponds to a distance of ${F(Lw,2)} m. The readings are shown.`,
   TB(['t / s',...ts.map(x=>F(x,1))],[['p.d. / V',...Vs.map(x=>F(x,3))]]),
   {t:`b) Determine the acceleration of the trolley and its velocity at ${tq} s.`,m:4},
   {t:`c) The student measured the angle of the ramp as ${thm}° ± 1°. Determine whether the acceleration agrees with this.`,m:4}],
  p:[['A','p.d.',['The wire is uniform, so the p.d. along it is proportional to length (potential divider) (1)','As the loop moves from A towards B, the p.d. increases (1)','The trolley accelerates, so the p.d. increases at an increasing rate (1)']],
     ['B','Acceleration and velocity',[`Distance at 2.0 s $= \\dfrac{${F(Vs[4],3)}}{1.5}\\times${F(Lw,2)} = ${F(Vs[4]/Vc*Lw,3)}$ m (1)`,`$s = \\tfrac12at^2$ gives $a = ${F(a,3)}$ m s⁻² (1)`,`$v = at = ${F(a,3)}\\times${tq}$ (1)`,`$v = ${F(vq,2)}$ m s⁻¹ (1)`]],
     ['C','Angle',['For a friction-free slope $a = g\\sin\\theta$ (1)',`$\\sin\\theta = \\dfrac{${F(a,3)}}{9.81}$, so $\\theta = ${F(thr,1)}°$ (1)(1)`,ok?`${F(thr,1)}° is within ${thm}° ± 1°, so the measurement agrees (1)`:`${F(thr,1)}° is outside ${thm}° ± 1°, so the measurement does not agree (1)`]],
     ['X','Mistakes and misconceptions',['Using $v = s/t$ (the average speed) as the speed at an instant.','Using $\\cos\\theta$ for the component of $g$ along the slope.','Thinking the p.d. rises at a steady rate when the trolley is accelerating.']]]};
}}
