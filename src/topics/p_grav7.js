{id:'p_grav7',subj:'phys',name:'Gravitational Fields 7',sub:'Where the fields of two bodies cancel: field and potential there',gen(){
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

  const [A,MA,B,MB,d]=Pick(['the Earth',5.97e24,'the Moon',7.35e22,3.84e8],['the Sun',1.99e30,'the Earth',5.97e24,1.50e11],['Jupiter',1.90e27,'Io',8.93e22,4.22e8],['Saturn',5.68e26,'Titan',1.35e23,1.22e9],['Mars',6.42e23,'Phobos',1.07e16,9.38e6]);
  const k=Math.sqrt(MB/MA),x=d/(1+k),gA=GG*MA/(x*x),V=-GG*MA/x-GG*MB/(d-x),cap=s=>s[0].toUpperCase()+s.slice(1);
  return{q:[`The centres of ${A} (mass ${Sci(MA,3)} kg) and ${B} (mass ${Sci(MB,3)} kg) are ${Sci(d,3)} m apart. At one point on the line between them the resultant gravitational field strength is zero. (G = 6.67 × 10⁻¹¹ N m² kg⁻²)`,
   {t:`a) Calculate the distance of this point from the centre of ${A}.`,m:3},
   {t:`b) Calculate the field strength due to ${A} alone at this point.`,m:1},
   {t:'c) Calculate the gravitational potential at this point.',m:2},
   {t:'d) Explain why the potential is not zero although the field strength is zero.',m:1}],
  p:[['A','Position',[`$\\dfrac{GM_A}{x^2} = \\dfrac{GM_B}{(d - x)^2}$ (1)`,`$\\dfrac{d - x}{x} = \\sqrt{\\dfrac{M_B}{M_A}} = ${L(k,3)}$ (1)`,`$x = \\dfrac{d}{1 + ${L(k,3)}} = ${L(x,3)}\\text{ m}$ (1)`]],
     ['B','Field due to '+A,[`$g = \\dfrac{6.67\\times 10^{-11}\\times ${L(MA,3)}}{(${L(x,3)})^2} = ${L(gA,3)}\\text{ N kg}^{-1}$ (1)`]],
     ['C','Potential',['Potentials are scalars, so add them: $V = -\\dfrac{GM_A}{x} - \\dfrac{GM_B}{d - x}$ (1)',`$V = ${L(V,3)}\\text{ J kg}^{-1}$ (1)`]],
     ['D','Why not zero',['Field strength is the gradient of the potential; a zero gradient (a maximum on the potential graph) does not mean a zero value (1)']],
     ['X','Mistakes and misconceptions',['Thinking the point is halfway. It is much closer to the smaller mass.','Adding field strengths as if they point the same way. Between the bodies they point in opposite directions.','Treating potential as a vector, or thinking it is zero where the field is zero.','Forgetting that both potentials are negative, so they add to a larger negative value.']]]};
}}
