{id:'p_mag5',subj:'phys',name:'Magnetic Fields 5',sub:"Flux linkage and Faraday's law: a changing field through a coil",gen(){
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

  const N=RS(50,500,50),sc=RI(2,8),A=(sc/100)**2,B1=RS(20,200,10),dB=RS(10,B1-10,10),up=Math.random()<0.5,B2=up?B1+dB:B1-dB,t=Pick(0.05,0.1,0.2,0.25,0.4,0.5);
  const Ph1=B1*1e-3*A,dNP=N*dB*1e-3*A,emf=dNP/t;
  return{q:[`A flat square coil of ${N} turns, each of side ${sc} cm, is placed with its plane at right angles to a uniform magnetic field of ${B1} mT. The flux density is ${up?'increased':'reduced'} steadily to ${B2} mT in ${t} s.`,
   {t:'a) Calculate the magnetic flux through the coil at the start.',m:2},
   {t:'b) Calculate the change in flux linkage.',m:2},
   {t:'c) Calculate the e.m.f. induced in the coil.',m:2},
   {t:"d) The ends of the coil are joined to make a complete circuit. Use Lenz's law to explain the effect of the induced current on the field through the coil.",m:2},
   {t:'e) State the e.m.f. if the same change happened in half the time.',m:1}],
  p:[['A','Flux',['$\\Phi = BA$ (1)',`$\\Phi = ${B1}\\times 10^{-3}\\times (${F(sc/100,2)})^2 = ${L(Ph1,3)}\\text{ Wb}$ (1)`]],
     ['B','Change in flux linkage',['$\\Delta(N\\Phi) = N A\\,\\Delta B$ (1)',`$\\Delta(N\\Phi) = ${N}\\times ${L(A,2)}\\times ${dB}\\times 10^{-3} = ${L(dNP,3)}\\text{ Wb turns}$ (1)`]],
     ['C','Induced e.m.f.',['$\\varepsilon = \\dfrac{\\Delta(N\\Phi)}{\\Delta t}$ (1)',`$\\varepsilon = \\dfrac{${L(dNP,3)}}{${t}} = ${L(emf,3)}\\text{ V}$ (1)`]],
     ['D',"Lenz's law",[`The induced current flows in a direction that opposes the change producing it (1)`,`The flux is ${up?'increasing, so the current makes a field opposite to the applied field':'decreasing, so the current makes a field in the same direction as the applied field'}, opposing the change; if it helped the change, energy would be created from nothing (1)`]],
     ['E','Half the time',[`The rate of change of flux linkage doubles, so $\\varepsilon = ${L(2*emf,3)}\\text{ V}$ (1)`]],
     ['X','Mistakes and misconceptions',['Forgetting to square the side length to get the area, or not converting cm² to m² (× 10⁻⁴).','Forgetting N: flux linkage is NΦ, flux is Φ.','"A strong field induces a large e.m.f." It is the rate of change of flux linkage that matters; a steady field induces nothing.','Thinking the induced current always opposes the field. It opposes the change in flux.']]]};
}}
