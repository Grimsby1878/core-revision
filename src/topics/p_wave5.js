{id:'p_wave5',subj:'phys',name:'Waves 5',sub:'Ultrasound pulse-echo: depth and resolution',gen(){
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

  const v=Pick(1540,1580,1500),t=RS(20,200,5)*1e-6,f=Pick(2,3.5,5,7.5,10)*1e6,d=v*t/2,lam=v/f;
  return{q:[`An ultrasound probe sends a short pulse into the body. The echo from the boundary of an organ returns after ${Sig(t*1e6,3)} μs. The speed of ultrasound in soft tissue is ${v} m s⁻¹ and the frequency is ${f/1e6} MHz.`,
   {t:'a) Calculate the depth of the boundary.',m:2},
   {t:'b) Calculate the wavelength of the ultrasound in tissue.',m:1},
   {t:'c) Explain why a higher frequency gives a more detailed image, but cannot be used for deep organs.',m:2},
   {t:'d) Explain why the pulses must be short.',m:1}],
  p:[['A','Depth',[`Distance travelled $= vt = ${v}\\times ${L(t,3)} = ${L(v*t,3)}\\text{ m}$ (1)`,`The pulse goes there and back, so depth $= ${L(d,3)}\\text{ m}$ (${Sig(d*100,3)} cm) (1)`]],
     ['B','Wavelength',[`$\\lambda = \\dfrac{${v}}{${L(f,2)}} = ${L(lam,3)}\\text{ m}$ (1)`]],
     ['C','Frequency trade-off',['Shorter wavelength means smaller details can be resolved (less diffraction) (1)','But higher frequencies are absorbed (attenuated) more, so they do not penetrate as far (1)']],
     ['D','Short pulses',['So that each echo returns before the next pulse is sent, and echoes from close boundaries do not overlap (1)']],
     ['X','Mistakes and misconceptions',['Forgetting to halve the distance: the pulse travels to the boundary and back.','Using the speed of sound in air (about 340 m s⁻¹).','Forgetting μs = 10⁻⁶ s.']]]};
}}
