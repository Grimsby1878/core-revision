{id:'p_rad2',subj:'phys',name:'Radioactivity 2',sub:'Half-life, decay constant and activity of a sample',gen(){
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

  const [iso,th,un,s,Mm]=Pick(['cobalt-60',5.27,'years',3.156e7,60],['strontium-90',28.8,'years',3.156e7,90],['iodine-131',8.02,'days',86400,131],['technetium-99m',6.0,'hours',3600,99],['americium-241',432,'years',3.156e7,241],['caesium-137',30.2,'years',3.156e7,137]);
  const mg=RS(1,50,1)*Pick(1e-6,1e-9),N=mg/1000/Mm*6.02e23,ts=th*s,lam=Math.LN2/ts,A=lam*N;
  return{q:[`A sample contains ${Sci(mg,2)} g of ${iso}, which has a half-life of ${th} ${un}. (N_A = 6.02 × 10²³ mol⁻¹${un==='years'?', 1 year = 3.156 × 10⁷ s':''})`,
   {t:'a) Calculate the number of nuclei in the sample.',m:2},
   {t:'b) Calculate the decay constant in s⁻¹.',m:2},
   {t:'c) Calculate the activity of the sample.',m:2},
   {t:'d) State the fraction of the nuclei that remain after 3 half-lives.',m:1}],
  p:[['A','Number of nuclei',[`Moles $= \\dfrac{${L(mg,2)}}{${Mm}} = ${L(mg/Mm,3)}$ mol (1)`,`$N = ${L(mg/Mm,3)}\\times 6.02\\times 10^{23} = ${L(N,3)}$ (1)`]],
     ['B','Decay constant',[`$t_{1/2} = ${th}\\times ${L(s,4)} = ${L(ts,3)}\\text{ s}$ (1)`,`$\\lambda = \\dfrac{\\ln 2}{t_{1/2}} = ${L(lam,3)}\\text{ s}^{-1}$ (1)`]],
     ['C','Activity',['$A = \\lambda N$ (1)',`$A = ${L(lam,3)}\\times ${L(N,3)} = ${L(A,3)}\\text{ Bq}$ (1)`]],
     ['D','After 3 half-lives',['$(\\tfrac12)^3 = \\tfrac18$ remain (1)']],
     ['X','Mistakes and misconceptions',['Leaving the half-life in years or days, so λ is not in s⁻¹ and the activity is not in Bq.','Thinking the whole sample has gone after two half-lives.','Mixing up activity (decays per second) with the number of nuclei.','Using the mass in kg with a molar mass in g mol⁻¹.']]]};
}}
