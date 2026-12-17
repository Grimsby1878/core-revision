{id:'p_mag7',subj:'phys',name:'Magnetic Fields 7',sub:'Rotating coil generator: flux linkage, peak and r.m.s. e.m.f.',gen(){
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

  const N=RS(50,400,50),wcm=RI(3,10),hcm=RI(3,10),A=wcm*hcm*1e-4,B=RS(0.05,0.50,0.05),f=Pick(10,20,25,30,40,50),w=2*Math.PI*f,NP=N*B*A,e0=NP*w,er=e0/Math.SQRT2;
  return{q:[`A rectangular coil of ${N} turns, ${wcm} cm by ${hcm} cm, rotates at ${f} revolutions per second in a uniform magnetic field of ${F(B,2)} T. The axis of rotation is at right angles to the field. The peak e.m.f. is given by ε₀ = BANω.`,
   {t:'a) Calculate the maximum flux linkage.',m:2},
   {t:'b) Calculate the peak e.m.f.',m:2},
   {t:'c) Calculate the r.m.s. e.m.f.',m:1},
   {t:'d) State the position of the coil when the e.m.f. is greatest, and explain why.',m:2},
   {t:'e) The coil is made to rotate twice as fast. State the effect on the peak e.m.f. and on the frequency of the output.',m:2}],
  p:[['A','Maximum flux linkage',['$N\\Phi = BAN$ (coil plane at right angles to the field) (1)',`$N\\Phi = ${F(B,2)}\\times ${L(A,3)}\\times ${N} = ${L(NP,3)}\\text{ Wb turns}$ (1)`]],
     ['B','Peak e.m.f.',[`$\\omega = 2\\pi f = 2\\pi\\times ${f} = ${L(w,3)}\\text{ rad s}^{-1}$ (1)`,`$\\varepsilon_0 = BAN\\omega = ${L(NP,3)}\\times ${L(w,3)} = ${L(e0,3)}\\text{ V}$ (1)`]],
     ['C','r.m.s.',[`$\\varepsilon_{rms} = \\dfrac{\\varepsilon_0}{\\sqrt2} = ${L(er,3)}\\text{ V}$ (1)`]],
     ['D','Greatest e.m.f.',['When the plane of the coil is parallel to the field (flux linkage zero) (1)','The flux linkage is changing fastest there (the sides cut field lines at right angles), and e.m.f. = rate of change of flux linkage (1)']],
     ['E','Twice as fast',['The peak e.m.f. doubles (1)','The frequency doubles (1)']],
     ['X','Mistakes and misconceptions',['Thinking the e.m.f. is greatest when the flux linkage is greatest. It is greatest when the flux linkage is zero and changing fastest.','Using revolutions per second as ω. Multiply by 2π to get rad s⁻¹.','Dividing by 2 instead of √2 to get the r.m.s. value.','Forgetting that rotating faster changes the frequency as well as the peak e.m.f.']]]};
}}
