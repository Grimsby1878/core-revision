{id:'p_wave6',subj:'phys',name:'Waves 6',sub:'Measuring the speed of sound with two microphones',gen(){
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

  const v=RS(330,350,1),f=Pick(1000,1500,2000,2500,3000),lam=v/f,n=RI(3,8),D=RDv(n*lam*100,1),lc=D/n/100,vc=f*lc;
  return{q:[`Two microphones are connected to an oscilloscope and placed side by side in front of a loudspeaker emitting a ${f} Hz note, so their traces are in phase. One microphone is moved directly away from the speaker. The traces come back into phase ${n} times; the microphone has then moved ${F(D,1)} cm.`,
   {t:'a) Explain why the traces come back into phase.',m:1},
   {t:'b) Calculate the wavelength.',m:1},
   {t:'c) Calculate the speed of sound.',m:2},
   {t:'d) Explain why measuring over several wavelengths reduces the percentage uncertainty.',m:1},
   {t:'e) State the phase difference between the traces when the microphone has moved half a wavelength.',m:1}],
  p:[['A','Back in phase',['Each time the extra distance is a whole number of wavelengths, the waves at the two microphones are in phase (1)']],
     ['B','Wavelength',[`$\\lambda = \\dfrac{${F(D,1)}}{${n}} = ${F(lc*100,2)}\\text{ cm}$ (1)`]],
     ['C','Speed',['$v = f\\lambda$ (1)',`$v = ${f}\\times ${F(lc,4)} = ${L(vc,3)}\\text{ m s}^{-1}$ (1)`]],
     ['D','Several wavelengths',['The uncertainty in measuring the distance is about the same, but the distance is larger, so the percentage uncertainty is smaller (1)']],
     ['E','Half a wavelength',['180° (π rad): antiphase (1)']],
     ['X','Mistakes and misconceptions',['Forgetting to convert cm to m.','Counting the starting position as one of the "in phase" points.','Thinking louder sound travels faster.']]]};
}}
