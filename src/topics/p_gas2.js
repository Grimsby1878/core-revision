{id:'p_gas2',subj:'phys',name:'Gas Laws 2',sub:"Core practical: Boyle's law",gen(){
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

  const k=RS(2.0,6.0,0.5),v0=RS(15,25,5),st=Pick(5,10),Vs=[0,1,2,3,4].map(i=>v0+i*st),ps=Vs.map(v=>P(k*1e3/v,3)),V2=Pick(8,10,12),p2=k*1e3/V2;
  return{q:[`A student traps air in a syringe and measures its pressure p at different volumes V, at constant temperature.`,TB(['V / cm³',...Vs.map(String)],[['p / kPa',...ps.map(x=>Sig(x,3))]]),
   {t:'a) Show that the data obey Boyle\'s law.',m:2},
   {t:'b) Describe the graph you would plot to show this most clearly.',m:2},
   {t:`c) Predict the pressure when the volume is ${V2} cm³.`,m:1},
   {t:'d) Explain why the plunger should be moved slowly, and why the syringe should not be held in the hand.',m:2}],
  p:[['A','Boyle\'s law',[`$pV$ for each reading: ${Vs.map((v,i)=>Sig(v*ps[i],3)).join(', ')} kPa cm³ (1)`,'pV is constant, so p ∝ 1/V at constant temperature (1)']],
     ['B','Graph',['Plot p against 1/V (1)','It should be a straight line through the origin (1)']],
     ['C','Prediction',[`$p = \\dfrac{${Sig(k*1e3,3)}}{${V2}} = ${Sig(p2,3)}\\text{ kPa}$ (1)`]],
     ['D','Constant temperature',['Moving slowly lets energy flow out, so the temperature stays constant (compressing a gas quickly heats it) (1)','Holding the syringe would warm the air (1)']],
     ['X','Mistakes and misconceptions',['Plotting p against V and calling the curve "inversely proportional" without testing it.','Forgetting that Boyle\'s law only applies at constant temperature and fixed mass of gas.','Thinking the particles get smaller when a gas is compressed. The spaces between them get smaller.']]]};
}}
