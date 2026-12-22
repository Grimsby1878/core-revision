{id:'p_x22_1_mc',subj:'phys',name:'Mechanics Multiple Choice (Edexcel 2022 P1, P2)',sub:'Based on Edexcel June 2022 Paper 1 Q2 and Q3 and Paper 2 Q1',gen(){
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

  const shf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},AB='ABCD',mc=o0=>{const o=shf(o0);return{lines:o.map((x,i)=>`${AB[i]}  ${x[0]}`),ans:AB[o.findIndex(x=>x[1])]}};
  const w=Pick(0,1);
  const q1=w?mc([['$v = \\dfrac{p^2}{m}$',0],['$v = \\sqrt{\\dfrac{2E_k}{m}}$',1],['$v = \\dfrac{E_k}{2p}$',0],['$v = \\dfrac{2E_k}{pm}$',0]]):mc([['$v = \\dfrac{p^2}{m}$',0],['$v = \\dfrac{2E_k}{m}$',0],['$v = \\dfrac{E_k}{2p}$',0],['$v = \\dfrac{2E_k}{p}$',1]]);
  const q2=mc([['The acceleration has magnitude $g$ throughout.',0],['The horizontal component of velocity is constant.',0],['The time to reach maximum height is $\\dfrac{v}{g}$.',0],['The maximum height depends on both $u$ and $v$.',1]]);
  const q3=mc([['$a$ decreases to zero',1],['$a$ increases to a maximum',0],['$a$ is constant and equal to $g$',0],['$a$ is constant but less than $g$',0]]);
  return{q:[{t:'1) Which expression gives the speed $v$ of a non-relativistic particle in terms of its kinetic energy $E_k$, momentum $p$ and mass $m$?',m:1},...q1.lines,
   {t:'2) A ball is thrown with an initial horizontal velocity component $u$ and vertical component $v$. Air resistance is negligible. Which statement is NOT correct?',m:1},...q2.lines,
   {t:`3) A skydiver falls from rest and reaches terminal velocity before opening her parachute. Which describes her vertical acceleration before the parachute opens?`,m:1},...q3.lines],
  p:[['A','Question 1',[`${q1.ans} (1)`,'$E_k = \\tfrac12 mv^2$ and $p = mv$, so $\\dfrac{2E_k}{p} = \\dfrac{mv^2}{mv} = v$; also $v = \\sqrt{2E_k/m}$']],
     ['B','Question 2',[`${q2.ans} (1)`,'The maximum height depends only on the vertical component: $h = \\dfrac{v^2}{2g}$']],
     ['C','Question 3',[`${q3.ans} (1)`,'As speed increases, drag increases, so the resultant force and acceleration fall until they reach zero at terminal velocity']],
     ['X','Mistakes and misconceptions',['Thinking the horizontal speed affects how high a projectile goes.','Thinking the acceleration is zero at the top of the flight: it is still $g$.','Thinking acceleration stays at $g$ all the way down.']]]};
}}
