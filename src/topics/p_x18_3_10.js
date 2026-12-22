{id:'p_x18_3_10',subj:'phys',name:'SUVAT (Edexcel 2018 P3 Q10)',sub:'Based on Edexcel June 2018 Paper 3 Q10',gen(){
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

  const D=RS(28,32,0.1),T=RS(420,470,5),v=RS(90,110,1),ta=RS(100,140,5),a=v/ta,s1=0.5*v*ta,va=(D*1000-s1)/(T-ta);
  return{q:[`A high-speed maglev train travels ${F(D,1)} km in a total journey time of ${T} s. It starts from rest and reaches ${v} m s⁻¹ in ${ta} s.`,
   {t:`a) Calculate the average acceleration during the first ${ta} s.`,m:2},
   {t:`b) Calculate the average speed of the train for the rest of the journey after the first ${ta} s.`,m:3},
   {t:'c) Explain why magnetic levitation is an advantage for high-speed transport.',m:2}],
  p:[['A','Acceleration',[`$a = \\dfrac{${v}}{${ta}}$ (1)`,`$a = ${F(a,2)}$ m s⁻² (1)`]],
     ['B','Average speed',[`Distance in first ${ta} s $= \\tfrac12\\times${v}\\times${ta} = ${F(s1/1000,2)}$ km (1)`,`Remaining distance $= ${F(D-s1/1000,2)}$ km in ${T-ta} s (1)`,`Average speed $= ${F(va,1)}$ m s⁻¹ (1)`]],
     ['C','Maglev',['There is no contact between train and rail, so no friction from the wheels on the track (1)','So less energy is wasted / less wear, allowing higher speeds (1)']],
     ['X','Mistakes and misconceptions',['Using the total distance over the total time for the second part.','Forgetting to convert km to m.','Assuming the acceleration lasts the whole journey.']]]};
}}
