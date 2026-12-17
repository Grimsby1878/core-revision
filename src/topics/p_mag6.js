{id:'p_mag6',subj:'phys',name:'Magnetic Fields 6',sub:'E.m.f. induced in a moving conductor: aircraft, train or rod',gen(){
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

  const c=RI(0,2);let L0,v,B,ctx,thing;
  if(c===0){L0=RS(30,65,1);v=RS(180,260,10);B=RS(35,50,1)*1e-6;thing='wing tips';ctx=`An aircraft with a wingspan of ${L0} m flies horizontally at ${v} m s⁻¹. The vertical component of the Earth's magnetic field is ${Sci(B,2)} T.`}
  else if(c===1){L0=1.435;v=RS(30,60,5);B=RS(35,50,1)*1e-6;thing='ends of the axle';ctx=`A train travels at ${v} m s⁻¹ along a straight horizontal track. Its steel axles are ${L0} m long. The vertical component of the Earth's magnetic field is ${Sci(B,2)} T.`}
  else{L0=RS(0.10,0.40,0.05);v=RS(0.5,4.0,0.5);B=RS(0.05,0.40,0.05);thing='ends of the rod';ctx=`A metal rod ${F(L0,2)} m long is pulled at a steady ${F(v,1)} m s⁻¹ along two rails, at right angles to a uniform magnetic field of ${F(B,2)} T.`}
  const A1=L0*v,e=B*L0*v;
  return{q:[ctx,
   {t:'a) Calculate the area swept out by the conductor each second.',m:1},
   {t:'b) Hence calculate the e.m.f. induced between the '+thing+'.',m:2},
   {t:"c) Explain, using Faraday's law, why an e.m.f. is induced.",m:2},
   {t:c<2?'d) Explain why a voltmeter carried on board, connected between the '+thing+', would not show this e.m.f.':'d) The rails are joined by a resistor, so a current flows. Explain why a force is needed to keep the rod moving at a steady speed.',m:2}],
  p:[['A','Area per second',[`Area per second $= lv = ${L0}\\times ${v} = ${L(A1,3)}\\text{ m}^2\\text{ s}^{-1}$ (1)`]],
     ['B','E.m.f.',['$\\varepsilon = \\dfrac{\\Delta\\Phi}{\\Delta t} = B\\times\\dfrac{\\Delta A}{\\Delta t} = Blv$ (1)',`$\\varepsilon = ${L(B,2)}\\times ${L(A1,3)} = ${L(e,3)}\\text{ V}$ (1)`]],
     ['C','Why an e.m.f.',['The conductor cuts magnetic field lines (flux) as it moves (1)','The e.m.f. equals the rate of cutting flux (rate of change of flux linkage) (1)']],
     ['D',c<2?'Voltmeter on board':'Force needed',c<2?['The voltmeter leads move through the same field at the same speed (1)','So the same e.m.f. is induced in the leads, which cancels, and no reading is seen (1)']:['The current in the rod is in a magnetic field, so there is a force BIl on it (1)',"By Lenz's law this force opposes the motion, so an equal external force (doing work) is needed to keep a steady speed (1)"]],
     ['X','Mistakes and misconceptions',['Using the total Earth field instead of the component at right angles to the motion (here the vertical component).','"Moving in a field always induces an e.m.f." The conductor must cut field lines; moving along the field induces nothing.','Thinking an e.m.f. needs a complete circuit. An e.m.f. is induced anyway; a current needs a complete circuit.']]]};
}}
