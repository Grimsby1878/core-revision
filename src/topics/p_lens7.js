{id:'p_lens7',subj:'phys',name:'Refraction and Lenses 7',sub:'Refractive index of a glass block from i and r',gen(){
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

  const n=RS(1.45,1.60,0.01),is=[20,30,40,50,60],rs=is.map(i=>RDv(Math.asin(Math.sin(i*Math.PI/180)/n)*180/Math.PI+(Math.random()-0.5),0)),ns=is.map((i,k)=>Math.sin(i*Math.PI/180)/Math.sin(rs[k]*Math.PI/180)),nm=ns.reduce((a,b)=>a+b)/5,C=Math.asin(1/nm)*180/Math.PI;
  return{q:[`A student shines a ray of light into a glass block and measures the angle of refraction r for different angles of incidence i.`,TB(['i / °',...is.map(String)],[['r / °',...rs.map(String)]]),
   {t:'a) Calculate the refractive index from each pair of readings, and the mean.',m:3},
   {t:'b) Describe a graph that gives n from all the readings.',m:1},
   {t:'c) Calculate the critical angle for this glass.',m:2}],
  p:[['A','Refractive index',[`$n = \\dfrac{\\sin i}{\\sin r}$ (1)`,`${ns.map(x=>F(x,2)).join(', ')} (1)`,`Mean $n = ${F(nm,2)}$ (1)`]],
     ['B','Graph',['Plot sin i against sin r: a straight line through the origin with gradient n (1)']],
     ['C','Critical angle',['$\\sin C = \\dfrac1n$ (1)',`$C = ${F(C,1)}°$ (1)`]],
     ['X','Mistakes and misconceptions',['Using i/r instead of sin i / sin r.','Measuring angles from the block surface instead of the normal.','Plotting i against r and expecting a straight line.']]]};
}}
