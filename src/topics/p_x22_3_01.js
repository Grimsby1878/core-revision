{id:'p_x22_3_01',subj:'phys',name:'Materials (Edexcel 2022 P3 Q1)',sub:'Based on Edexcel June 2022 Paper 3 Q1',gen(){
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

  const k=RS(20,40,1),ms=[0.05,0.10,0.15,0.20,0.25,0.35],ex=ms.map(m=>m*g/k*RS(0.95,1.05,0.01)),txt=ex.map((e,i)=>i===4?String(+e.toFixed(1)):i===5?F(e,2):F(e,3)),sl=ex.reduce((s,e,i)=>s+e*ms[i],0)/ms.reduce((s,m)=>s+m*m,0),kc=g/sl;
  return{q:['A spring hangs vertically with a mass holder attached. The position of the bottom of the holder is found with a metre rule as masses are added, and the extension is calculated.',
   TB(['Mass / kg','Extension / m'],ms.map((m,i)=>[F(m,2),txt[i]])),
   {t:'a) Criticise the recording of these results.',m:2},
   {t:'b) Describe how the extension should be measured as accurately as possible.',m:3},
   {t:'c) Use the results to find the spring constant.',m:3}],
  p:[['A','Recording',['The extensions are not all recorded to the same number of decimal places (1)','There are no repeat readings / the mass interval is not regular (0.25 to 0.35 kg) (1)']],
     ['B','Accuracy',['Use a set square or pointer at the bottom of the holder to read the rule (1)','Read at eye level to avoid parallax (1)','Measure the starting position with the holder attached and repeat readings when unloading, then average (1)']],
     ['C','Spring constant',[`Force $= mg$; plot force against extension (or extension against mass) (1)`,`Gradient of extension against mass $\\approx ${F(sl,3)}$ m kg⁻¹ (1)`,`$k = \\dfrac{g}{\\text{gradient}} \\approx ${Sig(kc,2)}$ N m⁻¹ (1)`]],
     ['X','Mistakes and misconceptions',['Using mass instead of weight as the force.','Recording more decimal places than the metre rule can give.','Taking the position reading as the extension.']]]};
}}
