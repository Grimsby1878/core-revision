{id:'p_space1',subj:'phys',name:'Space 1',sub:'Stefan–Boltzmann law: luminosity of a star',gen(){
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

  const T=RS(3000,25000,500),rr=Pick(0.01,0.5,1,2,5,20,100)*RS(0.8,1.2,0.1),r=P(rr*6.96e8,3),s=5.67e-8,Lum=4*Math.PI*r*r*s*T**4,Ls=3.83e26,L2=P(Lum*RS(2,10,1),3);
  return{q:[`A star has a surface temperature of ${T} K and a radius of ${Sci(r,3)} m. (σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴, luminosity of the Sun = 3.83 × 10²⁶ W)`,
   {t:'a) Calculate the luminosity of the star.',m:2},
   {t:'b) Express this as a multiple of the luminosity of the Sun.',m:1},
   {t:`c) Another star has the same surface temperature and a luminosity of ${Sci(L2,3)} W. Calculate its radius.`,m:2},
   {t:'d) State the assumption made in using the Stefan–Boltzmann law for a star.',m:1}],
  p:[['A','Luminosity',['$L = \\sigma AT^4 = 4\\pi r^2\\sigma T^4$ (1)',`$L = 4\\pi(${L(r,3)})^2\\times 5.67\\times 10^{-8}\\times ${T}^4 = ${L(Lum,3)}\\text{ W}$ (1)`]],
     ['B','Compared with the Sun',[`$\\dfrac{${L(Lum,3)}}{3.83\\times 10^{26}} = ${L(Lum/Ls,3)}$ (1)`]],
     ['C','Radius',['Same T, so $L \\propto r^2$: $r = \\sqrt{\\dfrac{L}{4\\pi\\sigma T^4}}$ (1)',`$r = ${L(Math.sqrt(L2/(4*Math.PI*s*T**4)),3)}\\text{ m}$ (1)`]],
     ['D','Assumption',['The star behaves as a black body (a perfect emitter) (1)']],
     ['X','Mistakes and misconceptions',['Using πr² instead of 4πr² for the surface area of a sphere.','Forgetting to raise T to the fourth power.','Using °C instead of kelvin.','Thinking a hotter star is always more luminous. Size matters too: red giants are cool but very luminous.']]]};
}}
