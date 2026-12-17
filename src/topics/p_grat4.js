{id:'p_grat4',subj:'phys',name:'Diffraction 4',sub:'Electron diffraction by graphite: atomic spacing',gen(){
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

  const V=RS(2000,6000,500),h=6.63e-34,p=Math.sqrt(2*ME*QE*V),lam=h/p,d=Pick(2.13,1.23)*1e-10,th=Math.asin(lam/d),Lm=RS(0.12,0.18,0.01),r=RDv(Lm*Math.tan(2*th)*100,2),thc=Math.atan(r/100/Lm)/2,dc=lam/Math.sin(thc);
  return{q:[`Electrons accelerated through ${V} V pass through a thin graphite film and form rings on a screen ${F(Lm,2)} m beyond the film. The radius of the innermost ring is ${F(r,2)} cm. The beam is deflected through an angle 2θ, where d sin θ = λ. (h = 6.63 × 10⁻³⁴ J s, electron mass 9.11 × 10⁻³¹ kg, e = 1.60 × 10⁻¹⁹ C)`,
   {t:'a) Calculate the de Broglie wavelength of the electrons.',m:2},
   {t:'b) Calculate θ and hence the spacing d between the atomic layers.',m:3},
   {t:'c) State and explain what happens to the ring radius if the accelerating p.d. is increased.',m:2}],
  p:[['A','Wavelength',[`$p = \\sqrt{2meV} = ${L(p,3)}\\text{ kg m s}^{-1}$ (1)`,`$\\lambda = \\dfrac hp = ${L(lam,3)}\\text{ m}$ (1)`]],
     ['B','Spacing',[`$\\tan 2\\theta = \\dfrac{${F(r/100,4)}}{${F(Lm,2)}}$ (1)`,`$\\theta = ${F(thc*180/Math.PI,2)}°$ (1)`,`$d = \\dfrac{\\lambda}{\\sin\\theta} = ${L(dc,3)}\\text{ m}$ (1)`]],
     ['C','Higher p.d.',['The electrons have more momentum, so a shorter de Broglie wavelength (1)','They are diffracted less, so the rings get smaller (1)']],
     ['X','Mistakes and misconceptions',['Using the ring angle as θ: the beam turns through 2θ.','Thinking faster electrons diffract more.','Forgetting that rings (not spots) appear because the graphite crystals are randomly oriented.']]]};
}}
