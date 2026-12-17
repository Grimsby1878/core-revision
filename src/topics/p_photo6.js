{id:'p_photo6',subj:'phys',name:'Photoelectric Effect 6',sub:'Photon energies across the spectrum in J and eV',gen(){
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

  const h=6.63e-34,c=3e8,[reg,lam]=Pick(['radio',RS(1,100,1)],['microwave',RS(1,30,1)*1e-3],['infrared',RS(1,50,1)*1e-6],['visible',RS(400,700,10)*1e-9],['ultraviolet',RS(10,380,10)*1e-9],['X-ray',RS(0.01,10,0.01)*1e-9]),f=c/lam,E=h*f,eV=E/QE;
  return{q:[`${/^[uiX]/.test(reg)?"An":"A"} ${reg} photon has wavelength ${Sci(lam,2)} m. (h = 6.63 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m s⁻¹, e = 1.60 × 10⁻¹⁹ C)`,
   {t:'a) Calculate its frequency.',m:1},
   {t:'b) Calculate its energy in joules and in electronvolts.',m:2},
   {t:'c) Define the electronvolt.',m:1},
   {t:'d) State, with a reason, whether this photon could ionise an atom (ionisation energies are a few eV or more).',m:1}],
  p:[['A','Frequency',[`$f = \\dfrac c\\lambda = ${L(f,3)}\\text{ Hz}$ (1)`]],
     ['B','Energy',[`$E = hf = ${L(E,3)}\\text{ J}$ (1)`,`$= \\dfrac{${L(E,3)}}{1.60\\times 10^{-19}} = ${L(eV,3)}\\text{ eV}$ (1)`]],
     ['C','Electronvolt',['The energy gained by an electron moving through a p.d. of 1 V: 1.60 × 10⁻¹⁹ J (1)']],
     ['D','Ionising?',[eV>5?'Yes: its energy is more than typical ionisation energies (1)':'No: its energy is far less than a few eV (1)']],
     ['X','Mistakes and misconceptions',['Thinking the electronvolt is a unit of voltage. It is a unit of energy.','Thinking a high-intensity radio beam can ionise atoms. Each photon has too little energy.']]]};
}}
