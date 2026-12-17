{id:'p_space7',subj:'phys',name:'Space 7',sub:'Hertzsprung–Russell diagram: placing stars from L and T',gen(){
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

  const st=Pick(['red giant',RS(100,1000,50),RS(3500,4500,100)],['white dwarf',RS(0.001,0.01,0.001),RS(10000,25000,1000)],['main sequence',RS(0.5,5,0.5),RS(5000,7000,100)],['supergiant',RS(1e4,1e5,1e4),RS(3500,12000,500)]);
  const [cls,Lr,T]=st,Ts=5800,rr=Math.sqrt(Lr)*(Ts/T)**2;
  return{q:[`A star has a luminosity of ${Sig(Lr,3)} times that of the Sun and a surface temperature of ${T} K. The Sun's surface temperature is 5800 K.`,
   {t:'a) Calculate the radius of the star as a multiple of the Sun\'s radius.',m:2},
   {t:'b) State where the star would appear on a Hertzsprung–Russell diagram, and what type of star it is.',m:2},
   {t:'c) Describe the life cycle of a star of about one solar mass after the main sequence.',m:3}],
  p:[['A','Radius',['$L = 4\\pi r^2\\sigma T^4$, so $\\dfrac{r}{r_\\odot} = \\sqrt{\\dfrac{L}{L_\\odot}}\\left(\\dfrac{T_\\odot}{T}\\right)^2$ (1)',`$\\dfrac{r}{r_\\odot} = \\sqrt{${Sig(Lr,3)}}\\times\\left(\\dfrac{5800}{${T}}\\right)^2 = ${L(rr,3)}$ (1)`]],
     ['B','On the diagram',[cls==='red giant'?'Top right: cool but very luminous (1)':cls==='white dwarf'?'Bottom left: hot but very dim (1)':cls==='main sequence'?'On the main sequence, near the Sun (the diagonal band) (1)':'Across the very top: extremely luminous (1)',`It is a ${cls}${cls==='main sequence'?' star':''} (radius ${Sig(rr,2)} × the Sun's) (1)`]],
     ['C','Life cycle',['When hydrogen in the core runs out, the core contracts and heats up and the outer layers expand and cool: a red giant (1)','Helium fuses in the core; eventually the outer layers are lost as a planetary nebula (1)','The core remains as a hot, dense white dwarf which cools slowly (1)']],
     ['X','Mistakes and misconceptions',['Reading the temperature axis the wrong way: on an HR diagram temperature increases to the left.','Thinking all bright stars are hot. Red giants are cool but huge.','Thinking the Sun will become a supernova or black hole. It is not massive enough.']]]};
}}
