{id:'p_x18_1_17',subj:'phys',name:'Circular Motion (Edexcel 2018 P1 Q17)',sub:'Based on Edexcel June 2018 Paper 1 Q17',gen(){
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

  const n=RS(40,60,1),r=RS(7,10,0.1),w=2*Math.PI*n/60,a=w*w*r,cl=Pick(Math.round(a/g/5)*5,Math.round(a/g/5)*5+10);
  return{q:['A centrifuge is a machine that rotates. A particle in a centrifuge moves in a circle of radius $r$ at constant speed $v$.',
   {t:'a) Derive $a = \\dfrac{v^2}{r}$ by considering the velocity at two nearby positions. Include a vector diagram.',m:5},
   `A large centrifuge used to test equipment rotates at ${n} revolutions per minute with a radius of ${F(r,1)} m.`,
   {t:`b) (i) Show that the angular velocity is about ${Sig(w,1)} rad s⁻¹. (ii) Explain how the centrifuge applies large forces to the equipment.`,m:4},
   {t:`c) It is claimed the centrifuge can test equipment at accelerations of up to about ${cl}g. Deduce whether this is correct.`,m:2}],
  p:[['A','Derivation',['Velocities $v_1$ and $v_2$ have the same size $v$ but directions differ by a small angle $\\theta$ (1)','Vector diagram: $\\Delta v = v_2 - v_1$, pointing towards the centre (1)','For small $\\theta$: $\\Delta v = v\\theta$ (1)','$\\theta = \\dfrac{v\\Delta t}{r}$, so $\\Delta v = \\dfrac{v^2\\Delta t}{r}$ (1)','$a = \\dfrac{\\Delta v}{\\Delta t} = \\dfrac{v^2}{r}$ (1)']],
     ['B','Angular velocity',[`(i) $\\omega = \\dfrac{2\\pi\\times ${n}}{60} = ${F(w,2)}$ rad s⁻¹ (1)(1)`,'(ii) The equipment needs a resultant force towards the centre to move in a circle; the frame pushes on it with this force, $m\\omega^2 r$, which is large because $\\omega$ and $r$ are large (1)(1)']],
     ['C','Claim',[`$a = \\omega^2 r = ${F(w,2)}^2\\times${F(r,1)} = ${Sig(a,3)}$ m s⁻² $= ${Sig(a/g,2)}g$ (1)`,`So the claim of ${cl}g is ${Math.abs(a/g-cl)<=2.5?'correct':(a/g>cl?'an underestimate':'not correct')} (1)`]],
     ['X','Mistakes and misconceptions',['Using revolutions per minute directly as rad s⁻¹.','Saying a centrifugal force pushes the equipment outwards.','Comparing the acceleration in m s⁻² with a number of g without dividing by 9.81.']]]};
}}
