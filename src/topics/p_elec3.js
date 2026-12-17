{id:'p_elec3',subj:'phys',name:'Circuits 3',sub:'Charge, current and drift velocity',gen(){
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

  const I=RS(0.5,10,0.5),t=RS(10,300,10),d=RS(0.5,2.0,0.1),A=Math.PI*(d/2e3)**2,n=8.5e28,Q=I*t,N=Q/QE,v=I/(n*QE*A),d2=Pick(2,3);
  return{q:[`A copper wire of diameter ${F(d,1)} mm carries a steady current of ${F(I,1)} A for ${t} s. Copper has 8.5 × 10²⁸ free electrons per m³. (e = 1.60 × 10⁻¹⁹ C)`,
   {t:'a) Calculate the charge that flows.',m:1},
   {t:'b) Calculate the number of electrons that pass a point in the wire.',m:1},
   {t:'c) Calculate the drift velocity of the electrons.',m:3},
   {t:`d) The same current flows through a section of wire with ${d2} times the diameter. State the effect on the drift velocity.`,m:1},
   {t:'e) The drift velocity is very small, yet a lamp comes on almost instantly. Explain why.',m:1}],
  p:[['A','Charge',[`$Q = It = ${F(I,1)}\\times ${t} = ${L(Q,3)}\\text{ C}$ (1)`]],
     ['B','Electrons',[`$N = \\dfrac{${L(Q,3)}}{1.60\\times 10^{-19}} = ${L(N,3)}$ (1)`]],
     ['C','Drift velocity',[`$A = \\pi r^2 = \\pi(${L(d/2e3,3)})^2 = ${L(A,3)}\\text{ m}^2$ (1)`,'$I = nqvA$, so $v = \\dfrac{I}{nqA}$ (1)',`$v = \\dfrac{${F(I,1)}}{8.5\\times 10^{28}\\times 1.60\\times 10^{-19}\\times ${L(A,3)}} = ${L(v,3)}\\text{ m s}^{-1}$ (1)`]],
     ['D','Wider wire',[`Area is ${d2*d2} times larger, so the drift velocity is ${d2*d2} times smaller (1)`]],
     ['E','Instant lamp',['The wire is already full of free electrons; the electric field travels through the circuit at nearly the speed of light, so electrons everywhere start drifting at once (1)']],
     ['X','Mistakes and misconceptions',['Using the diameter instead of the radius, or forgetting to convert mm to m.','Thinking current is "used up" in a lamp. The same current flows in and out; energy is transferred.','Thinking electrons travel from the battery to the lamp at high speed. They drift slowly.']]]};
}}
