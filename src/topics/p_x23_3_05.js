{id:'p_x23_3_05',subj:'phys',name:'Materials (Edexcel 2023 P3 Q5)',sub:'Based on Edexcel June 2023 Paper 3 Q5',gen(){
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

  const E=RS(90,120,1)*1e9,Lw=RS(2,3,0.05),d=RS(4.5,6.5,0.1)*1e-4,A=Math.PI*d*d/4,Fs=[0,5,10,15,20,25,30,35,40],dx=Fs.map(f=>+(f*Lw/(A*E)*1000*RS(0.97,1.03,0.01)).toFixed(2));dx[0]=0;
  const grad=(dx[8]-dx[0])/40/1000,Ec=Lw/(A*grad);
  return{q:['A student used a test wire and an identical reference wire, hanging side by side from a rigid support, to find the Young modulus of brass. Loads were added to the test wire and the change in length was read from a vernier scale.',
   {t:'a) (i) Give one advantage of using a reference wire. (ii) State why a load was also hung on the reference wire.',m:2},
   {t:'b) Explain why the test wire should be long and thin.',m:3},
   TB(['F / N','Δx / mm'],Fs.map((f,i)=>[String(f),F(dx[i],2)])),
   `Length of wire $= ${F(Lw,2)}$ m, diameter $= ${L(d,3)}$ m.`,
   {t:'c) Determine a value for the Young modulus of brass.',m:5}],
  p:[['A','Reference wire',['(i) Any change in temperature (or sagging of the support) affects both wires equally, so it cancels out (1)','(ii) To keep the reference wire taut / straight, free of kinks (1)']],
     ['B','Long and thin',['A long wire gives a larger extension for the same strain (1)','A thin wire gives a larger stress for the same force, so a larger extension (1)','So the percentage uncertainty in the extension is smaller (1)']],
     ['C','Young modulus',[`Gradient of $\\Delta x$ against $F$ $= ${L(grad,3)}$ m N⁻¹ (1)(1)`,`$A = \\dfrac{\\pi d^2}{4} = ${L(A,3)}$ m² (1)`,`$E = \\dfrac{l}{A\\times\\text{gradient}}$ (1)`,`$E = ${L(Ec,3)}$ Pa (1)`]],
     ['X','Mistakes and misconceptions',['Using the diameter instead of the radius in $\\pi r^2$ (or forgetting to square).','Leaving $\\Delta x$ in mm.','Using a single reading instead of the gradient of the graph.']]]};
}}
