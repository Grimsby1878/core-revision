{id:'p_wave3',subj:'phys',name:'Waves 3',sub:'Intensity and the inverse square law',gen(){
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

  const [src,Pw]=Pick(['loudspeaker',RS(0.5,5,0.5)],['lamp (light output)',RS(5,40,5)],['mobile phone mast',RS(10,50,5)]),r=RS(1,10,0.5),k=Pick(2,3,4,10),I1=Pw/(4*Math.PI*r*r),I2=I1/(k*k),a=Pick(2,3);
  return{q:[`A ${src} emits ${Sig(Pw,2)} W of wave power equally in all directions.`,
   {t:`a) Calculate the intensity ${F(r,1)} m from the source.`,m:2},
   {t:`b) Calculate the intensity ${Sig(k*r,3)} m from the source.`,m:1},
   {t:`c) The amplitude of a wave increases by a factor of ${a}. State the effect on the intensity.`,m:1},
   {t:'d) State the assumption made in part (a).',m:1}],
  p:[['A','Intensity',['$I = \\dfrac{P}{A} = \\dfrac{P}{4\\pi r^2}$ (1)',`$I = \\dfrac{${Sig(Pw,2)}}{4\\pi\\times ${F(r,1)}^2} = ${L(I1,3)}\\text{ W m}^{-2}$ (1)`]],
     ['B','Further away',[`Distance × ${k}, so intensity ÷ ${k*k}: $${L(I2,3)}\\text{ W m}^{-2}$ (1)`]],
     ['C','Amplitude',[`$I \\propto A^2$, so the intensity increases by ${a*a} (1)`]],
     ['D','Assumption',['The source radiates equally in all directions with no energy absorbed by the medium (1)']],
     ['X','Mistakes and misconceptions',['Using the area of a circle (πr²) instead of a sphere (4πr²).','Halving the intensity when the distance doubles. It quarters.','Thinking intensity is proportional to amplitude. It is proportional to amplitude squared.']]]};
}}
