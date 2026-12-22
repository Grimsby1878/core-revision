{id:'p_x18_3_06',subj:'phys',name:'Materials (Edexcel 2018 P3 Q6)',sub:'Based on Edexcel June 2018 Paper 3 Q6',gen(){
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

  const k=RS(20,60,5),R=RS(10,50,5),Fz=RS(2,6,0.5);
  return{q:['A student suggests that two springs in parallel could be a model for two resistors in parallel.',
   {t:'a) Derive an expression for the effective resistance of two resistors $R_1$ and $R_2$ in parallel.',m:3},
   {t:`b) Two identical springs of stiffness ${k} N m⁻¹ are in parallel, and two identical ${R} Ω resistors are in parallel. Calculate the effective stiffness and the effective resistance.`,m:2},
   {t:`c) A force of ${F(Fz,1)} N is applied to the springs. Calculate the extension.`,m:1},
   {t:'d) Assess the validity of the student\'s suggestion.',m:4}],
  p:[['A','Parallel resistors',['Same p.d. $V$ across each; total current $I = I_1 + I_2$ (1)','$\\dfrac{V}{R} = \\dfrac{V}{R_1} + \\dfrac{V}{R_2}$ (1)','$\\dfrac{1}{R} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2}$ (1)']],
     ['B','Values',[`Springs: $k_{eff} = k + k = ${2*k}$ N m⁻¹ (1)`,`Resistors: $R_{eff} = \\dfrac{${R}}{2} = ${R/2}$ Ω (1)`]],
     ['C','Extension',[`$\\Delta x = \\dfrac{${F(Fz,1)}}{${2*k}} = ${Sig(Fz/(2*k),3)}$ m (1)`]],
     ['D','Assess',['For springs in parallel the extension is the same and the forces add; for resistors the p.d. is the same and the currents add (1)','So force ↔ current and extension ↔ p.d. (1)','Stiffness $F/\\Delta x$ then corresponds to $I/V = 1/R$ (conductance), not resistance (1)','So stiffnesses add like conductances: the model works only if spring stiffness is compared with $1/R$ (1)']],
     ['X','Mistakes and misconceptions',['Thinking springs in parallel follow the $1/k$ rule like resistors.','Thinking the force on each parallel spring is the full force.','Matching stiffness with resistance instead of with conductance.']]]};
}}
