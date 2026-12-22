{id:'p_x18_1_18',subj:'phys',name:'Momentum (Edexcel 2018 P1 Q18)',sub:'Based on Edexcel June 2018 Paper 1 Q18',gen(){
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

  const tt=RS(0.08,0.14,0.005),dx=RS(0.4,0.6,0.05),v=dx/tt,drop=0.5*g*tt*tt,off=Pick(true,false)?Math.round(drop*200)/200:RS(4,10,0.5)/100,centre=Math.abs(drop-off)<0.01;
  return{q:['A "Gauss gun" has a row of steel ball bearings placed next to strong magnets. A single ball bearing is released and accelerates into the first magnet. All collisions can be assumed to be elastic. The last ball bearing on the right flies off at high speed.',
   {t:'a) Explain why the last ball bearing moves off with a large velocity.',m:3},
   `The ball bearing leaves the gun horizontally and breaks two vertical foil strips ${F(dx,2)} m apart. A timing circuit shows it took ${F(tt,3)} s between them.`,
   {t:'b) Calculate the horizontal velocity of the ball bearing.',m:2},
   {t:`c) The centre of the second strip is ${F(off*100,1)} cm lower than the centre of the first. Deduce whether the ball broke the second strip at its centre.`,m:3}],
  p:[['A','Gauss gun',['The released ball gains kinetic energy as it is attracted to the magnet (1)','In elastic collisions momentum and kinetic energy are passed along the row (1)','The last ball is close to the magnet, so it is only weakly attracted back; it leaves with the incoming energy plus the energy it gains, so it moves fast (1)']],
     ['B','Velocity',[`$v = \\dfrac{${F(dx,2)}}{${F(tt,3)}}$ (1)`,`$v = ${Sig(v,3)}$ m s⁻¹ (1)`]],
     ['C','Centre?',['Vertical motion starts from rest: $s = \\tfrac12 gt^2$ (1)',`$s = \\tfrac12\\times9.81\\times${F(tt,3)}^2 = ${F(drop*100,1)}$ cm (1)`,centre?`This is close to ${F(off*100,1)} cm, so it broke the strip near its centre (1)`:`This is not ${F(off*100,1)} cm, so it did not break the strip at its centre (1)`]],
     ['X','Mistakes and misconceptions',['Thinking the horizontal velocity changes during the fall.','Using $s = ut$ for the vertical drop with a non-zero vertical speed.','Saying energy is created by the magnets without explaining where it comes from.']]]};
}}
