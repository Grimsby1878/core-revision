{id:'p_elec6',subj:'phys',name:'Circuits 6',sub:"Kirchhoff's laws: two batteries and a shared resistor",gen(){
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

  const E1=Pick(6,9,12),E2=Pick(3,4.5,6,9),R1=Pick(2,4,5,10),R2=Pick(2,4,5,10),R3=Pick(5,10,20),Vn=(E1/R1+E2/R2)/(1/R1+1/R2+1/R3),I1=(E1-Vn)/R1,I2=(E2-Vn)/R2,I3=Vn/R3;
  return{q:[`Two batteries of negligible internal resistance are connected in parallel to a shared resistor. Battery A (${E1} V) is in series with a ${R1} Ω resistor; battery B (${E2} V) is in series with a ${R2} Ω resistor. Both branches connect, with positive terminals on the same side, across a ${R3} Ω resistor.`,
   {t:'a) State Kirchhoff\'s first and second laws, and the conservation law behind each.',m:2},
   {t:`b) Let V be the p.d. across the ${R3} Ω resistor. Write expressions for the currents from A and B, and use Kirchhoff's first law to find V.`,m:3},
   {t:'c) Calculate the current in each branch, and state whether either battery is being charged.',m:2}],
  p:[['A','Laws',['First law: the sum of currents into a junction equals the sum out (conservation of charge) (1)','Second law: around any closed loop the sum of e.m.f.s equals the sum of p.d.s (conservation of energy) (1)']],
     ['B','Find V',[`$I_A = \\dfrac{${E1} - V}{${R1}}$, $I_B = \\dfrac{${E2} - V}{${R2}}$, $I_3 = \\dfrac{V}{${R3}}$ (1)`,'$I_A + I_B = I_3$ (1)',`$V = ${L(Vn,3)}\\text{ V}$ (1)`]],
     ['C','Currents',[`$I_A = ${L(I1,3)}\\text{ A}$, $I_B = ${L(I2,3)}\\text{ A}$, $I_3 = ${L(I3,3)}\\text{ A}$ (1)`,I2<0?'I_B is negative: current is driven backwards through battery B, so B is being charged (1)':I1<0?'I_A is negative: current is driven backwards through battery A, so A is being charged (1)':'Both currents are positive, so both batteries supply current; neither is being charged (1)']],
     ['X','Mistakes and misconceptions',['Getting signs wrong around a loop: choose a direction and stick to it; a negative answer just means the current flows the other way.','Thinking the larger battery always pushes current through the smaller one. It depends on the resistances too.','Forgetting that the current through the shared resistor is the sum of the branch currents.']]]};
}}
