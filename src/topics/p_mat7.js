{id:'p_mat7',subj:'phys',name:'Materials 7',sub:'Elastic strain energy and a catapult',gen(){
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

  const Fm=RS(20,60,2),x=RS(0.10,0.25,0.01),m=RS(20,60,5),k=Fm/x,E=0.5*Fm*x,v=Math.sqrt(2*E/(m/1000)),ef=RS(55,80,5),va=v*Math.sqrt(ef/100),vm=RDv(va,1),eff=0.5*(m/1000)*vm*vm/E*100;
  return{q:[`A catapult band obeys Hooke’s law. A force of ${Fm} N stretches it by ${Sig(x*100,2)} cm. It fires a stone of mass ${m} g.`,
   {t:'a) Calculate the stiffness of the band.',m:1},
   {t:'b) Calculate the elastic strain energy stored at this extension.',m:2},
   {t:'c) Calculate the launch speed of the stone if all the stored energy becomes kinetic energy of the stone.',m:2},
   {t:`d) The actual launch speed is ${F(vm,1)} m s⁻¹. Calculate the efficiency of the catapult.`,m:2},
   {t:'e) Explain why the band warms up after many shots.',m:1}],
  p:[['A','Stiffness',[`$k = \\dfrac{F}{x} = \\dfrac{${Fm}}{${F(x,2)}} = ${Sig(k,3)}\\text{ N m}^{-1}$ (1)`]],
     ['B','Energy',['Area under the force–extension graph: $E = \\tfrac12 Fx$ (1)',`$E = 0.5\\times ${Fm}\\times ${F(x,2)} = ${Sig(E,3)}\\text{ J}$ (1)`]],
     ['C','Speed',[`$\\tfrac12 mv^2 = ${Sig(E,3)}$ (1)`,`$v = \\sqrt{\\dfrac{2\\times ${Sig(E,3)}}{${F(m/1000,3)}}} = ${Sig(v,3)}\\text{ m s}^{-1}$ (1)`]],
     ['D','Efficiency',[`$E_k = 0.5\\times ${F(m/1000,3)}\\times ${F(vm,1)}^2 = ${Sig(0.5*(m/1000)*vm*vm,3)}\\text{ J}$ (1)`,`efficiency $= ${Sig(eff,2)}\\%$ (1)`]],
     ['E','Warming',['Rubber shows hysteresis: less energy is returned on unloading than was stored on loading, and the difference becomes internal (thermal) energy (1)']],
     ['X','Mistakes and misconceptions',['Using $E = Fx$, which doubles the energy.','Leaving the mass in grams.','Assuming the band and the air take no energy, then being surprised the measured speed is lower.']]]};
}}
