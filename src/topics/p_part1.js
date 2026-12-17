{id:'p_part1',subj:'phys',name:'Particle Physics 1',sub:'de Broglie wavelength of electrons and protons',gen(){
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

  const V=RS(100,5000,100),h=6.63e-34,p=Math.sqrt(2*ME*QE*V),lam=h/p,vp=h/(MP*lam),d=Pick(0.1,0.2,0.3)*1e-9;
  return{q:[`Electrons are accelerated from rest through a p.d. of ${V} V and directed at a thin crystal, where the atoms are about ${Sci(d,1)} m apart. (h = 6.63 × 10⁻³⁴ J s, electron mass 9.11 × 10⁻³¹ kg, proton mass 1.67 × 10⁻²⁷ kg, e = 1.60 × 10⁻¹⁹ C)`,
   {t:'a) Show that the momentum of each electron is p = √(2meV), and calculate it.',m:3},
   {t:'b) Calculate the de Broglie wavelength of the electrons.',m:1},
   {t:'c) Explain whether the electrons will be diffracted noticeably by the crystal.',m:1},
   {t:'d) Calculate the speed a proton would need to have the same de Broglie wavelength.',m:2},
   {t:'e) State what electron diffraction shows about the nature of electrons.',m:1}],
  p:[['A','Momentum',['$eV = \\tfrac12mv^2 = \\dfrac{p^2}{2m}$, so $p = \\sqrt{2meV}$ (1)',`$p = \\sqrt{2\\times 9.11\\times 10^{-31}\\times 1.60\\times 10^{-19}\\times ${V}}$ (1)`,`$p = ${L(p,3)}\\text{ kg m s}^{-1}$ (1)`]],
     ['B','Wavelength',[`$\\lambda = \\dfrac{h}{p} = \\dfrac{6.63\\times 10^{-34}}{${L(p,3)}} = ${L(lam,3)}\\text{ m}$ (1)`]],
     ['C','Diffraction?',[`Yes: the wavelength (${Sci(lam,2)} m) is similar to (or smaller than but close to) the atomic spacing, so diffraction is noticeable (1)`]],
     ['D','Proton speed',[`$v = \\dfrac{h}{m\\lambda} = \\dfrac{6.63\\times 10^{-34}}{1.67\\times 10^{-27}\\times ${L(lam,3)}} = ${L(vp,3)}\\text{ m s}^{-1}$ (1)(1)`]],
     ['E','Nature',['Electrons (particles) also behave as waves: wave–particle duality (1)']],
     ['X','Mistakes and misconceptions',['Using λ = h/(mv) with v found wrongly, e.g. from v = eV/m.','Thinking diffraction needs the wavelength to equal the gap exactly. It is strongest when they are of similar size.','Thinking faster electrons have longer wavelengths. Larger momentum means shorter wavelength.']]]};
}}
