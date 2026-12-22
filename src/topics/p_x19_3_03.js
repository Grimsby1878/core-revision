{id:'p_x19_3_03',subj:'phys',name:'Circular Motion (Edexcel 2019 P3 Q3)',sub:'Based on Edexcel June 2019 Paper 3 Q3',gen(){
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

  const r=RS(12,20,0.1),mu=RS(0.3,0.6,0.01),w0=Math.sqrt(mu*g/(r/100)),ws=[0,0,0,0,0].map(()=>+(w0*RS(0.94,1.06,0.01)).toFixed(2)),wm=ws.reduce((s,x)=>s+x,0)/5,uw=(Math.max(...ws)-Math.min(...ws))/2,pw=uw/wm*100,pr=0.2/r*100,pa=2*pw+pr,a=wm*wm*r/100;
  return{q:[`A student put a small coin on a horizontal turntable, ${F(r,1)} cm from the centre, measured with a metre rule. The turntable was speeded up until the coin slid off, and the angular velocity $\\omega$ at that instant was read from a display. This was repeated.`,
   {t:`a) Explain why the percentage uncertainty in $r$ is about ${Sig(pr,1)}%.`,m:3},
   TB(['Trial','1','2','3','4','5'],[['ω / rad s⁻¹',...ws.map(x=>F(x,2))]]),
   {t:'b) (i) State the purpose of calculating a mean. (ii) Calculate the percentage uncertainty in the mean value of $\\omega$.',m:4},
   {t:'c) Calculate the centripetal acceleration when the coin starts to slide, and its percentage uncertainty.',m:4},
   {t:'d) Explain how the value of $\\omega$ at which the coin slides changes as $r$ is increased.',m:3}],
  p:[['A','Uncertainty in r',['Each end of the measurement has an uncertainty of about ±1 mm, so ±2 mm in total (it is hard to judge the centres) (1)',`$\\dfrac{0.2}{${F(r,1)}}\\times 100 = ${Sig(pr,2)}\\%$ (1)(1)`]],
     ['B','Mean',['(i) To reduce the effect of random errors (1)',`(ii) Mean $= ${F(wm,3)}$ rad s⁻¹; uncertainty = half the range $= ${F(uw,3)}$ (1)(1)`,`%U $= ${Sig(pw,2)}\\%$ (1)`]],
     ['C','Acceleration',[`$a = \\omega^2 r = ${F(wm,3)}^2\\times ${F(r/100,3)} = ${Sig(a,3)}$ m s⁻² (1)(1)`,`%U $= 2\\times ${Sig(pw,2)} + ${Sig(pr,2)} = ${Sig(pa,2)}\\%$ (1)(1)`]],
     ['D','Effect of r',['The maximum friction force (about $\\mu mg$) is the same at any radius (1)','The coin slides when $m\\omega^2 r$ exceeds it, so $\\omega^2 r$ is constant (1)','So $\\omega \\propto \\dfrac{1}{\\sqrt{r}}$: $\\omega$ decreases as $r$ increases (1)']],
     ['X','Mistakes and misconceptions',['Forgetting to double the percentage uncertainty of $\\omega$ because it is squared.','Using the uncertainty of one reading end only for a length measured between two points.','Thinking a coin further out needs a faster rotation to slide off.']]]};
}}
