{id:'p_space4',subj:'phys',name:'Space 4',sub:'Trigonometric parallax',gen(){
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

  const pa=RS(0.01,0.80,0.01),dpc=1/pa,d=dpc*3.09e16,AU=1.50e11,ang=pa/3600*Math.PI/180;
  return{q:[`A nearby star has a parallax angle of ${F(pa,2)} arcseconds, measured from opposite sides of the Earth's orbit six months apart. (1 AU = 1.50 × 10¹¹ m, 1 pc = 3.09 × 10¹⁶ m, 1 arcsecond = 1/3600 degree)`,
   {t:'a) Calculate the distance to the star in parsecs.',m:1},
   {t:'b) Convert the parallax angle to radians, and use it to calculate the distance in metres.',m:3},
   {t:'c) Explain why parallax can only be used for relatively nearby stars.',m:2}],
  p:[['A','Parsecs',[`$d = \\dfrac{1}{p} = \\dfrac{1}{${F(pa,2)}} = ${L(dpc,3)}\\text{ pc}$ (1)`]],
     ['B','Metres',[`$p = \\dfrac{${F(pa,2)}}{3600}\\times\\dfrac{\\pi}{180} = ${L(ang,3)}\\text{ rad}$ (1)`,'For small angles $\\tan p \\approx p$, so $d = \\dfrac{1\\text{ AU}}{p}$ (1)',`$d = \\dfrac{1.50\\times 10^{11}}{${L(ang,3)}} = ${L(AU/ang,3)}\\text{ m}$ (${L(AU/ang/3.09e16,3)} pc, a check) (1)`]],
     ['C','Limit',['For distant stars the parallax angle is too small to measure accurately (1)','The uncertainty in the angle becomes a large percentage of the angle (atmospheric blurring limits ground-based telescopes) (1)']],
     ['X','Mistakes and misconceptions',['Using the diameter of the Earth\'s orbit (2 AU) with the parallax angle as defined: the parallax angle uses the radius, 1 AU.','Leaving the angle in degrees or arcseconds when using d = 1 AU / p in metres.','Thinking a parsec is a time.']]]};
}}
