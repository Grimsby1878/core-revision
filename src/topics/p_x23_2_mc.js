{id:'p_x23_2_mc',subj:'phys',name:'Materials Multiple Choice (Edexcel 2023 P2)',sub:'Based on Edexcel June 2023 Paper 2 Q1, Q4 and Q5',gen(){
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
  const sh=Pick(['sphere of radius $r$','\\tfrac43\\pi r^3'],['cube of side $a$','a^3'],['cylinder of radius $r$ and length $l$','\\pi r^2 l']);
  const q1=mc([[`$${sh[1]}\\rho_M$`,0],[`$${sh[1]}\\rho_M g$`,0],[`$${sh[1]}\\rho_L g$`,1],[`$${sh[1]}(\\rho_M - \\rho_L) g$`,0]]);
  const [ka,kl]=Pick([2,2],[2,4],[3,3],[2,1],[4,2],[3,6]),r=kl/ka,fx=x=>x===1?'x':(Number.isInteger(x)?`${x}x`:`\\dfrac{x}{${Math.round(1/x)}}`);
  const opts=[...new Set([r,ka*kl,r*2,kl,1/ka,ka,r/2,4*r,r*4/3].map(x=>+x.toFixed(4)))];const q2=mc([[`$${fx(r)}$`,1],...opts.filter(x=>Math.abs(x-r)>1e-6).slice(0,3).map(x=>[`$${fx(x)}$`,0])]);
  const st=Pick(['increasing velocity',0],['constant (terminal) velocity',1]);
  const q3=mc([['$F + U = W$',st[1]===1],['$F = W + U$',0],['$F + W < U$',0],['$F + U < W$',st[1]===0]]);
  return{q:[{t:`1) A ${sh[0]}, made of material of density $\\rho_M$, is fully immersed in a liquid of density $\\rho_L$. Which expression gives the upthrust?`,m:1},...q1.lines,
   {t:`2) Wire Y (area $A$, length $l$) is joined end to end with wire Z (area $${ka}A$, length $${kl}l$) of the same material. Z is fixed and a force $F$ pulls on Y. Y extends by $x$. What is the extension of Z?`,m:1},...q2.lines,
   {t:`3) A raindrop falls through air with ${st[0]}. The forces on it are weight $W$, upthrust $U$ and drag $F$. Which is correct?`,m:1},...q3.lines],
  p:[['A','Question 1',[`${q1.ans} (1)`,'Upthrust = weight of liquid displaced = volume × $\\rho_L$ × $g$']],
     ['B','Question 2',[`${q2.ans} (1)`,`Same force in both wires; $\\Delta x = \\dfrac{Fl}{AE}$, so the extension is multiplied by $\\dfrac{${kl}}{${ka}}$`]],
     ['C','Question 3',[`${q3.ans} (1)`,st[1]?'No resultant force at terminal velocity, so the upward forces balance the weight':'Accelerating downwards, so the upward forces are less than the weight']],
     ['X','Mistakes and misconceptions',['Using the density of the object instead of the fluid for upthrust.','Thinking the force is shared between wires in series: each carries the full force.','Thinking drag is zero while the drop is still speeding up.']]]};
}}
