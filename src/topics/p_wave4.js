{id:'p_wave4',subj:'phys',name:'Waves 4',sub:'Polarisation: filters and applications',gen(){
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

  const th=Pick(30,45,60,90,180),I0=RS(20,80,5),I0c=I0*Math.cos(th*Math.PI/180)**2,I=Math.abs(I0c)<1e-9?0:I0c;
  return{q:[`Unpolarised light passes through a polarising filter and then through a second filter (the analyser). Initially the transmission axes are parallel and the intensity after the analyser is ${I0} W m⁻². For two filters, the transmitted intensity is I = I₀ cos²θ, where θ is the angle between the axes.`,
   {t:'a) Explain what is meant by plane-polarised light.',m:1},
   {t:`b) Calculate the intensity when the analyser is rotated by ${th}°.`,m:2},
   {t:'c) Describe how the intensity varies as the analyser is rotated through 360°.',m:2},
   {t:'d) Explain why sound waves cannot be polarised.',m:1},
   {t:'e) Give one use of polarisation.',m:1}],
  p:[['A','Plane-polarised',['The oscillations are in one plane only (perpendicular to the direction of travel) (1)']],
     ['B','Intensity',[`$I = ${I0}\\cos^2 ${th}°$ (1)`,`$I = ${L(I,3)}\\text{ W m}^{-2}$ (1)`]],
     ['C','Over 360°',['The intensity goes from maximum to zero and back twice per rotation (1)','Maximum at 0° and 180°, zero at 90° and 270° (1)']],
     ['D','Sound',['Sound is longitudinal: its oscillations are along the direction of travel, so there is no plane to select (1)']],
     ['E','Uses',['Any one: polarising sunglasses reduce glare from reflected light; stress analysis of transparent models; LCD screens; checking the orientation of TV/radio aerials (1)']],
     ['X','Mistakes and misconceptions',['Thinking polarisation proves light is a wave of any kind. It proves light is a transverse wave.','Thinking intensity falls to zero at 180°. It is maximum again at 180°.','Thinking a single filter blocks all unpolarised light. It transmits about half.']]]};
}}
