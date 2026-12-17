{id:'p_grat3',subj:'phys',name:'Diffraction 3',sub:'Hydrogen spectrum: separating lines and overlapping orders',gen(){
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

  const N=Pick(300,400,500,600),d=1e-3/N,l1=656e-9,l2=486e-9,n=Pick(1,2),a1=Math.asin(n*l1/d)*180/Math.PI,a2=Math.asin(n*l2/d)*180/Math.PI;
  return{q:[`Light from a hydrogen lamp contains a red line (656 nm) and a blue-green line (486 nm). It passes through a grating with ${N} lines per mm.`,
   {t:`a) Calculate the angular separation of the two lines in order ${n}.`,m:3},
   {t:'b) Show whether the second-order red line overlaps the third-order blue-green line.',m:2},
   {t:'c) Explain why the spectrum from a hydrogen lamp is a set of separate lines.',m:1}],
  p:[['A','Separation',[`Red: $\\sin\\theta = \\dfrac{${n}\\times 656\\times 10^{-9}}{${L(d,3)}}$, $\\theta = ${F(a1,1)}°$ (1)`,`Blue-green: $\\theta = ${F(a2,1)}°$ (1)`,`Separation $= ${F(a1-a2,1)}°$ (1)`]],
     ['B','Overlap?',[`$2\\times 656 = 1312$ nm and $3\\times 486 = 1458$ nm (1)`,`$3\\lambda_{bg} > 2\\lambda_{red}$, so the third-order blue-green line is at a larger angle: no overlap (if it exists at all: needs $1458\\text{ nm} < d = ${F(d*1e9,0)}$ nm, ${1458e-9<d?'yes, it is seen':'no, it is not seen'}) (1)`]],
     ['C','Line spectrum',['Electrons in hydrogen atoms move between discrete energy levels, emitting photons of only certain energies (frequencies) (1)']],
     ['X','Mistakes and misconceptions',['Forgetting to multiply by n for higher orders.','Thinking the red light is diffracted less. Longer wavelengths are diffracted through larger angles.']]]};
}}
