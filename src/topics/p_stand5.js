{id:'p_stand5',subj:'phys',name:'Standing Waves 5',sub:'Two loudspeakers: path difference and interference',gen(){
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

  const f=Pick(340,510,680,850,1020),v=340,lam=v/f,k=Pick(1,2,3,0.5,1.5,2.5),d1=RS(3.0,6.0,0.1),pd=k*lam,d2=d1+pd,mx=Number.isInteger(k);
  return{q:[`Two loudspeakers connected to the same signal generator emit a ${f} Hz note in phase. A microphone is ${F(d1,2)} m from one speaker and ${F(d2,3)} m from the other. (speed of sound = 340 m s⁻¹)`,
   {t:'a) Explain why the speakers are coherent sources.',m:1},
   {t:'b) Calculate the wavelength and the path difference in wavelengths.',m:2},
   {t:'c) State whether the microphone detects a loud or quiet sound. Explain.',m:2},
   {t:'d) Explain why the sound is never completely silent at a minimum.',m:1}],
  p:[['A','Coherent',['They have the same frequency and a constant phase difference (from the same signal generator) (1)']],
     ['B','Path difference',[`$\\lambda = \\dfrac{340}{${f}} = ${F(lam,3)}\\text{ m}$ (1)`,`Path difference $= ${F(d2,3)} - ${F(d1,2)} = ${F(pd,3)}$ m $= ${k}\\lambda$ (1)`]],
     ['C','Loud or quiet?',[mx?'Loud: a whole number of wavelengths (1)':'Quiet: an odd number of half wavelengths (1)',mx?'The waves arrive in phase and interfere constructively (1)':'The waves arrive in antiphase and interfere destructively (1)']],
     ['D','Not silent',['The two waves have different amplitudes at the microphone (different distances, and reflections from walls), so they do not cancel completely (1)']],
     ['X','Mistakes and misconceptions',['Thinking any path difference gives a loud sound. It must be a whole number of wavelengths.','Calling two separate signal generators coherent. Their phase difference would drift.','Thinking destructive interference destroys energy. The energy is redistributed to the maxima.']]]};
}}
