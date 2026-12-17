{id:'p_fluid6',subj:'phys',name:'Fluids 6',sub:'Helium balloon upthrust',gen(){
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

  const r=RS(0.8,1.5,0.1),V=4/3*Math.PI*r**3,ra=1.29,rh=0.18,me=RS(0.3,1.0,0.1),U=ra*V*g,mh=rh*V,ml=ra*V-mh-me,mL=RDv(ml/2,2),mt=mh+me+mL,acc=(U-mt*g)/mt;
  return{q:[`A spherical weather balloon of radius ${F(r,1)} m is filled with helium. The empty balloon has a mass of ${F(me,1)} kg. (density of air = 1.29 kg m⁻³, density of helium = 0.18 kg m⁻³)`,
   {t:'a) Calculate the volume of the balloon.',m:1},
   {t:'b) Calculate the upthrust on the balloon.',m:2},
   {t:'c) Calculate the largest mass of equipment the balloon can lift.',m:2},
   {t:`d) A load of ${F(mL,2)} kg is attached. Calculate the initial upward acceleration, ignoring air resistance.`,m:2},
   {t:'e) Explain why the acceleration falls as the balloon rises.',m:2}],
  p:[['A','Volume',[`$V = \\tfrac43\\pi (${F(r,1)})^3 = ${Sig(V,3)}\\text{ m}^3$ (1)`]],
     ['B','Upthrust',['Upthrust = weight of air displaced (1)',`$U = 1.29\\times ${Sig(V,3)}\\times 9.81 = ${Sig(U,3)}\\text{ N}$ (1)`]],
     ['C','Largest load',[`mass of helium $= 0.18\\times ${Sig(V,3)} = ${Sig(mh,3)}\\text{ kg}$ (1)`,`mass of air displaced $= 1.29\\times ${Sig(V,3)} = ${Sig(ra*V,3)}\\text{ kg}$, so load $= ${Sig(ra*V,3)} - ${Sig(mh,3)} - ${F(me,1)} = ${Sig(ml,3)}\\text{ kg}$ (1)`]],
     ['D','Acceleration',[`total mass $= ${Sig(mt,3)}\\text{ kg}$, resultant force $= ${Sig(U,3)} - ${Sig(mt*g,3)} = ${Sig(U-mt*g,3)}\\text{ N}$ (1)`,`$a = \\dfrac{${Sig(U-mt*g,3)}}{${Sig(mt,3)}} = ${Sig(acc,2)}\\text{ m s}^{-2}$ (1)`]],
     ['E','Acceleration falls',['As it speeds up, air resistance (drag) increases (1)','Higher up the air is less dense, so the upthrust is smaller (1)']],
     ['X','Mistakes and misconceptions',['Forgetting the weight of the helium itself.','Using the density of helium for the upthrust. Upthrust uses the fluid displaced, which is air.','Thinking a balloon rises because helium "pulls up". It is the pressure difference in the air around it.']]]};
}}
