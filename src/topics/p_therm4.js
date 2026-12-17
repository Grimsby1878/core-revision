{id:'p_therm4',subj:'phys',name:'Thermal Physics 4',sub:'Heating curve: finding c and L from a graph',gen(){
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

  const [sub,mp,c,Lf]=Pick(['wax',55,2200,1.9e5],['tin',232,230,5.9e4],['lead',327,130,2.3e4],['naphthalene',80,1300,1.5e5]),m=RS(0.1,0.5,0.05),Pw=Pick(25,50,100,200),T0=RS(20,30,1),t1=RDv(m*c*(mp-T0)/Pw,0),t2=RDv(m*Lf/Pw,0),cc=Pw*t1/(m*(mp-T0)),LL=Pw*t2/m;
  return{q:[`A ${F(m,2)} kg sample of solid ${sub} at ${T0} °C is heated by a ${Pw} W heater, with no energy lost. A graph of temperature against time shows the temperature rising steadily to ${mp} °C after ${t1} s, then staying constant at ${mp} °C for a further ${t2} s while the sample melts.`,
   {t:`a) Calculate the specific heat capacity of solid ${sub}.`,m:2},
   {t:`b) Calculate the specific latent heat of fusion of ${sub}.`,m:2},
   {t:'c) Describe what happens to the internal energy of the sample during each part of the graph.',m:2},
   {t:'d) Explain what is meant by internal energy.',m:1}],
  p:[['A','Specific heat capacity',[`$E = Pt = ${Pw}\\times ${t1} = ${L(Pw*t1,3)}\\text{ J}$ (1)`,`$c = \\dfrac{E}{m\\Delta\\theta} = \\dfrac{${L(Pw*t1,3)}}{${F(m,2)}\\times ${mp-T0}} = ${L(cc,3)}\\text{ J kg}^{-1}\\text{ K}^{-1}$ (1)`]],
     ['B','Latent heat',[`$E = ${Pw}\\times ${t2} = ${L(Pw*t2,3)}\\text{ J}$ (1)`,`$L = \\dfrac{E}{m} = ${L(LL,3)}\\text{ J kg}^{-1}$ (1)`]],
     ['C','Internal energy',['Rising section: internal energy increases, mostly as increased kinetic energy of the particles (temperature rises) (1)','Flat section: internal energy still increases, as increased potential energy (bonds broken); kinetic energy stays the same (1)']],
     ['D','Internal energy',['The sum of the randomly distributed kinetic and potential energies of all the molecules (1)']],
     ['X','Mistakes and misconceptions',['Thinking internal energy stays constant when the temperature is constant. Energy is still going in during melting.','Using the total time for the latent heat instead of only the flat part.','Thinking temperature and internal energy are the same thing.']]]};
}}
