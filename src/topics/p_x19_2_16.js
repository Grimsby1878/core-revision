{id:'p_x19_2_16',subj:'phys',name:'Materials (Edexcel 2019 P2 Q16)',sub:'Based on Edexcel June 2019 Paper 2 Q16',gen(){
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

  const m=RS(24,32,0.5),D=RS(50,70,5),nn=Pick(6,8,10),Lt=RS(9.5,11.5,0.1),Tp=2*Math.PI*Math.sqrt((Lt+D/200)/g),tt=+(nn*Tp).toFixed(1),T=tt/nn,Lp=g*T*T/(4*Math.PI*Math.PI),Lw=Lp-D/200,
   ds=[0.71,0.91,1.22,1.63,2.03],sb=3.10e8,W=m*g,Amin=W/sb,dmin=Math.sqrt(4*Amin/Math.PI)*1000,dc=ds.find(x=>x>dmin),A=Math.PI*Math.pow(dc/2000,2),L0=RS(10.5,12,0.1),ext=W*L0/(2e11*A);
  return{q:[`A Foucault pendulum is a massive sphere of mass ${F(m,1)} kg hanging from a long steel wire attached to a high ceiling.`,
   {t:`a) The pendulum makes ${nn} complete oscillations in ${F(tt,1)} s. The sphere's diameter is ${F(D,0)} cm. Show that the length of the wire is about ${F(Lw,0)} m.`,m:4},
   `The wire is replaced. Steel wires of these diameters are available: ${ds.map(x=>F(x,2)+' mm').join(', ')}. Breaking stress of steel = $3.10\\times10^8$ N m⁻².`,
   {t:'b) Explain which is the thinnest wire that could safely support the sphere.',m:3},
   {t:`c) The chosen wire has an unstretched length of ${F(L0,1)} m. Calculate its extension when the sphere is attached. Young modulus of steel = 200 GPa.`,m:3}],
  p:[['A','Length',[`$T = \\dfrac{${F(tt,1)}}{${nn}} = ${F(T,3)}$ s (1)`,'$T = 2\\pi\\sqrt{\\dfrac{l}{g}}$, so $l = \\dfrac{gT^2}{4\\pi^2}$ (1)',`$l = ${F(Lp,2)}$ m, measured to the centre of the sphere (1)`,`Wire length $= ${F(Lp,2)} - ${F(D/200,2)} = ${F(Lw,1)}$ m (1)`]],
     ['B','Wire choice',[`Weight $= ${F(m,1)}\\times9.81 = ${F(W,0)}$ N (1)`,`Minimum area $= \\dfrac{${F(W,0)}}{3.10\\times10^8} = ${L(Amin,3)}$ m², diameter $${F(dmin,2)}$ mm (1)`,`So the ${F(dc,2)} mm wire is the thinnest that will not break (1)`]],
     ['C','Extension',[`$A = \\pi\\left(\\dfrac{${F(dc,2)}\\times10^{-3}}{2}\\right)^2 = ${L(A,3)}$ m² (1)`,'$\\Delta x = \\dfrac{FL}{EA}$ (1)',`$\\Delta x = \\dfrac{${F(W,0)}\\times${F(L0,1)}}{2.0\\times10^{11}\\times${L(A,3)}} = ${L(ext,2)}$ m (1)`]],
     ['X','Mistakes and misconceptions',['Using the wire length as the pendulum length instead of measuring to the centre of the sphere.','Using the diameter instead of the radius in $A = \\pi r^2$.','Choosing a wire just below the minimum diameter by rounding.']]]};
}}
