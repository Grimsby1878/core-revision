{id:'p_emf2',subj:'phys',name:'EMF and Internal Resistance 2',sub:'Core practical: e.m.f. and r from a V–I graph',gen(){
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

  const E=RS(1.2,1.6,0.05),r=RS(0.5,3.0,0.1),sc=Pick(1,0.5),Is=[0.1,0.2,0.3,0.4,0.5].map(i=>i*sc),Vs=Is.map(i=>RDv(E-i*r,2)),gr=(Vs[4]-Vs[0])/(Is[4]-Is[0]),rc=-gr,Ec=Vs[0]+rc*Is[0];
  return{q:[`A student varies the resistance connected to a cell and records the terminal p.d. V and the current I.`,TB(['I / A',...Is.map(x=>String(+x.toFixed(3)))],[['V / V',...Vs.map(v=>v.toFixed(2))]]),
   {t:'a) Explain why a graph of V against I is a straight line with a negative gradient.',m:2},
   {t:'b) Use the first and last readings to determine the internal resistance.',m:2},
   {t:'c) Determine the e.m.f. of the cell.',m:2},
   {t:'d) Explain why the student should not leave the circuit switched on for long periods.',m:1}],
  p:[['A','Straight line',['$V = \\varepsilon - Ir$ (1)','Compared with $y = mx + c$: gradient $= -r$ and intercept $= \\varepsilon$, both constant (1)']],
     ['B','Internal resistance',[`gradient $= \\dfrac{${Vs[4].toFixed(2)} - ${Vs[0].toFixed(2)}}{${+Is[4].toFixed(3)} - ${+Is[0].toFixed(3)}} = ${L(gr,3)}\\ \\Omega$ (1)`,`$r = ${L(rc,3)}\\ \\Omega$ (1)`]],
     ['C','e.m.f.',['Intercept on the V axis (or $\\varepsilon = V + Ir$) (1)',`$\\varepsilon = ${Vs[0].toFixed(2)} + ${+Is[0].toFixed(3)}\\times ${L(rc,3)} = ${L(Ec,3)}\\text{ V}$ (1)`]],
     ['D','Short times',['The cell heats up and its e.m.f. and internal resistance change (and it runs down) (1)']],
     ['X','Mistakes and misconceptions',['Taking r as the gradient without the minus sign (r must be positive).','Reading the e.m.f. at the first data point instead of the intercept (I = 0).','Thinking internal resistance is a separate component you could remove.']]]};
}}
