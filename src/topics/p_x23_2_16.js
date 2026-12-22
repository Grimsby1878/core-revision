{id:'p_x23_2_16',subj:'phys',name:'Materials (Edexcel 2023 P2 Q16)',sub:'Based on Edexcel June 2023 Paper 2 Q16',gen(){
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

  const M=RS(900,1500,50),x=RS(120,180,2),k=M*g/4/(x/1000),f=Math.sqrt(k/(M/4))/(2*Math.PI);
  return{q:[`A car has a spring at each wheel. The car, of mass ${M} kg, is stationary, and each spring is compressed by ${x} mm by a quarter of the car's weight. Each spring is well within its limit of proportionality and its elastic limit.`,
   {t:'a) State what is meant by "within the elastic limit".',m:1},
   {t:`b) Show that the stiffness of each spring is about ${Sig(k,2)} N m⁻¹.`,m:3},
   {t:'c) Calculate the elastic strain energy stored in each spring.',m:2},
   {t:'d) The car body is pushed down a little and released, so it oscillates with simple harmonic motion. Determine the frequency of the oscillations.',m:3}],
  p:[['A','Elastic limit',['When the force is removed, the spring returns to its original length (no permanent deformation) (1)']],
     ['B','Stiffness',[`Force on each spring $= \\dfrac{${M}\\times 9.81}{4} = ${Sig(M*g/4,3)}$ N (1)`,`$k = \\dfrac{F}{\\Delta x} = \\dfrac{${Sig(M*g/4,3)}}{${F(x/1000,3)}}$ (1)`,`$k = ${Sig(k,3)}$ N m⁻¹ (1)`]],
     ['C','Strain energy',[`$E = \\tfrac12 F\\Delta x = \\tfrac12\\times ${Sig(M*g/4,3)}\\times ${F(x/1000,3)}$ (1)`,`$E = ${Sig(0.5*M*g/4*x/1000,3)}$ J (1)`]],
     ['D','Frequency',[`Each spring supports $\\dfrac{${M}}{4} = ${M/4}$ kg (1)`,`$T = 2\\pi\\sqrt{\\dfrac{m}{k}} = ${Sig(1/f,3)}$ s (1)`,`$f = \\dfrac{1}{T} = ${Sig(f,2)}$ Hz (1)`]],
     ['X','Mistakes and misconceptions',['Using the whole weight of the car on one spring.','Leaving the compression in mm.','Using $E = F\\Delta x$ without the $\\tfrac12$.']]]};
}}
