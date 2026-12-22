{id:'p_x19_1_11',subj:'phys',name:'Circular Motion (Edexcel 2019 P1 Q11)',sub:'Based on Edexcel June 2019 Paper 1 Q11',gen(){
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

  const r=RS(0.12,0.2,0.01),vt=Math.sqrt(g*r),vb=Math.sqrt(5*g*r),vx=RS(2.5,3.5,0.1),h=RS(0.6,0.9,0.05),t=Math.sqrt(2*h/g),x=vx*t;
  return{q:['A toy car runs on a track that includes a vertical circular loop of radius $r$, on top of a table. After the loop the car leaves the track horizontally at the edge of the table, point X.',
   {t:'a) Explain why the minimum speed at the top of the loop for the car to stay in contact with the track is $v = \\sqrt{gr}$.',m:2},
   {t:`b) The car just completes the loop. Show that its speed at the bottom of the loop is about ${F(vb,0)} m s⁻¹. $r$ = ${F(r,2)} m. Ignore friction.`,m:3},
   {t:`c) The car leaves X horizontally at ${F(vx,1)} m s⁻¹. X is ${F(h,2)} m above the floor. Calculate how far from X horizontally the car lands.`,m:4}],
  p:[['A','Top of loop',['At the top, weight plus the normal contact force provide the centripetal force (1)','At the minimum speed the contact force is zero, so $mg = \\dfrac{mv^2}{r}$, giving $v = \\sqrt{gr}$ (1)']],
     ['B','Bottom of loop',[`$v_{top} = \\sqrt{9.81\\times${F(r,2)}} = ${F(vt,2)}$ m s⁻¹ (1)`,'$\\tfrac12mv_b^2 = \\tfrac12mv_t^2 + mg(2r)$ (1)',`$v_b = \\sqrt{${F(vt,2)}^2 + 4\\times9.81\\times${F(r,2)}} = ${F(vb,2)}$ m s⁻¹ (1)`]],
     ['C','Landing distance',['Vertical: $s = \\tfrac12gt^2$ (1)',`$t = \\sqrt{\\dfrac{2\\times${F(h,2)}}{9.81}} = ${F(t,3)}$ s (1)`,`Horizontal: $x = ${F(vx,1)}\\times${F(t,3)}$ (1)`,`$x = ${F(x,2)}$ m (1)`]],
     ['X','Mistakes and misconceptions',['Using a height gain of $r$ instead of $2r$ between the bottom and top of the loop.','Saying there is a "centrifugal force" pushing the car outwards.','Giving the horizontal velocity a vertical component at launch.']]]};
}}
