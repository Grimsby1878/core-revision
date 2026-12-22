{id:'p_elev2',subj:'phys',name:'Energy Levels 2',sub:'Counting spectral lines from an energy level diagram',gen(){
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

  const h=6.63e-34,c=3e8,E4=-RS(0.3,0.9,0.1),E3=RDv(E4-RS(0.5,1.2,0.1),1),E2=RDv(E3-RS(1.5,3,0.1),1),E1=RDv(E2-RS(5,8,0.1),1),Es=[E1,E2,E3,E4],dmin=E4-E3,lmax=h*c/(dmin*QE),dmax=E4-E1,lmin=h*c/(dmax*QE);
  return{q:[`An atom has four energy levels: ${Es.map(e=>F(e,1)).join(' eV, ')} eV. Electrons are excited to the highest level and then fall back.`,
   {t:'a) State the number of different photon energies that can be emitted.',m:1},
   {t:'b) Calculate the longest wavelength emitted.',m:2},
   {t:'c) Calculate the shortest wavelength emitted.',m:2},
   {t:'d) State the ionisation energy of the atom from its ground state.',m:1}],
  p:[['A','Number of lines',['From 4 levels there are 4 × 3 ÷ 2 = 6 possible transitions (1)']],
     ['B','Longest wavelength',[`Smallest energy gap: $${F(E4,1)} - (${F(E3,1)}) = ${F(dmin,1)}$ eV (1)`,`$\\lambda = \\dfrac{hc}{E} = ${L(lmax,3)}\\text{ m}$ (1)`]],
     ['C','Shortest wavelength',[`Largest gap: $${F(dmax,1)}$ eV (1)`,`$\\lambda = ${L(lmin,3)}\\text{ m}$ (1)`]],
     ['D','Ionisation energy',[`${F(-E1,1)} eV (1)`]],
     ['X','Mistakes and misconceptions',['Picking the largest energy gap for the longest wavelength. Longest wavelength means smallest energy.','Counting only transitions down to the ground state.']]]};
}}
