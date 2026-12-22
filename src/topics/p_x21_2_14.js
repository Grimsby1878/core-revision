{id:'p_x21_2_14',subj:'phys',name:'Fluids (Edexcel 2021 P2 Q14)',sub:'Based on Edexcel June 2021 Paper 2 Q14',gen(){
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

  const r=RS(1.2,2,0.05)*1e-3,V=4/3*Math.PI*r**3,rs=7800,m=rs*V,ro=918,oils=[['Corn',0.0447],['Hazelnut',0.0504],['Sunflower',0.0414],['Olive',0.0583]],k=Pick(0,1,2,3),vt=(m*g-ro*V*g)/(6*Math.PI*oils[k][1]*r),eta=(m*g-ro*V*g)/(6*Math.PI*r*+vt.toFixed(3));
  return{q:['A student measured the terminal velocity of a steel sphere falling through oil.',
   TB(['Quantity','Value'],[['radius of sphere',`${F(r*1000,2)} mm`],['volume of sphere',`${Sci(V,3)} m³`],['mass of sphere',`${Sci(m,3)} kg`],['terminal velocity',`${F(vt,3)} m s⁻¹`]]),
   TB(['Oil','Density at 26 °C / kg m⁻³','Viscosity at 26 °C / Pa s'],oils.map(o=>[o[0],'918',String(o[1])])),
   {t:'a) Identify which oil the student used.',m:4},
   {t:'b) Explain the effect of doing the investigation with the oil at a lower temperature.',m:2}],
  p:[['A','Which oil',['At terminal velocity: weight = upthrust + drag (1)',`Weight $= ${L(m*g,3)}$ N; upthrust $= 918\\times ${L(V,3)}\\times 9.81 = ${L(ro*V*g,3)}$ N (1)`,`$\\eta = \\dfrac{W - U}{6\\pi rv} = ${Sig(eta,3)}$ Pa s (1)`,`This matches ${oils[k][0]} oil (1)`]],
     ['B','Lower temperature',['The viscosity of the oil would be greater (1)','So the drag would be greater and the terminal velocity smaller (1)']],
     ['X','Mistakes and misconceptions',['Forgetting the upthrust in the force balance.','Using the diameter in Stokes\' law.','Thinking viscosity decreases when liquids get colder.']]]};
}}
