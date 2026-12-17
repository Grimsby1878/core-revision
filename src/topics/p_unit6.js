{id:'p_unit6',subj:'phys',name:'Units and Uncertainties 6',sub:'Linearising data: pendulum and g',gen(){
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

  const ls=[0.20,0.40,0.60,0.80,1.00].map(x=>RDv(x+RS(-0.04,0.04,0.02),2)),Ts=ls.map(l=>RDv(2*Math.PI*Math.sqrt(l/g)*(1+(Math.random()-0.5)*0.012),2)),T2=Ts.map(t=>t*t),
   gr=ls.reduce((a,l,i)=>a+l*T2[i],0)/ls.reduce((a,l)=>a+l*l,0),gv=4*Math.PI*Math.PI/gr,pd=Math.abs(gv-g)/g*100;
  return{q:['A student measures the period T of a simple pendulum for five lengths l. Theory gives $T = 2\\pi\\sqrt{\\dfrac{l}{g}}$.',
   TB(['l / m',...ls.map(x=>F(x,2))],[['T / s',...Ts.map(x=>F(x,2))]]),
   {t:'a) Explain why a graph of T² against l should be a straight line through the origin, and state the gradient.',m:2},
   {t:'b) Calculate the values of T² for the table.',m:1},
   {t:'c) The gradient of the best-fit line is about '+F(gr,2)+' s² m⁻¹. Calculate g.',m:2},
   {t:'d) Calculate the percentage difference from 9.81 m s⁻².',m:1},
   {t:'e) Give one advantage of plotting T² against l rather than T against l.',m:1}],
  p:[['A','Straight line',['Squaring: $T^2 = \\dfrac{4\\pi^2}{g}\\,l$, which has the form $y = mx$ (1)','gradient $= \\dfrac{4\\pi^2}{g}$ (1)']],
     ['B','T² values',[T2.map(x=>F(x,2)).join(', ')+' s² (1)']],
     ['C','g',[`$g = \\dfrac{4\\pi^2}{\\text{gradient}}$ (1)`,`$g = \\dfrac{4\\pi^2}{${F(gr,2)}} = ${F(4*Math.PI*Math.PI/RDv(gr,2),2)}\\text{ m s}^{-2}$ (1)`]],
     ['D','Percentage difference',[`$\\dfrac{|${F(4*Math.PI*Math.PI/RDv(gr,2),2)} - 9.81|}{9.81}\\times 100 = ${F(Math.abs(4*Math.PI*Math.PI/RDv(gr,2)-g)/g*100,1)}\\%$ (1)`]],
     ['E','Advantage',['A straight line makes it easy to spot anomalies and to check the relationship; g comes from the gradient using all the data (1)']],
     ['X','Mistakes and misconceptions',['Using $g = \\text{gradient}$ or $g = \\dfrac{\\text{gradient}}{4\\pi^2}$.','Measuring l to the top of the bob instead of to its centre.','Using large swings, where the formula no longer holds (keep the angle small).']]]};
}}
