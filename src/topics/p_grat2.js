{id:'p_grat2',subj:'phys',name:'Diffraction 2',sub:'Core practical: wavelength of a laser',gen(){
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

  const N=Pick(300,500,600),lam=Pick(532,633,650),D=RS(1.0,2.5,0.1),d=1e-3/N,th=Math.asin(lam*1e-9/d),x=RDv(D*Math.tan(th)*100,1),thc=Math.atan(x/100/D),lc=d*Math.sin(thc);
  return{q:[`A laser beam passes through a grating with ${N} lines per mm to a screen ${F(D,1)} m away. The two first-order spots are ${F(2*x,1)} cm apart.`,
   {t:'a) Calculate the angle of the first-order maximum.',m:2},
   {t:'b) Calculate the wavelength of the laser light.',m:2},
   {t:'c) Suggest two ways to reduce the percentage uncertainty.',m:2},
   {t:'d) State one safety precaution.',m:1}],
  p:[['A','Angle',[`Distance from centre to one spot $= ${F(x,1)}$ cm (1)`,`$\\tan\\theta = \\dfrac{${F(x/100,3)}}{${F(D,1)}}$, so $\\theta = ${F(thc*180/Math.PI,1)}°$ (1)`]],
     ['B','Wavelength',[`$d = ${L(d,3)}$ m; $\\lambda = d\\sin\\theta$ (1)`,`$\\lambda = ${L(lc,3)}\\text{ m}$ (${F(lc*1e9,0)} nm) (1)`]],
     ['C','Reduce uncertainty',['Any two: measure between spots on both sides (2x) and halve; use a larger D; use higher orders; repeat and average (1)(1)']],
     ['D','Safety',['Never look along the beam; avoid reflective surfaces; use a low-power (class 2) laser (1)']],
     ['X','Mistakes and misconceptions',['Using the distance between the two first-order spots as x. Halve it to measure from the centre.','Using sin θ ≈ x/D when the angle is large.']]]};
}}
