{id:'p_mat9',subj:'phys',name:'Materials 9',sub:'Loading and unloading: plastic deformation',gen(){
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

  const Fe=RS(20,40,2),xe=RS(1.0,2.0,0.1),Fx=Fe+RS(4,10,1),xm=xe+RS(2.0,5.0,0.5),k=Fe/(xe/1000),Wl=0.5*Fe*xe/1000+0.5*(Fe+Fx)*(xm-xe)/1000,xr=Fx/k*1000,xp=xm-xr,Er=0.5*Fx*xr/1000,Ed=Wl-Er;
  return{q:[`A metal wire is loaded. The force–extension graph is a straight line from the origin to ${Fe} N at ${F(xe,1)} mm (the elastic limit), then a straight line to ${Fx} N at ${F(xm,1)} mm. The load is then removed. The unloading line is parallel to the first part of the loading line.`,
   {t:'a) Calculate the work done on the wire during loading.',m:2},
   {t:'b) Calculate the permanent extension once the load is removed.',m:2},
   {t:'c) Calculate the energy returned on unloading and the energy dissipated.',m:2},
   {t:'d) A rubber band is loaded and unloaded and returns to its original length. Describe how its graph differs from that of the wire, and what the area between the curves shows.',m:2}],
  p:[['A','Work done',[`elastic part: $\\tfrac12\\times ${Fe}\\times ${L(xe/1000,2)} = ${Sig(0.5*Fe*xe/1000,3)}\\text{ J}$ (1)`,`plastic part (trapezium) $= \\tfrac12(${Fe}+${Fx})\\times ${L((xm-xe)/1000,2)}$; total $= ${Sig(Wl,3)}\\text{ J}$ (1)`]],
     ['B','Permanent extension',[`$k = \\dfrac{${Fe}}{${L(xe/1000,2)}} = ${L(k,3)}\\text{ N m}^{-1}$; elastic recovery $= \\dfrac{${Fx}}{k} = ${F(xr,2)}\\text{ mm}$ (1)`,`permanent extension $= ${F(xm,1)} - ${F(xr,2)} = ${F(xp,2)}\\text{ mm}$ (1)`]],
     ['C','Energy',[`returned $= \\tfrac12\\times ${Fx}\\times ${L(xr/1000,3)} = ${Sig(Er,3)}\\text{ J}$ (1)`,`dissipated $= ${Sig(Wl,3)} - ${Sig(Er,3)} = ${Sig(Ed,3)}\\text{ J}$ (1)`]],
     ['D','Rubber',['The unloading curve lies below the loading curve and returns to the origin (no permanent extension) (1)','The area between the curves is the energy dissipated as internal energy each cycle (hysteresis) (1)']],
     ['X','Mistakes and misconceptions',['Thinking the wire goes back along the loading line. Beyond the elastic limit it unloads along a parallel line.','Confusing elastic limit with limit of proportionality.','Thinking hysteresis means permanent stretching. Rubber returns to its length but still loses energy.']]]};
}}
