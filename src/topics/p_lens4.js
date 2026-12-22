{id:'p_lens4',subj:'phys',name:'Refraction and Lenses 4',sub:'Converging lens: power, image position and magnification',gen(){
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

  const f=Pick(5,10,15,20,25)/100,u=RDv(f*RS(1.3,4,0.1),3),v=1/(1/f-1/u),m=v/u,h=RS(1,5,0.5);let P2;do{P2=Pick(-2,-4,5,10)}while(Math.abs(1/f+P2)<0.5);
  return{q:[`An object ${F(h,1)} cm tall is placed ${F(u*100,1)} cm from a thin converging lens of focal length ${f*100} cm.`,
   {t:'a) Calculate the power of the lens.',m:1},
   {t:'b) Calculate the distance of the image from the lens.',m:2},
   {t:'c) Calculate the magnification and the height of the image, and describe the image.',m:3},
   {t:`d) The lens is placed in contact with a thin lens of power ${P2>0?'+':'−'}${Math.abs(P2)} D. Calculate the combined power and focal length.`,m:2}],
  p:[['A','Power',[`$P = \\dfrac1f = \\dfrac{1}{${f}} = ${Sig(1/f,3)}\\text{ D}$ (1)`]],
     ['B','Image distance',['$\\dfrac1u + \\dfrac1v = \\dfrac1f$ (1)',`$\\dfrac1v = \\dfrac{1}{${f}} - \\dfrac{1}{${F(u,3)}}$, so $v = ${L(v*100,3)}\\text{ cm}$ (1)`]],
     ['C','Magnification',[`$m = \\dfrac{v}{u} = ${L(m,3)}$ (1)`,`Image height $= ${L(m*h,3)}\\text{ cm}$ (1)`,`Real, inverted and ${m>1?'magnified':'diminished'} (1)`]],
     ['D','Combined lenses',[`$P = ${Sig(1/f,3)} ${P2<0?'- '+(-P2):'+ '+P2} = ${Sig(1/f+P2,3)}\\text{ D}$ (1)`,`$f = \\dfrac1P = ${L(100/(1/f+P2),3)}\\text{ cm}$ ${1/f+P2<0?'(diverging)':''} (1)`]],
     ['X','Mistakes and misconceptions',['Using centimetres in P = 1/f. Power in dioptres needs f in metres.','Forgetting to take the reciprocal at the end of 1/u + 1/v = 1/f.','Thinking a real image is always magnified.']]]};
}}
