{id:'p_rad4',subj:'phys',name:'Radioactivity 4',sub:'Radiocarbon dating',gen(){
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

  const a0=0.25,th=5730,age=RS(1000,20000,500),mg=RS(5,50,5),A=P(a0*mg*Math.exp(-Math.LN2*age/th),3),lam=Math.LN2/th,t=Math.log(a0*mg/A)/lam;
  return{q:[`Living wood has a carbon-14 activity of 0.25 Bq per gram of carbon. A ${mg} g sample of carbon from an ancient wooden tool has an activity of ${A} Bq. The half-life of carbon-14 is 5730 years.`,
   {t:'a) Calculate the activity of the sample when the tree died.',m:1},
   {t:'b) Calculate the age of the tool.',m:3},
   {t:'c) Explain why carbon dating cannot be used for samples older than about 50 000 years.',m:2}],
  p:[['A','Initial activity',[`$A_0 = 0.25\\times ${mg} = ${F(0.25*mg,2)}\\text{ Bq}$ (1)`]],
     ['B','Age',[`$\\lambda = \\dfrac{\\ln 2}{5730} = ${L(lam,3)}\\text{ y}^{-1}$ (1)`,`$t = \\dfrac{1}{\\lambda}\\ln\\dfrac{A_0}{A} = \\dfrac{1}{${L(lam,3)}}\\ln\\dfrac{${F(0.25*mg,2)}}{${A}}$ (1)`,`$t = ${L(t,3)}$ years (1)`]],
     ['C','Limit',['After many half-lives the activity is tiny (less than 1% of the original) (1)','It is then hard to distinguish from the background count, so the uncertainty is very large (1)']],
     ['X','Mistakes and misconceptions',['Not scaling the living activity to the mass of the sample.','Thinking dating measures when the tool was made. It measures when the tree died.','Ignoring background radiation when measuring small activities.']]]};
}}
