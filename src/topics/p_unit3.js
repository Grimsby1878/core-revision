{id:'p_unit3',subj:'phys',name:'Units and Uncertainties 3',sub:'Combining uncertainties: density of a cylinder',gen(){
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

  const [mat,rt]=Pick(['aluminium',2700],['brass',8500],['steel',7850],['copper',8960]),l=RS(30,60,1),dmm=RS(12.0,25.0,0.1),V=Math.PI*(dmm/2000)**2*(l/1000),m=RDv(rt*V*1000*(1+(Math.random()-0.5)*0.05),1),ul=0.5,ud=0.02,um=0.1,pl=ul/l*100,pd=ud/dmm*100,pm=um/m*100,pt=pm+pl+2*pd,ro=m/1000/V;
  return{q:[`A student measures a ${mat} cylinder. Length = ${l}.0 ± ${ul} mm (ruler), diameter = ${F(dmm,2)} ± ${ud} mm (vernier calipers), mass = ${F(m,1)} ± ${um} g (balance).`,
   {t:'a) Calculate the density of the cylinder in kg m⁻³.',m:3},
   {t:'b) Calculate the percentage uncertainty in each measurement.',m:2},
   {t:'c) Calculate the percentage uncertainty in the density, and hence the absolute uncertainty.',m:2},
   {t:`d) The accepted value for ${mat} is ${rt} kg m⁻³. State whether the result agrees with it.`,m:1}],
  p:[['A','Density',[`$V = \\pi\\left(\\dfrac{${L(dmm/1000,3)}}{2}\\right)^2\\times ${L(l/1000,2)} = ${L(V,3)}\\text{ m}^3$ (1)`,`$m = ${L(m/1000,3)}\\text{ kg}$ (1)`,`$\\rho = \\dfrac{m}{V} = ${Sig(ro,3)}\\text{ kg m}^{-3}$ (1)`]],
     ['B','Percentages',[`length ${F(pl,2)}%, diameter ${F(pd,2)}% (1)`,`mass ${F(pm,2)}% (1)`]],
     ['C','Density uncertainty',[`diameter is squared so its percentage doubles: ${F(pm,2)} + ${F(pl,2)} + 2 × ${F(pd,2)} = ${F(pt,1)}% (1)`,`$\\Delta\\rho = ${F(pt/100,3)}\\times ${Sig(ro,3)} = \\pm ${Sig(pt/100*ro,2)}\\text{ kg m}^{-3}$ (1)`]],
     ['D','Agreement',[Math.abs(ro-rt)<=pt/100*ro?`Yes: ${rt} lies within ${Sig(ro,3)} ± ${Sig(pt/100*ro,2)} (1)`:`No: ${rt} lies outside ${Sig(ro,3)} ± ${Sig(pt/100*ro,2)} (1)`]],
     ['X','Mistakes and misconceptions',['Adding absolute uncertainties when quantities are multiplied or divided. Add percentages instead.','Forgetting to double the percentage uncertainty for a squared quantity.','Using the radius uncertainty as the diameter uncertainty without halving both.']]]};
}}
