{id:'p_stand3',subj:'phys',name:'Standing Waves 3',sub:'Resonance tube: speed of sound',gen(){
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

  const v=RS(330,350,1),f=Pick(256,288,320,384,426,512),lam=v/f,e=RS(0.5,1.5,0.1)/100,L1=RDv(lam/4-e,3),L2=RDv(3*lam/4-e,3),lc=2*(L2-L1),vc=f*lc;
  return{q:[`A tuning fork of frequency ${f} Hz is held over a tube closed at the bottom by water. The water level is lowered. The first loud resonance occurs when the air column is ${F(L1*100,1)} cm long and the second when it is ${F(L2*100,1)} cm long.`,
   {t:'a) Explain why resonance occurs at these lengths.',m:2},
   {t:'b) Use both lengths to calculate the wavelength of the sound.',m:2},
   {t:'c) Calculate the speed of sound.',m:1},
   {t:'d) Explain why using the difference between the two lengths gives a better result than using the first length alone.',m:1}],
  p:[['A','Resonance',['A stationary wave forms with a node at the closed (water) end and an antinode near the open end (1)','First resonance: L ≈ λ/4; second: L ≈ 3λ/4 (1)']],
     ['B','Wavelength',[`$L_2 - L_1 = \\dfrac{\\lambda}{2}$ (1)`,`$\\lambda = 2\\times(${F(L2,3)} - ${F(L1,3)}) = ${F(lc,3)}\\text{ m}$ (1)`]],
     ['C','Speed',[`$v = f\\lambda = ${f}\\times ${F(lc,3)} = ${L(vc,3)}\\text{ m s}^{-1}$ (1)`]],
     ['D','Why the difference',['The antinode is slightly beyond the open end (end correction); taking the difference cancels this unknown (1)']],
     ['X','Mistakes and misconceptions',['Using λ = 2L for the first resonance in a tube closed at one end. It is λ/4.','Thinking the antinode is exactly at the open end.','Forgetting that only odd harmonics occur in a tube closed at one end.']]]};
}}
