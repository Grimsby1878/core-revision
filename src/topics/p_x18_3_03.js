{id:'p_x18_3_03',subj:'phys',name:'Fluids (Edexcel 2018 P3 Q3)',sub:'Based on Edexcel June 2018 Paper 3 Q3',gen(){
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

  const d=RS(1.5,3,0.1),t=RS(1,3,0.1),rho=7900,m1=rho*Math.PI*(d/200)**2*(t/1000)*1000,res=Pick(0.1,0.2),lim=Pick(0.5,0.25),N=Math.ceil(res/(lim/100)/m1),ud=0.1,ut=0.05,pv=2*ud/(d*10)*100+ut/t*100;
  return{q:[`A student investigates steel discs. Each disc has a diameter of about ${F(d,1)} cm and a thickness of about ${F(t,1)} mm. The density of steel is 7900 kg m⁻³.`,
   {t:'a) State a suitable instrument for measuring the thickness of a single disc.',m:1},
   {t:`b) A balance with a resolution of ${res} g is available. Determine the minimum number of discs that should be weighed together so that the percentage uncertainty in the mass is less than ${lim}%.`,m:4},
   {t:'c) The uncertainty in $d$ is ±0.1 mm and in $t$ is ±0.05 mm. Determine the percentage uncertainty in the volume of a disc.',m:3}],
  p:[['A','Instrument',['A micrometer screw gauge (or digital calipers) (1)']],
     ['B','Number of discs',[`Mass of one disc $= 7900\\times\\pi\\times(${F(d/200,4)})^2\\times${F(t/1000,4)} = ${Sig(m1,3)}$ g (1)`,`Total mass needed $> \\dfrac{${res}}{${lim/100}} = ${Sig(res/(lim/100),3)}$ g (1)`,`$\\dfrac{${Sig(res/(lim/100),3)}}{${Sig(m1,3)}} = ${F(res/(lim/100)/m1,2)}$ (1)`,`So at least ${N} discs (1)`]],
     ['C','Volume',[`%U in $d = \\dfrac{0.1}{${F(d*10,0)}}\\times100 = ${F(ud/(d*10)*100,2)}\\%$; doubled for $d^2$ (1)`,`%U in $t = \\dfrac{0.05}{${F(t,1)}}\\times100 = ${F(ut/t*100,2)}\\%$ (1)`,`%U in $V = ${F(pv,1)}\\%$ (1)`]],
     ['X','Mistakes and misconceptions',['Rounding the number of discs down instead of up.','Forgetting to double the percentage uncertainty in $d$.','Mixing cm and mm when finding percentage uncertainties.']]]};
}}
