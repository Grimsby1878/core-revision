{id:'p_elev4',subj:'phys',name:'Energy Levels 4',sub:'Absorption lines in a star\'s spectrum',gen(){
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

  const h=6.63e-34,c=3e8,lines=Pick([656.3,'hydrogen',1.89],[486.1,'hydrogen',2.55],[589.0,'sodium',2.10],[396.8,'calcium',3.13]),[lam,el,gap]=lines,E=h*c/(lam*1e-9)/QE;
  return{q:[`The continuous spectrum of a star has a dark line at ${lam} nm. (h = 6.63 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m s⁻¹, e = 1.60 × 10⁻¹⁹ C)`,
   {t:'a) Calculate the photon energy at this wavelength in eV.',m:2},
   {t:`b) An element has two levels ${F(gap,2)} eV apart. Explain whether it could cause this line.`,m:1},
   {t:'c) Explain how dark absorption lines are formed.',m:2},
   {t:'d) Explain why the absorbed light does not simply reappear in the same direction.',m:1}],
  p:[['A','Photon energy',[`$E = \\dfrac{hc}{\\lambda} = ${L(E*QE,3)}\\text{ J}$ (1)`,`$= ${F(E,2)}\\text{ eV}$ (1)`]],
     ['B','Match',[`Yes: ${F(E,2)} eV matches the ${F(gap,2)} eV gap (the line is due to ${el}) (1)`]],
     ['C','Absorption lines',['Cooler gas in the star\'s outer layers absorbs photons whose energy exactly matches a gap between its energy levels (1)','So those wavelengths are missing from the continuous spectrum (1)']],
     ['D','Re-emission',['The excited atoms re-emit the photons in random directions (and possibly by several smaller steps), so less reaches us along the original direction (1)']],
     ['X','Mistakes and misconceptions',['Thinking dark lines show elements missing from the star. They show elements present in the cooler outer gas.','Thinking the absorbed energy is destroyed.']]]};
}}
