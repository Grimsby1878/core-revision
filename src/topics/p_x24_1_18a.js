{id:'p_x24_1_18a',subj:'phys',name:'SUVAT (Edexcel 2024 P1 Q18)',sub:'Based on Edexcel June 2024 Paper 1 Q18',gen(){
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

  const V=Pick(300,320,340,360),v1=V-Pick(60,80,100),t1=RS(150,250,10),t2=t1+RS(150,300,10),Dk=Pick(35,40,45,50),Vm=V/3.6,v1m=v1/3.6,a1=v1m/t1,a2=(Vm-v1m)/(t2-t1),dist=0.5*v1m*t1+0.5*(v1m+Vm)*(t2-t1),ok=dist<=Dk*1000;
  const W=320,Hh=180,sx=x=>40+x/(t2*1.15)*260,sy=y=>150-y/400*130;
  let d=`<svg viewBox="0 0 ${W} ${Hh}" width="${W}" height="${Hh}" style="max-width:100%;font-size:11px" fill="none" stroke="currentColor"><line x1="40" y1="150" x2="310" y2="150"/><line x1="40" y1="150" x2="40" y2="10"/><polyline points="${sx(0)},${sy(0)} ${sx(t1)},${sy(v1)} ${sx(t2)},${sy(V)} ${sx(t2*1.12)},${sy(V)}" stroke-width="2"/>`;
  for(let y=0;y<=400;y+=100)d+=`<text x="34" y="${sy(y)+4}" text-anchor="end" fill="currentColor" stroke="none">${y}</text>`;
  d+=`<line x1="${sx(t1)}" y1="150" x2="${sx(t1)}" y2="${sy(v1)}" stroke-dasharray="3 3"/><line x1="${sx(t2)}" y1="150" x2="${sx(t2)}" y2="${sy(V)}" stroke-dasharray="3 3"/><line x1="40" y1="${sy(v1)}" x2="${sx(t1)}" y2="${sy(v1)}" stroke-dasharray="3 3"/><text x="${sx(t1)}" y="164" text-anchor="middle" fill="currentColor" stroke="none">${t1}</text><text x="${sx(t2)}" y="164" text-anchor="middle" fill="currentColor" stroke="none">${t2}</text><text x="44" y="${sy(v1)-4}" fill="currentColor" stroke="none">${v1}</text><text x="300" y="176" fill="currentColor" stroke="none">t / s</text><text x="44" y="10" fill="currentColor" stroke="none">v / km h⁻¹</text></svg>`;
  return{q:[`A specification for a new train says that it must accelerate from rest to ${V} km h⁻¹ within ${Dk} km of level track. The speed-time graph shows a test run: the train reaches ${v1} km h⁻¹ after ${t1} s and ${V} km h⁻¹ after ${t2} s, with uniform acceleration in each stage.`,{html:d},
   {t:`a) Calculate the acceleration of the train in each stage.`,m:3},
   {t:'b) Deduce whether the train met the specification on this test run.',m:3}],
  p:[['A','Acceleration',[`Convert: ${v1} km h⁻¹ $= ${F(v1m,1)}$ m s⁻¹ and ${V} km h⁻¹ $= ${F(Vm,1)}$ m s⁻¹ (1)`,`First stage: $a = \\dfrac{${F(v1m,1)}}{${t1}} = ${Sig(a1,2)}$ m s⁻² (1)`,`Second stage: $a = \\dfrac{${F(Vm-v1m,1)}}{${t2-t1}} = ${Sig(a2,2)}$ m s⁻² (1)`]],
     ['B','Specification',['Distance = area under the graph (1)',`$s = \\tfrac12(${F(v1m,1)})(${t1}) + \\tfrac12(${F(v1m,1)} + ${F(Vm,1)})(${t2-t1}) = ${Sig(dist/1000,3)}$ km (1)`,ok?`${Sig(dist/1000,3)} km is less than ${Dk} km, so the specification was met (1)`:`${Sig(dist/1000,3)} km is more than ${Dk} km, so the specification was not met (1)`]],
     ['X','Mistakes and misconceptions',['Forgetting to convert km h⁻¹ into m s⁻¹ (divide by 3.6).','Using the gradient instead of the area to find the distance.','Treating the whole run as one uniform acceleration.']]]};
}}
