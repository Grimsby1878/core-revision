{id:'p_space5',subj:'phys',name:'Space 5',sub:'Red shift and the Hubble law',gen(){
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

  const [ln,l0]=Pick(['hydrogen-alpha',656.3],['hydrogen-beta',486.1],['calcium K',393.4]),H0=Pick(68,70,71,73),v=RS(1000,30000,500)*1e3,z=v/3e8,lo=RDv(l0*(1+z),1),zc=(lo-l0)/l0,vc=zc*3e8,dMpc=vc/1000/H0;
  return{q:[`In the spectrum of a distant galaxy, the ${ln} line (laboratory wavelength ${l0} nm) is observed at ${lo} nm. Take the Hubble constant as ${H0} km s⁻¹ Mpc⁻¹. (c = 3.00 × 10⁸ m s⁻¹, 1 Mpc = 3.09 × 10²² m)`,
   {t:'a) Calculate the red shift z.',m:1},
   {t:'b) Calculate the speed at which the galaxy is moving away.',m:2},
   {t:'c) Calculate the distance to the galaxy in Mpc and in metres.',m:2},
   {t:'d) Explain why the observed wavelength is longer than the laboratory value.',m:1}],
  p:[['A','Red shift',[`$z = \\dfrac{\\Delta\\lambda}{\\lambda} = \\dfrac{${F(lo-l0,1)}}{${l0}} = ${L(zc,3)}$ (1)`]],
     ['B','Speed',['$z \\approx \\dfrac{v}{c}$ (1)',`$v = ${L(zc,3)}\\times 3.00\\times 10^{8} = ${L(vc,3)}\\text{ m s}^{-1}$ (1)`]],
     ['C','Distance',[`$d = \\dfrac{v}{H_0} = \\dfrac{${L(vc/1000,3)}\\text{ km s}^{-1}}{${H0}} = ${Sig(dMpc,3)}\\text{ Mpc}$ (1)`,`$= ${L(dMpc*3.09e22,3)}\\text{ m}$ (1)`]],
     ['D','Why longer',['The galaxy is moving away (space is expanding), which stretches the waves we receive (1)']],
     ['X','Mistakes and misconceptions',['Using the observed wavelength instead of the laboratory wavelength in z = Δλ/λ.','Mixing units of H₀: v must be in km s⁻¹ to give d in Mpc.','Thinking the galaxy is moving through space away from us at the centre. All distant galaxies recede because space itself expands.']]]};
}}
