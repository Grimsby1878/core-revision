{id:'p_photo4',subj:'phys',name:'Photoelectric Effect 4',sub:'Photons per second and photocurrent',gen(){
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

  const h=6.63e-34,c=3e8,Pw=Pick(1,2,5,10,50)*1e-3,lam=Pick(405,450,532,650)*1e-9,Eph=h*c/lam,N=Pw/Eph,eff=Pick(0.5,1,2,5)/100,I=N*eff*QE;
  return{q:[`A ${Pw*1000} mW laser emits light of wavelength ${F(lam*1e9,0)} nm onto a photocell. ${eff*100}% of the photons release an electron. (h = 6.63 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m s⁻¹, e = 1.60 × 10⁻¹⁹ C)`,
   {t:'a) Calculate the energy of one photon.',m:1},
   {t:'b) Calculate the number of photons emitted per second.',m:2},
   {t:'c) Calculate the maximum photocurrent.',m:2},
   {t:'d) Explain why the photocurrent is proportional to the intensity of the light.',m:1}],
  p:[['A','Photon energy',[`$E = \\dfrac{hc}{\\lambda} = ${L(Eph,3)}\\text{ J}$ (1)`]],
     ['B','Photons per second',['$N = \\dfrac{P}{E}$ (1)',`$N = \\dfrac{${L(Pw,2)}}{${L(Eph,3)}} = ${L(N,3)}\\text{ s}^{-1}$ (1)`]],
     ['C','Photocurrent',[`Electrons per second $= ${eff}\\times ${L(N,3)} = ${L(N*eff,3)}$ (1)`,`$I = ${L(N*eff,3)}\\times 1.60\\times 10^{-19} = ${L(I,3)}\\text{ A}$ (1)`]],
     ['D','Proportional',['Intensity is proportional to the number of photons per second, and each photon releases at most one electron (1)']],
     ['X','Mistakes and misconceptions',['Forgetting mW = 10⁻³ W.','Thinking one photon can release several electrons.']]]};
}}
