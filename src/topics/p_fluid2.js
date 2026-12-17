{id:'p_fluid2',subj:'phys',name:'Fluids 2',sub:'Upthrust from newtonmeter readings',gen(){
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

  const rs=Pick(2700,4500,7850,8900),Vc=RS(60,200,10),W=RDv(rs*Vc*1e-6*g,2),U=RDv(1000*Vc*1e-6*g,2),W2=RDv(W-U,2),U2=W-W2,Vm=U2/(1000*g),ro=W/(g*Vm),rl=Pick(800,850,920),W3=W-rl*Vm*g;
  return{q:[`A metal block hangs from a newtonmeter. The reading is ${F(W,2)} N in air and ${F(W2,2)} N when the block is completely under water. (density of water = 1000 kg m⁻³, g = 9.81 N kg⁻¹)`,
   {t:'a) Explain why the reading is lower in water.',m:2},
   {t:'b) Calculate the upthrust on the block.',m:1},
   {t:'c) Calculate the volume of the block.',m:2},
   {t:'d) Calculate the density of the metal.',m:2},
   {t:`e) Calculate the newtonmeter reading when the block is fully under oil of density ${rl} kg m⁻³.`,m:2}],
  p:[['A','Why lower',['The water pressure increases with depth, so the upward force on the bottom of the block is bigger than the downward force on the top (1)','This resultant upward force (upthrust) supports part of the weight, so the newtonmeter pulls less (1)']],
     ['B','Upthrust',[`$U = ${F(W,2)} - ${F(W2,2)} = ${F(U2,2)}\\text{ N}$ (1)`]],
     ['C','Volume',['Upthrust = weight of water displaced: $U = \\rho V g$ (1)',`$V = \\dfrac{${F(U2,2)}}{1000\\times 9.81} = ${L(Vm,3)}\\text{ m}^3$ (1)`]],
     ['D','Density',[`$m = \\dfrac{${F(W,2)}}{9.81} = ${Sig(W/g,3)}\\text{ kg}$ (1)`,`$\\rho = \\dfrac{m}{V} = ${Sig(ro,3)}\\text{ kg m}^{-3}$ (1)`]],
     ['E','In oil',[`$U = ${rl}\\times ${L(Vm,3)}\\times 9.81 = ${Sig(rl*Vm*g,3)}\\text{ N}$ (1)`,`reading $= ${F(W,2)} - ${Sig(rl*Vm*g,3)} = ${F(W3,2)}\\text{ N}$ (1)`]],
     ['X','Mistakes and misconceptions',['Thinking upthrust depends on the density of the object. It depends on the density of the fluid and the volume displaced.','Thinking upthrust grows the deeper the block goes. Once it is fully under, the upthrust stays the same.','Using the mass of water displaced instead of its weight.']]]};
}}
