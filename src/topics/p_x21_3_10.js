{id:'p_x21_3_10',subj:'phys',name:'Materials (Edexcel 2021 P3 Q10)',sub:'Based on Edexcel June 2021 Paper 3 Q10',gen(){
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

  const k=RS(15,40,1),ms=[0.1,0.2,0.3,0.4,0.5,0.6,0.7],off=RS(0.02,0.06,0.01),T2=ms.map(m=>+(4*Math.PI**2*m/k+off+RS(-0.005,0.005,0.001)).toFixed(3)),gr=4*Math.PI**2/k;
  return{q:['A student measured the length of a spring, from the top coil to the bottom coil, with a metre rule held beside it as masses were added. He found the extension by subtracting the original length.',
   {t:'a) (i) Explain whether this method would give accurate values for the extension. (ii) Explain how the method could be improved.',m:6},
   'He then timed vertical oscillations for each mass and plotted $T^2$ against $m$.',
   TB(['m / kg','T² / s²'],ms.map((x,i)=>[F(x,1),F(T2[i],3)])),
   {t:'b) The line does not pass through the origin. Give one possible cause of systematic error other than reaction time.',m:1},
   {t:'c) Use the data to determine the stiffness of the spring.',m:3}],
  p:[['A','Method',['(i) It is hard to line up the rule with the top and bottom coils, and the rule may not be vertical or close to the spring: parallax (1)(1)','(ii) Fix a pointer to the bottom of the spring/holder and clamp the rule vertically next to it, checked with a set square (1)','Read at eye level (1)','Take readings while loading and unloading and average; take the original length with the holder on (1)(1)']],
     ['B','Systematic error',['The mass of the spring (and holder) also oscillates but is not included in $m$ (1)']],
     ['C','Stiffness',[`$T^2 = \\dfrac{4\\pi^2}{k}m$, so gradient $= \\dfrac{4\\pi^2}{k}$ (1)`,`Gradient $\\approx ${F(gr,3)}$ s² kg⁻¹ (1)`,`$k = \\dfrac{4\\pi^2}{\\text{gradient}} \\approx ${Sig(k,2)}$ N m⁻¹ (1)`]],
     ['X','Mistakes and misconceptions',['Using $T$ instead of $T^2$ for the gradient.','Thinking an intercept means the theory is wrong rather than a systematic error.','Measuring one oscillation instead of timing many and dividing.']]]};
}}
