{id:'p_x23_3_11',subj:'phys',name:'Fluids (Edexcel 2023 P3 Q11)',sub:'Based on Edexcel June 2023 Paper 3 Q11',gen(){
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

  const d1=RS(4.2,4.8,0.01),d2=RS(2.2,2.7,0.01),u=0.02,ts=[0,0,0,0,0].map(()=>RS(3.8,4.4,0.1)),tm=ts.reduce((s,v)=>s+v,0)/5,ut=(Math.max(...ts)-Math.min(...ts))/2,A=Math.PI/4*(d1*d1-d2*d2),pA=(u/(d1+d2)+u/(d1-d2))*100,iron=Pick(true,false),rho=iron?6.9:7.9,mm=+(rho*A*tm/10).toFixed(1),den=mm/(A*tm/10),pt=ut/tm*100,pu=pA+pt,lo=den*(1-pu/100),hi=den*(1+pu/100);
  const inI=6.9>=lo&&6.9<=hi,inS=7.9>=lo&&7.9<=hi;
  return{q:['A student found the density of the metal used to make some washers. Each washer has an outer diameter $d_1$, an inner diameter $d_2$ and a thickness $t$ of about 4 mm.',
   {t:'a) The student used a half-metre rule to measure the washer. Comment on this choice of instrument.',m:3},
   `Mean values: $d_1 = ${F(d1,2)}$ cm ± 0.02 cm, $d_2 = ${F(d2,2)}$ cm ± 0.02 cm. Area of a face $A = \\dfrac{\\pi}{4}(d_1 + d_2)(d_1 - d_2)$.`,
   {t:`b) Show that the percentage uncertainty in $A$ is about ${Sig(2*pA,1)}%.`,m:4},
   TB(['Washer','1','2','3','4','5'],[['t / mm',...ts.map(v=>F(v,1))]]),
   `Mean mass of a washer $= ${F(mm,1)}$ g (negligible uncertainty). Density of iron = 6.9 g cm⁻³; density of steel = 7.9 g cm⁻³.`,
   {t:'c) Deduce whether the washers are made from iron or steel.',m:6}],
  p:[['A','Instrument',['A half-metre rule has a resolution of 1 mm (1)','This is a large percentage of the 4 mm thickness (about 25%) (1)','Use vernier calipers or a micrometer (resolution 0.01–0.1 mm) instead (1)']],
     ['B','Uncertainty in A',[`$d_1 + d_2 = ${F(d1+d2,2)}$ cm ± 0.04 cm: ${Sig(u*2/(d1+d2)*100,2)}% (1)`,`$d_1 - d_2 = ${F(d1-d2,2)}$ cm ± 0.04 cm: ${Sig(u*2/(d1-d2)*100,2)}% (1)`,'Percentage uncertainties add when multiplying (1)',`Total $= ${Sig(2*pA,2)}\\%$ (1)`]],
     ['C','Iron or steel',[`Mean $t = ${F(tm,2)}$ mm, uncertainty = half the range $= ${F(ut,2)}$ mm (${Sig(pt,2)}%) (1)(1)`,`$A = ${F(A,3)}$ cm², $V = A t = ${F(A*tm/10,3)}$ cm³ (1)`,`$\\rho = \\dfrac{${F(mm,1)}}{${F(A*tm/10,3)}} = ${F(den,2)}$ g cm⁻³ (1)`,`Total uncertainty ≈ ${Sig(2*pA+pt,2)}%, so the range is ${F(den*(1-(2*pA+pt)/100),2)} to ${F(den*(1+(2*pA+pt)/100),2)} g cm⁻³ (1)`,`${(6.9>=den*(1-(2*pA+pt)/100)&&6.9<=den*(1+(2*pA+pt)/100))?'Iron (6.9) is within this range':'Iron (6.9) is outside this range'} and ${(7.9>=den*(1-(2*pA+pt)/100)&&7.9<=den*(1+(2*pA+pt)/100))?'steel (7.9) is within it':'steel (7.9) is outside it'}, so the washers are ${Math.abs(den-6.9)<Math.abs(den-7.9)?'iron':'steel'} (1)`]],
     ['X','Mistakes and misconceptions',['Multiplying percentage uncertainties instead of adding them.','Forgetting that the uncertainty in a sum or difference is the sum of the absolute uncertainties.','Mixing mm and cm when finding the volume.']]]};
}}
