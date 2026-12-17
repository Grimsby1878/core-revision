{id:'p_mat6',subj:'phys',name:'Materials 6',sub:'Springs in series and parallel',gen(){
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

  const k1=RS(20,80,5),k2=RS(20,80,5),W=RS(2,8,0.5),kp=k1+k2,ks=k1*k2/(k1+k2),xp=W/kp,xs=W/ks,Es=0.5*W*xs;
  return{q:[`Two springs obey Hooke’s law. Spring A has stiffness ${k1} N m⁻¹ and spring B has stiffness ${k2} N m⁻¹. A weight of ${F(W,1)} N is hung from them.`,
   {t:'a) The springs are joined side by side (in parallel) and share the load. Calculate the combined stiffness and the extension.',m:2},
   {t:'b) The springs are joined end to end (in series). Calculate the combined stiffness and the total extension.',m:3},
   {t:'c) Calculate the elastic potential energy stored in the series arrangement.',m:2},
   {t:'d) State the extension of spring A alone in the series arrangement.',m:1}],
  p:[['A','Parallel',[`$k = ${k1} + ${k2} = ${kp}\\text{ N m}^{-1}$ (1)`,`$x = \\dfrac{${F(W,1)}}{${kp}} = ${Sig(xp,3)}\\text{ m}$ (1)`]],
     ['B','Series',['Each spring carries the full load, so extensions add (1)',`$\\dfrac1k = \\dfrac1{${k1}} + \\dfrac1{${k2}}$, $k = ${Sig(ks,3)}\\text{ N m}^{-1}$ (1)`,`$x = \\dfrac{${F(W,1)}}{${Sig(ks,3)}} = ${Sig(xs,3)}\\text{ m}$ (1)`]],
     ['C','Energy',['$E = \\tfrac12 Fx$ (1)',`$E = 0.5\\times ${F(W,1)}\\times ${Sig(xs,3)} = ${Sig(Es,3)}\\text{ J}$ (1)`]],
     ['D','Spring A',[`$x_A = \\dfrac{${F(W,1)}}{${k1}} = ${Sig(W/k1,3)}\\text{ m}$ (1)`]],
     ['X','Mistakes and misconceptions',['Swapping the rules: stiffnesses add in parallel, not in series (the opposite of resistors).','Halving the load in series. Each spring in series carries the whole load.','Using $E = Fx$ instead of $\\tfrac12 Fx$.']]]};
}}
