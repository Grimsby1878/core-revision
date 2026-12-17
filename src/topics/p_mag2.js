{id:'p_mag2',subj:'phys',name:'Magnetic Fields 2',sub:"F = BIl sin θ and Fleming's left-hand rule",gen(){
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

  const B=RS(0.05,0.40,0.01),I=RS(2,12,0.5),Lm=RS(0.10,0.50,0.05),th=Pick(20,30,35,40,50,60,70),F9=B*I*Lm,Fa=F9*Math.sin(th*Math.PI/180);
  const cd=Pick('to the right','to the left'),fd=Pick('into','out of'),up=(cd==='to the right')===(fd==='into');
  return{q:[`A straight wire of length ${F(Lm,2)} m carries a current of ${F(I,1)} A in a uniform magnetic field of flux density ${F(B,2)} T.`,
   {t:'a) Calculate the force on the wire when it is at right angles to the field.',m:2},
   {t:`b) The wire is turned so that it makes an angle of ${th}° with the field. Calculate the new force.`,m:2},
   {t:'c) State the angle between the wire and the field for which the force is zero.',m:1},
   {t:`d) The wire lies in the plane of the page with the current flowing ${cd}. The field points ${fd} the page. State the direction of the force on the wire.`,m:1}],
  p:[['A','Wire at 90°',['$F = BIl$ (1)',`$F = ${F(B,2)}\\times ${F(I,1)}\\times ${F(Lm,2)} = ${L(F9,3)}\\text{ N}$ (1)`]],
     ['B','Wire at '+th+'°',['$F = BIl\\sin\\theta$ (1)',`$F = ${L(F9,3)}\\times\\sin ${th}° = ${L(Fa,3)}\\text{ N}$ (1)`]],
     ['C','Zero force',['0° (wire parallel to the field) (1)']],
     ['D','Direction',[`Fleming's left-hand rule: first finger = field (${fd} the page), second finger = current (${cd}), thumb = force: ${up?'up':'down'} the page (1)`]],
     ['X','Mistakes and misconceptions',["Using the right hand. Fleming's left-hand rule is for motors (force on a current); the right hand is for generators.",'Using cos θ instead of sin θ: θ is the angle between the wire and the field.','Thinking the force is along the field lines. It is at right angles to both the field and the current.','Using electron flow instead of conventional current direction.']]]};
}}
