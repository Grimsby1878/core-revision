{id:'p_photo3',subj:'phys',name:'Photoelectric Effect 3',sub:'Stopping potential',gen(){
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

  const h=6.63e-34,c=3e8,[met,phi]=Pick(['sodium',2.28],['potassium',2.30],['calcium',2.87],['caesium',2.10],['lithium',2.90]),lam=RS(200,400,10)*1e-9,E=h*c/lam/QE,K=E-phi;
  return{q:[`Ultraviolet light of wavelength ${F(lam*1e9,0)} nm falls on ${met}, which has a work function of ${phi} eV. (h = 6.63 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m s⁻¹, e = 1.60 × 10⁻¹⁹ C)`,
   {t:'a) Calculate the photon energy in eV.',m:2},
   {t:'b) Calculate the maximum kinetic energy of the photoelectrons.',m:1},
   {t:'c) Calculate the stopping potential.',m:1},
   {t:'d) The intensity of the light is doubled. State the effect on the stopping potential and on the photocurrent.',m:2}],
  p:[['A','Photon energy',[`$E = \\dfrac{hc}{\\lambda} = \\dfrac{6.63\\times 10^{-34}\\times 3.00\\times 10^{8}}{${L(lam,3)}} = ${L(E*QE,3)}\\text{ J}$ (1)`,`$= ${F(E,2)}\\text{ eV}$ (1)`]],
     ['B','Max kinetic energy',[`$E_{k\\,max} = ${F(E,2)} - ${phi} = ${F(K,2)}\\text{ eV}$ (1)`]],
     ['C','Stopping potential',[`$eV_s = E_{k\\,max}$, so $V_s = ${F(K,2)}\\text{ V}$ (1)`]],
     ['D','Doubling intensity',['Stopping potential unchanged: each photon still has the same energy (1)','Photocurrent doubles: twice as many photons per second release twice as many electrons (1)']],
     ['X','Mistakes and misconceptions',['Thinking more intense light gives a larger stopping potential.','Forgetting that a stopping potential in volts equals the kinetic energy in eV (for one electron).','Using λ in nm without converting.']]]};
}}
