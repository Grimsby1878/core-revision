{id:'p_x21_3_03',subj:'phys',name:'Fluids (Edexcel 2021 P3 Q3)',sub:'Based on Edexcel June 2021 Paper 3 Q3',gen(){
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

  const d=RS(4.5,6,0.01),gen_=Pick(true,false),rho=(gen_?2650:2590)*RS(0.997,1.003,0.001),V=Math.PI/6*(d/100)**3,m=Math.round(rho*V*1000),den=m/1000/V,pd=0.01/d*100*3,pm=1/m*100,pt=pd+pm,lo=den*(1-pt/100),hi=den*(1+pt/100),q=2650>=lo&&2650<=hi,gl=2590>=lo&&2590<=hi;
  return{q:['Genuine crystal balls are made from clarified quartz, not glass. A student wants to know whether a small crystal ball is genuine.',
   {t:`a) The mean diameter is ${F(d,2)} cm and the mass is ${m} g. Show that the density is about ${Sig(den,2)} kg m⁻³.`,m:3},
   'The diameter was measured with vernier calipers (resolution 0.01 cm) and the mass with a balance (resolution 1 g).',
   TB(['Material','Density / kg m⁻³'],[['Clarified quartz','2650'],['Glass','2590']]),
   {t:'b) Determine whether the crystal ball is genuine.',m:6}],
  p:[['A','Density',[`$V = \\tfrac43\\pi r^3 = \\tfrac{\\pi d^3}{6} = ${L(V,3)}$ m³ (1)`,`$\\rho = \\dfrac{${m/1000}}{${L(V,3)}}$ (1)`,`$\\rho = ${Sig(den,3)}$ kg m⁻³ (1)`]],
     ['B','Genuine?',[`%U in $d = \\dfrac{0.01}{${F(d,2)}}\\times100 = ${F(0.01/d*100,2)}\\%$, so in $V$ it is $3\\times$ that $= ${F(pd,2)}\\%$ (1)(1)`,`%U in mass $= \\dfrac{1}{${m}}\\times100 = ${F(pm,2)}\\%$ (1)`,`Total $= ${F(pt,2)}\\%$ (1)`,`Range: ${Sig(lo,4)} to ${Sig(hi,4)} kg m⁻³ (1)`,q&&gl?'Both 2650 and 2590 lie in this range, so we cannot tell whether it is genuine (1)':q?'Only quartz (2650) is in this range, so it is genuine (1)':gl?'Only glass (2590) is in this range, so it is not genuine (1)':`Neither value is in the range; it is closest to ${Math.abs(den-2650)<Math.abs(den-2590)?'quartz':'glass'} (1)`]],
     ['X','Mistakes and misconceptions',['Using the diameter as the radius in $\\tfrac43\\pi r^3$.','Forgetting to multiply the percentage uncertainty in $d$ by 3 for the volume.','Deciding without considering whether the uncertainty range includes both values.']]]};
}}
