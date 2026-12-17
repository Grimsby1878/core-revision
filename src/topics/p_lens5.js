{id:'p_lens5',subj:'phys',name:'Refraction and Lenses 5',sub:'Magnifying glass: virtual image',gen(){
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

  const f=Pick(5,8,10,12,15)/100,u=RDv(f*RS(0.4,0.85,0.05),3),v=1/(1/f-1/u),m=Math.abs(v)/u;
  return{q:[`A converging lens of focal length ${f*100} cm is used as a magnifying glass. The object is ${F(u*100,1)} cm from the lens. Use the real-is-positive convention (a virtual image has a negative image distance).`,
   {t:'a) Calculate the image distance.',m:2},
   {t:'b) Explain what the sign of your answer tells you.',m:1},
   {t:'c) Calculate the magnification.',m:1},
   {t:'d) Describe the image.',m:1}],
  p:[['A','Image distance',[`$\\dfrac1v = \\dfrac1f - \\dfrac1u = \\dfrac{1}{${f}} - \\dfrac{1}{${F(u,3)}}$ (1)`,`$v = ${L(v*100,3)}\\text{ cm}$ (1)`]],
     ['B','Sign',['Negative: the image is virtual, on the same side of the lens as the object (1)']],
     ['C','Magnification',[`$m = \\dfrac{|v|}{u} = ${L(m,3)}$ (1)`]],
     ['D','Image',['Virtual, upright and magnified (1)']],
     ['X','Mistakes and misconceptions',['Ignoring the negative sign, or giving a "negative magnification" for an upright virtual image.','Thinking an image is only formed if it appears on a screen. Virtual images cannot be projected.','Placing the object outside f: that gives a real, inverted image.']]]};
}}
