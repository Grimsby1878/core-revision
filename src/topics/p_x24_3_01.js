{id:'p_x24_3_01',subj:'phys',name:'Materials (Edexcel 2024 P3 Q1)',sub:'Based on Edexcel June 2024 Paper 3 Q1',gen(){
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

  const kk=RS(7,9,0.2),ms=[0.05,0.1,0.25,0.5,0.75,1.0],ex=ms.map(m=>m*kk*RS(0.94,1.06,0.01)),L0=RS(1.5,2.5,0.25),ys=Pick(0.03,0.04,0.05),emax=ex[5],strain=emax/100/L0,beyond=strain>ys;
  return{q:['A student stretched a length of nylon fishing line by hanging masses from it over a pulley. The extension was found for each mass.',
   TB(['Mass / kg','Extension / cm'],ms.map((m,i)=>[String(m),i%2?F(ex[i],1):F(ex[i],1).replace(/\.0$/,'')])),
   {t:'a) Criticise the recording of these results.',m:2},
   {t:'b) Describe how the extension could be measured as accurately as possible.',m:3},
   `The strain at the yield point for this nylon is ${ys}. The original length of the line was ${F(L0,2)} m.`,
   {t:'c) (i) State what is meant by the yield point. (ii) Determine whether the line was stretched beyond its yield point.',m:3}],
  p:[['A','Recording',['The extensions are not all recorded to the same number of decimal places / precision (1)','The masses are not to a consistent number of significant figures (for example 0.1 and 1.0) and only one set of readings is shown (no repeats) (1)']],
     ['B','Accurate extension',['Use a marker (a pointer or tape flag) fixed to the line next to a metre rule (1)','Read at eye level / perpendicular to the scale to avoid parallax (1)','Use a long length of line so the extension is large; or use a travelling microscope (1)']],
     ['C','Yield point',['(i) The point beyond which the material deforms plastically: large extension for little or no extra force (1)',`(ii) $\\varepsilon = \\dfrac{${F(emax/100,3)}}{${F(L0,2)}} = ${Sig(strain,2)}$ (1)`,beyond?`${Sig(strain,2)} > ${ys}, so it was stretched beyond the yield point (1)`:`${Sig(strain,2)} < ${ys}, so it was not stretched beyond the yield point (1)`]],
     ['X','Mistakes and misconceptions',['Using the extension in cm with the length in m when working out strain.','Confusing the yield point with the breaking point.','Saying "more decimal places is better" without noting the inconsistency.']]]};
}}
