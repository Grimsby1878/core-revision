{id:'p_grat6',subj:'phys',name:'Diffraction 6',sub:'A CD as a reflection grating',gen(){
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

  const d=Pick(1.6,1.5,0.74)*1e-6,dev=d<1e-6?'DVD':'CD',lam=Pick(405,532,650)*1e-9,orders=[1,2,3,4].filter(n=>n*lam/d<1),angs=orders.map(n=>Math.asin(n*lam/d)*180/Math.PI);
  return{q:[`The tracks on a ${dev} are ${Sci(d,2)} m apart, so it acts as a reflection grating. Laser light of wavelength ${F(lam*1e9,0)} nm shines on it at normal incidence.`,
   {t:'a) Calculate the angles of all the orders seen.',m:3},
   {t:'b) Explain why white light reflected from the disc shows coloured bands.',m:2}],
  p:[['A','Angles',['$n\\lambda = d\\sin\\theta$ (1)',...orders.map((n,i)=>`Order ${n}: $\\sin\\theta = ${F(n*lam/d,3)}$, $\\theta = ${F(angs[i],1)}°$`),`Order ${orders.length+1} would need sin θ > 1, so ${orders.length} order${orders.length>1?'s are':' is'} seen (on each side) (1)(1)`]],
     ['B','Colours',['Each wavelength has its maxima at a different angle (θ increases with λ) (1)','So at each viewing angle a different colour is reinforced, giving spectra (1)']],
     ['X','Mistakes and misconceptions',['Forgetting that a grating also gives orders on both sides of the centre.','Thinking the colours are pigment. They come from interference.']]]};
}}
