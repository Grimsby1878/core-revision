{id:'p_fluid5',subj:'phys',name:'Fluids 5',sub:'Laminar and turbulent flow, viscosity and temperature',gen(){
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

  const [liq,e1,e2]=Pick(['engine oil',0.25,0.08],['golden syrup',9.0,2.5],['glycerol',1.4,0.45],['olive oil',0.084,0.040]),T1=Pick(15,20),T2=Pick(40,50),t1=RS(4,12,0.2),t2=t1*e2/e1,k=e1/e2;
  return{q:[`A ball falls at terminal velocity through ${liq}. At ${T1} °C it takes ${F(t1,1)} s to fall between two marks. The viscosity of ${liq} is ${e1} Pa s at ${T1} °C and ${e2} Pa s at ${T2} °C.`,
   {t:'a) Describe the difference between laminar and turbulent flow.',m:2},
   {t:'b) Sketch or describe the streamlines around the ball when the flow is laminar.',m:1},
   {t:`c) The ${liq} is heated to ${T2} °C. Assuming the flow stays laminar and the densities stay the same, calculate the new time.`,m:2},
   {t:'d) State how the viscosity of a liquid and of a gas change as temperature rises.',m:2},
   {t:'e) Suggest why the ball might not follow Stokes’ law if it were dropped from a large height into water.',m:1}],
  p:[['A','Laminar vs turbulent',['Laminar: layers of fluid slide smoothly past each other; velocity at each point stays constant; streamlines do not cross (1)','Turbulent: the fluid mixes with eddies and swirls; velocity at a point changes in size and direction (1)']],
     ['B','Streamlines',['Smooth, continuous lines that curve around the ball and close up behind it, never crossing (1)']],
     ['C','New time',[`$v \\propto \\dfrac{1}{\\eta}$, so $t \\propto \\eta$ (1)`,`$t = ${F(t1,1)}\\times\\dfrac{${e2}}{${e1}} = ${Sig(t2,2)}\\text{ s}$ (${Sig(k,2)} times faster) (1)`]],
     ['D','Temperature',['Liquids: viscosity decreases as temperature rises (1)','Gases: viscosity increases as temperature rises (1)']],
     ['E','Stokes’ law',['The ball would be moving fast and water has low viscosity, so the flow would be turbulent and Stokes’ law only applies to laminar flow (1)']],
     ['X','Mistakes and misconceptions',['Thinking turbulent flow just means fast flow. It is about the pattern: eddies and mixing.','Thinking all fluids get runnier when hot. Gases become more viscous.','Thinking a lower viscosity means a lower terminal velocity. It means a higher one.']]]};
}}
