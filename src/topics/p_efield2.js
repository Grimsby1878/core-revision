{id:'p_efield2',subj:'phys',name:'Electric Fields 2',sub:"Coulomb's law: two charged spheres and the zero-field point",gen(){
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

  let q1=RI(2,9)*10,q2=RI(2,9)*10;while(q2===q1)q2=RI(2,9)*10;
  const rcm=RI(5,20),r=rcm/100,Fo=KC*q1*1e-9*q2*1e-9/(r*r),n=Pick(2,3,4),x=r/(1+Math.sqrt(q2/q1));
  return{q:[`Two small conducting spheres carry charges of +${q1} nC (sphere A) and +${q2} nC (sphere B). Their centres are ${rcm} cm apart. Treat them as point charges.`,
   {t:'a) Calculate the force between the spheres.',m:2},
   {t:`b) The spheres are moved so that their separation is ${n} times larger. State the new force.`,m:1},
   {t:'c) There is a point on the line between the spheres where the electric field strength is zero. Calculate its distance from sphere A.',m:3},
   {t:'d) A student says the sphere with the larger charge exerts the larger force on the other sphere. Explain why the student is wrong.',m:1}],
  p:[['A','Coulomb force',['$F = \\dfrac{kQ_1Q_2}{r^2}$ (1)',`$F = \\dfrac{8.99\\times 10^{9}\\times ${q1}\\times 10^{-9}\\times ${q2}\\times 10^{-9}}{${r}^2} = ${L(Fo,3)}\\text{ N}$ (1)`]],
     ['B','Inverse square',[`$F \\propto \\dfrac{1}{r^2}$, so the force is divided by ${n*n}: $${L(Fo/(n*n),3)}\\text{ N}$ (1)`]],
     ['C','Zero-field point',[`At distance x from A: $\\dfrac{k\\,${q1}}{x^2} = \\dfrac{k\\,${q2}}{(${r} - x)^2}$ (1)`,`$\\dfrac{${r} - x}{x} = \\sqrt{\\dfrac{${q2}}{${q1}}} = ${F(Math.sqrt(q2/q1),3)}$ (1)`,`$x = \\dfrac{${r}}{1 + ${F(Math.sqrt(q2/q1),3)}} = ${L(x,3)}\\text{ m}$ (${Sig(x*100,3)} cm from A) (1)`]],
     ['D','Newton\'s third law',['The forces are a Newton\'s third law pair, so each sphere exerts a force of the same size on the other (1)']],
     ['X','Mistakes and misconceptions',['Forgetting to square r, or not converting cm to m and nC to C.','Thinking the larger charge feels (or exerts) the larger force. The two forces are always equal and opposite.','Expecting the zero-field point to be halfway. It is nearer the smaller charge.','Adding the fields instead of setting them equal: between two like charges the fields point in opposite directions.']]]};
}}
