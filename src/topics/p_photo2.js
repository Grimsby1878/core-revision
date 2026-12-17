{id:'p_photo2',subj:'phys',name:'Photoelectric Effect 2',sub:'Graph of maximum kinetic energy against frequency',gen(){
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

  const h=6.63e-34,[met,phi]=Pick(['sodium',2.28],['potassium',2.30],['calcium',2.87],['zinc',4.30],['caesium',2.10]),f1=RS(0.7,1.0,0.05)*1e15*(phi>4?1.3:1),f2=f1+RS(0.3,0.6,0.05)*1e15,K1=P((h*f1-phi*QE)/QE,3),K2=P((h*f2-phi*QE)/QE,3),hc=(K2-K1)*QE/(f2-f1),phic=hc*f1/QE-K1,f0=phic*QE/hc;
  return{q:[`Light of different frequencies falls on a ${met} surface. At ${Sci(f1,3)} Hz the maximum kinetic energy of the photoelectrons is ${K1} eV; at ${Sci(f2,3)} Hz it is ${K2} eV. (e = 1.60 × 10⁻¹⁹ C)`,
   {t:'a) Use the two points to find the gradient of a graph of maximum kinetic energy (in J) against frequency, and state what it represents.',m:3},
   {t:'b) Calculate the work function in eV.',m:2},
   {t:'c) Calculate the threshold frequency.',m:1},
   {t:'d) State the effect on the graph of using a metal with a larger work function.',m:1}],
  p:[['A','Gradient',[`$\\Delta E_k = (${K2} - ${K1})\\times 1.60\\times 10^{-19} = ${L((K2-K1)*QE,3)}\\text{ J}$ (1)`,`gradient $= \\dfrac{${L((K2-K1)*QE,3)}}{${L(f2-f1,3)}} = ${L(hc,3)}\\text{ J s}$ (1)`,'This is the Planck constant h, from $E_{k\\,max} = hf - \\phi$ (1)']],
     ['B','Work function',[`$\\phi = hf - E_{k\\,max} = \\dfrac{${L(hc,3)}\\times ${L(f1,3)}}{1.60\\times 10^{-19}} - ${K1}$ (1)`,`$\\phi = ${F(phic,2)}\\text{ eV}$ (1)`]],
     ['C','Threshold frequency',[`$f_0 = \\dfrac{\\phi}{h} = ${L(f0,3)}\\text{ Hz}$ (1)`]],
     ['D','Larger work function',['A parallel line (same gradient h) shifted to the right: larger threshold frequency (1)']],
     ['X','Mistakes and misconceptions',['Mixing eV and J in the same calculation.','Thinking the gradient depends on the metal. It is always h.','Thinking brighter light gives faster photoelectrons. Intensity changes the number, not the maximum energy.']]]};
}}
