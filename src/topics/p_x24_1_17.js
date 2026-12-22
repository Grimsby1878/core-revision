{id:'p_x24_1_17',subj:'phys',name:'Momentum (Edexcel 2024 P1 Q17)',sub:'Based on Edexcel June 2024 Paper 1 Q17',gen(){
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

  const Ek=RS(5,9,0.1)*1e-13,ma=6.64e-27,p=Math.sqrt(2*ma*Ek),v=p/ma;
  return{q:[`An alpha particle (mass $6.64\\times 10^{-27}$ kg) has an initial kinetic energy of $${L(Ek,2)}$ J. It moves directly towards a gold nucleus.`,
   {t:'a) Determine the initial momentum of the alpha particle.',m:3},
   {t:'b) Calculate the initial speed of the alpha particle.',m:1},
   'The interaction is elastic and the alpha particle recoils.',
   {t:'c) State what is meant by an elastic interaction.',m:1},
   {t:'d) The alpha particle rebounds with almost the same speed. Calculate the change in its momentum.',m:2}],
  p:[['A','Momentum',['$E_k = \\dfrac{p^2}{2m}$ (1)',`$p = \\sqrt{2\\times 6.64\\times 10^{-27}\\times ${L(Ek,2)}}$ (1)`,`$p = ${L(p,2)}$ kg m s⁻¹ (1)`]],
     ['B','Speed',[`$v = \\dfrac{p}{m} = ${L(v,2)}$ m s⁻¹ (1)`]],
     ['C','Elastic',['Total kinetic energy is conserved (1)']],
     ['D','Change in momentum',['Momentum is a vector: it reverses direction (1)',`$\\Delta p = 2p = ${L(2*p,2)}$ kg m s⁻¹ (1)`]],
     ['X','Mistakes and misconceptions',['Using $p = 2mE_k$ without the square root.','Saying an elastic collision conserves momentum: all collisions do; elastic means kinetic energy is conserved.','Getting a change in momentum of zero by ignoring direction.']]]};
}}
