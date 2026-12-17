{id:'p_stand2',subj:'phys',name:'Standing Waves 2',sub:'Core practical: frequency, tension and length of a string',gen(){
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

  const mu=RS(0.5,3.0,0.1)*1e-3,Lm=RS(0.5,1.0,0.05),T=RS(5,40,1),f=P(Math.sqrt(T/mu)/(2*Lm),3),muc=T/(2*Lm*f)**2,T2=T*Pick(2,4,0.5),f2=f*Math.sqrt(T2/T);
  return{q:[`A vibration generator drives a string that passes over a pulley to a hanging mass. The vibrating length is ${F(Lm,2)} m and the tension is ${T} N. The string vibrates in its fundamental mode at ${f} Hz.`,
   {t:'a) Show that f = (1/2L)√(T/μ).',m:2},
   {t:'b) Calculate the mass per unit length of the string.',m:2},
   {t:`c) Calculate the fundamental frequency if the tension is changed to ${T2} N.`,m:2},
   {t:'d) Suggest how to find the fundamental frequency accurately.',m:1}],
  p:[['A','Show that',['$\\lambda = 2L$ for the fundamental and $v = \\sqrt{T/\\mu}$ (1)','$f = \\dfrac{v}{\\lambda} = \\dfrac{1}{2L}\\sqrt{\\dfrac{T}{\\mu}}$ (1)']],
     ['B','μ',['$\\mu = \\dfrac{T}{(2Lf)^2}$ (1)',`$\\mu = \\dfrac{${T}}{(2\\times ${F(Lm,2)}\\times ${f})^2} = ${L(muc,3)}\\text{ kg m}^{-1}$ (1)`]],
     ['C','New frequency',['$f \\propto \\sqrt T$ (1)',`$f = ${f}\\times\\sqrt{\\dfrac{${T2}}{${T}}} = ${L(f2,3)}\\text{ Hz}$ (1)`]],
     ['D','Accuracy',['Increase the frequency slowly and find where the antinode amplitude is greatest; repeat approaching from above and average (or use a strobe to see the nodes) (1)']],
     ['X','Mistakes and misconceptions',['Using the mass of the hanging load as the tension. Tension = mg.','Thinking doubling the tension doubles the frequency.','Measuring the whole string length instead of the vibrating length.']]]};
}}
