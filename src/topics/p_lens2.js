{id:'p_lens2',subj:'phys',name:'Refraction and Lenses 2',sub:'Critical angle and total internal reflection',gen(){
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

  const [a,n1,b,n2]=Pick(['glass',1.50,'air',1.00],['glass',1.52,'water',1.33],['diamond',2.42,'air',1.00],['water',1.33,'air',1.00],['fibre core',1.48,'cladding',1.46]),C=Math.asin(n2/n1)*180/Math.PI,t=RDv(C+Pick(-8,-4,4,8),0),tir=t>C;
  return{q:[`Light travels in ${a} (n = ${n1}) towards a boundary with ${b} (n = ${F(n2,2)}).`,
   {t:'a) Calculate the critical angle.',m:2},
   {t:`b) A ray meets the boundary at ${t}° to the normal. State what happens, and explain.`,m:2},
   {t:'c) State the two conditions for total internal reflection.',m:2}],
  p:[['A','Critical angle',['$\\sin C = \\dfrac{n_2}{n_1}$ (1)',`$\\sin C = \\dfrac{${F(n2,2)}}{${n1}}$, so $C = ${F(C,1)}°$ (1)`]],
     ['B','At '+t+'°',[tir?'Total internal reflection: the angle of incidence is greater than the critical angle (1)':'It is mostly refracted out into the second material (with some partial reflection) (1)',tir?'So no light is refracted out; all is reflected back into the denser material (1)':`The angle of incidence is less than the critical angle of ${F(C,1)}° (1)`]],
     ['C','Conditions',['Light must be travelling from a higher to a lower refractive index (1)','The angle of incidence must be greater than the critical angle (1)']],
     ['X','Mistakes and misconceptions',['Putting the larger index on top of the fraction: sin C must be less than 1.','Thinking TIR can happen going into a denser material.','Thinking there is no reflection at all below the critical angle. Some light is always partially reflected.']]]};
}}
