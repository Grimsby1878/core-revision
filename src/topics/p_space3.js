{id:'p_space3',subj:'phys',name:'Space 3',sub:'Standard candles: distance from intensity',gen(){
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

  const [ty,Lum]=Pick(['Cepheid variable',RS(1,30,1)*1e3*3.83e26],['type Ia supernova',RS(3,6,0.5)*1e9*3.83e26]),dpc=ty[0]==='C'?RS(1,50,1)*1e3:RS(10,500,10)*1e6,d=dpc*3.09e16,I=Lum/(4*Math.PI*d*d),Ir=P(I,3),dc=Math.sqrt(Lum/(4*Math.PI*Ir));
  return{q:[`A ${ty} is known to have a luminosity of ${Sci(Lum,3)} W. The intensity of its radiation measured at the Earth is ${Sci(Ir,3)} W m⁻². (1 pc = 3.09 × 10¹⁶ m, 1 ly = 9.46 × 10¹⁵ m)`,
   {t:'a) Explain what is meant by a standard candle.',m:1},
   {t:'b) Calculate the distance to the star.',m:3},
   {t:'c) Express this distance in parsecs and in light years.',m:2},
   {t:'d) Explain why the intensity follows an inverse square law.',m:1}],
  p:[['A','Standard candle',['An object of known luminosity, so its distance can be found from its measured intensity (1)']],
     ['B','Distance',['$I = \\dfrac{L}{4\\pi d^2}$ (1)',`$d = \\sqrt{\\dfrac{${L(Lum,3)}}{4\\pi\\times ${L(Ir,3)}}}$ (1)`,`$d = ${L(dc,3)}\\text{ m}$ (1)`]],
     ['C','Other units',[`$\\dfrac{${L(dc,3)}}{3.09\\times 10^{16}} = ${L(dc/3.09e16,3)}\\text{ pc}$ (1)`,`$\\dfrac{${L(dc,3)}}{9.46\\times 10^{15}} = ${L(dc/9.46e15,3)}\\text{ ly}$ (1)`]],
     ['D','Inverse square',['The power spreads out evenly over the surface of a sphere of area 4πd² (1)']],
     ['X','Mistakes and misconceptions',['Forgetting the square root at the end.','Thinking a fainter star is always further away. It may just be less luminous; that is why standard candles are needed.','Thinking a light year is a time. It is a distance.']]]};
}}
