{id:'p_stand1',subj:'phys',name:'Standing Waves 1',sub:'Stationary waves on a string: harmonics',gen(){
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

  const Lm=RS(0.4,1.2,0.05),v=RS(100,400,10),f1=v/(2*Lm),n=RI(2,4);
  return{q:[`A string of length ${F(Lm,2)} m is fixed at both ends. Waves travel along it at ${v} m s⁻¹.`,
   {t:'a) Explain how a stationary wave forms on the string.',m:2},
   {t:'b) Calculate the wavelength and frequency of the fundamental (first harmonic).',m:2},
   {t:`c) Calculate the frequency of the ${['','','second','third','fourth'][n]} harmonic, and state the number of nodes and antinodes.`,m:2},
   {t:'d) State the phase difference between two points in the same loop, and between points in adjacent loops.',m:2}],
  p:[['A','Formation',['Waves travel along the string and reflect at the fixed ends (1)','The incident and reflected waves (same frequency, travelling in opposite directions) superpose to give nodes and antinodes (1)']],
     ['B','Fundamental',[`$\\lambda = 2L = ${F(2*Lm,2)}\\text{ m}$ (1)`,`$f_1 = \\dfrac{v}{2L} = ${L(f1,3)}\\text{ Hz}$ (1)`]],
     ['C','Harmonic '+n,[`$f_${n} = ${n}f_1 = ${L(n*f1,3)}\\text{ Hz}$ (1)`,`${n+1} nodes (including the ends) and ${n} antinodes (1)`]],
     ['D','Phase',['Same loop: in phase (0) (1)','Adjacent loops: in antiphase (180°, π rad) (1)']],
     ['X','Mistakes and misconceptions',['Taking the fundamental wavelength as L. One loop is half a wavelength, so λ = 2L.','Thinking points on a stationary wave have phase differences that change smoothly as on a progressive wave.','Thinking stationary waves transfer energy along the string. They store it.']]]};
}}
