{id:'p_x21_2_mc',subj:'phys',name:'Materials Multiple Choice (Edexcel 2021 P2)',sub:'Based on Edexcel June 2021 Paper 2 Q3, Q4 and Q5',gen(){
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
  const ser=Pick(true,false);
  const q1=mc([['$\\dfrac{k}{2}$',ser],['$k$',0],['$2k$',!ser],['$4k$',0]]);
  const q2=mc([['$\\dfrac{E}{2}$',!ser],['$E$',0],['$2E$',ser],['$4E$',0]]);
  const m=RS(10,40,1),Lw=RS(1,3,0.1),A=RS(2,5,0.1),Ey=Pick(1.8,2.0,2.1),s1=`${m}\\times 9.81\\times ${F(Lw,1)}`,s2=`${Ey}\\times10^{11}\\times ${F(A,1)}\\times10^{-6}`;
  const q3=mc([[`$\\dfrac{${m}\\times ${F(Lw,1)}}{${s2}}$`,0],[`$\\dfrac{${s1}}{${s2}}$`,1],[`$\\dfrac{${s2}}{${m}\\times ${F(Lw,1)}}$`,0],[`$\\dfrac{${s2}}{${s1}}$`,0]]);
  return{q:[`Two identical springs, each of stiffness $k$, are joined ${ser?'end to end (in series)':'side by side (in parallel)'}. A force $F$ applied to ONE spring stores elastic strain energy $E$.`,
   {t:'1) What is the stiffness of the combination of springs?',m:1},...q1.lines,
   {t:'2) The same force $F$ is applied to the combination. What elastic strain energy is stored?',m:1},...q2.lines,
   {t:`3) A mass of ${m} kg hangs from a steel wire of length ${F(Lw,1)} m and cross-sectional area $${F(A,1)}\\times10^{-6}$ m². The Young modulus of steel is $${Ey}\\times10^{11}$ Pa. Which gives the extension, in m?`,m:1},...q3.lines],
  p:[['A','Question 1',[`${q1.ans} (1)`,ser?'In series each spring has the full force, so the extension doubles: stiffness halves.':'In parallel each spring takes half the force, so the extension halves: stiffness doubles.']],
     ['B','Question 2',[`${q2.ans} (1)`,`$E = \\tfrac12\\dfrac{F^2}{k}$: ${ser?'halving $k$ doubles the energy':'doubling $k$ halves the energy'}.`]],
     ['C','Question 3',[`${q3.ans} (1)`,'$\\Delta x = \\dfrac{Fl}{AE}$ with $F = mg$']],
     ['X','Mistakes and misconceptions',['Mixing up series and parallel rules for springs (they are the opposite of resistors).','Using the mass instead of the weight as the force.','Thinking the energy stored is the same whatever the stiffness.']]]};
}}
