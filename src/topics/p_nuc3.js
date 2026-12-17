{id:'p_nuc3',subj:'phys',name:'Nuclear Energy 3',sub:'Fusion: energy from a reaction and why it needs high temperatures',gen(){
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

  const [nm,eq,mi,mo]=Pick(['deuterium–tritium','²H + ³H → ⁴He + n',2.013553+3.015501,4.001506+1.008665],['deuterium–deuterium','²H + ²H → ³He + n',2*2.013553,3.014932+1.008665]),dm=mi-mo,Q=dm*931.5,dr=RS(2,5,0.5),U=KC*QE*QE/(dr*1e-15),T=U/(3*1.38e-23);
  return{q:[`In ${nm} fusion: ${eq}. Nuclear masses: ²H 2.013553 u, ³H 3.015501 u, ³He 3.014932 u, ⁴He 4.001506 u, n 1.008665 u. (1 u = 931.5 MeV/c², k = 1.38 × 10⁻²³ J K⁻¹)`,
   {t:'a) Calculate the energy released in one reaction.',m:3},
   {t:`b) The nuclei must get within about ${F(dr,1)} × 10⁻¹⁵ m of each other. Calculate the electric potential energy at this separation.`,m:2},
   {t:'c) Estimate the temperature needed, if the mean kinetic energy (3/2)kT of each nucleus must be half of this energy.',m:2},
   {t:'d) Explain why fusion needs such high temperatures and densities.',m:2}],
  p:[['A','Energy released',[`Mass before $= ${F(mi,6)}$ u, mass after $= ${F(mo,6)}$ u (1)`,`$\\Delta m = ${F(dm,6)}\\text{ u}$ (1)`,`$E = ${F(dm,6)}\\times 931.5 = ${F(Q,2)}\\text{ MeV}$ (1)`]],
     ['B','Potential energy',['$E = \\dfrac{kQ_1Q_2}{r}$, both charges $+e$ (1)',`$E = \\dfrac{8.99\\times 10^{9}\\times(1.60\\times 10^{-19})^2}{${F(dr,1)}\\times 10^{-15}} = ${L(U,3)}\\text{ J}$ (1)`]],
     ['C','Temperature',['Each nucleus supplies half: $\\tfrac32kT = \\tfrac12E$ (1)',`$T = \\dfrac{E}{3k} = ${L(T,2)}\\text{ K}$ (1)`]],
     ['D','Why',['The nuclei are both positive and repel strongly, so they need very high kinetic energy (temperature) to get close enough for the strong force to act (1)','High density makes collisions frequent enough for a useful rate of fusion (1)']],
     ['X','Mistakes and misconceptions',['Thinking fusion needs high temperature to "melt" the nuclei together. It is needed to overcome electrostatic repulsion.','Rounding the masses before subtracting.','Forgetting that some nuclei in the gas move much faster than average (and tunnelling helps), which is why fusion happens below this estimate.']]]};
}}
