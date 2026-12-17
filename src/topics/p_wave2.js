{id:'p_wave2',subj:'phys',name:'Waves 2',sub:'Reading wave graphs: amplitude, wavelength, period',gen(){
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

  const n=RI(3,6),D=RS(0.6,3.0,0.2),A=RS(0.5,4.0,0.5),Tt=RS(0.02,0.10,0.01),lam=D/(n-1),T=Tt,f=1/T,v=f*lam,ty=Pick('transverse','longitudinal');
  return{q:[`A ${ty} wave travels along a spring. A displacement–distance graph shows ${n} consecutive crests (${ty==='longitudinal'?'regions of maximum displacement in the same direction':'peaks'}), the first and last being ${F(D,1)} m apart, with a maximum displacement of ${F(A,1)} cm. A displacement–time graph for one point shows one complete oscillation every ${F(Tt,2)} s.`,
   {t:'a) State the amplitude.',m:1},
   {t:'b) Calculate the wavelength.',m:2},
   {t:'c) Calculate the frequency and the wave speed.',m:2},
   {t:`d) Describe the difference between transverse and longitudinal waves, and give an example of each.`,m:2}],
  p:[['A','Amplitude',[`${F(A,1)} cm (maximum displacement from equilibrium) (1)`]],
     ['B','Wavelength',[`${n} crests have ${n-1} wavelengths between them (1)`,`$\\lambda = \\dfrac{${F(D,1)}}{${n-1}} = ${L(lam,3)}\\text{ m}$ (1)`]],
     ['C','Frequency and speed',[`$f = \\dfrac{1}{${F(Tt,2)}} = ${L(f,3)}\\text{ Hz}$ (1)`,`$v = f\\lambda = ${L(v,3)}\\text{ m s}^{-1}$ (1)`]],
     ['D','Transverse vs longitudinal',['Transverse: oscillations at right angles to the direction of energy transfer (e.g. light, waves on a string) (1)','Longitudinal: oscillations parallel to the direction of energy transfer (e.g. sound) (1)']],
     ['X','Mistakes and misconceptions',['Dividing the distance by the number of crests instead of the number of gaps between them.','Taking the amplitude as the peak-to-trough height (that is twice the amplitude).','Reading the period from a displacement–distance graph: that gives wavelength, not period.']]]};
}}
