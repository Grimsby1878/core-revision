{id:'p_x24_1_11',subj:'phys',name:'Moments (Edexcel 2024 P1 Q11)',sub:'Based on Edexcel June 2024 Paper 1 Q11',gen(){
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

  const Lb=RS(9,13,0.5),Wb=RS(25000,40000,500),Wg=RS(20000,35000,500),Wr=RS(6000,10000,100),dg=RS(1,2,0.5),dr=RS(0.5,1.5,0.5);
  const xp=(Wg*dg+Wb*Lb/2+Wr*(Lb-dr))/(Wg+Wb+Wr),y=Math.abs(Lb/2-xp),side=xp<Lb/2?'gold':'robbers';
  return{q:[`In a film, a bus carrying gold bars and a gang of robbers ends up balanced on the edge of a cliff. The bus balances on a pivot at a distance $y$ from its centre. The centre of mass of the gold is ${F(dg,1)} m from one end of the bus and the centre of mass of the robbers is ${F(dr,1)} m from the other end.`,
   TB(['Quantity','Value'],[['length of bus',`${F(Lb,1)} m`],['weight of bus (uniform)',`${Wb} N`],['weight of gold',`${Wg} N`],['weight of robbers',`${Wr} N`]]),
   {t:'a) State what is meant by the moment of a force about a point.',m:1},
   {t:'b) Calculate the distance $y$ when the bus is balanced.',m:4}],
  p:[['A','Definition',['Force × perpendicular distance from the line of action of the force to the point (1)']],
     ['B','Find y',[`Measure distances from the gold end; let the pivot be at $x$ (1)`,`Clockwise = anticlockwise: $${Wg}(x - ${F(dg,1)}) = ${Wb}(${F(Lb/2,2)} - x) + ${Wr}(${F(Lb-dr,2)} - x)$ (1)`,`$x = ${F(xp,2)}$ m (1)`,`$y = ${F(Lb/2,2)} - ${F(xp,2)} = ${Sig(y,2)}$ m, on the ${side} side of the centre (1)`]],
     ['X','Mistakes and misconceptions',['Using the distance along the bus instead of the perpendicular distance from the pivot.','Leaving out the weight of the bus itself, which acts at its centre.','Measuring the gold and robber distances from the same end.']]]};
}}
