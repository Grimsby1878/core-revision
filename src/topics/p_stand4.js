{id:'p_stand4',subj:'phys',name:'Standing Waves 4',sub:'Microwaves: standing wave in front of a reflector',gen(){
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

  const f=Pick(9.4,10.0,10.5,12.0)*1e9,lam=3e8/f,n=RI(4,10),D=RDv((n-1)*lam/2*100,1),lc=2*D/100/(n-1),fc=3e8/lc;
  return{q:[`A microwave transmitter faces a metal plate. A detector moved along the line between them finds ${n} consecutive minima, the first and last being ${F(D,1)} cm apart. (c = 3.00 × 10⁸ m s⁻¹)`,
   {t:'a) Explain why minima are detected.',m:2},
   {t:'b) Calculate the wavelength of the microwaves.',m:2},
   {t:'c) Calculate their frequency.',m:1},
   {t:'d) State the distance between a minimum and the next maximum.',m:1}],
  p:[['A','Minima',['Waves reflected from the plate superpose with the incoming waves to form a stationary wave (1)','At nodes the waves always cancel (destructive interference), giving minima (1)']],
     ['B','Wavelength',[`Adjacent nodes are λ/2 apart; there are ${n-1} gaps (1)`,`$\\lambda = \\dfrac{2\\times ${F(D,1)}}{${n-1}} = ${F(lc*100,2)}\\text{ cm}$ (1)`]],
     ['C','Frequency',[`$f = \\dfrac{3.00\\times 10^{8}}{${F(lc,4)}} = ${L(fc,3)}\\text{ Hz}$ (1)`]],
     ['D','Node to antinode',[`λ/4 = ${F(lc*25,2)} cm (1)`]],
     ['X','Mistakes and misconceptions',['Taking the node spacing as a whole wavelength. It is half a wavelength.','Dividing by the number of minima instead of the number of gaps.']]]};
}}
