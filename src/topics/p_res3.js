{id:'p_res3',subj:'phys',name:'Resistivity 3',sub:'Resistance against length graph: gradient and intercept',gen(){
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

  const rho=Pick(4.9e-7,1.1e-6,4.8e-7),d=RS(0.25,0.45,0.05),A=Math.PI*(d/2e3)**2,c=RS(0.1,0.5,0.1),Ls=[0.2,0.4,0.6,0.8,1.0],Rs=Ls.map(l=>P(rho*l/A+c,3)),gr=(Rs[4]-Rs[0])/0.8,rc=gr*A;
  return{q:[`A student measures the resistance R of different lengths L of the same wire, of diameter ${F(d,2)} mm.`,TB(['L / m',...Ls.map(String)],[['R / Ω',...Rs.map(x=>Sig(x,3))]]),
   {t:'a) Use the first and last readings to find the gradient of a graph of R against L.',m:2},
   {t:'b) Use the gradient to calculate the resistivity of the wire.',m:3},
   {t:'c) The line does not pass through the origin. Suggest a reason, and explain why the gradient method still gives a good value of resistivity.',m:2}],
  p:[['A','Gradient',[`gradient $= \\dfrac{${Sig(Rs[4],3)} - ${Sig(Rs[0],3)}}{1.0 - 0.2} = ${L(gr,3)}\\ \\Omega\\text{ m}^{-1}$ (1)(1)`]],
     ['B','Resistivity',['$R = \\dfrac{\\rho}{A}L$, so gradient $= \\dfrac{\\rho}{A}$ (1)',`$A = \\pi(${L(d/2e3,3)})^2 = ${L(A,3)}\\text{ m}^2$ (1)`,`$\\rho = ${L(gr,3)}\\times ${L(A,3)} = ${L(rc,3)}\\ \\Omega\\text{ m}$ (1)`]],
     ['C','Intercept',[`The intercept (about ${F(c,1)} Ω) is the resistance of the leads and contacts, a systematic error (1)`,'It adds the same amount to every reading, so it does not change the gradient (1)']],
     ['X','Mistakes and misconceptions',['Calculating ρ from a single reading, which includes the contact resistance.','Thinking a non-zero intercept means the results are wrong. It shows a systematic error the gradient method removes.','Using R/L for one point instead of the gradient.']]]};
}}
