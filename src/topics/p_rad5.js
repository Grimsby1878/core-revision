{id:'p_rad5',subj:'phys',name:'Radioactivity 5',sub:'Finding half-life from counts: background and a log graph',gen(){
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

  const th=RS(30,120,10),bg=RS(15,40,1),C0=RS(800,1500,50),st=Pick(30,60),ts=[0,1,2,3,4,5].map(i=>i*st),Cs=ts.map(t=>Math.round(C0*Math.exp(-Math.LN2*t/th)+bg)),lnC=Cs.map(c=>Math.log(c-bg)),gr=(lnC[5]-lnC[0])/ts[5],lam=-gr,thc=Math.LN2/lam;
  return{q:[`A student measures the count rate from a short-lived source every ${st} s. The background count rate is ${bg} counts per minute.`,TB(['t / s',...ts.map(String)],[['count rate / min⁻¹',...Cs.map(String)]]),
   {t:'a) Explain why the background count must be subtracted.',m:1},
   {t:'b) Use the first and last readings to find the gradient of a graph of ln(corrected count rate) against t.',m:3},
   {t:'c) Hence calculate the half-life.',m:2},
   {t:'d) Explain why the points would scatter about the line.',m:1}],
  p:[['A','Background',['The counter also records radiation from the surroundings, which is not from the source (1)']],
     ['B','Gradient',[`Corrected: ${Cs[0]-bg} and ${Cs[5]-bg} counts per minute (1)`,`$\\ln ${Cs[0]-bg} = ${F(lnC[0],3)}$, $\\ln ${Cs[5]-bg} = ${F(lnC[5],3)}$ (1)`,`gradient $= \\dfrac{${F(lnC[5],3)} - ${F(lnC[0],3)}}{${ts[5]}} = ${L(gr,3)}\\text{ s}^{-1}$ (1)`]],
     ['C','Half-life',[`$\\lambda = -\\text{gradient} = ${L(lam,3)}\\text{ s}^{-1}$ (1)`,`$t_{1/2} = \\dfrac{\\ln 2}{\\lambda} = ${L(thc,3)}\\text{ s}$ (1)`]],
     ['D','Scatter',['Radioactive decay is random, so the number of decays in a fixed time varies (1)']],
     ['X','Mistakes and misconceptions',['Forgetting to subtract the background before taking logs.','Using ln of the time instead of ln of the count rate.','Thinking random means unpredictable for a large sample. Individual decays are random, but large numbers follow the exponential law closely.']]]};
}}
