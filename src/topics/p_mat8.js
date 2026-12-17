{id:'p_mat8',subj:'phys',name:'Materials 8',sub:'Young modulus of a wire (core practical)',gen(){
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

  const [met,Ey]=Pick(['copper',1.2e11],['steel',2.0e11],['brass',1.0e11]),Lw=RS(1.5,2.5,0.1),d=RS(0.28,0.45,0.01)*1e-3,A=Math.PI*d*d/4,st=Pick(5,10),loads=[1,2,3,4,5].map(i=>i*st),ext=loads.map(f=>RDv(f*Lw/(Ey*A)*1000*(1+(Math.random()-0.5)*0.04),2)),kk=loads[4]/(ext[4]/1000),Em=kk*Lw/A;
  return{q:[`A student measures the Young modulus of a ${met} wire. The length from the clamp to the marker is ${F(Lw,1)} m. The mean diameter, measured with a micrometer, is ${F(d*1000,2)} mm. The table shows the extension for each load.`,
   TB(['Load / N',...loads.map(String)],[['Extension / mm',...ext.map(e=>F(e,2))]]),
   {t:'a) Calculate the cross-sectional area of the wire.',m:1},
   {t:'b) Use the largest load to find the gradient of a graph of force against extension.',m:1},
   {t:'c) Calculate the Young modulus of the wire.',m:2},
   {t:'d) Describe how the student should measure the diameter to get an accurate mean value.',m:2},
   {t:'e) Explain why a long, thin wire is used.',m:1}],
  p:[['A','Area',[`$A = \\dfrac{\\pi d^2}{4} = \\dfrac{\\pi\\times(${L(d,3)})^2}{4} = ${L(A,3)}\\text{ m}^2$ (1)`]],
     ['B','Gradient',[`$\\dfrac{F}{x} = \\dfrac{${loads[4]}}{${L(ext[4]/1000,3)}} = ${L(kk,3)}\\text{ N m}^{-1}$ (1)`]],
     ['C','Young modulus',['$E = \\dfrac{\\text{stress}}{\\text{strain}} = \\dfrac{F}{x}\\times\\dfrac{l}{A}$ (1)',`$E = ${L(kk,3)}\\times\\dfrac{${F(Lw,1)}}{${L(A,3)}} = ${L(Em,2)}\\text{ Pa}$ (1)`]],
     ['D','Diameter',['Measure at several points along the wire, and at each point in two directions at right angles (1)','Check and correct for zero error on the micrometer, then take the mean (1)']],
     ['E','Long thin wire',['Gives a larger extension for a given load, so the percentage uncertainty in the extension is smaller (1)']],
     ['X','Mistakes and misconceptions',['Using the diameter as the radius in $\\pi r^2$.','Leaving the extension in mm or the diameter in mm.','Using the whole length of the wire instead of the length from clamp to marker.','Thinking the Young modulus depends on the size of the wire. It is a property of the material.']]]};
}}
