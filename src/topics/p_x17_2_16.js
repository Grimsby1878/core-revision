{id:'p_x17_2_16',subj:'phys',name:'Fluids (Edexcel 2017 P2 Q16)',sub:'Based on Edexcel June 2017 Paper 2 Q16',gen(){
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

  const V=RS(6,10,0.5)*1e-6,m=+(V*1000*RS(0.6,0.85,0.01)).toPrecision(2),U=1000*V*g,W=m*g,Fl=U-W,p1=1.01e5,mw=1000*V-m,Vleft=V-mw/1000,p2=p1*V/Vleft;
  return{q:['A "Cartesian diver" made from a plastic pipette floats in a closed bottle full of water, pressed against the lid.',
   TB(['Quantity','Value'],[['volume of diver (all air inside)',`${Sci(V,2)} m³`],['mass of diver',`${Sig(m,2)} kg`],['density of water','1.0 × 10³ kg m⁻³']]),
   {t:`a) Show that the downward force of the lid on the diver is about ${Sig(Fl,1)} N.`,m:3},
   'The bottle is squeezed. Water is forced into the diver, which then hangs at rest in the water. Assume the total volume of the diver stays the same.',
   {t:`b) Show that the air inside the diver now has a volume of about ${Sci(Vleft,1)} m³.`,m:3},
   {t:'c) The air was at $1.01\\times10^5$ Pa at first. Calculate its new pressure, assuming constant temperature.',m:2}],
  p:[['A','Lid force',[`Upthrust $= \\rho Vg = 1000\\times${L(V,2)}\\times9.81 = ${Sig(U,3)}$ N (1)`,`Weight $= ${Sig(m,2)}\\times9.81 = ${Sig(W,3)}$ N (1)`,`Force from lid $= ${Sig(U,3)} - ${Sig(W,3)} = ${Sig(Fl,2)}$ N (1)`]],
     ['B','Air volume',['At rest in the water: weight of diver + water inside = upthrust (1)',`Mass of water inside $= 1000\\times${L(V,2)} - ${Sig(m,2)} = ${L(mw,2)}$ kg, so its volume is $${L(mw/1000,2)}$ m³ (1)`,`Air volume $= ${L(V,2)} - ${L(mw/1000,2)} = ${L(Vleft,2)}$ m³ (1)`]],
     ['C','Pressure',['$p_1V_1 = p_2V_2$ (Boyle\'s law) (1)',`$p_2 = \\dfrac{1.01\\times10^5\\times${L(V,2)}}{${L(Vleft,2)}} = ${L(p2,3)}$ Pa (1)`]],
     ['X','Mistakes and misconceptions',['Forgetting the weight of the diver when finding the lid force.','Using the density of the diver instead of the water for upthrust.','Using pressure law instead of Boyle\'s law when temperature is constant.']]]};
}}
