{id:'p_unit1',subj:'phys',name:'Units and Uncertainties 1',sub:'SI base units and homogeneity',gen(){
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

  const Q=[['force','kg m s⁻²'],['energy','kg m² s⁻²'],['power','kg m² s⁻³'],['pressure','kg m⁻¹ s⁻²'],['charge','A s'],['potential difference','kg m² s⁻³ A⁻¹'],['resistance','kg m² s⁻³ A⁻²'],['momentum','kg m s⁻¹']].sort(()=>Math.random()-0.5).slice(0,3),
   [eq,wk]=Pick(['$p = \\rho g h$','left: Pa = kg m⁻¹ s⁻²; right: kg m⁻³ × m s⁻² × m = kg m⁻¹ s⁻²'],['$v^2 = u^2 + 2as$','left: m² s⁻²; right: m² s⁻² + m s⁻² × m = m² s⁻²'],['$E_k = \\tfrac12 mv^2$','left: J = kg m² s⁻²; right: kg × (m s⁻¹)² = kg m² s⁻²'],['$P = Fv$','left: W = kg m² s⁻³; right: kg m s⁻² × m s⁻¹ = kg m² s⁻³']),
   [cq,cf,cu]=Pick(['the viscosity η','$F = 6\\pi\\eta r v$','η = F/(6πrv): kg m s⁻² ÷ (m × m s⁻¹) = kg m⁻¹ s⁻¹'],['the gravitational constant G','$F = \\dfrac{Gm_1m_2}{r^2}$','G = Fr²/(m₁m₂): kg m s⁻² × m² ÷ kg² = kg⁻¹ m³ s⁻²'],['the stiffness k','$F = kx$','k = F/x: kg m s⁻² ÷ m = kg s⁻²'],['the Planck constant h','$E = hf$','h = E/f: kg m² s⁻² ÷ s⁻¹ = kg m² s⁻¹']);
  return{q:['The SI base units include kg, m, s, A, K and mol.',
   {t:`a) Express the units of ${Q.map(x=>x[0]).join(', ')} in SI base units.`,m:3},
   {t:`b) Show that the equation ${eq} is homogeneous.`,m:2},
   {t:`c) Use the equation ${cf} to find the SI base units of ${cq}.`,m:2},
   {t:'d) Explain why an equation that is homogeneous may still be wrong.',m:1}],
  p:[['A','Base units',Q.map(x=>`${x[0]}: ${x[1]} (1)`)],
     ['B','Homogeneity',[wk+' (1)','Both sides have the same base units, so it is homogeneous (1)']],
     ['C','Units of the constant',[`Rearrange: ${cu.split(':')[0]} (1)`,`${cu.split(':')[1].trim()} (1)`]],
     ['D','Still wrong',['Base units cannot check dimensionless numbers such as ½ or 2π, so a missing or wrong constant would not show (1)']],
     ['X','Mistakes and misconceptions',['Treating N, J, W, Pa, C and V as base units. They are derived.','Writing "kg m/s²" correctly but forgetting the negative powers when dividing.','Thinking a homogeneous equation must be correct.']]]};
}}
