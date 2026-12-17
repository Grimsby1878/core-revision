{id:'p_res1',subj:'phys',name:'Resistivity 1',sub:'Core practical: resistivity of a wire',gen(){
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

  const [met,rho]=Pick(['constantan',4.9e-7],['nichrome',1.1e-6],['copper',1.7e-8]),d=met==='copper'?RS(0.10,0.20,0.01):RS(0.20,0.50,0.02),Lm=RS(0.50,1.00,0.05),A=Math.PI*(d/2e3)**2,R=P(rho*Lm/A,3),rc=R*A/Lm;
  return{q:[`A student measures the resistance of a ${F(Lm,2)} m length of wire as ${Sig(R,3)} Ω. The mean diameter of the wire is ${F(d,2)} mm.`,
   {t:'a) Calculate the cross-sectional area of the wire.',m:2},
   {t:'b) Calculate the resistivity of the metal.',m:2},
   {t:'c) Use the table to suggest the metal: copper 1.7 × 10⁻⁸ Ω m, constantan 4.9 × 10⁻⁷ Ω m, nichrome 1.1 × 10⁻⁶ Ω m.',m:1},
   {t:'d) Explain why the diameter is measured several times, at different places and orientations along the wire.',m:1},
   {t:'e) Explain why a small current should be used.',m:1}],
  p:[['A','Area',[`$r = ${F(d/2,3)}\\text{ mm} = ${L(d/2e3,3)}\\text{ m}$ (1)`,`$A = \\pi r^2 = ${L(A,3)}\\text{ m}^2$ (1)`]],
     ['B','Resistivity',['$\\rho = \\dfrac{RA}{L}$ (1)',`$\\rho = \\dfrac{${Sig(R,3)}\\times ${L(A,3)}}{${F(Lm,2)}} = ${L(rc,3)}\\ \\Omega\\text{ m}$ (1)`]],
     ['C','Metal',[`${met} (1)`]],
     ['D','Repeat diameters',['The wire may not be uniform or perfectly round; a mean reduces the effect of random variation (and the area depends on d², so errors double) (1)']],
     ['E','Small current',['To stop the wire heating up, which would increase its resistance (1)']],
     ['X','Mistakes and misconceptions',['Using the diameter instead of the radius in πr², or forgetting mm → m (× 10⁻³, so area × 10⁻⁶).','Thinking resistivity depends on the length of the wire. Resistance does; resistivity is a property of the material.','Units: resistivity is in Ω m, not Ω per m.']]]};
}}
