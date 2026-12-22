const EPV=(()=>{
// ---- VBA runtime for the transpiled Year 11 generators
const vbstring = 8;
function vnum(x) { if (typeof x === 'number') return x; if (typeof x === 'boolean') return x ? -1 : 0; if (x === undefined || x === null || x === '') return 0; const n = Number(x); return isNaN(n) ? 0 : n; }
function vstr(x) {
  if (x === undefined || x === null) return '';
  if (typeof x === 'string') return x;
  if (typeof x === 'boolean') return x ? 'True' : 'False';
  if (!isFinite(x)) return String(x);
  if (x === 0) return '0';
  let s = String(parseFloat(x.toPrecision(15)));
  if (s.includes('e')) { const [m, e] = s.split('e'); const n = parseInt(e, 10); s = m + 'E' + (n < 0 ? '-' : '+') + String(Math.abs(n)).padStart(2, '0'); }
  return s;
}
function cat(...a) { return a.map(vstr).join(''); }
function bround(x) { const r = Math.round(x); return (Math.abs(x % 1) === 0.5) ? 2 * Math.round(x / 2) : r; }
function clng(x) { return bround(vnum(x)); }
function cint(x) { return bround(vnum(x)); }
function cdbl(x) { return vnum(x); }
function cstr(x) { return vstr(x); }
function idiv(a, b) { a = bround(vnum(a)); b = bround(vnum(b)); return Math.trunc(a / b); }
function vmod(a, b) { a = bround(vnum(a)); b = bround(vnum(b)); const r = a % b; return r === 0 ? 0 : r; }
function newarr(hi, iv) { return new Array(vnum(hi) + 1).fill(iv); }
function newarr2(h1, h2, iv) { return Array.from({ length: vnum(h1) + 1 }, () => new Array(vnum(h2) + 1).fill(iv)); }
const int = x => Math.floor(vnum(x)), fix = x => Math.trunc(vnum(x)), abs = x => Math.abs(vnum(x)), sqr = x => Math.sqrt(vnum(x));
const sgn = x => Math.sign(vnum(x)), log = x => Math.log(vnum(x)), exp = x => Math.exp(vnum(x)), atn = x => Math.atan(vnum(x));
const sin = x => Math.sin(vnum(x)), cos = x => Math.cos(vnum(x)), tan = x => Math.tan(vnum(x)), rnd = () => Math.random();
const chrw = n => String.fromCharCode(n), chr = n => String.fromCharCode(n);
const val = x => { const m = String(x).trim().match(/^[-+]?\d*\.?\d+(?:[eE][-+]?\d+)?/); return m ? parseFloat(m[0]) : 0; };
const len = x => vstr(x).length, mid = (s, i, n) => vstr(s).substr(i - 1, n === undefined ? undefined : n);
const left = (s, n) => vstr(s).slice(0, n), right = (s, n) => n <= 0 ? '' : vstr(s).slice(-n);
function instr(a, b, c) { if (c !== undefined && typeof a === 'number') { return vstr(b).indexOf(vstr(c), a - 1) + 1; } return vstr(a).indexOf(vstr(b)) + 1; }
const replace = (s, a, b) => vstr(s).split(vstr(a)).join(vstr(b)), trim = s => vstr(s).trim(), ucase = s => vstr(s).toUpperCase(), lcase = s => vstr(s).toLowerCase();
const string = (n, c) => vstr(c).charAt(0).repeat(n), space = n => ' '.repeat(n);
const iif = (c, a, b) => c ? a : b, array = (...a) => a, ubound = a => a.length - 1, lbound = a => 0;
const split = (s, d) => vstr(s).split(d === undefined ? ' ' : d), join = (a, d) => a.map(vstr).join(d === undefined ? ' ' : d);
const isnumeric = x => typeof x === 'number' || (typeof x === 'string' && x.trim() !== '' && !isNaN(Number(x)));
function vartype(v) { if (v === undefined) return 0; if (typeof v === 'string') return 8; if (typeof v === 'boolean') return 11; if (Array.isArray(v)) return 8204; return 5; }
function round(x, n) { n = n || 0; const f = Math.pow(10, n); const y = vnum(x) * f; const r = Math.round(y); const yy = parseFloat(y.toPrecision(12)); return ((Math.abs(yy % 1) === 0.5) ? 2 * Math.round(yy / 2) : Math.round(yy)) / f; }
function format(x, f) {
  x = vnum(x);
  const m = f.match(/^([#,0]*)(?:\.([0#]*))?$/);
  if (!m) return vstr(x);
  const ip = m[1], dp = m[2] || '';
  const nd = dp.length, req = (dp.match(/0/g) || []).length;
  const neg = x < 0; let ax = Math.abs(x);
  let s = (Math.round(parseFloat((ax * Math.pow(10, nd)).toPrecision(15))) / Math.pow(10, nd)).toFixed(nd);
  let [I, D] = s.split('.');
  if (D !== undefined) { while (D.length > req && D.endsWith('0')) D = D.slice(0, -1); }
  const minI = (ip.match(/0/g) || []).length;
  if (I === '0' && minI === 0) I = '';
  I = I.padStart(minI, '0');
  if (ip.includes(',')) I = I.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  let out = I + (m[2] !== undefined ? '.' + (D || '') : '');
  if (neg && /[1-9]/.test(out)) out = '-' + out; else if (neg && out !== '' && !/[1-9]/.test(out)) out = '-' + out;
  return out;
}
const g = 9.81, vbcr = '\r';
const pick = (...v) => v[Math.floor(v.length * Math.random())];

const choose=(k,...v)=>v[k-1];

const sq=t=>String(t).includes('×')?'('+t+')':t;

const P={};
P['18p1']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  p = clng(instr(1,t,"{"));
  D1: while ((p>0)) {
    q = clng(instr(p,t,"}"));
    if ((q==0)) {
      break D1;
    }
    tok = mid(t,(p+1),((q-p)-1));
    rep = tok2(tok);
    t = cat(left(t,(p-1)),rep,mid(t,(q+1)));
    p = clng(instr((p+len(rep)),t,"{"));
  }
  __r = replace(t,"|",vbcr);
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  _sc0 = tok;
  if (false) {
  } else if ((_sc0=="x")) {
    __r = chrw(215);
  } else if ((_sc0=="div")) {
    __r = chrw(247);
  } else if ((_sc0=="deg")) {
    __r = chrw(176);
  } else if ((_sc0=="th")) {
    __r = chrw(952);
  } else if ((_sc0=="w")) {
    __r = chrw(969);
  } else if ((_sc0=="rho")) {
    __r = chrw(961);
  } else if ((_sc0=="mu")) {
    __r = chrw(956);
  } else if ((_sc0=="Ohm")) {
    __r = chrw(937);
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="D")) {
    __r = chrw(916);
  } else if ((_sc0=="sub0")) {
    __r = chrw(8320);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="23")) {
    __r = chrw(8532);
  } else if ((_sc0=="13")) {
    __r = chrw(8531);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="mdash")) {
    __r = chrw(8212);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="lam")) {
    __r = chrw(955);
  } else if ((_sc0=="eps")) {
    __r = chrw(949);
  } else if ((_sc0=="eta")) {
    __r = chrw(951);
  } else if ((_sc0=="phi")) {
    __r = chrw(966);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="frac14")) {
    __r = chrw(188);
  } else if ((_sc0=="sig")) {
    __r = chrw(963);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="lang")) {
    __r = chrw(10216);
  } else if ((_sc0=="rang")) {
    __r = chrw(10217);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else {
    __r = cat("{",tok,"}");
  }
  return __r;
}

function sup(e) {
  let i = 0, c = "", r = "", _ef1 = undefined, _sc0 = undefined, __r = "";
  F1: for (i = 1, _eF1 = len(e); i<=_eF1; i += 1) {
    c = mid(e,i,1);
    _sc0 = c;
    if (false) {
    } else if ((_sc0=="-")) {
      r = cat(r,chrw(8315));
    } else if ((_sc0=="+")) {
      r = cat(r,chrw(8314));
    } else if ((_sc0=="0")) {
      r = cat(r,chrw(8304));
    } else if ((_sc0=="1")) {
      r = cat(r,chrw(185));
    } else if ((_sc0=="2")) {
      r = cat(r,chrw(178));
    } else if ((_sc0=="3")) {
      r = cat(r,chrw(179));
    } else {
      r = cat(r,({'4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','t':'ᵗ','x':'ˣ','i':'ⁱ','k':'ᵏ','r':'ʳ','m':'ᵐ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','p':'ᵖ','s':'ˢ','y':'ʸ','(':'⁽',')':'⁾','=':'⁼'})[c]??c);
    }
  }
  __r = r;
  return __r;
}

function rd(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function f(x, dp) {
  dp = clng(dp);
  let v = 0, s = "", __r = "";
  v = rd(x,dp);
  if ((dp>0)) {
    s = format(abs(v),cat("0.",string(dp,"0")));
  } else {
    s = format(abs(v),"0");
  }
  if ((v<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function n(x) {
  let s = "", __r = "";
  s = format(abs(x),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function expo(x) {
  let __r = 0;
  __r = clng(int(((log(abs(x))/log(10))+0.000000001)));
  return __r;
}

function sci(x, sf) {
  sf = clng(sf);
  let e = 0, m = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  e = clng(expo(x));
  m = (x/Math.pow(10,e));
  if ((abs(rd(m,(sf-1)))>=10)) {
    m = (m/10);
    e = clng((e+1));
  }
  __r = cat(f(m,(sf-1))," ",chrw(215)," 10",sup(cstr(e)));
  return __r;
}

function sig(x, sf) {
  sf = clng(sf);
  let e = 0, dp = 0, k = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  if (((abs(x)<0.01)||(abs(x)>=10000))) {
    __r = sci(x,sf);
    return __r;
  }
  e = clng(expo(x));
  dp = clng(((sf-1)-e));
  if ((dp<=0)) {
    k = Math.pow(10,(((e-sf)+1)));
    __r = f(((sgn(x)*int(((abs(x)/k)+0.5)))*k),0);
  } else {
    __r = f(x,dp);
  }
  return __r;
}

function ri(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng((int(((((b-a)+1))*rnd()))+a));
  return __r;
}

function rs(a, b, st) {
  let __r = 0;
  __r = rd((a+(st*int((((int(((((b-a))/st)+0.5))+1))*rnd())))),6);
  return __r;
}

function deg2rad(d) {
  let __r = 0;
  __r = ((d*3.14159265358979)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

function genpar(s) {
  let r1 = 0, i1 = 0, r2 = 0, v = 0, i2 = 0, rt = 0;
  r1 = pick(4,6,8,10,12,15,20);
  i1 = rs(0.5,3,0.5);
  r2 = pick(2,3,4,5,6,8,10);
  v = (i1*r1);
  i2 = (v/r2);
  rt = ((r1*r2)/((r1+r2)));
  sett(s,"QText",cat("A ",n(r1)," {Ohm} resistor and a ",n(r2)," {Ohm} resistor are connected in parallel. The current in the ",n(r1)," {Ohm} resistor is ",f(i1,1)," A.|","(a) Find the p.d. across the resistors.   (b) Find the current in the ",n(r2)," {Ohm} resistor.   (c) Find the total current and the combined resistance."));
  setsteps(s,array(cat("(a) V = IR = ",f(i1,1)," {x} ",n(r1)," = ",sig(v,3)," V"),"Parallel branches have the SAME p.d.",cat("(b) I = V/R = ",sig(v,3)," {div} ",n(r2)," = ",sig(i2,3)," A"),cat("(c) Total current = ",f(i1,1)," + ",sig(i2,3)," = ",sig((i1+i2),3)," A  (currents ADD at a junction)"),cat("1/R = 1/",n(r1)," + 1/",n(r2),", so R = ",sig(rt,3)," {Ohm}  (check: ",sig(v,3)," {div} ",sig((i1+i2),3)," = ",sig((v/((i1+i2))),3)," {Ohm})")));
}

function genbridge(s) {
  let rho = 0, d = 0, vc = 0, l = 0, r1 = 0, a = 0, r = 0, vs = 0, i = 0, rx = 0;
  rho = rs(0.5,1.5,0.01);
  d = rs(0.2,0.6,0.05);
  vc = pick(1.5,2,3);
  l = clng(ri(20,80));
  r1 = rs(1,10,0.1);
  a = (3.14159265358979*Math.pow((((d/2)*0.001)),2));
  r = ((rho*0.000001)/a);
  vs = ((l/100)*vc);
  i = (vs/r1);
  rx = (((vc-vs))/i);
  sett(s,"QText",cat("A metre bridge wire (1.00 m long, diameter ",f(d,2)," mm, resistivity ",f(rho,2)," {x} 10{^-6} {Ohm} m) is connected across a ",f(vc,1)," V cell. A ",f(r1,2)," {Ohm} resistor and an unknown resistor R, in series across the same cell, are balanced (zero ammeter reading) when the slider is ",l," cm from A.|","(a) Find the resistance of the wire.   (b) Find the potential at the slider.   (c) Find R."));
  setsteps(s,array(cat("A = {pi}r{^2} = {pi} {x} (",f((d/2),3)," {x} 10{^-3}){^2} = ",sci(a,3)," m{^2}  (radius = half the diameter!)"),cat("(a) R = {rho}l/A = ",f(rho,2)," {x} 10{^-6} {x} 1.00 {div} ",sci(a,3)," = ",sig(r,3)," {Ohm}"),cat("(b) V {prop} length: V = ",l,"/100 {x} ",f(vc,1)," = ",f(vs,3)," V"),cat("Balanced: V across ",f(r1,2)," {Ohm} = ",f(vs,3)," V, so I = ",f(vs,3)," {div} ",f(r1,2)," = ",sig(i,3)," A"),cat("(c) V across R = ",f(vc,1)," {neg} ",f(vs,3)," = ",f((vc-vs),3)," V, so R = ",f((vc-vs),3)," {div} ",sig(i,3)," = ",sig(rx,3)," {Ohm}")));
}

function genbeam(s) {
  let m = 0, l = 0, xp = 0, ang = 0, w = 0, dcm = 0, t = 0;
  m = (rs(1,5,0.05)*10000);
  l = rs(8,14,0.5);
  ang = clng(ri(10,30));
  xp = rs(((l/2)+0.5),(l-2),0.5);
  w = (m*g);
  dcm = (xp-(l/2));
  t = ((w*dcm)/xp);
  sett(s,"QText",cat("A uniform beam of mass ",sci(m,3)," kg and length ",f(l,1)," m rocks on a pivot P that is ",f(xp,2)," m from one end. At that end a vertical rod exerts a force T that holds the beam at rest at ",ang,"{deg} to the horizontal. Other forces can be neglected.|","(a) Find the weight of the beam.   (b) How far is the beam's centre of mass from P?   (c) Find T."));
  setsteps(s,array(cat("(a) W = mg = ",sci(m,3)," {x} 9.81 = ",sci(w,3)," N"),cat("Uniform beam: centre of mass is at the middle, ",f((l/2),2)," m from each end"),cat("(b) Distance from P = ",f(xp,2)," {neg} ",f((l/2),2)," = ",f(dcm,2)," m (on the same side as T)"),cat("Moments about P: T {x} ",f(xp,2)," cos ",ang,"{deg} = W {x} ",f(dcm,2)," cos ",ang,"{deg} {mdash} the cos ",ang,"{deg} cancels"),cat("(c) T = ",sci(w,3)," {x} ",f(dcm,2)," {div} ",f(xp,2)," = ",sci(t,2)," N")));
}

function geneff(s) {
  let m = 0, h = 0, coal = 0, ek = 0, claim = 0, em = 0, ed = 0, ein = 0, e = 0, verdict = "";
  m = rs(1000,5000,100);
  h = rs(5,30,1);
  coal = rs(500,2000,50);
  ek = rs(20,30,0.1);
  claim = clng(pick(1,2,5,10));
  em = ((m*g)*h);
  ed = ((em*60)*24);
  ein = ((coal*ek)*1000000);
  e = ((ed/ein)*100);
  if (((abs((e-claim))/claim)<0.2)) {
    verdict = cat("{approx} ",claim,"%, so the claim is about right");
  } else {
    verdict = cat("is not ",claim,"%, so the claim is NOT correct");
  }
  sett(s,"QText",cat("An engine lifts ",n(m)," kg of water through ",n(h)," m every minute, running continuously. It burns ",n(coal)," kg of coal a day; each kg releases ",f(ek,1)," MJ. Its efficiency is claimed to be ",claim,"%.|","(a) Find the useful energy output per day.   (b) Find the energy input per day.   (c) Is the claim correct?"));
  setsteps(s,array(cat("Per minute: mgh = ",n(m)," {x} 9.81 {x} ",n(h)," = ",sci(em,3)," J"),cat("(a) Per day: ",sci(em,3)," {x} 60 {x} 24 = ",sci(ed,3)," J"),cat("(b) Input = ",n(coal)," {x} ",f(ek,1)," {x} 10{^6} = ",sci(ein,3)," J"),cat("Efficiency = output {div} input {x} 100 = ",sig(e,2),"%"),cat("(c) ",sig(e,2),"% ",verdict)));
}

function genhiggs(s) {
  let m = 0, b = 0, c = 0, e = 0, gev = 0, r = 0, pm = 0;
  m = (rs(1,4,0.1)*1E-25);
  b = rs(2,9,0.1);
  c = rs(5,30,1);
  e = (m*9E+16);
  gev = ((e/1.6E-19)/1000000000);
  r = ((c*1000)/((2*3.14159265358979)));
  pm = ((b*1.6E-19)*r);
  sett(s,"QText",cat("A particle has a mass of ",sci(m,2)," kg. Protons circulate in a ring of circumference ",n(c)," km, held in a circle by a magnetic field of ",f(b,1)," T.|","(a) Express the particle's mass in GeV/c{^2}.   (b) Find the radius of the ring.   (c) Find the momentum of a proton in the ring.   (d) What is the total momentum after two opposite beams collide?"));
  setsteps(s,array(cat("E = mc{^2} = ",sci(m,2)," {x} (3.00 {x} 10{^8}){^2} = ",sci(e,3)," J"),cat("(a) ",sci(e,3)," {div} 1.6 {x} 10{^-19} = ",sci((e/1.6E-19),3)," eV = ",sig(gev,3)," GeV, so m = ",sig(gev,3)," GeV/c{^2}"),cat("(b) r = circumference {div} 2{pi} = ",n((c*1000))," {div} 2{pi} = ",sig(r,3)," m"),cat("(c) r = p/BQ, so p = BQr = ",f(b,1)," {x} 1.6 {x} 10{^-19} {x} ",sig(r,3)," = ",sci(pm,2)," N s"),"(d) ZERO: equal and opposite momenta, and momentum is conserved"));
}

function genfield(s) {
  let v0 = 0, r0 = 0, r = 0, q = 0, vr = 0, e = 0, verdict = "";
  v0 = (rs(2,8,0.5)*100000);
  r0 = rs(0.1,0.3,0.05);
  r = rs(0.2,0.8,0.05);
  q = ((v0*r0)/8990000000);
  vr = ((8990000000*q)/r);
  e = (vr/r);
  if ((e>3000000)) {
    verdict = "> 3 {x} 10{^6} V m{^-1}, so YES, air ionises";
  } else {
    verdict = "< 3 {x} 10{^6} V m{^-1}, so NO";
  }
  sett(s,"QText",cat("A charged sphere of radius ",f(r0,2)," m has a surface potential of ",sci(v0,2)," V. Air ionises if the field strength exceeds 3 {x} 10{^6} V m{^-1}.|","(a) Find the charge on the sphere.   (b) Find the potential ",f(r,2)," m from its centre.   (c) Will air ionise there?"));
  setsteps(s,array(cat("V = kQ/r, so Q = Vr/k = ",sci(v0,2)," {x} ",f(r0,2)," {div} 8.99 {x} 10{^9} = ",sci(q,3)," C"),cat("(a) Q = ",sci(q,3)," C"),cat("(b) V = kQ/r = 8.99 {x} 10{^9} {x} ",sci(q,3)," {div} ",f(r,2)," = ",sci(vr,3)," V"),cat("E = kQ/r{^2} = V/r = ",sci(vr,3)," {div} ",f(r,2)," = ",sci(e,3)," V m{^-1}"),cat("(c) ",sci(e,3)," ",verdict)));
}

function gencent(s) {
  let rpm = 0, r = 0, claim = 0, w = 0, a = 0, ng = 0, verdict = "";
  rpm = clng(ri(20,80));
  r = rs(3,12,0.1);
  claim = clng(pick(10,15,20,25,30));
  w = (((rpm*2)*3.14159265358979)/60);
  a = (r*Math.pow(w,2));
  ng = (a/g);
  if (((abs((ng-claim))/claim)<0.1)) {
    verdict = cat("{approx} ",claim,"g, so the claim is correct");
  } else {
    verdict = cat("is not about ",claim,"g, so the claim is NOT correct");
  }
  sett(s,"QText",cat("A centrifuge rotates at ",rpm," revolutions per minute with a radius of ",f(r,1)," m. It is claimed to produce accelerations of about ",claim,"g.|","(a) Find the angular velocity.   (b) Find the centripetal acceleration.   (c) Is the claim correct?"));
  setsteps(s,array("1 revolution = 2{pi} rad; 1 minute = 60 s",cat("(a) {w} = ",rpm," {x} 2{pi} {div} 60 = ",sig(w,3)," rad s{^-1}"),cat("(b) a = r{w}{^2} = ",f(r,1)," {x} ",sq(sig(w,3)),"{^2} = ",sig(a,3)," m s{^-2}"),cat("In g: ",sig(a,3)," {div} 9.81 = ",sig(ng,3),"g"),cat("(c) ",sig(ng,3),"g ",verdict)));
}

function gengauss(s) {
  let c = 0, v = 0, r = 0, fr = 0, d = 0, w = 0, rc = 0, t = 0, v2 = 0, sd = 0;
  c = pick(10,22,40,47,100);
  v = pick(1.5,3,6);
  r = rs(1,10,0.5);
  fr = pick(0.5,0.25,0.75);
  d = rs(0.3,1,0.05);
  w = (((0.5*c)*0.000001)*Math.pow(v,2));
  rc = (((r*1000)*c)*0.000001);
  t = ((-rc)*log(fr));
  v2 = (d/t);
  sd = ((0.5*g)*Math.pow(t,2));
  sett(s,"QText",cat("A ",n(c)," {mu}F capacitor charged to ",f(v,1)," V discharges through a ",f(r,1)," k{Ohm} resistor while a ball travels ",f(d,2)," m horizontally between two foil strips. The p.d. falls to ",n((fr*100)),"% of its starting value in that time.|","(a) Find the energy stored at the start.   (b) Find the time between the strips.   (c) Find the ball's horizontal speed.   (d) How far does the ball fall in that time?"));
  setsteps(s,array(cat("(a) W = {half}CV{^2} = {half} {x} ",n(c)," {x} 10{^-6} {x} ",f(v,1),"{^2} = ",sci(w,2)," J"),cat("RC = ",n((r*1000))," {x} ",n(c)," {x} 10{^-6} = ",sig(rc,3)," s"),cat("(b) V = V{sub0}e^({neg}t/RC): ",n(fr)," = e^({neg}t/",sig(rc,3),"), so t = ",sig(rc,3)," {x} ln(1/",n(fr),") = ",sig(t,2)," s"),cat("(c) v = d/t = ",f(d,2)," {div} ",sig(t,2)," = ",sig(v2,2)," m s{^-1}"),cat("(d) Vertical: s = {half}gt{^2} = {half} {x} 9.81 {x} ",sq(sig(t,2)),"{^2} = ",sig(sd,2)," m  (horizontal and vertical are independent)")));
}

function genmix(s) {
  let i0 = 0, e = 0, r = 0, rl = 0, i = 0, fo = 0, t = 0, v = 0, d = 0, m = 0, m2 = 0, v2 = 0, r2 = 0;
  i0 = rs(1,10,0.5);
  sett(s,"Q1",cat("An alternating current has a peak value of ",f(i0,1)," A. Find its root-mean-square value."));
  sett(s,"Ans1",cat("I(rms) = I{sub0}/{sqrt}2 = ",f(i0,1)," {div} 1.414 = ",sig((i0/sqr(2)),2)," A"));
  e = pick(1.5,3,4.5,6,9);
  r = rs(0.2,3,0.1);
  rl = rs(1,20,0.5);
  i = (e/((rl+r)));
  sett(s,"Q2",cat("A cell of e.m.f. ",f(e,1)," V and internal resistance ",f(r,1)," {Ohm} is connected to a ",f(rl,1)," {Ohm} resistor. Find the current and the terminal p.d."));
  sett(s,"Ans2",cat("I = {eps}/(R + r) = ",f(e,1)," {div} ",f((rl+r),1)," = ",sig(i,3)," A;  V = {eps} {neg} Ir = ",sig((e-(i*r)),3)," V"));
  fo = rs(100,2000,50);
  t = rs(0.01,0.2,0.01);
  sett(s,"Q3",cat("A force of ",n(fo)," N acts on a ball for ",f(t,2)," s. Find the impulse and the change in momentum."));
  sett(s,"Ans3",cat("Impulse = F{D}t = ",n(fo)," {x} ",f(t,2)," = ",sig((fo*t),3)," N s = change in momentum (",sig((fo*t),3)," kg m s{^-1})"));
  v = rs(100,5000,100);
  d = rs(0.01,0.1,0.01);
  sett(s,"Q4",cat("Two parallel plates ",f((d*100),1)," cm apart have a p.d. of ",n(v)," V. Find the force on an electron between them."));
  sett(s,"Ans4",cat("E = V/d = ",sig((v/d),3)," V m{^-1};  F = EQ = ",sci(((v/d)*1.6E-19),3)," N (the same anywhere between the plates)"));
  m = (rs(1,9,0.1)*1E-27);
  sett(s,"Q5",cat("Convert a mass of ",sci(m,3)," kg into MeV/c{^2}."));
  sett(s,"Ans5",cat("E = mc{^2} = ",sci((m*9E+16),3)," J = ",sig(((m*9E+16)/0.00000000000016),3)," MeV, so ",sig(((m*9E+16)/0.00000000000016),3)," MeV/c{^2}"));
  m2 = rs(0.1,5,0.1);
  v2 = rs(1,20,0.5);
  r2 = rs(0.2,5,0.1);
  sett(s,"Q6",cat("A ",f(m2,1)," kg mass moves in a circle of radius ",f(r2,1)," m at ",f(v2,1)," m s{^-1}. Find the centripetal force."));
  sett(s,"Ans6",cat("F = mv{^2}/r = ",f(m2,1)," {x} ",f(v2,1),"{^2} {div} ",f(r2,1)," = ",sig((((m2*v2)*v2)/r2),3)," N"));
}

function genexit(s) {
  let i0 = 0, r = 0, w = 0, c = 0, v = 0;
  i0 = rs(1,10,0.5);
  sett(s,"Q1",cat("An alternating current has a peak value of ",f(i0,1)," A. What is its rms value?"));
  sett(s,"Ans1",cat(f(i0,1)," {div} {sqrt}2 = ",sig((i0/sqr(2)),2)," A"));
  r = rs(1,10,0.1);
  w = rs(1,8,0.1);
  sett(s,"Q2",cat("An object moves in a circle of radius ",f(r,1)," m with angular velocity ",f(w,2)," rad s{^-1}. Find its acceleration in terms of g."));
  sett(s,"Ans2",cat("a = r{w}{^2} = ",sig(((r*w)*w),3)," m s{^-2} = ",sig((((r*w)*w)/g),3),"g"));
  c = pick(10,22,47,100,220);
  v = pick(1.5,3,6,9,12);
  sett(s,"Q3",cat("Find the energy stored in a ",n(c)," {mu}F capacitor charged to ",n(v)," V."));
  sett(s,"Ans3",cat("W = {half}CV{^2} = {half} {x} ",n(c)," {x} 10{^-6} {x} ",n(v),"{^2} = ",sci(((((0.5*c)*0.000001)*v)*v),2)," J"));
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  const I = RSj(1, 4, 0.5), R1 = pick(6, 10, 12, 15, 20), R2 = pick(3, 4, 5, 6, 8);
  const rpm = RIj(20, 90), F = RIj(10, 60) * 10, x = RSj(0.2, 0.9, 0.05), t = RSj(0.1, 0.4, 0.01), E = RSj(1, 4, 0.01) * 1e-8;
  return DN([["A " + f(I, 1) + " A current flows through a " + R1 + " {Ohm} resistor. A " + R2 + " {Ohm} resistor is connected in parallel. Find the current in the " + R2 + " {Ohm} resistor.", "V = " + f(I, 1) + " {x} " + R1 + " = " + n(I * R1) + " V; I = " + n(I * R1) + " {div} " + R2 + " = " + sig(I * R1 / R2, 2) + " A"],
    ["Convert " + rpm + " revolutions per minute into rad s{^-1}.", rpm + " {x} 2{pi} {div} 60 = " + sig(rpm * 2 * PIc / 60, 2) + " rad s{^-1}"],
    ["A " + F + " N force acts " + f(x, 2) + " m from a pivot. Find its moment.", "moment = Fx = " + F + " {x} " + f(x, 2) + " = " + sig(F * x, 3) + " N m"],
    ["A ball rolls off a bench horizontally. How far does it fall in " + f(t, 2) + " s?", "s = {half}gt{^2} = {half} {x} 9.81 {x} " + f(t, 2) + "{^2} = " + sig(0.5 * g * t * t, 2) + " m"],
    ["Convert " + sci(E, 3) + " J into GeV.", "{div} 1.6 {x} 10{^-19} = " + sci(E / 1.6e-19, 3) + " eV = " + sig(E / 1.6e-19 / 1e9, 3) + " GeV"]]);
}

const M={PAR:genpar,BRIDGE:genbridge,BEAM:genbeam,EFF:geneff,HIGGS:genhiggs,FIELD:genfield,CENT:gencent,GAUSS:gengauss,MIX:genmix,EXIT:genexit,DONOW:gendonow};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['18p2']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  p = clng(instr(1,t,"{"));
  D1: while ((p>0)) {
    q = clng(instr(p,t,"}"));
    if ((q==0)) {
      break D1;
    }
    tok = mid(t,(p+1),((q-p)-1));
    rep = tok2(tok);
    t = cat(left(t,(p-1)),rep,mid(t,(q+1)));
    p = clng(instr((p+len(rep)),t,"{"));
  }
  __r = replace(t,"|",vbcr);
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  _sc0 = tok;
  if (false) {
  } else if ((_sc0=="x")) {
    __r = chrw(215);
  } else if ((_sc0=="div")) {
    __r = chrw(247);
  } else if ((_sc0=="deg")) {
    __r = chrw(176);
  } else if ((_sc0=="th")) {
    __r = chrw(952);
  } else if ((_sc0=="w")) {
    __r = chrw(969);
  } else if ((_sc0=="rho")) {
    __r = chrw(961);
  } else if ((_sc0=="mu")) {
    __r = chrw(956);
  } else if ((_sc0=="Ohm")) {
    __r = chrw(937);
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="D")) {
    __r = chrw(916);
  } else if ((_sc0=="sub0")) {
    __r = chrw(8320);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="23")) {
    __r = chrw(8532);
  } else if ((_sc0=="13")) {
    __r = chrw(8531);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="mdash")) {
    __r = chrw(8212);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="lam")) {
    __r = chrw(955);
  } else if ((_sc0=="eps")) {
    __r = chrw(949);
  } else if ((_sc0=="eta")) {
    __r = chrw(951);
  } else if ((_sc0=="phi")) {
    __r = chrw(966);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="frac14")) {
    __r = chrw(188);
  } else if ((_sc0=="sig")) {
    __r = chrw(963);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="lang")) {
    __r = chrw(10216);
  } else if ((_sc0=="rang")) {
    __r = chrw(10217);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else {
    __r = cat("{",tok,"}");
  }
  return __r;
}

function sup(e) {
  let i = 0, c = "", r = "", _ef1 = undefined, _sc0 = undefined, __r = "";
  F1: for (i = 1, _eF1 = len(e); i<=_eF1; i += 1) {
    c = mid(e,i,1);
    _sc0 = c;
    if (false) {
    } else if ((_sc0=="-")) {
      r = cat(r,chrw(8315));
    } else if ((_sc0=="+")) {
      r = cat(r,chrw(8314));
    } else if ((_sc0=="0")) {
      r = cat(r,chrw(8304));
    } else if ((_sc0=="1")) {
      r = cat(r,chrw(185));
    } else if ((_sc0=="2")) {
      r = cat(r,chrw(178));
    } else if ((_sc0=="3")) {
      r = cat(r,chrw(179));
    } else {
      r = cat(r,({'4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','t':'ᵗ','x':'ˣ','i':'ⁱ','k':'ᵏ','r':'ʳ','m':'ᵐ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','p':'ᵖ','s':'ˢ','y':'ʸ','(':'⁽',')':'⁾','=':'⁼'})[c]??c);
    }
  }
  __r = r;
  return __r;
}

function rd(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function f(x, dp) {
  dp = clng(dp);
  let v = 0, s = "", __r = "";
  v = rd(x,dp);
  if ((dp>0)) {
    s = format(abs(v),cat("0.",string(dp,"0")));
  } else {
    s = format(abs(v),"0");
  }
  if ((v<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function n(x) {
  let s = "", __r = "";
  s = format(abs(x),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function expo(x) {
  let __r = 0;
  __r = clng(int(((log(abs(x))/log(10))+0.000000001)));
  return __r;
}

function sci(x, sf) {
  sf = clng(sf);
  let e = 0, m = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  e = clng(expo(x));
  m = (x/Math.pow(10,e));
  if ((abs(rd(m,(sf-1)))>=10)) {
    m = (m/10);
    e = clng((e+1));
  }
  __r = cat(f(m,(sf-1))," ",chrw(215)," 10",sup(cstr(e)));
  return __r;
}

function sig(x, sf) {
  sf = clng(sf);
  let e = 0, dp = 0, k = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  if (((abs(x)<0.01)||(abs(x)>=10000))) {
    __r = sci(x,sf);
    return __r;
  }
  e = clng(expo(x));
  dp = clng(((sf-1)-e));
  if ((dp<=0)) {
    k = Math.pow(10,(((e-sf)+1)));
    __r = f(((sgn(x)*int(((abs(x)/k)+0.5)))*k),0);
  } else {
    __r = f(x,dp);
  }
  return __r;
}

function ri(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng((int(((((b-a)+1))*rnd()))+a));
  return __r;
}

function rs(a, b, st) {
  let __r = 0;
  __r = rd((a+(st*int((((int(((((b-a))/st)+0.5))+1))*rnd())))),6);
  return __r;
}

function deg2rad(d) {
  let __r = 0;
  __r = ((d*3.14159265358979)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

let __nm="",__m=0;
function planet(i, nm, m) {
  i = clng(i);
  let _sc0 = undefined, __r = 0;
  _sc0 = i;
  if (false) {
  } else if ((_sc0==0)) {
    nm = "Mercury";
    m = 3.3E+23;
    __r = 2430;
  } else if ((_sc0==1)) {
    nm = "Mars";
    m = 6.42E+23;
    __r = 3390;
  } else if ((_sc0==2)) {
    nm = "the Moon";
    m = 7.35E+22;
    __r = 1737;
  } else {
    nm = "Venus";
    m = 4.87E+24;
    __r = 6052;
  }
  __nm=nm;__m=m;return __r;
}

function genrms(s) {
  let m = 0, tc = 0, t = 0, c2 = 0;
  m = (rs(2,9,0.1)*1E-26);
  tc = clng(ri((-20),200));
  t = clng((tc+273));
  c2 = (((3*1.38E-23)*t)/m);
  sett(s,"QText",cat("Gas molecules each have a mass of ",sci(m,2)," kg. The gas is at ",tc," {deg}C.|","(a) Find the mean kinetic energy of a molecule.   (b) Find the root-mean-square speed of the molecules."));
  setsteps(s,array(cat("T = ",tc," + 273 = ",t," K  (always use kelvin)"),cat("(a) {half}m{lang}c{^2}{rang} = 3/2 kT = 1.5 {x} 1.38 {x} 10{^-23} {x} ",t," = ",sci(((1.5*1.38E-23)*t),3)," J"),cat("{lang}c{^2}{rang} = 3kT/m = 3 {x} 1.38 {x} 10{^-23} {x} ",t," {div} ",sci(m,2)," = ",sci(c2,3)," m{^2} s{^-2}"),cat("(b) c(rms) = {sqrt}{lang}c{^2}{rang} = ",sig(sqr(c2),3)," m s{^-1}")));
}

function genwien(s) {
  let nm = "", tc = 0, t = 0, lam = 0, reg = "", _sc0 = undefined;
  _sc0 = ri(0,6);
  if (false) {
  } else if ((_sc0==0)) {
    nm = "a person's skin";
    tc = clng(33);
  } else if ((_sc0==1)) {
    nm = "a hot oven";
    tc = clng(250);
  } else if ((_sc0==2)) {
    nm = "a cup of tea";
    tc = clng(80);
  } else if ((_sc0==3)) {
    nm = "a car engine block";
    tc = clng(120);
  } else if ((_sc0==4)) {
    nm = "an electric hob ring";
    tc = clng(600);
  } else if ((_sc0==5)) {
    nm = "a lamp filament";
    tc = clng(2700);
  } else {
    nm = "the outside of a house in winter";
    tc = clng(2);
  }
  t = clng((tc+273));
  lam = (0.002898/t);
  if ((lam>0.0000007)) {
    reg = "longer than 700 nm, so the peak is in the INFRARED";
  } else if ((lam>=0.0000004)) {
    reg = "between 400 and 700 nm, so the peak is VISIBLE";
  } else {
    reg = "shorter than 400 nm, so the peak is ULTRAVIOLET";
  }
  sett(s,"QText",cat("Estimate the peak wavelength of the radiation emitted by ",nm," (at about ",tc," {deg}C). Visible light runs from about 400 nm to 700 nm.|","(a) Convert the temperature to kelvin.   (b) Use Wien's law to find {lam}(max).   (c) In which region of the spectrum is the peak?"));
  setsteps(s,array(cat("(a) T = ",tc," + 273 = ",t," K"),"Wien's law: {lam}(max)T = 2.898 {x} 10{^-3} m K",cat("(b) {lam}(max) = 2.898 {x} 10{^-3} {div} ",t," = ",sci(lam,3)," m = ",sig((lam*1000000000),3)," nm"),cat("(c) ",sig((lam*1000000000),3)," nm is ",reg)));
}

function genstokes(s) {
  let d = 0, vs = 0, vm = 0, r = 0, v = 0, vr = 0, verdict = "";
  d = pick(0.05,0.1,0.2,0.5,1,2,3,5);
  vs = ((((2*1000)*g)*Math.pow(((d/2000)),2))/((9*0.000018)));
  vr = (9.65-(10.3*exp(((-0.6)*d))));
  if ((vs<vr)) {
    vr = vs;
  }
  vm = rsig2((vr*((0.95+(0.1*rnd())))),2);
  r = ((d/2)*0.001);
  v = ((((2*1000)*g)*Math.pow(r,2))/((9*0.000018)));
  if (((v/vm)<1.25)) {
    verdict = "Close agreement: a small, slow drop, so Stokes' law IS suitable";
  } else {
    verdict = "Prediction far too big: the drop is too large and fast (turbulent flow, not spherical), so Stokes' law is NOT suitable";
  }
  sett(s,"QText",cat("A raindrop of diameter ",n(d)," mm has a measured terminal velocity of ",n(vm)," m s{^-1}. Density of water = 1.0 {x} 10{^3} kg m{^-3}; viscosity of air = 1.8 {x} 10{^-5} Pa s.|","(a) Use v = 2{rho}gr{^2}/9{eta} (Stokes' law, ignoring upthrust) to predict its terminal velocity.   (b) Is Stokes' law suitable for this drop?"));
  setsteps(s,array(cat("r = half the diameter = ",sci(r,2)," m"),"Terminal velocity: weight = drag, (4/3){pi}r{^3}{rho}g = 6{pi}{eta}rv, so v = 2{rho}gr{^2}/9{eta}",cat("(a) v = 2 {x} 1000 {x} 9.81 {x} (",sci(r,2),"){^2} {div} (9 {x} 1.8 {x} 10{^-5}) = ",sig(v,2)," m s{^-1}"),cat("Measured: ",n(vm)," m s{^-1}"),cat("(b) ",verdict)));
}

function rsig2(x, nd) {
  nd = clng(nd);
  let e = 0, k = 0, __r = 0;
  if ((x==0)) {
    __r = 0;
    return __r;
  }
  e = clng(expo(x));
  k = Math.pow(10,(((e-nd)+1)));
  __r = ((sgn(x)*int(((abs(x)/k)+0.5)))*k);
  return __r;
}

function gendebrog(s) {
  let ek = 0, k = 0, pm = 0, lam = 0, pd = 0, bright = false, l1 = "", l2 = "";
  ek = (rs(1,9,0.1)*1E-17);
  k = pick(0.5,1,1.5,2,2.5);
  pm = sqr(((2*9.11E-31)*ek));
  lam = (6.63E-34/pm);
  pd = (k*lam);
  bright = ((abs((k-int((k+0.5))))<0.000001));
  if (bright) {
    l1 = "Whole number of wavelengths: waves arrive IN PHASE";
    l2 = "(c) Constructive interference: electrons ARE detected (bright band)";
  } else {
    l1 = "Odd number of half-wavelengths: waves arrive in ANTIPHASE";
    l2 = "(c) Destructive interference: NO electrons detected (dark band)";
  }
  sett(s,"QText",cat("Electrons with kinetic energy ",sci(ek,2)," J pass through a double slit. At one point on the detector the path difference from the two slits is ",sci(pd,2)," m.|","(a) Find the momentum of an electron.   (b) Find the de Broglie wavelength.   (c) Will electrons be detected at this point?"));
  setsteps(s,array(cat("E(k) = p{^2}/2m, so p = {sqrt}(2mE(k)) = {sqrt}(2 {x} 9.11 {x} 10{^-31} {x} ",sci(ek,2),")"),cat("(a) p = ",sci(pm,3)," kg m s{^-1}"),cat("(b) {lam} = h/p = 6.63 {x} 10{^-34} {div} ",sci(pm,3)," = ",sci(lam,2)," m"),cat("Path difference {div} {lam} = ",sci(pd,2)," {div} ",sci(lam,2)," = ",n(k)),l1,l2));
}

function genorbit(s) {
  let nm = "", m = 0, r = 0, h = 0, r1 = 0, t0 = 0, claim = 0, tsq = 0, t = 0, verdict = "";
  r = planet(ri(0,3),nm,m);nm=__nm;m=__m;
  h = (ri(2,30)*500);
  r1 = (((r+h))*1000);
  t0 = (((2*3.14159265358979)*sqr((Math.pow(r1,3)/((0.0000000000667*m)))))/3600);
  claim = clng(clng(((t0*pick(1,1,0.8,1.25))+0.5)));
  if ((claim<1)) {
    claim = clng(1);
  }
  tsq = (((4*Math.pow(3.14159265358979,2))*Math.pow(r1,3))/((0.0000000000667*m)));
  t = sqr(tsq);
  if (((abs(((t/3600)-claim))/claim)<0.1)) {
    verdict = cat("{approx} ",claim," h, so the claim is correct");
  } else {
    verdict = cat("is not ",claim," h, so the claim is NOT correct");
  }
  sett(s,"QText",cat("A spacecraft is in a circular orbit ",n(h)," km above the surface of ",nm," (mass ",sci(m,3)," kg, radius ",n(r)," km). It is claimed the orbital period is about ",claim," hours.|","(a) Find the orbit radius.   (b) Derive T{^2} = 4{pi}{^2}r{^3}/GM and find the period.   (c) Is the claim correct?"));
  setsteps(s,array(cat("(a) r = ",n(r)," + ",n(h)," = ",n((r+h))," km = ",sci(r1,4)," m  (measured from the CENTRE)"),"Gravity = centripetal force: GMm/r{^2} = mr{w}{^2} with {w} = 2{pi}/T, so T{^2} = 4{pi}{^2}r{^3}/GM",cat("T{^2} = 4{pi}{^2} {x} (",sci(r1,4),"){^3} {div} (6.67 {x} 10{^-11} {x} ",sci(m,3),") = ",sci(tsq,3)," s{^2}"),cat("(b) T = ",sci(t,3)," s = ",sig((t/3600),3)," hours"),cat("(c) ",sig((t/3600),3)," h ",verdict)));
}

function genfall(s) {
  let nm = "", m = 0, r = 0, h = 0, r1 = 0, r2 = 0, dv = 0, v = 0;
  r = planet(ri(0,3),nm,m);nm=__nm;m=__m;
  h = (ri(2,30)*500);
  r1 = (((r+h))*1000);
  r2 = (r*1000);
  dv = ((0.0000000000667*m)*(((1/r2)-(1/r1))));
  v = sqr((2*dv));
  sett(s,"QText",cat("An object is released from rest ",n(h)," km above the surface of ",nm," (mass ",sci(m,3)," kg, radius ",n(r)," km). There is no atmosphere.|","(a) Find the change in gravitational potential as it falls to the surface.   (b) Find its speed on reaching the surface."));
  setsteps(s,array(cat("From the centre: r{sub1} = ",n(r)," km (surface), r{sub2} = ",n((r+h))," km (start)"),"g is not constant over this height, so use V = {neg}GM/r, not suvat",cat("(a) {D}V = GM(1/r{sub1} {neg} 1/r{sub2}) = 6.67 {x} 10{^-11} {x} ",sci(m,3)," {x} (1/",sci(r2,3)," {neg} 1/",sci(r1,4),") = ",sci(dv,3)," J kg{^-1}"),"Energy per kg: {half}v{^2} = {D}V",cat("(b) v = {sqrt}(2 {x} ",sci(dv,3),") = ",sci(v,3)," m s{^-1}")));
}

function genpend(s) {
  let nn = 0, t = 0, t1 = 0, l = 0;
  nn = pick(2,2.5,3,4,5,10);
  t = rs(2,20,0.5);
  t1 = (t/nn);
  l = ((g*Math.pow(t1,2))/((4*Math.pow(3.14159265358979,2))));
  sett(s,"QText",cat("A displacement{ndash}time graph shows a simple pendulum completing ",n(nn)," oscillations in ",f(t,1)," s.|","(a) Find the period and frequency.   (b) Find the length of the pendulum."));
  setsteps(s,array(cat("(a) T = ",f(t,1)," {div} ",n(nn)," = ",sig(t1,3)," s"),cat("f = 1/T = ",sig((1/t1),3)," Hz"),"T = 2{pi}{sqrt}(l/g), so l = gT{^2}/4{pi}{^2}",cat("(b) l = 9.81 {x} ",sq(sig(t1,3)),"{^2} {div} 4{pi}{^2} = ",sig(l,2)," m")));
}

function genlens(s) {
  let fl = 0, uo = 0, de = 0, dmin = 0, mmin = 0, v = 0, mg = 0, de2 = 0, verdict = "";
  fl = rs(3,6,0.1);
  uo = rd((fl*((0.6+(0.3*rnd())))),1);
  de = rs(1,3,0.1);
  dmin = clng(ri(10,25));
  mmin = clng(pick(2,3,4));
  v = (1/(((1/fl)-(1/uo))));
  mg = (abs(v)/uo);
  de2 = (abs(v)+de);
  if (((mg>=mmin)&&(de2>=dmin))) {
    verdict = "(c) Both conditions met, so the lens IS suitable";
  } else {
    verdict = cat("(c) Needs {ge} ",dmin," cm and m {ge} ",mmin,": not both met, so NOT suitable");
  }
  sett(s,"QText",cat("In a VR headset a screen is ",f(uo,1)," cm from a converging lens of focal length ",f(fl,1)," cm; the eye is ",f(de,1)," cm behind the lens. The image must be at least ",dmin," cm from the eye with a magnification of at least ",mmin,".|","(a) Find the image position.   (b) Find the magnification.   (c) Is this lens suitable?"));
  setsteps(s,array("Screen is inside f, so the image is VIRTUAL, upright and magnified (magnifying glass)",cat("1/u + 1/v = 1/f: 1/v = 1/",f(fl,1)," {neg} 1/",f(uo,1),", so v = ",f(v,1)," cm"),cat("(a) Negative v: virtual image ",f(abs(v),1)," cm from the lens, on the screen's side"),cat("(b) m = v/u (size) = ",f(abs(v),1)," {div} ",f(uo,1)," = ",sig(mg,2)),cat("Distance from eye = ",f(abs(v),1)," + ",f(de,1)," = ",f(de2,1)," cm"),verdict));
}

function gendecay(s) {
  let th = 0, a = 0, lim = 0, ts = 0, lam = 0, nn = 0, t = 0;
  th = pick(1600,5730,30,28.8,432);
  a = rs(1,9,0.1);
  lim = rs(0.1,0.8,0.1);
  ts = (((th*365)*24)*3600);
  lam = (log(2)/ts);
  nn = (a/lam);
  t = (log((a/lim))/lam);
  sett(s,"QText",cat("A 1.0 g sample contains a radioisotope with a half-life of ",n(th)," years. Its activity is ",f(a,1)," Bq. It must be stored securely until its activity falls to ",f(lim,1)," Bq.|","(a) Find the decay constant.   (b) Find the number of radioactive nuclei.   (c) Find how long it must be stored."));
  setsteps(s,array(cat("t{half} = ",n(th)," {x} 365 {x} 24 {x} 3600 = ",sci(ts,3)," s"),cat("(a) {lam} = ln 2 {div} t{half} = ",sci(lam,3)," s{^-1}"),cat("(b) A = {lam}N, so N = ",f(a,1)," {div} ",sci(lam,3)," = ",sci(nn,2)),cat("A = A{sub0}e^({neg}{lam}t): ln(",f(a,1),"/",f(lim,1),") = {lam}t"),cat("(c) t = ",f(log((a/lim)),3)," {div} ",sci(lam,3)," = ",sci(t,2)," s = ",sig((t/(((365*24)*3600))),2)," years")));
}

function genstar(s) {
  let i = 0, d = 0, r = 0, l = 0, t = 0;
  i = (rs(1,9,0.1)*Math.pow(10,ri((-12),(-9))));
  d = (rs(1,9,0.1)*1E+16);
  r = (rs(1,9,0.1)*Math.pow(10,ri(7,9)));
  l = (((i*4)*3.14159265358979)*Math.pow(d,2));
  t = Math.pow(((l/((((0.0000000567*4)*3.14159265358979)*Math.pow(r,2))))),0.25);
  sett(s,"QText",cat("The intensity at Earth from a star ",sci(d,3)," m away is ",sci(i,3)," W m{^-2}. The star's radius is ",sci(r,3)," m. Luminosity of the Sun = 3.85 {x} 10{^26} W.|","(a) Find the star's luminosity, and compare it with the Sun's.   (b) Find its surface temperature."));
  setsteps(s,array("I = L/4{pi}d{^2}, so L = I {x} 4{pi}d{^2}",cat("(a) L = ",sci(i,3)," {x} 4{pi} {x} (",sci(d,3),"){^2} = ",sci(l,3)," W"),cat("L {div} L(Sun) = ",sci(l,3)," {div} 3.85 {x} 10{^26} = ",sci((l/3.85E+26),2)),cat("L = {sig} 4{pi}r{^2} T{^4}, so T = (L {div} (5.67 {x} 10{^-8} {x} 4{pi} {x} (",sci(r,3),"){^2}))^{frac14}"),cat("(b) T = ",sig(t,3)," K  (now place it on the H{ndash}R diagram)")));
}

function genmix(s) {
  let p1 = 0, p2 = 0, vf = 0, tf = 0, rr = 0, nmax = 0, nr = 0, ang = 0, i2 = 0, ra = 0, lam = 0, nh = 0, fs = "";
  p1 = rs(2,15,0.1);
  p2 = rs(1,10,0.1);
  if ((abs((p1-p2))<0.05)) {
    p2 = (p2+0.5);
  }
  sett(s,"Q1",cat("A converging lens of power ",f(p1,1)," D is in contact with a diverging lens of power of magnitude ",f(p2,1)," D. Find the combined power and focal length."));
  sett(s,"Ans1",cat("P = ",f(p1,1)," + ({neg}",f(p2,1),") = ",f((p1-p2),1)," D;  f = 1/P = ",sig((1/((p1-p2))),3)," m"));
  vf = pick(0.5,(2/3),0.75,2,1.5);
  tf = pick(1.2,1.5,2,0.5,0.8);
  sett(s,"Q2",cat("An ideal gas has its volume multiplied by ",sig(vf,2)," and its kelvin temperature multiplied by ",sig(tf,2),". By what factor does its pressure change?"));
  sett(s,"Ans2",cat("p {prop} T/V, so factor = ",sig(tf,2)," {div} ",sig(vf,2)," = ",sig((tf/vf),3)));
  rr = rs(1.2,9.8,0.1);
  nmax = clng(int(rr));
  sett(s,"Q3",cat("For a diffraction grating, d/{lam} = ",f(rr,1),". How many maxima can be seen?"));
  sett(s,"Ans3",cat("n {le} d/{lam}, so n(max) = ",nmax,"; ",nmax," each side + central = ",(((2*nmax)+1))));
  nr = rs(1.3,1.7,0.01);
  ang = clng(ri(55,80));
  i2 = clng((90-ang));
  ra = ((asin((nr*sin(deg2rad(i2))))*180)/3.14159265358979);
  sett(s,"Q4",cat("A ray inside plastic (n = ",f(nr,2),") meets the surface at ",ang,"{deg} to the surface. Find the angle through which it is deviated as it leaves."));
  sett(s,"Ans4",cat("i = 90 {neg} ",ang," = ",i2,"{deg};  sin r = ",f(nr,2)," sin ",i2,"{deg} {arr} r = ",f(ra,1),"{deg};  deviation = ",f((ra-i2),1),"{deg}"));
  lam = clng(pick(300,450,500,550,650,800,1000));
  sett(s,"Q5",cat("A star's spectrum peaks at ",lam," nm. Estimate its surface temperature."));
  sett(s,"Ans5",cat("T = 2.898 {x} 10{^-3} {div} ",lam," {x} 10{^-9} = ",sig((0.002898/((lam*0.000000001))),3)," K"));
  nh = clng(ri(2,6));
  sett(s,"Q6",cat("What fraction of a radioactive sample remains after ",nh," half-lives?"));
  sett(s,"Ans6",cat("({half})^",nh," = 1/",(Math.pow(2,nh))," = ",sig((1/Math.pow(2,nh)),3)));
}

function genexit(s) {
  let vf = 0, tf = 0, rr = 0, p1 = 0, p2 = 0;
  vf = pick(0.5,(2/3),0.75,2,1.5);
  tf = pick(1.2,1.5,2,0.5,0.8);
  sett(s,"Q1",cat("A gas's volume is multiplied by ",sig(vf,2)," and its kelvin temperature by ",sig(tf,2),". By what factor does its pressure change?"));
  sett(s,"Ans1",cat("p {prop} T/V: ",sig(tf,2)," {div} ",sig(vf,2)," = ",sig((tf/vf),3)));
  rr = rs(1.2,9.8,0.1);
  sett(s,"Q2",cat("A grating gives d/{lam} = ",f(rr,1),". How many maxima are visible in total?"));
  sett(s,"Ans2",cat("Highest order = ",int(rr),", so total = 2 {x} ",int(rr)," + 1 = ",(((2*int(rr))+1))));
  p1 = rs(2,15,0.1);
  p2 = rs(1,10,0.1);
  sett(s,"Q3",cat("A ",f(p1,1)," D converging lens is in contact with a diverging lens of magnitude ",f(p2,1)," D. What is the combined power?"));
  sett(s,"Ans3",cat(f(p1,1)," + ({neg}",f(p2,1),") = ",f((p1-p2),1)," D (diverging lenses have NEGATIVE power)"));
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  const k = RSj(1.5, 6, 0.5), t = RSj(2, 9, 0.1), Tc = RIj(-40, 120);
  const q2 = pick(["Write the equation for the centripetal force on a mass m orbiting at radius r with angular velocity {w}.", "F = mr{w}{^2} (or mv{^2}/r)"], ["Write the equation for the centripetal acceleration of an object moving at speed v in a circle of radius r.", "a = v{^2}/r (or r{w}{^2})"]);
  const q3 = pick(["At terminal velocity, what can you say about the forces on a falling raindrop?", "Weight = drag (+ upthrust); resultant force zero; acceleration zero"], ["A skydiver falls at terminal velocity. What is the resultant force on the skydiver?", "Zero: weight = air resistance, so the acceleration is zero"]);
  const q5 = pick(["Write kinetic energy in terms of momentum p and mass m.", "E(k) = p{^2}/2m"], ["Write momentum in terms of kinetic energy E(k) and mass m.", "p = {sqrt}(2mE(k))"]);
  return DN([["A pendulum completes " + n(k) + " oscillations in " + f(t, 1) + " s. Find its period.", "T = " + f(t, 1) + " {div} " + n(k) + " = " + sig(t / k, 2) + " s"], q2, q3,
    ["Convert " + Tc + " {deg}C into kelvin.", Tc + " + 273 = " + (Tc + 273) + " K"], q5]);
}
function genh5(s) {
  const P1 = RSj(5, 12, 0.1), P2 = RSj(2, P1 - 1, 0.1);
  const q1 = HQ("A " + f(P1, 1) + " D converging lens is in contact with a diverging lens of power magnitude " + f(P2, 1) + " D. The combined power is",
    [f(P1 + P2, 1) + " D", f(P1 - P2, 1) + " D", "{neg}" + f(P1 - P2, 1) + " D", "{neg}" + f(P1 + P2, 1) + " D"], 1, "a diverging lens has negative power: " + f(P1, 1) + " {neg} " + f(P2, 1));
  let a, b, c, d; do { [a, b] = pick([2, 3], [3, 4], [1, 2], [3, 2], [4, 5]); [c, d] = pick([6, 5], [4, 3], [3, 2], [5, 4], [2, 1]); } while (c * b === d * a);
  const fr = (p, q) => { const gg = (x, y) => y ? gg(y, x % y) : x, k = gg(p, q); return q / k === 1 ? String(p / k) : (p / k) + "/" + (q / k); };
  const cand = [[c * b, d * a], [c * a, d * b], [d * b, c * a], [a * d, b * c], [d * a, c * b], [a, b]], seen = {}, list = [];
  for (const [p, q] of cand) { const t = fr(p, q); if (!seen[t] && list.length < 4) { seen[t] = 1; list.push([p / q, t]); } }
  list.sort((x, y) => x[0] - y[0]);
  const right = fr(c * b, d * a), q2 = HQ("An ideal gas at p, V, T changes to volume " + fr(a, b) + "V and temperature " + fr(c, d) + "T. The new pressure is", list.map(x => x[1] + " p"), list.findIndex(x => x[1] === right), "p {prop} T/V: (" + fr(c, d) + ") {div} (" + fr(a, b) + ") = " + right);
  return [q1, q2];
}
function genh12(s) {
  const q1 = HQ("The maximum kinetic energy of photoelectrons is increased by", ["increasing the frequency of the light", "increasing the intensity of the light", "a metal with a higher threshold frequency", "a metal with a higher work function"], 0, "hf = {phi} + KE(max); intensity only changes the NUMBER of electrons");
  const r = RSj(2.1, 6.9, 0.1), k = Math.floor(r), tot = 2 * k + 1;
  const [o, ci] = NUMOPTS(tot, [k, k + 1, 2 * k + 3, 2 * k - 1], x => String(x));
  return [q1, HQ("For a grating, d/{lam} = " + f(r, 1) + ". How many maxima are visible?", o, ci, "highest order " + k + "; " + k + " each side + central = " + tot)];
}

const M={RMS:genrms,WIEN:genwien,STOKES:genstokes,DEBROG:gendebrog,ORBIT:genorbit,FALL:genfall,PEND:genpend,LENS:genlens,DECAY:gendecay,STAR:genstar,MIX:genmix,EXIT:genexit,DONOW:gendonow,H5:genh5,H12:genh12};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['18p3']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  p = clng(instr(1,t,"{"));
  D1: while ((p>0)) {
    q = clng(instr(p,t,"}"));
    if ((q==0)) {
      break D1;
    }
    tok = mid(t,(p+1),((q-p)-1));
    rep = tok2(tok);
    t = cat(left(t,(p-1)),rep,mid(t,(q+1)));
    p = clng(instr((p+len(rep)),t,"{"));
  }
  __r = replace(t,"|",vbcr);
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  _sc0 = tok;
  if (false) {
  } else if ((_sc0=="x")) {
    __r = chrw(215);
  } else if ((_sc0=="div")) {
    __r = chrw(247);
  } else if ((_sc0=="deg")) {
    __r = chrw(176);
  } else if ((_sc0=="th")) {
    __r = chrw(952);
  } else if ((_sc0=="w")) {
    __r = chrw(969);
  } else if ((_sc0=="rho")) {
    __r = chrw(961);
  } else if ((_sc0=="mu")) {
    __r = chrw(956);
  } else if ((_sc0=="Ohm")) {
    __r = chrw(937);
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="D")) {
    __r = chrw(916);
  } else if ((_sc0=="sub0")) {
    __r = chrw(8320);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="23")) {
    __r = chrw(8532);
  } else if ((_sc0=="13")) {
    __r = chrw(8531);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="mdash")) {
    __r = chrw(8212);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="lam")) {
    __r = chrw(955);
  } else if ((_sc0=="eps")) {
    __r = chrw(949);
  } else if ((_sc0=="eta")) {
    __r = chrw(951);
  } else if ((_sc0=="phi")) {
    __r = chrw(966);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="frac14")) {
    __r = chrw(188);
  } else if ((_sc0=="sig")) {
    __r = chrw(963);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="lang")) {
    __r = chrw(10216);
  } else if ((_sc0=="rang")) {
    __r = chrw(10217);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else {
    __r = cat("{",tok,"}");
  }
  return __r;
}

function sup(e) {
  let i = 0, c = "", r = "", _ef1 = undefined, _sc0 = undefined, __r = "";
  F1: for (i = 1, _eF1 = len(e); i<=_eF1; i += 1) {
    c = mid(e,i,1);
    _sc0 = c;
    if (false) {
    } else if ((_sc0=="-")) {
      r = cat(r,chrw(8315));
    } else if ((_sc0=="+")) {
      r = cat(r,chrw(8314));
    } else if ((_sc0=="0")) {
      r = cat(r,chrw(8304));
    } else if ((_sc0=="1")) {
      r = cat(r,chrw(185));
    } else if ((_sc0=="2")) {
      r = cat(r,chrw(178));
    } else if ((_sc0=="3")) {
      r = cat(r,chrw(179));
    } else {
      r = cat(r,({'4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','t':'ᵗ','x':'ˣ','i':'ⁱ','k':'ᵏ','r':'ʳ','m':'ᵐ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','p':'ᵖ','s':'ˢ','y':'ʸ','(':'⁽',')':'⁾','=':'⁼'})[c]??c);
    }
  }
  __r = r;
  return __r;
}

function rd(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function f(x, dp) {
  dp = clng(dp);
  let v = 0, s = "", __r = "";
  v = rd(x,dp);
  if ((dp>0)) {
    s = format(abs(v),cat("0.",string(dp,"0")));
  } else {
    s = format(abs(v),"0");
  }
  if ((v<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function n(x) {
  let s = "", __r = "";
  s = format(abs(x),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function expo(x) {
  let __r = 0;
  __r = clng(int(((log(abs(x))/log(10))+0.000000001)));
  return __r;
}

function sci(x, sf) {
  sf = clng(sf);
  let e = 0, m = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  e = clng(expo(x));
  m = (x/Math.pow(10,e));
  if ((abs(rd(m,(sf-1)))>=10)) {
    m = (m/10);
    e = clng((e+1));
  }
  __r = cat(f(m,(sf-1))," ",chrw(215)," 10",sup(cstr(e)));
  return __r;
}

function sig(x, sf) {
  sf = clng(sf);
  let e = 0, dp = 0, k = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  if (((abs(x)<0.01)||(abs(x)>=10000))) {
    __r = sci(x,sf);
    return __r;
  }
  e = clng(expo(x));
  dp = clng(((sf-1)-e));
  if ((dp<=0)) {
    k = Math.pow(10,(((e-sf)+1)));
    __r = f(((sgn(x)*int(((abs(x)/k)+0.5)))*k),0);
  } else {
    __r = f(x,dp);
  }
  return __r;
}

function ri(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng((int(((((b-a)+1))*rnd()))+a));
  return __r;
}

function rs(a, b, st) {
  let __r = 0;
  __r = rd((a+(st*int((((int(((((b-a))/st)+0.5))+1))*rnd())))),6);
  return __r;
}

function deg2rad(d) {
  let __r = 0;
  __r = ((d*3.14159265358979)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

function rdec(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function genintr(s) {
  let e = 0, r = 0, rin = 0, v = 0, i = 0, lost = 0;
  e = pick(1.5,3,4,4.5,6,9);
  r = pick(10,22,47,100,220);
  rin = rs(1,40,1);
  v = rdec(((e*r)/((r+rin))),2);
  i = (v/r);
  lost = (e-v);
  sett(s,"QText",cat("A cell of e.m.f. ",f(e,1)," V is connected to a ",n(r)," {Ohm} resistor. A data logger shows the terminal p.d. is ",f(v,2)," V.|","(a) Find the current.   (b) Find the 'lost volts'.   (c) Find the internal resistance of the cell."));
  setsteps(s,array(cat("(a) I = V/R = ",f(v,2)," {div} ",n(r)," = ",sig(i,3)," A"),"{eps} = V + Ir: the e.m.f. is shared between the external resistor and the internal resistance",cat("(b) Lost volts = {eps} {neg} V = ",f(e,1)," {neg} ",f(v,2)," = ",f(lost,2)," V"),cat("(c) r = lost volts {div} I = ",f(lost,2)," {div} ",sig(i,3)," = ",sig((lost/i),2)," {Ohm}")));
}

function gendiscs(s) {
  let nm = "", rho = 0, d = 0, t = 0, res = 0, tgt = 0, v = 0, m = 0, dm = 0, need = 0, nd = 0, pv = 0, _sc0 = undefined;
  _sc0 = ri(0,3);
  if (false) {
  } else if ((_sc0==0)) {
    nm = "Steel";
    rho = 7900;
  } else if ((_sc0==1)) {
    nm = "Brass";
    rho = 8500;
  } else if ((_sc0==2)) {
    nm = "Aluminium";
    rho = 2700;
  } else {
    nm = "Copper";
    rho = 8960;
  }
  d = clng(ri(10,25));
  t = rs(1,4,0.5);
  res = pick(0.1,0.2,0.5);
  tgt = pick(0.5,1);
  v = (((3.14159265358979*Math.pow(((d/2000)),2))*t)/1000);
  m = ((rho*v)*1000);
  dm = (res/2);
  need = (dm/((tgt/100)));
  nd = clng((int(((need/m)-0.000000001))+1));
  pv = ((20/d)+(5/t));
  sett(s,"QText",cat(nm," discs (",n(rho)," kg m{^-3}) are about ",d," mm in diameter and ",n(t)," mm thick. A balance has a resolution of ",n(res)," g. d is measured to {pm}0.1 mm and t to {pm}0.05 mm.|","(a) Find the mass of one disc.   (b) Find the minimum number of discs for a mass uncertainty below ",n(tgt),"%.   (c) Find the % uncertainty in the volume of one disc."));
  setsteps(s,array(cat("V = {pi}(d/2){^2}t = {pi} {x} (",sci((d/2000),2),"){^2} {x} ",sci((t/1000),2)," = ",sci(v,3)," m{^3}"),cat("(a) m = {rho}V = ",n(rho)," {x} ",sci(v,3)," = ",sig(m,3)," g"),cat("Uncertainty = half the resolution = ",n(dm)," g, so total mass must exceed ",n(dm)," {div} ",n((tgt/100))," = ",sig(need,3)," g"),cat("(b) ",sig(need,3)," {div} ",sig(m,3)," = ",sig((need/m),3),", so at least ",nd," discs"),cat("% in d = ",sig((10/d),2),"% (doubled for d{^2}: ",sig((20/d),2),"%);  % in t = ",sig((5/t),2),"%"),cat("(c) % in volume = ",sig((20/d),2)," + ",sig((5/t),2)," = ",sig(pv,2),"%")));
}

function genpenda(s) {
  let l0 = 0, v = newarr(3,0), pos = 0, i = 0, j = 0, bad = 0, badi = 0, meanall = 0, lm = 0, t = 0, lst = "", gst = "", _ef1 = undefined, _ef2 = undefined;
  l0 = rs(50,120,0.5);
  pos = clng(ri(0,3));
  F1: for (i = 0, _eF1 = 3; i<=_eF1; i += 1) {
    if ((i==pos)) {
      v[i] = (l0+pick((-2.5),(-2),2,2.5));
    } else {
      v[i] = (l0+pick((-0.5),0,0.5));
    }
  }
  badi = clng(pos);
  bad = v[pos];
  meanall = (((((v[0]+v[1])+v[2])+v[3]))/4);
  lm = ((((meanall*4)-bad))/3);
  t = ((2*3.14159265358979)*sqr(((lm/100)/g)));
  lst = cat(f(v[0],1),", ",f(v[1],1),", ",f(v[2],1),", ",f(v[3],1));
  F2: for (j = 0, _eF2 = 3; j<=_eF2; j += 1) {
    if ((j!=badi)) {
      if ((gst!="")) {
        gst = cat(gst," + ");
      }
      gst = cat(gst,f(v[j],1));
    }
  }
  sett(s,"QText",cat("A pendulum length is measured four times: ",lst," cm. A student averages all four values.|","(a) Find a more accurate mean length.   (b) Find the period of the pendulum."));
  setsteps(s,array(cat("Mean of all four = ",f(meanall,1)," cm, but ",f(bad,1)," cm is ANOMALOUS (far from the others)"),"Discard the anomaly before averaging",cat("(a) Mean = (",gst,") {div} 3 = ",f(lm,1)," cm"),cat("T = 2{pi}{sqrt}(l/g) = 2{pi}{sqrt}(",f((lm/100),3)," {div} 9.81)"),cat("(b) T = ",sig(t,3)," s")));
}

function genlatent(s) {
  let mw = 0, t1 = 0, dt = 0, t2 = 0, ms = 0, ew = 0, ec = 0, l = 0;
  mw = rs(150,300,0.5);
  t1 = rs(15,22,0.5);
  dt = rs(4,12,0.5);
  t2 = (t1+dt);
  ms = rdec((((mw*4190)*dt)/((2260000+(4190*((100-t2)))))),1);
  if ((ms<0.5)) {
    ms = 0.5;
  }
  ew = (((mw/1000)*4190)*dt);
  ec = (((ms/1000)*4190)*((100-t2)));
  l = (((ew-ec))/((ms/1000)));
  sett(s,"QText",cat("Steam is passed into ",f(mw,1)," g of water at ",f(t1,1)," {deg}C until its temperature is ",f(t2,1)," {deg}C. The mass of water rises by ",f(ms,1)," g. Specific heat capacity of water = 4190 J kg{^-1} K{^-1}.|","Calculate the specific latent heat of vaporisation of water."));
  setsteps(s,array(cat("Mass of steam condensed = ",f(ms,1)," g = ",sci((ms/1000),2)," kg"),cat("Energy gained by cold water = mc{D}{th} = ",f((mw/1000),4)," {x} 4190 {x} ",f(dt,1)," = ",sig(ew,4)," J"),cat("Energy from condensed steam cooling 100 {arr} ",f(t2,1)," {deg}C = ",sci((ms/1000),2)," {x} 4190 {x} ",f((100-t2),1)," = ",sig(ec,3)," J"),cat("Energy lost by steam = energy gained: mL + ",sig(ec,3)," = ",sig(ew,4)),cat("L = (",sig(ew,4)," {neg} ",sig(ec,3),") {div} ",sci((ms/1000),2)," = ",sci(l,2)," J kg{^-1}")));
}

function genproj(s) {
  let o = 0, sc = 0, fl = 0, m = 0, v = 0, uu = 0;
  o = rs(2,10,0.5);
  sc = rs(0.5,2,0.05);
  fl = clng(pick(5,10,15,20));
  m = (sc/((o/1000)));
  v = ((fl/100)*((1+m)));
  uu = (v/m);
  sett(s,"QText",cat("A lens of focal length ",fl," cm projects an image of a ",f(o,1)," mm object onto a screen. The image must just fill the screen's shorter side of ",f(sc,2)," m.|","(a) Find the magnification.   (b) Find the lens-to-screen distance.   (c) If the screen is moved twice as far away, what happens to the image brightness?"));
  setsteps(s,array(cat("(a) m = image size {div} object size = ",f(sc,2)," {div} ",sci((o/1000),2)," = ",sig(m,3)),"m = v/u and 1/u + 1/v = 1/f, so v = f(1 + m)",cat("(b) v = ",f((fl/100),2)," {x} (1 + ",sig(m,3),") = ",sig(v,3)," m  (u = ",sig((uu*100),3)," cm, just beyond f)"),"Intensity {prop} 1/d{^2} (the light spreads over 4 times the area)","(c) Brightness falls to ONE QUARTER, not one half"));
}

function genmaglev(s) {
  let vm = 0, ta = 0, tt = 0, d = 0, a = 0, s1 = 0, s2 = 0, t2 = 0;
  vm = rs(60,120,1);
  ta = clng(ri(60,180));
  tt = clng((ta+ri(150,400)));
  d = rdec((((((0.5*vm)*ta)+((0.8*vm)*((tt-ta)))))/1000),1);
  a = (vm/ta);
  s1 = ((0.5*a)*Math.pow(ta,2));
  s2 = ((d*1000)-s1);
  t2 = clng((tt-ta));
  sett(s,"QText",cat("A train travels ",f(d,1)," km in ",tt," s. Starting from rest, it reaches ",n(vm)," m s{^-1} in ",ta," s.|","(a) Find its average acceleration over the first ",ta," s.   (b) Find its average speed for the rest of the journey."));
  setsteps(s,array(cat("(a) a = {D}v/{D}t = ",n(vm)," {div} ",ta," = ",sig(a,2)," m s{^-2}"),cat("Distance while accelerating: s = {half}at{^2} = (0 + ",n(vm),")/2 {x} ",ta," = ",sig(s1,3)," m"),cat("Remaining distance = ",n((d*1000))," {neg} ",sig(s1,3)," = ",sig(s2,4)," m"),cat("Remaining time = ",tt," {neg} ",ta," = ",t2," s"),cat("(b) Average speed = ",sig(s2,4)," {div} ",t2," = ",sig((s2/t2),2)," m s{^-1}")));
}

function genshm(s) {
  let nn = 0, t = 0, a = 0, m = 0, k = 0, t1 = 0, fq = 0, vmax = 0, ke = 0;
  nn = clng(ri(5,20));
  a = rs(2,15,0.5);
  m = rs(50,150,5);
  k = pick(2,3,0.5);
  t = rdec((nn*rs(0.5,3,0.05)),1);
  t1 = (t/nn);
  fq = (1/t1);
  vmax = ((((2*3.14159265358979)*fq)*a)/100);
  ke = ((0.5*m)*Math.pow(vmax,2));
  sett(s,"QText",cat("An astronaut of mass ",n(m)," kg on a platform oscillates with simple harmonic motion. ",nn," oscillations take ",f(t,1)," s, and the amplitude measured with a ruler is ",f(a,1)," cm.|","(a) Find the frequency.   (b) Find the maximum speed and maximum kinetic energy.   (c) The amplitude is multiplied by ",n(k)," at the same frequency. What happens to the maximum KE?"));
  setsteps(s,array(cat("T = ",f(t,1)," {div} ",nn," = ",sig(t1,3)," s"),cat("(a) f = 1/T = ",sig(fq,3)," Hz"),cat("v(max) = {w}A = 2{pi}fA = 2{pi} {x} ",sig(fq,3)," {x} ",f((a/100),3)," = ",sig(vmax,3)," m s{^-1}"),cat("(b) KE(max) = {half}mv{^2} = {half} {x} ",n(m)," {x} ",sq(sig(vmax,3)),"{^2} = ",sig(ke,3)," J"),cat("(c) v(max) {prop} A and KE {prop} v{^2}, so KE {x} ",n(k),"{^2} = {x} ",n((k*k)))));
}

function genalpha(s) {
  let nm = "", z = 0, e = 0, ej = 0, r = 0, _sc0 = undefined;
  _sc0 = ri(0,3);
  if (false) {
  } else if ((_sc0==0)) {
    nm = "gold";
    z = clng(79);
  } else if ((_sc0==1)) {
    nm = "silver";
    z = clng(47);
  } else if ((_sc0==2)) {
    nm = "platinum";
    z = clng(78);
  } else {
    nm = "aluminium";
    z = clng(13);
  }
  e = rs(2,8,0.1);
  ej = ((e*1000000)*1.6E-19);
  r = ((((8990000000*z)*2)*Math.pow((1.6E-19),2))/ej);
  sett(s,"QText",cat("An alpha particle of energy ",f(e,1)," MeV travels head-on towards ",(/^[aeiou]/i.test(nm)?"an ":"a "),nm," nucleus (proton number ",z,").|","(a) Convert the energy to joules.   (b) Find the distance of closest approach."));
  setsteps(s,array(cat("(a) E = ",f(e,1)," {x} 10{^6} {x} 1.6 {x} 10{^-19} = ",sci(ej,2)," J"),"At closest approach all the KE has become electric potential energy: E = kQ{sub1}Q{sub2}/r",cat("Q{sub1} = ",z,"e (nucleus), Q{sub2} = 2e (alpha)"),cat("r = 8.99 {x} 10{^9} {x} ",z," {x} 2 {x} (1.6 {x} 10{^-19}){^2} {div} ",sci(ej,2)),cat("(b) r = ",sci(r,2)," m  (an upper limit for the nuclear radius)")));
}

function genrings(s) {
  let pp = 0, n1 = 0, n2 = 0, d1 = 0, d2 = 0, x1 = 0, y1 = 0, x2 = 0, y2 = 0, qg = 0, c = 0;
  pp = rs(3,8,0.1);
  n1 = clng(ri(1,3));
  n2 = clng(ri(6,12));
  d1 = rdec((pp*Math.pow(n1,0.5)),2);
  d2 = rdec((pp*Math.pow(n2,0.5)),2);
  x1 = (log(n1)/log(10));
  y1 = (log(d1)/log(10));
  x2 = (log(n2)/log(10));
  y2 = (log(d2)/log(10));
  qg = (((y2-y1))/((x2-x1)));
  c = (y1-(qg*x1));
  sett(s,"QText",cat("The diameters of circular interference fringes obey D = pN^q. Fringe ",n1," has D = ",f(d1,2)," mm and fringe ",n2," has D = ",f(d2,2)," mm.|","(a) What graph gives a straight line?   (b) Use the two points to find q and p."));
  setsteps(s,array("(a) log D = q log N + log p: plot log D against log N (gradient q, intercept log p)",cat("Point 1: log N = ",f(x1,3),", log D = ",f(y1,3)),cat("Point 2: log N = ",f(x2,3),", log D = ",f(y2,3)),cat("(b) q = gradient = (",f(y2,3)," {neg} ",f(y1,3),") {div} (",f(x2,3)," {neg} ",f(x1,3),") = ",f(qg,2)),cat("log p = ",f(y1,3)," {neg} ",f(qg,2)," {x} ",f(x1,3)," = ",f(c,3),", so p = 10^",f(c,3)," = ",sig(Math.pow(10,c),3)," mm")));
}

function genmix(s) {
  let a = 0, b = 0, d = 0, nn = 0, k = 0, kk = 0, gr = 0, fr = 0, am = 0, e = 0, v = 0, r = 0;
  a = rs(40,60,0.01);
  b = rdec((a-rs(3,12,0.01)),2);
  d = (a-b);
  sett(s,"Q1",cat("A microscope reads ",f(a,2)," mm and ",f(b,2)," mm at the two sides of a ring (resolution 0.01 mm). Find the diameter and its % uncertainty."));
  sett(s,"Ans1",cat("D = ",f(d,2)," mm; uncertainty = 2 {x} 0.005 = 0.01 mm; % = 0.01 {div} ",f(d,2)," {x} 100 = ",sig((1/d),2),"%"));
  nn = clng(pick(2,3,4));
  k = clng(ri(10,50));
  sett(s,"Q2",cat(nn," identical springs (k = ",k," N m{^-1}) are connected side by side (in parallel). Find the effective spring constant."));
  sett(s,"Ans2",cat("The load is shared, so k(eff) = ",nn," {x} ",k," = ",((nn*k))," N m{^-1} (parallel resistors do the OPPOSITE)"));
  kk = pick(2,3,4,0.5);
  sett(s,"Q3",cat("The distance from a lamp to a screen is multiplied by ",n(kk),". By what factor does the intensity change?"));
  sett(s,"Ans3",cat("I {prop} 1/d{^2}, so factor = 1/",n(kk),"{^2} = ",sig((1/Math.pow(kk,2)),3)));
  gr = (rs(3.8,4.4,0.05)*0.000000000000001);
  sett(s,"Q4",cat("A graph of stopping voltage V(s) against frequency f has a gradient of ",sci(gr,2)," V Hz{^-1}. Find the Planck constant."));
  sett(s,"Ans4",cat("eV(s) = hf {neg} {phi}, so gradient = h/e: h = ",sci(gr,2)," {x} 1.6 {x} 10{^-19} = ",sci((gr*1.6E-19),3)," J s"));
  fr = rs(0.2,3,0.05);
  am = rs(0.02,0.2,0.01);
  sett(s,"Q5",cat("A platform oscillates with SHM at ",f(fr,2)," Hz with amplitude ",f(am,2)," m. Find its maximum speed."));
  sett(s,"Ans5",cat("v(max) = 2{pi}fA = 2{pi} {x} ",f(fr,2)," {x} ",f(am,2)," = ",sig((((2*3.14159265358979)*fr)*am),3)," m s{^-1}"));
  e = pick(1.5,3,4.5,6);
  r = pick(10,22,47,100);
  v = rdec(((e*r)/((r+rs(1,30,1)))),2);
  sett(s,"Q6",cat("A cell of e.m.f. ",f(e,1)," V gives a terminal p.d. of ",f(v,2)," V across a ",n(r)," {Ohm} resistor. Find its internal resistance."));
  sett(s,"Ans6",cat("I = ",f(v,2),"/",n(r)," = ",sci((v/r),3)," A;  r = (",f(e,1)," {neg} ",f(v,2),") {div} I = ",sig((((e-v))/((v/r))),2)," {Ohm}"));
}

function genexit(s) {
  let d = 0, t = 0, kk = 0, k = 0;
  d = clng(ri(10,25));
  t = rs(1,4,0.5);
  sett(s,"Q1",cat("A disc has d = ",d," mm {pm} 0.1 mm and t = ",n(t)," mm {pm} 0.05 mm. Find the % uncertainty in its volume."));
  sett(s,"Ans1",cat("2 {x} ",sig((10/d),2),"% + ",sig((5/t),2),"% = ",sig(((20/d)+(5/t)),2),"%"));
  kk = pick(2,3,4,0.5);
  sett(s,"Q2",cat("A screen is moved ",n(kk)," times as far from a projector. What fraction of the original brightness does the image have?"));
  sett(s,"Ans2",cat("I {prop} 1/d{^2}: 1/",n(kk),"{^2} = ",sig((1/Math.pow(kk,2)),3)));
  k = pick(2,3,0.5);
  sett(s,"Q3",cat("An oscillator's amplitude is multiplied by ",n(k)," at the same frequency. By what factor does its maximum kinetic energy change?"));
  sett(s,"Ans3",cat("v(max) = {w}A, KE {prop} v{^2}, so {x} ",n(k),"{^2} = {x} ",n((k*k))));
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  const q1 = pick(["Define accuracy and precision.", "Accuracy: closeness to the true value. Precision: consistency of repeated readings."], ["What is meant by the resolution of an instrument?", "The smallest change in the quantity that the instrument can detect"]);
  const d = RIj(8, 30), dd = pick(0.1, 0.2, 0.5), pw = pick(2, 3), pc = dd / d * 100;
  const E = RSj(1.5, 9, 0.5), V = rd(E - RSj(0.2, 1, 0.1), 1);
  const q4 = pick(["State the defining equation of simple harmonic motion.", "a = {neg}{w}{^2}x: acceleration {prop} displacement, towards equilibrium"], ["For SHM, where is the speed greatest and where is the acceleration greatest?", "Speed greatest at the equilibrium position; acceleration greatest at maximum displacement"]);
  const [A, B, C] = pick(["D", "p", "N"], ["T", "k", "l"], ["v", "a", "B"]);
  return DN([q1, ["d = " + d + " mm {pm} " + n(dd) + " mm. What is the % uncertainty in d{^" + pw + "}?", n(dd) + "/" + d + " {x} 100 = " + sig(pc, 2) + "%; {x} " + pw + " = " + sig(pc * pw, 2) + "%"],
    ["A " + f(E, 1) + " V cell gives " + f(V, 1) + " V across a resistor. What are the 'lost volts'?", f(E, 1) + " {neg} " + f(V, 1) + " = " + f(E - V, 1) + " V (= Ir)"], q4,
    ["If " + A + " = " + B + C + "^q, what graph gives a straight line?", "log " + A + " against log " + C + ": gradient q, intercept log " + B]]);
}

const M={INTR:genintr,DISCS:gendiscs,PENDA:genpenda,LATENT:genlatent,PROJ:genproj,MAGLEV:genmaglev,SHM:genshm,ALPHA:genalpha,RINGS:genrings,MIX:genmix,EXIT:genexit,DONOW:gendonow};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['19p1']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  p = clng(instr(1,t,"{"));
  D1: while ((p>0)) {
    q = clng(instr(p,t,"}"));
    if ((q==0)) {
      break D1;
    }
    tok = mid(t,(p+1),((q-p)-1));
    rep = tok2(tok);
    t = cat(left(t,(p-1)),rep,mid(t,(q+1)));
    p = clng(instr((p+len(rep)),t,"{"));
  }
  __r = replace(t,"|",vbcr);
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  _sc0 = tok;
  if (false) {
  } else if ((_sc0=="x")) {
    __r = chrw(215);
  } else if ((_sc0=="div")) {
    __r = chrw(247);
  } else if ((_sc0=="deg")) {
    __r = chrw(176);
  } else if ((_sc0=="th")) {
    __r = chrw(952);
  } else if ((_sc0=="w")) {
    __r = chrw(969);
  } else if ((_sc0=="rho")) {
    __r = chrw(961);
  } else if ((_sc0=="mu")) {
    __r = chrw(956);
  } else if ((_sc0=="Ohm")) {
    __r = chrw(937);
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="D")) {
    __r = chrw(916);
  } else if ((_sc0=="sub0")) {
    __r = chrw(8320);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="23")) {
    __r = chrw(8532);
  } else if ((_sc0=="13")) {
    __r = chrw(8531);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="mdash")) {
    __r = chrw(8212);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="lam")) {
    __r = chrw(955);
  } else if ((_sc0=="eps")) {
    __r = chrw(949);
  } else if ((_sc0=="eta")) {
    __r = chrw(951);
  } else if ((_sc0=="phi")) {
    __r = chrw(966);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="frac14")) {
    __r = chrw(188);
  } else if ((_sc0=="sig")) {
    __r = chrw(963);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="lang")) {
    __r = chrw(10216);
  } else if ((_sc0=="rang")) {
    __r = chrw(10217);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else {
    __r = cat("{",tok,"}");
  }
  return __r;
}

function sup(e) {
  let i = 0, c = "", r = "", _ef1 = undefined, _sc0 = undefined, __r = "";
  F1: for (i = 1, _eF1 = len(e); i<=_eF1; i += 1) {
    c = mid(e,i,1);
    _sc0 = c;
    if (false) {
    } else if ((_sc0=="-")) {
      r = cat(r,chrw(8315));
    } else if ((_sc0=="+")) {
      r = cat(r,chrw(8314));
    } else if ((_sc0=="0")) {
      r = cat(r,chrw(8304));
    } else if ((_sc0=="1")) {
      r = cat(r,chrw(185));
    } else if ((_sc0=="2")) {
      r = cat(r,chrw(178));
    } else if ((_sc0=="3")) {
      r = cat(r,chrw(179));
    } else {
      r = cat(r,({'4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','t':'ᵗ','x':'ˣ','i':'ⁱ','k':'ᵏ','r':'ʳ','m':'ᵐ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','p':'ᵖ','s':'ˢ','y':'ʸ','(':'⁽',')':'⁾','=':'⁼'})[c]??c);
    }
  }
  __r = r;
  return __r;
}

function rd(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function f(x, dp) {
  dp = clng(dp);
  let v = 0, s = "", __r = "";
  v = rd(x,dp);
  if ((dp>0)) {
    s = format(abs(v),cat("0.",string(dp,"0")));
  } else {
    s = format(abs(v),"0");
  }
  if ((v<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function n(x) {
  let s = "", __r = "";
  s = format(abs(x),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function expo(x) {
  let __r = 0;
  __r = clng(int(((log(abs(x))/log(10))+0.000000001)));
  return __r;
}

function sci(x, sf) {
  sf = clng(sf);
  let e = 0, m = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  e = clng(expo(x));
  m = (x/Math.pow(10,e));
  if ((abs(rd(m,(sf-1)))>=10)) {
    m = (m/10);
    e = clng((e+1));
  }
  __r = cat(f(m,(sf-1))," ",chrw(215)," 10",sup(cstr(e)));
  return __r;
}

function sig(x, sf) {
  sf = clng(sf);
  let e = 0, dp = 0, k = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  if (((abs(x)<0.01)||(abs(x)>=10000))) {
    __r = sci(x,sf);
    return __r;
  }
  e = clng(expo(x));
  dp = clng(((sf-1)-e));
  if ((dp<=0)) {
    k = Math.pow(10,(((e-sf)+1)));
    __r = f(((sgn(x)*int(((abs(x)/k)+0.5)))*k),0);
  } else {
    __r = f(x,dp);
  }
  return __r;
}

function ri(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng((int(((((b-a)+1))*rnd()))+a));
  return __r;
}

function rs(a, b, st) {
  let __r = 0;
  __r = rd((a+(st*int((((int(((((b-a))/st)+0.5))+1))*rnd())))),6);
  return __r;
}

function deg2rad(d) {
  let __r = 0;
  __r = ((d*3.14159265358979)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

function genloop(s) {
  let r = 0, h = 0, vx = 0, vt = 0, vb2 = 0, t = 0;
  r = rs(0.1,0.4,0.01);
  h = rs(0.4,1.5,0.05);
  vx = rs(1.5,4,0.1);
  vt = sqr((g*r));
  vb2 = ((5*g)*r);
  t = sqr(((2*h)/g));
  sett(s,"QText",cat("A toy car just completes a vertical loop of radius ",f(r,2)," m without losing contact with the track. Later it leaves the track horizontally at X, ",f(h,2)," m above the floor, at ",f(vx,1)," m s{^-1}.|","(a) Find the minimum speed at the top of the loop.   (b) Find the speed at the bottom of the loop.   (c) Find the horizontal distance from X to where it lands."));
  setsteps(s,array("(a) At the top, the weight alone provides the centripetal force: mg = mv{^2}/r",cat("v(top) = {sqrt}(gr) = {sqrt}(9.81 {x} ",f(r,2),") = ",sig(vt,3)," m s{^-1}"),cat("(b) Energy: {half}mv(bottom){^2} = {half}mv(top){^2} + mg(2r), so v(bottom){^2} = 5gr = ",sig(vb2,3)),cat("v(bottom) = {sqrt}",sig(vb2,3)," = ",sig(sqr(vb2),2)," m s{^-1}"),cat("(c) Vertically, u = 0: ",f(h,2)," = {half} {x} 9.81 {x} t{^2}, so t = ",sig(t,3)," s"),cat("Horizontally: s = vt = ",f(vx,1)," {x} ",sig(t,3)," = ",sig((vx*t),2)," m")));
}

function gencable(s) {
  let p = 0, v = 0, l = 0, a = 0, rho = 0, pc = 0, i = 0, r = 0, pl = 0, verdict = "";
  p = rs(10,100,5);
  v = pick(33,66,110,132,275,400);
  l = rs(0.5,5,0.05);
  a = pick(50,95,145,240,400);
  rho = pick(1.7,2);
  pc = rs(2,40,1);
  i = ((p*1000000)/((v*1000)));
  r = ((((rho*0.00000001)*l)*1000)/((a*0.000001)));
  pl = ((i*i)*r);
  if (((pl/1000)>pc)) {
    verdict = cat("> ",n(pc)," kW, so the superconductor DOES save energy");
  } else {
    verdict = cat("< ",n(pc)," kW, so the superconductor does NOT save energy");
  }
  sett(s,"QText",cat(n(p)," MW is transmitted at ",n(v)," kV through a copper cable ",f(l,2)," km long with a cross-sectional area of ",n(a)," mm{^2}. The resistivity of copper is ",f(rho,1)," {x} 10{^-8} {Ohm} m. A superconducting cable would need a cooling system using ",n(pc)," kW.|","(a) Find the current.   (b) Find the resistance of the copper cable.   (c) Does the superconductor save energy?"));
  setsteps(s,array(cat("(a) P = VI: I = ",n(p)," {x} 10{^6} {div} ",n(v)," {x} 10{^3} = ",sig(i,3)," A"),cat("(b) R = {rho}l/A = ",f(rho,1)," {x} 10{^-8} {x} ",n((l*1000))," {div} ",n(a)," {x} 10{^-6} = ",sig(r,3)," {Ohm}"),cat("Power wasted in the copper = I{^2}R = ",sq(sig(i,3)),"{^2} {x} ",sig(r,3)," = ",sig((pl/1000),3)," kW"),cat("(c) ",sig((pl/1000),3)," kW ",verdict)));
}

function genefield(s) {
  let v1 = 0, v2 = 0, d = 0, q = 0, dv = 0, e = 0;
  v2 = clng((5*ri(10,18)));
  v1 = clng((v2+(5*ri(1,2))));
  d = rs(0.4,2,0.1);
  q = rs(0.5,5,0.5);
  dv = clng((v1-v2));
  e = (dv/((d/100)));
  sett(s,"QText",cat("Around a negatively charged flower, the {neg}",v1," V and {neg}",v2," V equipotentials are ",f(d,1)," cm apart.|","(a) Find the electric field strength between them.   (b) Find the force on a bee hair carrying a charge of ",f(q,1)," pC.   (c) What happens to the spacing of the equipotentials if the field strength halves?"));
  setsteps(s,array(cat("{D}V = ",v1," {neg} ",v2," = ",dv," V;  {D}d = ",f(d,1)," cm = ",f((d/100),3)," m"),cat("(a) E = {D}V/{D}d = ",dv," {div} ",f((d/100),3)," = ",sig(e,3)," V m{^-1}"),cat("(b) F = EQ = ",sig(e,3)," {x} ",f(q,1)," {x} 10{^-12} = ",sci(((e*q)*0.000000000001),3)," N"),"(c) Same {D}V but half the field strength, so {D}d doubles: the lines are further apart"));
}

function gencoins(s) {
  let k = 0, sd = 0, uu = 0;
  k = rs(1.5,4,0.1);
  sd = clng(ri(20,80));
  uu = sqr((((2*k)*sd)/100));
  sett(s,"QText",cat("A coin slides to rest on a horizontal surface. The friction force is ",f(k,1)," N for every kg of the coin's mass. A 7.1 g coin slides ",sd," cm.|","(a) Find the deceleration.   (b) Find the coin's initial speed.   (c) A 3.6 g coin is given the same initial speed. How far does it slide?"));
  setsteps(s,array("Friction F = km and F = ma, so a = k: the mass cancels",cat("(a) a = ",f(k,1)," m s{^-2} for ANY coin"),cat("(b) v{^2} = u{^2} {neg} 2as with v = 0: u = {sqrt}(2as) = {sqrt}(2 {x} ",f(k,1)," {x} ",f((sd/100),2),") = ",sig(uu,3)," m s{^-1}"),cat("(c) Same a and same u, so the same distance: ",sd," cm. The mass makes no difference")));
}

function gencoll(s) {
  let m1 = 0, m2 = 0, v1 = 0, a1 = 0, v2 = 0, a2 = 0, sn = 0, uu = 0, c1 = 0, c2 = 0, k1 = 0, k2 = 0, ok = false;
  ok = false;
  D1: while ((!ok)) {
    m1 = pick(7.1,6.5,9.5);
    m2 = pick(3.6,3.25,5);
    v1 = rs(0.5,1.5,0.1);
    a1 = clng(ri(5,35));
    v2 = rs(0.8,2,0.1);
    sn = (((m1*v1)*sin(deg2rad(a1)))/((m2*v2)));
    if ((sn<0.9)) {
      a2 = clng(clng(rd(((asin(sn)*180)/3.14159265358979),0)));
      uu = (((((m1*v1)*cos(deg2rad(a1)))+((m2*v2)*cos(deg2rad(a2)))))/m1);
      if ((((((0.5*m2)*Math.pow(v2,2))+((0.5*m1)*Math.pow(v1,2)))<((((0.5*m1)*uu)*uu)*0.97))&&(a2>=1))) {
        ok = true;
      }
    }
  }
  c1 = ((m1*v1)*cos(deg2rad(a1)));
  c2 = ((m2*v2)*cos(deg2rad(a2)));
  uu = (((c1+c2))/m1);
  k1 = ((((0.5*m1)/1000)*uu)*uu);
  k2 = ((((0.5*m1)/1000)*Math.pow(v1,2))+(((0.5*m2)/1000)*Math.pow(v2,2)));
  sett(s,"QText",cat("A ",f(m1,1)," g coin hits a stationary ",n(m2)," g coin. Afterwards the ",f(m1,1)," g coin moves at ",f(v1,1)," m s{^-1} at ",a1,"{deg} to its original direction, and the other coin at ",f(v2,1)," m s{^-1} at ",a2,"{deg} on the other side.|","(a) Find the speed of the ",f(m1,1)," g coin before the collision.   (b) Show whether the collision is elastic or inelastic."));
  setsteps(s,array("Momentum along the original direction is conserved: m{sub1}u = m{sub1}v{sub1}cos {th}{sub1} + m{sub2}v{sub2}cos {th}{sub2}",cat(f(m1,1),"u = ",f(m1,1)," {x} ",f(v1,1)," cos ",a1,"{deg} + ",n(m2)," {x} ",f(v2,1)," cos ",a2,"{deg} = ",sig(c1,3)," + ",sig(c2,3)),cat("(a) u = ",sig((c1+c2),3)," {div} ",f(m1,1)," = ",sig(uu,3)," m s{^-1}  (grams cancel)"),cat("(b) KE before = {half} {x} ",f((m1/1000),4)," {x} ",sq(sig(uu,3)),"{^2} = ",sci(k1,2)," J"),cat("KE after = {half} {x} ",f((m1/1000),4)," {x} ",f(v1,1),"{^2} + {half} {x} ",f((m2/1000),5)," {x} ",f(v2,1),"{^2} = ",sci(k2,2)," J"),"KE after < KE before: kinetic energy is lost, so the collision is INELASTIC"));
}

function gendiode(s) {
  let v0 = 0, r = 0;
  v0 = rs(2,12,0.1);
  r = clng(pick(100,150,220,330,470,1000));
  sett(s,"QText",cat("An alternating p.d. with a peak of ",f(v0,1)," V is applied to a diode (it conducts at 0.7 V) in series with a ",r," {Ohm} resistor.|","(a) Find the r.m.s. value of the input.   (b) Find the peak p.d. across the resistor and the peak current.   (c) Describe V(R) and V(D) in the negative half cycle."));
  setsteps(s,array(cat("(a) V(rms) = V{sub0}/{sqrt}2 = ",f(v0,1)," {div} {sqrt}2 = ",sig((v0/sqr(2)),3)," V"),cat("(b) Forward half: the diode takes 0.7 V, so peak V(R) = ",f(v0,1)," {neg} 0.7 = ",f((v0-0.7),1)," V"),cat("Peak current = ",f((v0-0.7),1)," {div} ",r," = ",sig(((((v0-0.7))/r)*1000),3)," mA"),cat("(c) Negative half: no current, so V(R) = 0 and V(D) follows the input (down to {neg}",f(v0,1)," V)"),"V(in) = V(R) + V(D) at every instant: energy is conserved (Kirchhoff's second law)"));
}

function genmuon(s) {
  let mp = 0, hk = 0, fr = 0, mk = 0, t = 0, dl = 0;
  mp = clng(pick(140,494));
  hk = clng(ri(5,20));
  fr = pick(0.95,0.98,0.99,0.995,0.999);
  mk = ((106000000*1.6E-19)/9E+16);
  t = ((hk*1000)/((fr*300000000)));
  dl = ((fr*300000000)*0.0000022);
  sett(s,"QText",cat("A stationary particle of mass ",mp," MeV/c{^2} decays into a muon (106 MeV/c{^2}) and a neutrino (mass {approx} 0) at a height of ",hk," km. The muon travels at ",n(fr),"c and has a lifetime of 2.2 {mu}s at rest.|","(a) Find the muon's mass in kg.   (b) Find the total kinetic energy of the decay products.   (c) How long does the muon take to reach sea level? Why do many arrive?"));
  setsteps(s,array(cat("(a) m = E/c{^2} = 106 {x} 10{^6} {x} 1.60 {x} 10{^-19} {div} (3.00 {x} 10{^8}){^2} = ",sci(mk,2)," kg"),cat("(b) Mass lost = ",mp," {neg} 106 {neg} 0 = ",((mp-106))," MeV/c{^2}, converted to ",((mp-106))," MeV of kinetic energy"),cat("(c) t = d/v = ",n((hk*1000))," {div} (",n(fr)," {x} 3.00 {x} 10{^8}) = ",sci(t,2)," s"),cat("In one lifetime (2.2 {mu}s) it would travel only ",sig(dl,2)," m, and t is ",sig((t/0.0000022),2)," times the lifetime"),"Relativistic speed: time dilation makes the muon's lifetime longer as measured from Earth"));
}

function genhall(s) {
  let nm = 0, ne = 0, th = 0, b = 0, i = 0, bh = 0, bv = 0, nc = 0, vh = 0, ang = 0;
  nm = rs(1,9,0.01);
  ne = clng(pick(16,17));
  th = clng(ri(50,200));
  b = rs(20,60,1);
  i = rs(0.5,5,0.5);
  bh = rs(10,40,0.5);
  bv = rs(10,60,0.5);
  nc = (nm*Math.pow(10,ne));
  vh = ((((b*0.000001)*i)*0.001)/((((nc*th)*0.000001)*1.6E-19)));
  ang = ((atn((bv/bh))*180)/3.14159265358979);
  sett(s,"QText",cat("A Hall probe uses a slice of semiconductor with n = ",sci(nc,3)," m{^-3} and thickness ",th," {mu}m. It carries ",f(i,1)," mA in a field of ",n(b)," {mu}T.|","(a) Find the Hall voltage.   (b) A phone measures the Earth's field as B(H) = ",f(bh,1)," {mu}T horizontally and B(V) = ",f(bv,1)," {mu}T vertically. Find the angle of the field to the horizontal."));
  setsteps(s,array("(a) V(Hall) = BI/(nte)",cat("V(Hall) = ",n(b)," {x} 10{^-6} {x} ",f(i,1)," {x} 10{^-3} {div} (",sci(nc,3)," {x} ",th," {x} 10{^-6} {x} 1.60 {x} 10{^-19}) = ",sig(vh,3)," V"),cat("(b) tan {th} = B(V)/B(H) = ",f(bv,1)," {div} ",f(bh,1)," = ",f((bv/bh),3)),cat("{th} = ",sig(ang,3),"{deg}")));
}

function genmix(s) {
  let e = 0, v = 0, r = 0, i = 0, k = 0, r2 = 0, ms = 0, i0 = 0, k2 = 0, bh = 0, bv = 0, lab = "";
  e = pick(1.5,3,4.5,6,9);
  r = rs(2,20,0.5);
  v = rd((e*rs(0.6,0.95,0.05)),2);
  i = (v/r);
  sett(s,"Q1",cat("A cell of e.m.f. ",f(e,1)," V is connected to a ",f(r,1)," {Ohm} resistor. The terminal p.d. is ",f(v,2)," V. Find the current and the internal resistance."));
  sett(s,"Ans1",cat("I = V/R = ",f(v,2)," {div} ",f(r,1)," = ",sig(i,3)," A;  r = lost volts {div} I = ",f((e-v),2)," {div} ",sig(i,3)," = ",sig((((e-v))/i),3)," {Ohm}"));
  k = clng(pick(2,3,4,5));
  sett(s,"Q2",cat("The force between two point charges X and Y is F. Charge X is multiplied by ",k,". What is the force on each charge?"));
  sett(s,"Ans2",cat("F {prop} Q{sub1}Q{sub2}, so ",k,"F on X AND ",k,"F on Y (Newton's third law: equal and opposite)"));
  r2 = rs(0.1,2,0.05);
  sett(s,"Q3",cat("Find the minimum speed at the top of a vertical loop of radius ",f(r2,2)," m."));
  sett(s,"Ans3",cat("mg = mv{^2}/r, so v = {sqrt}(gr) = {sqrt}(9.81 {x} ",f(r2,2),") = ",sig(sqr((g*r2)),3)," m s{^-1}"));
  ms = pick(0.511,106,135,140,494,938);
  sett(s,"Q4",cat("Convert a mass of ",n(ms)," MeV/c{^2} into kg."));
  sett(s,"Ans4",cat("m = ",n(ms)," {x} 10{^6} {x} 1.60 {x} 10{^-19} {div} (3.00 {x} 10{^8}){^2} = ",sci((((ms*1000000)*1.6E-19)/9E+16),3)," kg"));
  i0 = rs(0.5,10,0.5);
  k2 = clng(pick(1,2,3));
  if ((k2==1)) {
    lab = "RC";
  } else {
    lab = cat(k2,"RC");
  }
  sett(s,"Q5",cat("A capacitor discharges through a resistor with an initial current of ",f(i0,1)," mA. Find the current after a time of ",lab,"."));
  sett(s,"Ans5",cat("I = I{sub0}e^({neg}t/RC) = ",f(i0,1)," {x} e^({neg}",k2,") = ",sig((i0*exp((-k2))),3)," mA"));
  bh = rs(10,40,0.5);
  bv = rs(10,60,0.5);
  sett(s,"Q6",cat("The Earth's field has components B(H) = ",f(bh,1)," {mu}T and B(V) = ",f(bv,1)," {mu}T. Find its angle to the horizontal."));
  sett(s,"Ans6",cat("tan {th} = ",f(bv,1)," {div} ",f(bh,1),", so {th} = ",sig(((atn((bv/bh))*180)/3.14159265358979),3),"{deg}"));
}

function genexit(s) {
  let v0 = 0, dv = 0, d = 0, r = 0;
  v0 = rs(2,12,0.1);
  sett(s,"Q1",cat("An alternating p.d. has a peak value of ",f(v0,1)," V. What is its rms value?"));
  sett(s,"Ans1",cat(f(v0,1)," {div} {sqrt}2 = ",sig((v0/sqr(2)),3)," V"));
  dv = clng((5*ri(1,4)));
  d = rs(0.4,2,0.1);
  sett(s,"Q2",cat("Two equipotentials ",dv," V apart are separated by ",f(d,1)," cm. Find the field strength between them."));
  sett(s,"Ans2",cat("E = {D}V/{D}d = ",dv," {div} ",f((d/100),3)," = ",sig((dv/((d/100))),3)," V m{^-1}"));
  r = rs(0.1,2,0.05);
  sett(s,"Q3",cat("A toy car just completes a loop of radius ",f(r,2)," m. Find its speed at the bottom."));
  sett(s,"Ans3",cat("v{^2} = 5gr = ",sig(((5*g)*r),3),", so v = ",sig(sqr(((5*g)*r)),3)," m s{^-1}"));
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  const q1 = pick(["What provides the centripetal force on a car at the top of a vertical loop?", "Its weight plus the reaction of the track (both downwards)"], ["What provides the centripetal force on a satellite in a circular orbit?", "The gravitational force of the planet on it"], ["What provides the centripetal force on a car going round a flat bend?", "Friction between the tyres and the road"]);
  const h = RSj(0.5, 1.5, 0.05), I = RIj(100, 500), R = RSj(0.05, 0.3, 0.005), E = pick(1, 2, 5, 10, 200);
  const q3 = pick(["State the principle of conservation of momentum.", "Total momentum is constant if no external force acts"], ["What is conserved in an elastic collision that is not conserved in an inelastic one?", "Kinetic energy (momentum is conserved in both)"]);
  return DN([q1, ["A ball leaves a " + f(h, 2) + " m high table horizontally. How long does it take to land?", "t = {sqrt}(2 {x} " + f(h, 2) + " {div} 9.81) = " + sig(Math.sqrt(2 * h / g), 2) + " s"], q3,
    [I + " A flows through a " + f(R, 3) + " {Ohm} cable. Find the power wasted.", "P = I{^2}R = " + I + "{^2} {x} " + f(R, 3) + " = " + sig(I * I * R / 1000, 2) + " kW"],
    ["Convert " + E + " MeV into joules.", E + " {x} 10{^6} {x} 1.60 {x} 10{^-19} = " + sci(E * 1.6e-13, 3) + " J"]]);
}

const M={LOOP:genloop,CABLE:gencable,EFIELD:genefield,COINS:gencoins,COLL:gencoll,DIODE:gendiode,MUON:genmuon,HALL:genhall,MIX:genmix,EXIT:genexit,DONOW:gendonow};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['19p2']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  p = clng(instr(1,t,"{"));
  D1: while ((p>0)) {
    q = clng(instr(p,t,"}"));
    if ((q==0)) {
      break D1;
    }
    tok = mid(t,(p+1),((q-p)-1));
    rep = tok2(tok);
    t = cat(left(t,(p-1)),rep,mid(t,(q+1)));
    p = clng(instr((p+len(rep)),t,"{"));
  }
  __r = replace(t,"|",vbcr);
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  _sc0 = tok;
  if (false) {
  } else if ((_sc0=="x")) {
    __r = chrw(215);
  } else if ((_sc0=="div")) {
    __r = chrw(247);
  } else if ((_sc0=="deg")) {
    __r = chrw(176);
  } else if ((_sc0=="th")) {
    __r = chrw(952);
  } else if ((_sc0=="w")) {
    __r = chrw(969);
  } else if ((_sc0=="rho")) {
    __r = chrw(961);
  } else if ((_sc0=="mu")) {
    __r = chrw(956);
  } else if ((_sc0=="Ohm")) {
    __r = chrw(937);
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="D")) {
    __r = chrw(916);
  } else if ((_sc0=="sub0")) {
    __r = chrw(8320);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="23")) {
    __r = chrw(8532);
  } else if ((_sc0=="13")) {
    __r = chrw(8531);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="mdash")) {
    __r = chrw(8212);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="lam")) {
    __r = chrw(955);
  } else if ((_sc0=="eps")) {
    __r = chrw(949);
  } else if ((_sc0=="eta")) {
    __r = chrw(951);
  } else if ((_sc0=="phi")) {
    __r = chrw(966);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="frac14")) {
    __r = chrw(188);
  } else if ((_sc0=="sig")) {
    __r = chrw(963);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="lang")) {
    __r = chrw(10216);
  } else if ((_sc0=="rang")) {
    __r = chrw(10217);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else {
    __r = cat("{",tok,"}");
  }
  return __r;
}

function sup(e) {
  let i = 0, c = "", r = "", _ef1 = undefined, _sc0 = undefined, __r = "";
  F1: for (i = 1, _eF1 = len(e); i<=_eF1; i += 1) {
    c = mid(e,i,1);
    _sc0 = c;
    if (false) {
    } else if ((_sc0=="-")) {
      r = cat(r,chrw(8315));
    } else if ((_sc0=="+")) {
      r = cat(r,chrw(8314));
    } else if ((_sc0=="0")) {
      r = cat(r,chrw(8304));
    } else if ((_sc0=="1")) {
      r = cat(r,chrw(185));
    } else if ((_sc0=="2")) {
      r = cat(r,chrw(178));
    } else if ((_sc0=="3")) {
      r = cat(r,chrw(179));
    } else {
      r = cat(r,({'4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','t':'ᵗ','x':'ˣ','i':'ⁱ','k':'ᵏ','r':'ʳ','m':'ᵐ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','p':'ᵖ','s':'ˢ','y':'ʸ','(':'⁽',')':'⁾','=':'⁼'})[c]??c);
    }
  }
  __r = r;
  return __r;
}

function rd(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function f(x, dp) {
  dp = clng(dp);
  let v = 0, s = "", __r = "";
  v = rd(x,dp);
  if ((dp>0)) {
    s = format(abs(v),cat("0.",string(dp,"0")));
  } else {
    s = format(abs(v),"0");
  }
  if ((v<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function n(x) {
  let s = "", __r = "";
  s = format(abs(x),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function expo(x) {
  let __r = 0;
  __r = clng(int(((log(abs(x))/log(10))+0.000000001)));
  return __r;
}

function sci(x, sf) {
  sf = clng(sf);
  let e = 0, m = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  e = clng(expo(x));
  m = (x/Math.pow(10,e));
  if ((abs(rd(m,(sf-1)))>=10)) {
    m = (m/10);
    e = clng((e+1));
  }
  __r = cat(f(m,(sf-1))," ",chrw(215)," 10",sup(cstr(e)));
  return __r;
}

function sig(x, sf) {
  sf = clng(sf);
  let e = 0, dp = 0, k = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  if (((abs(x)<0.01)||(abs(x)>=10000))) {
    __r = sci(x,sf);
    return __r;
  }
  e = clng(expo(x));
  dp = clng(((sf-1)-e));
  if ((dp<=0)) {
    k = Math.pow(10,(((e-sf)+1)));
    __r = f(((sgn(x)*int(((abs(x)/k)+0.5)))*k),0);
  } else {
    __r = f(x,dp);
  }
  return __r;
}

function ri(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng((int(((((b-a)+1))*rnd()))+a));
  return __r;
}

function rs(a, b, st) {
  let __r = 0;
  __r = rd((a+(st*int((((int(((((b-a))/st)+0.5))+1))*rnd())))),6);
  return __r;
}

function deg2rad(d) {
  let __r = 0;
  __r = ((d*3.14159265358979)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

function gensteam(s) {
  let mi = 0, mf = 0, t0 = 0, tt = 0, p = 0, mw = 0, q1 = 0, q2 = 0, pw = 0, verdict = "";
  mf = rs(12,22,0.1);
  mi = rd((mf+rs(5,30,0.1)),1);
  t0 = clng(ri(10,25));
  tt = clng(ri(30,120));
  p = pick(1200,1800,2000,2400,2800);
  mw = (((mi-mf))/1000);
  q1 = ((mw*4190)*((100-t0)));
  q2 = (mw*2260000);
  pw = (((q1+q2))/tt);
  if ((pw<p)) {
    verdict = cat("< ",n(p)," W, so energy is NOT transferred to the water faster");
  } else {
    verdict = cat("> ",n(p)," W, so energy IS transferred to the water faster");
  }
  sett(s,"QText",cat("A wet handkerchief (",f(mi,1)," g) at ",t0," {deg}C is dried in ",tt," s by a ",n(p)," W iron. Its dry mass is ",f(mf,1)," g. (c(water) = 4190 J kg{^-1} K{^-1}, L(vaporisation) = 2.26 {x} 10{^6} J kg{^-1})|","(a) Find the energy needed to heat the water to 100 {deg}C.   (b) Find the energy needed to boil it away.   (c) Is energy transferred to the water faster than the iron's power?"));
  setsteps(s,array(cat("Mass of water = ",f(mi,1)," {neg} ",f(mf,1)," = ",f((mw*1000),1)," g = ",f(mw,4)," kg"),cat("(a) mc{D}{th} = ",f(mw,4)," {x} 4190 {x} (100 {neg} ",t0,") = ",sig(q1,3)," J"),cat("(b) mL = ",f(mw,4)," {x} 2.26 {x} 10{^6} = ",sig(q2,3)," J"),cat("Rate = (",sig(q1,3)," + ",sig(q2,3),") {div} ",tt," = ",sig(pw,3)," W"),cat("(c) ",sig(pw,3)," W ",verdict)));
}

function genselen(s) {
  let nr = 0, ai = 0, c = 0, verdict = "";
  nr = rs(1.3,2.42,0.01);
  ai = clng(ri(20,80));
  c = ((asin((1/nr))*180)/3.14159265358979);
  if ((ai>c)) {
    verdict = "> C, so it is TOTALLY INTERNALLY REFLECTED (as in an optical fibre)";
  } else {
    verdict = "< C, so it refracts out of the crystal (with some partial reflection)";
  }
  sett(s,"QText",cat("A crystal has a refractive index of ",f(nr,2),".|","(a) Find the speed of light in the crystal.   (b) Find the critical angle.   (c) Light inside the crystal meets its side at ",ai,"{deg} to the normal. What happens?"));
  setsteps(s,array(cat("(a) n = c/v: v = 3.00 {x} 10{^8} {div} ",f(nr,2)," = ",sci((300000000/nr),3)," m s{^-1}"),cat("(b) sin C = 1/n = 1 {div} ",f(nr,2)," = ",f((1/nr),3),", so C = ",sig(c,3),"{deg}"),cat("(c) ",ai,"{deg} ",verdict)));
}

function genwave(s) {
  let fk = 0, vs = 0, lam = 0;
  fk = rs(20,60,0.5);
  vs = clng(pick(330,340,343));
  lam = (vs/((fk*1000)));
  sett(s,"QText",cat("An ultrasonic mouse repeller emits sound of frequency ",f(fk,1)," kHz. The speed of sound is ",vs," m s{^-1}.|","(a) Find the wavelength.   (b) A standing wave forms between the repeller and a wall. How far apart are the nodes?   (c) Could a mouse sit at a node to avoid the sound?"));
  setsteps(s,array(cat("(a) {lam} = v/f = ",vs," {div} ",f(fk,1)," {x} 10{^3} = ",sig(lam,3)," m = ",sig((lam*1000),3)," mm"),"The wave and its reflection superpose: in antiphase there is destructive interference (nodes)",cat("(b) Adjacent nodes are {lam}/2 apart = ",sig((lam*500),3)," mm"),cat("(c) ",sig((lam*500),2)," mm is far too small a space for a mouse, so NO")));
}

function genplanet(s) {
  let cyc = 0, days = 0, fr = 0, t = 0, w = 0, ms = 0, r3 = 0;
  cyc = clng(ri(3,8));
  days = clng(ri(10,400));
  fr = rs(0.1,2,0.01);
  t = ((days/cyc)*86400);
  w = ((2*3.14159265358979)/t);
  ms = (fr*1.99E+30);
  r3 = ((0.0000000000667*ms)/Math.pow(w,2));
  sett(s,"QText",cat("The Doppler graph of a star's velocity shows ",cyc," complete cycles in ",days," days, caused by an orbiting planet. The star's mass is ",f(fr,2)," times the Sun's (1.99 {x} 10{^30} kg).|","(a) Find the planet's angular velocity.   (b) Find the radius of its orbit."));
  setsteps(s,array(cat("T = ",days," {div} ",cyc," = ",sig((days/cyc),3)," days = ",sci(t,3)," s"),cat("(a) {w} = 2{pi}/T = 2{pi} {div} ",sci(t,3)," = ",sci(w,2)," rad s{^-1}"),"(b) Gravity provides the centripetal force: GMm/r{^2} = mr{w}{^2}, so r{^3} = GM/{w}{^2}",cat("M = ",f(fr,2)," {x} 1.99 {x} 10{^30} = ",sci(ms,3)," kg"),cat("r{^3} = 6.67 {x} 10{^-11} {x} ",sci(ms,3)," {div} (",sci(w,2),"){^2} = ",sci(r3,3),", so r = ",sci(Math.pow(r3,((1/3))),2)," m")));
}

function genfouc(s) {
  let nn = 0, tt = 0, d = 0, t = 0, l = 0;
  nn = clng(ri(5,20));
  d = rs(20,60,1);
  tt = rd((nn*rs(2,8,0.01)),1);
  t = (tt/nn);
  l = (((g*t)*t)/((4*Math.pow(3.14159265358979,2))));
  sett(s,"QText",cat("A pendulum with a sphere of diameter ",f(d,1)," cm makes ",nn," complete oscillations in ",f(tt,1)," s.|","(a) Find the period.   (b) Find the length from the support to the centre of the sphere.   (c) Find the length of the wire."));
  setsteps(s,array(cat("(a) T = ",f(tt,1)," {div} ",nn," = ",sig(t,3)," s"),cat("(b) T = 2{pi}{sqrt}(l/g), so l = gT{^2}/4{pi}{^2} = 9.81 {x} ",sq(sig(t,3)),"{^2} {div} 4{pi}{^2} = ",sig(l,3)," m"),cat("This is to the centre of the sphere: subtract the radius, ",f((d/2),1)," cm = ",f((d/200),3)," m"),cat("(c) Wire length = ",sig(l,3)," {neg} ",f((d/200),3)," = ",sig((l-(d/200)),3)," m")));
}

function genwire(s) {
  let ms = 0, sb = 0, l = 0, e = 0, wt = 0, a = 0, r = 0, dmin = 0, dch = 0, st = 0, sn = 0;
  D1: do {
    ms = rs(10,60,0.5);
    sb = rs(2,6,0.1);
    l = rs(5,15,0.1);
    e = clng(pick(190,200,210));
    wt = (ms*g);
  } while (!((((2*sqr(((wt/((sb*100000000)))/3.14159265358979)))*1000)<1.95)));
  a = (wt/((sb*100000000)));
  r = sqr((a/3.14159265358979));
  dmin = ((2*r)*1000);
  if ((dmin<0.71)) {
    dch = 0.71;
  } else if ((dmin<0.91)) {
    dch = 0.91;
  } else if ((dmin<1.22)) {
    dch = 1.22;
  } else if ((dmin<1.63)) {
    dch = 1.63;
  } else {
    dch = 2.03;
  }
  st = (wt/((3.14159265358979*Math.pow((((dch/2)*0.001)),2))));
  sn = (st/((e*1000000000)));
  sett(s,"QText",cat("A ",f(ms,1)," kg pendulum sphere hangs from a steel wire. Wires of diameter 0.71, 0.91, 1.22, 1.63 and 2.03 mm are available. Breaking stress = ",f(sb,2)," {x} 10{^8} Pa; Young modulus = ",e," GPa.|","(a) Which is the thinnest wire that is safe?   (b) Find its extension if its unstretched length is ",f(l,1)," m."));
  setsteps(s,array(cat("Weight = mg = ",f(ms,1)," {x} 9.81 = ",sig(wt,3)," N"),cat("(a) Minimum area = F {div} breaking stress = ",sig(wt,3)," {div} ",f(sb,2)," {x} 10{^8} = ",sci(a,3)," m{^2}"),cat("A = {pi}r{^2}, so r = ",sci(r,3)," m: minimum diameter = ",f(dmin,2)," mm"),cat("Choose the next size up: ",f(dch,2)," mm"),cat("(b) Stress = ",sig(wt,3)," {div} {pi}(",f((dch/2),3)," {x} 10{^-3}){^2} = ",sci(st,3)," Pa;  strain = stress/E = ",sci(sn,3)),cat("Extension = strain {x} length = ",sci(sn,3)," {x} ",f(l,1)," = ",sig(((sn*l)*100),2)," cm")));
}

function geneyep(s) {
  let uo = 0, fl = 0, iv = 0, vi = 0;
  fl = rs(10,50,0.1);
  uo = rd((fl*rs(0.8,0.97,0.01)),1);
  iv = ((1/fl)-(1/uo));
  vi = (1/iv);
  sett(s,"QText",cat("An eyepiece lens of focal length ",f(fl,1)," mm is used with an object ",f(uo,1)," mm in front of it.|","(a) Find the image distance.   (b) Is the image real or virtual?   (c) Find the magnification."));
  setsteps(s,array(cat("(a) 1/v = 1/f {neg} 1/u = 1/",f(fl,1)," {neg} 1/",f(uo,1)," = ",sci(iv,3)," mm{^-1}"),cat("v = {neg}",sig((-vi),3)," mm"),"(b) v is negative: a VIRTUAL image, on the same side as the object (u < f)",cat("(c) Magnification = v/u (size) = ",sig((-vi),3)," {div} ",f(uo,1)," = ",sig(((-vi)/uo),3))));
}

function gengrat(s) {
  let lam = 0, nn = 0, dmin = 0, dch = 0, sn = 0, e = 0;
  lam = clng(ri(400,700));
  nn = clng(ri(1,3));
  dmin = ((nn*lam)*0.000000001);
  if ((dmin<0.000001)) {
    dch = 1;
  } else if ((dmin<0.0000017)) {
    dch = 1.7;
  } else if ((dmin<0.000002)) {
    dch = 2;
  } else {
    dch = 3.3;
  }
  sn = (dmin/((dch*0.000001)));
  e = ((6.63E-34*300000000)/((lam*0.000000001)));
  sett(s,"QText",cat("Light of wavelength ",lam," nm is viewed with a diffraction grating. Gratings of spacing 1.0, 1.7, 2.0 and 3.3 {mu}m are available.|","(a) Find the smallest spacing that would show the order ",nn," maximum.   (b) Using the best grating (the smallest that works), find the angle of that maximum.   (c) Find the photon energy in eV."));
  setsteps(s,array("n{lam} = d sin {th}, and sin {th} can be at most 1 ({th} = 90{deg})",cat("(a) d must be at least n{lam} = ",nn," {x} ",lam," {x} 10{^-9} = ",sci(dmin,3)," m"),cat("(b) Use d = ",f(dch,1)," {mu}m: sin {th} = n{lam}/d = ",sci(dmin,3)," {div} ",f(dch,1)," {x} 10{^-6} = ",f(sn,3),", {th} = ",sig(((asin(sn)*180)/3.14159265358979),3),"{deg}"),cat("(c) E = hc/{lam} = 6.63 {x} 10{^-34} {x} 3.00 {x} 10{^8} {div} ",lam," {x} 10{^-9} = ",sci(e,3)," J"),cat("E = ",sci(e,3)," {div} 1.60 {x} 10{^-19} = ",sig((e/1.6E-19),3)," eV")));
}

function genthor(s) {
  let mm = 0, tc = 0, nn = 0, lam = 0, a = 0, ny = 0, tk = 0, vg = 0, crms = 0;
  mm = rs(1,9,0.01);
  tc = clng(ri(10,35));
  nn = (((mm*0.00001)/230)*6.02E+23);
  lam = (log(2)/((75400*31500000)));
  a = (lam*nn);
  ny = (a*31500000);
  tk = clng((tc+273));
  vg = (((ny*1.38E-23)*tk)/100000);
  crms = sqr((((3*1.38E-23)*tk)/((4*1.66E-27))));
  sett(s,"QText",cat("A gas mantle contains ",f(mm,2)," {x} 10{^-5} g of thorium-230 (230 g contains 6.02 {x} 10{^23} atoms; half-life 75 400 years; 1 year = 3.15 {x} 10{^7} s). Each decay releases one alpha particle, which becomes a helium atom.|","(a) Find the activity.   (b) Find the volume of helium made in one year at ",tc," {deg}C and 1.00 {x} 10{^5} Pa.   (c) Find the r.m.s. speed of the helium atoms."));
  setsteps(s,array(cat("N = ",f(mm,2)," {x} 10{^-5} {div} 230 {x} 6.02 {x} 10{^23} = ",sci(nn,3)," nuclei"),cat("{lam} = ln 2 {div} (75 400 {x} 3.15 {x} 10{^7}) = ",sci(lam,3)," s{^-1}"),cat("(a) A = {lam}N = ",sci(a,3)," Bq"),cat("Decays in one year = ",sci(a,3)," {x} 3.15 {x} 10{^7} = ",sci(ny,3)," helium atoms"),cat("(b) pV = NkT: V = ",sci(ny,3)," {x} 1.38 {x} 10{^-23} {x} ",tk," {div} 1.00 {x} 10{^5} = ",sci(vg,2)," m{^3}"),cat("(c) {half}m{lang}c{^2}{rang} = 3/2 kT, m = 4 {x} 1.66 {x} 10{^-27} kg: c(rms) = ",sig(crms,3)," m s{^-1}")));
}

function genmix(s) {
  let a = 0, b = 0, nr = 0, fk = 0, t = 0, lam = 0, e = 0, tc = 0, tk = 0;
  a = clng(pick(2,3,4));
  b = clng(pick(2,3));
  sett(s,"Q1",cat("Star B has 1/",a," the diameter and ",b," times the surface temperature of star A. How many times more luminous is B?"));
  sett(s,"Ans1",cat("L {prop} D{^2}T{^4}: (1/",a,"){^2} {x} ",b,"{^4} = ",(Math.pow(b,4))," {div} ",((a*a))," = ",sig((Math.pow(b,4)/((a*a))),3)," times"));
  nr = rs(1.3,2.42,0.01);
  sett(s,"Q2",cat("Find the critical angle for a material of refractive index ",f(nr,2),"."));
  sett(s,"Ans2",cat("sin C = 1/",f(nr,2),", so C = ",sig(((asin((1/nr))*180)/3.14159265358979),3),"{deg}"));
  fk = rs(20,60,0.5);
  sett(s,"Q3",cat("Sound of frequency ",f(fk,1)," kHz (v = 340 m s{^-1}) forms a standing wave. Find the node spacing."));
  sett(s,"Ans3",cat("{lam} = 340 {div} ",f((fk*1000),0)," = ",sig(((340/((fk*1000)))*1000),3)," mm; nodes are {lam}/2 = ",sig(((170/((fk*1000)))*1000),3)," mm apart"));
  t = rs(1,8,0.01);
  sett(s,"Q4",cat("A simple pendulum has a period of ",f(t,2)," s. Find its length."));
  sett(s,"Ans4",cat("l = gT{^2}/4{pi}{^2} = 9.81 {x} ",f(t,2),"{^2} {div} 4{pi}{^2} = ",sig((((g*t)*t)/((4*Math.pow(3.14159265358979,2)))),3)," m"));
  lam = clng(ri(400,700));
  e = ((6.63E-34*300000000)/((lam*0.000000001)));
  sett(s,"Q5",cat("Find the energy in eV of a photon of wavelength ",lam," nm."));
  sett(s,"Ans5",cat("E = hc/{lam} = ",sci(e,3)," J = ",sig((e/1.6E-19),3)," eV"));
  tc = clng(ri((-50),300));
  tk = clng((tc+273));
  sett(s,"Q6",cat("Find the r.m.s. speed of helium atoms (m = 4u) at ",n(tc)," {deg}C."));
  sett(s,"Ans6",cat("{lang}c{^2}{rang} = 3kT/m = 3 {x} 1.38 {x} 10{^-23} {x} ",tk," {div} 6.64 {x} 10{^-27}, so c(rms) = ",sig(sqr((((3*1.38E-23)*tk)/6.64E-27)),3)," m s{^-1}"));
}

function genexit(s) {
  let nr = 0, fk = 0, dd = 0;
  nr = rs(1.3,2.42,0.01);
  sett(s,"Q1",cat("Find the speed of light in a material of refractive index ",f(nr,2),"."));
  sett(s,"Ans1",cat("v = c/n = 3.00 {x} 10{^8} {div} ",f(nr,2)," = ",sci((300000000/nr),3)," m s{^-1}"));
  fk = rs(20,60,0.5);
  sett(s,"Q2",cat("Find the wavelength of ",f(fk,1)," kHz ultrasound in air (v = 340 m s{^-1})."));
  sett(s,"Ans2",cat("{lam} = v/f = 340 {div} ",f((fk*1000),0)," = ",sig((340/((fk*1000))),3)," m"));
  dd = rs(1,400,0.1);
  sett(s,"Q3",cat("A planet's orbital period is ",f(dd,1)," days. Find its angular velocity."));
  sett(s,"Ans3",cat("{w} = 2{pi}/T = 2{pi} {div} (",f(dd,1)," {x} 86 400) = ",sci(((2*3.14159265358979)/((dd*86400))),2)," rad s{^-1}"));
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  const q1 = pick(["Write the equation for the period of a simple pendulum.", "T = 2{pi}{sqrt}(l/g)"], ["Write the equation for the period of a mass on a spring.", "T = 2{pi}{sqrt}(m/k)"]);
  const F = RIj(100, 400), A = RSj(5, 12, 0.1) * 1e-7, dy = RSj(2, 30, 0.1), v = pick(330, 340, 1500), fq = RIj(2, 20) * 100;
  const q4 = pick(["What is specific latent heat?", "Energy to change the state of 1 kg without a change in temperature"], ["What is specific heat capacity?", "Energy to raise the temperature of 1 kg by 1 K (1 {deg}C)"]);
  return DN([q1, ["A " + F + " N force acts on a wire of area " + sci(A, 2) + " m{^2}. Find the stress.", "{sig} = F/A = " + sci(F / A, 2) + " Pa"],
    ["Convert a period of " + f(dy, 1) + " days into seconds.", f(dy, 1) + " {x} 24 {x} 3600 = " + sci(dy * 86400, 3) + " s"], q4,
    ["A " + v + " m s{^-1} " + (v > 1000 ? "sound wave in water" : "sound wave") + " has a frequency of " + fq + " Hz. Find its wavelength.", "{lam} = v/f = " + sig(v / fq, 2) + " m"]]);
}
function genh12(s) {
  const ch = pick([226, 88, 206, 82, "Ra-226"], [238, 92, 206, 82, "U-238"], [232, 90, 208, 82, "Th-232"], [235, 92, 207, 82, "U-235"], [222, 86, 206, 82, "Rn-222"]);
  const a = (ch[0] - ch[2]) / 4, b = 2 * a - (ch[1] - ch[3]);
  const cands = [[a, b], [a - 1, b + 2], [a + 1, b - 1], [b, a], [a, b + 2], [a - 1, b]].filter(x => x[0] > 0 && x[1] >= 0);
  const seen = {}, list = []; for (const x of cands) { const t = x[0] + "{alpha}, " + x[1] + "{beta}"; if (!seen[t] && list.length < 4) { seen[t] = 1; list.push(x); } }
  list.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  const opts = list.map(x => x[0] + "α, " + x[1] + "β"), ci = list.findIndex(x => x[0] === a && x[1] === b);
  const q1 = HQ(ch[4] + " (Z = " + ch[1] + ") decays to Pb-" + ch[2] + " (Z = " + ch[3] + "). How many α and β{^-} decays?", opts, ci, (ch[0] - ch[2]) + " {div} 4 = " + a + "α (Z falls " + 2 * a + "); Z only falls " + (ch[1] - ch[3]) + ", so " + b + "β{^-}");
  const q2 = HQ("For SHM, the graph of velocity against displacement is", ["a straight line", "a U-shaped curve", "a semicircle", "an ellipse (closed loop)"], 3, "v{^2} = {w}{^2}(A{^2} {neg} x{^2})");
  return [q1, q2];
}

const M={STEAM:gensteam,SELEN:genselen,WAVE:genwave,PLANET:genplanet,FOUC:genfouc,WIRE:genwire,EYEP:geneyep,GRAT:gengrat,THOR:genthor,MIX:genmix,EXIT:genexit,DONOW:gendonow,H12:genh12};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['19p3']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  p = clng(instr(1,t,"{"));
  D1: while ((p>0)) {
    q = clng(instr(p,t,"}"));
    if ((q==0)) {
      break D1;
    }
    tok = mid(t,(p+1),((q-p)-1));
    rep = tok2(tok);
    t = cat(left(t,(p-1)),rep,mid(t,(q+1)));
    p = clng(instr((p+len(rep)),t,"{"));
  }
  __r = replace(t,"|",vbcr);
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  _sc0 = tok;
  if (false) {
  } else if ((_sc0=="x")) {
    __r = chrw(215);
  } else if ((_sc0=="div")) {
    __r = chrw(247);
  } else if ((_sc0=="deg")) {
    __r = chrw(176);
  } else if ((_sc0=="th")) {
    __r = chrw(952);
  } else if ((_sc0=="w")) {
    __r = chrw(969);
  } else if ((_sc0=="rho")) {
    __r = chrw(961);
  } else if ((_sc0=="mu")) {
    __r = chrw(956);
  } else if ((_sc0=="Ohm")) {
    __r = chrw(937);
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="D")) {
    __r = chrw(916);
  } else if ((_sc0=="sub0")) {
    __r = chrw(8320);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="23")) {
    __r = chrw(8532);
  } else if ((_sc0=="13")) {
    __r = chrw(8531);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="mdash")) {
    __r = chrw(8212);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="lam")) {
    __r = chrw(955);
  } else if ((_sc0=="eps")) {
    __r = chrw(949);
  } else if ((_sc0=="eta")) {
    __r = chrw(951);
  } else if ((_sc0=="phi")) {
    __r = chrw(966);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="frac14")) {
    __r = chrw(188);
  } else if ((_sc0=="sig")) {
    __r = chrw(963);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="lang")) {
    __r = chrw(10216);
  } else if ((_sc0=="rang")) {
    __r = chrw(10217);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else {
    __r = cat("{",tok,"}");
  }
  return __r;
}

function sup(e) {
  let i = 0, c = "", r = "", _ef1 = undefined, _sc0 = undefined, __r = "";
  F1: for (i = 1, _eF1 = len(e); i<=_eF1; i += 1) {
    c = mid(e,i,1);
    _sc0 = c;
    if (false) {
    } else if ((_sc0=="-")) {
      r = cat(r,chrw(8315));
    } else if ((_sc0=="+")) {
      r = cat(r,chrw(8314));
    } else if ((_sc0=="0")) {
      r = cat(r,chrw(8304));
    } else if ((_sc0=="1")) {
      r = cat(r,chrw(185));
    } else if ((_sc0=="2")) {
      r = cat(r,chrw(178));
    } else if ((_sc0=="3")) {
      r = cat(r,chrw(179));
    } else {
      r = cat(r,({'4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','t':'ᵗ','x':'ˣ','i':'ⁱ','k':'ᵏ','r':'ʳ','m':'ᵐ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','p':'ᵖ','s':'ˢ','y':'ʸ','(':'⁽',')':'⁾','=':'⁼'})[c]??c);
    }
  }
  __r = r;
  return __r;
}

function rd(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function f(x, dp) {
  dp = clng(dp);
  let v = 0, s = "", __r = "";
  v = rd(x,dp);
  if ((dp>0)) {
    s = format(abs(v),cat("0.",string(dp,"0")));
  } else {
    s = format(abs(v),"0");
  }
  if ((v<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function n(x) {
  let s = "", __r = "";
  s = format(abs(x),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function expo(x) {
  let __r = 0;
  __r = clng(int(((log(abs(x))/log(10))+0.000000001)));
  return __r;
}

function sci(x, sf) {
  sf = clng(sf);
  let e = 0, m = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  e = clng(expo(x));
  m = (x/Math.pow(10,e));
  if ((abs(rd(m,(sf-1)))>=10)) {
    m = (m/10);
    e = clng((e+1));
  }
  __r = cat(f(m,(sf-1))," ",chrw(215)," 10",sup(cstr(e)));
  return __r;
}

function sig(x, sf) {
  sf = clng(sf);
  let e = 0, dp = 0, k = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  if (((abs(x)<0.01)||(abs(x)>=10000))) {
    __r = sci(x,sf);
    return __r;
  }
  e = clng(expo(x));
  dp = clng(((sf-1)-e));
  if ((dp<=0)) {
    k = Math.pow(10,(((e-sf)+1)));
    __r = f(((sgn(x)*int(((abs(x)/k)+0.5)))*k),0);
  } else {
    __r = f(x,dp);
  }
  return __r;
}

function ri(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng((int(((((b-a)+1))*rnd()))+a));
  return __r;
}

function rs(a, b, st) {
  let __r = 0;
  __r = rd((a+(st*int((((int(((((b-a))/st)+0.5))+1))*rnd())))),6);
  return __r;
}

function deg2rad(d) {
  let __r = 0;
  __r = ((d*3.14159265358979)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

function genshc(s) {
  let p = 0, ms = 0, th1 = 0, th2 = 0, tt = 0, grad = 0, c = 0, tp = 0;
  D1: do {
    p = rs(20,60,0.5);
    ms = rs(0.5,1.5,0.001);
    tt = clng(pick(300,400,500,600));
    th1 = clng(ri(14,22));
    th2 = (rd((((th1+((p*tt)/((ms*rs(910,1100,5))))))*2),0)/2);
  } while (!((((p*tt)/((ms*((th2-th1)))))>905)));
  grad = (((th2-th1))/tt);
  c = (p/((ms*grad)));
  tp = (((ms*900)*10)/p);
  sett(s,"QText",cat("An aluminium block of mass ",f(ms,3)," kg is heated by a ",f(p,1)," W heater. Its temperature rises from ",n(th1)," {deg}C to ",n(th2)," {deg}C in ",tt," s.|","(a) Find the rate of temperature rise.   (b) Find the specific heat capacity.   (c) The accepted value is 900 J kg{^-1} K{^-1}. Predict the time for a 10 K rise and explain the difference."));
  setsteps(s,array(cat("(a) {D}{th}/{D}t = (",n(th2)," {neg} ",n(th1),") {div} ",tt," = ",sig(grad,3)," K s{^-1}"),cat("(b) P = mc({D}{th}/{D}t), so c = ",f(p,1)," {div} (",f(ms,3)," {x} ",sig(grad,3),") = ",sig(c,3)," J kg{^-1} K{^-1}"),cat("(c) Predicted time for 10 K = mc{x}10/P = ",f(ms,3)," {x} 900 {x} 10 {div} ",f(p,1)," = ",sig(tp,3)," s"),cat("Actual time = 10 {div} ",sig(grad,3)," = ",sig((10/grad),3)," s: longer, because energy was lost to the surroundings")));
}

function genturn(s) {
  let x1 = 0, x2 = 0, c = 0, wv = newarr(5,0), i = 0, r = 0, pr = 0, mean = 0, wmax = 0, wmin = 0, hr = 0, pw = 0, pa = 0, lst = "", _ef1 = undefined;
  x1 = rs(2,6,0.1);
  x2 = rd((x1+rs(8,20,0.1)),1);
  c = rs(0.1,2,0.01);
  mean = 0;
  wmax = (-1);
  wmin = 1000;
  lst = "";
  F1: for (i = 1, _eF1 = 5; i<=_eF1; i += 1) {
    wv[i] = rd((c*((1+rs((-0.06),0.06,0.005)))),3);
    mean = (mean+(wv[i]/5));
    if ((wv[i]>wmax)) {
      wmax = wv[i];
    }
    if ((wv[i]<wmin)) {
      wmin = wv[i];
    }
    if ((i>1)) {
      lst = cat(lst,", ");
    }
    lst = cat(lst,f(wv[i],3));
  }
  r = (x2-x1);
  pr = ((0.1/r)*100);
  hr = (((wmax-wmin))/2);
  pw = ((hr/mean)*100);
  pa = ((2*pw)+pr);
  sett(s,"QText",cat("A coin on a turntable: the centre of the turntable is at ",f(x1,1)," cm and the centre of the coin at ",f(x2,1)," cm on a mm scale. The angular velocities at which the coin slid were ",lst," rad s{^-1}.|","(a) Find the % uncertainty in r.   (b) Find the mean {w} and its % uncertainty.   (c) Find the centripetal acceleration and its % uncertainty."));
  setsteps(s,array(cat("r = ",f(x2,1)," {neg} ",f(x1,1)," = ",f(r,1)," cm; two readings, each {pm} 0.05 cm, so {pm} 0.1 cm"),cat("(a) % uncertainty in r = 0.1 {div} ",f(r,1)," {x} 100 = ",sig(pr,2),"%"),cat("(b) Mean {w} = ",f(mean,4)," rad s{^-1};  half range = (",f(wmax,3)," {neg} ",f(wmin,3),") {div} 2 = ",f(hr,4)),cat("% uncertainty in {w} = ",f(hr,4)," {div} ",f(mean,4)," {x} 100 = ",sig(pw,2),"%"),cat("(c) a = {w}{^2}r = ",f(mean,4),"{^2} {x} ",f((r/100),3)," = ",sig((((mean*mean)*r)/100),3)," m s{^-2}"),cat("% in a = 2 {x} ",sig(pw,2)," + ",sig(pr,2)," = ",sig(pa,2),"%  (double for the square, then add)")));
}

function genlens(s) {
  let ft = 0, xi = 0, yi = 0, claim = 0, f1 = 0, f2 = 0, fm = 0, verdict = "";
  ft = rs(8,40,0.5);
  xi = rd(((1/ft)*((1+rs((-0.03),0.03,0.01)))),3);
  yi = rd(((1/ft)*((1+rs((-0.03),0.03,0.01)))),3);
  claim = clng(pick(clng(ft),clng((ft*1.3)),clng((ft*0.75))));
  f1 = (1/yi);
  f2 = (1/xi);
  fm = (((f1+f2))/2);
  if (((abs((fm-claim))/claim)<=0.1)) {
    verdict = cat("is within 10% of ",claim," cm, so the data IS consistent");
  } else {
    verdict = cat("differs from ",claim," cm by more than 10%, so the data is NOT consistent");
  }
  sett(s,"QText",cat("A student plots 1/v against 1/u (both in cm{^-1}) for a converging lens. The line meets the 1/v axis at ",f(yi,3)," cm{^-1} and the 1/u axis at ",f(xi,3)," cm{^-1}. The student claims f {approx} ",claim," cm.|","(a) Explain why each intercept equals 1/f.   (b) Find f from each intercept.   (c) Is the claim consistent with the graph?"));
  setsteps(s,array("(a) 1/v = {neg}1/u + 1/f: like y = mx + c, so both intercepts equal 1/f",cat("(b) From the 1/v axis: f = 1 {div} ",f(yi,3)," = ",sig(f1,3)," cm"),cat("From the 1/u axis: f = 1 {div} ",f(xi,3)," = ",sig(f2,3)," cm;  mean = ",sig(fm,3)," cm"),cat("(c) ",sig(fm,3)," cm ",verdict)));
}

function genatten(s) {
  let i0 = 0, mu = 0, x = 0, tk = 0, ex = 0, ix = 0, lm = 0, verdict = "";
  i0 = rs(0.5,3,0.1);
  mu = rs(50,400,10);
  x = rs(0.5,3,0.1);
  tk = rs(2000,6000,100);
  ex = ((mu*x)*0.001);
  ix = (i0*exp((-ex)));
  lm = ((0.002898/tk)*1000000000);
  if ((abs((lm-950))<200)) {
    verdict = "is close to 950 nm, so YES, the lamp would affect the readings";
  } else {
    verdict = "is far from 950 nm, so the effect is small";
  }
  sett(s,"QText",cat("Infrared of intensity ",f(i0,1)," W m{^-2} passes through ",f(x,1)," mm of blood with attenuation coefficient {mu} = ",n(mu)," m{^-1}. A lamp nearby has a filament at ",n(tk)," K. (I = I{sub0}e^({neg}{mu}x))|","(a) Find the transmitted intensity.   (b) What fraction is transmitted?   (c) Would the lamp's light affect a 950 nm infrared sensor?"));
  setsteps(s,array(cat("(a) I = I{sub0}e^({neg}{mu}x) = ",f(i0,1)," {x} e^({neg}",n(mu)," {x} ",f(x,1)," {x} 10{^-3}) = ",f(i0,1)," {x} e^({neg}",f(ex,3),")"),cat("I = ",sig(ix,3)," W m{^-2}"),cat("(b) I/I{sub0} = e^({neg}",f(ex,3),") = ",sig(((ix/i0)*100),3),"%"),cat("(c) Wien: {lam}(max) = 2.898 {x} 10{^-3} {div} ",n(tk)," = ",sig(lm,3)," nm"),cat(sig(lm,3)," nm ",verdict)));
}

function genhst(s) {
  let vk = 0, ms = 0, gme = 0, r = 0, h = 0, de = 0, t = 0;
  vk = rs(7.2,7.8,0.01);
  ms = rs(500,20000,100);
  gme = (0.0000000000667*5.97E+24);
  r = (gme/Math.pow(((vk*1000)),2));
  h = (r-6370000);
  de = ((gme*ms)*(((1/6370000)-(1/r))));
  t = (((2*3.14159265358979)*r)/((vk*1000)));
  sett(s,"QText",cat("A satellite of mass ",n(ms)," kg is in a circular orbit at ",f(vk,2)," km s{^-1}. (Earth: M = 5.97 {x} 10{^24} kg, R = 6.37 {x} 10{^6} m)|","(a) Find its height above the surface.   (b) Find the increase in gravitational potential energy from the surface to the orbit.   (c) Find its orbital period."));
  setsteps(s,array("Gravity provides the centripetal force: GMm/r{^2} = mv{^2}/r, so r = GM/v{^2}",cat("r = 6.67 {x} 10{^-11} {x} 5.97 {x} 10{^24} {div} (",f(vk,2)," {x} 10{^3}){^2} = ",sci(r,3)," m"),cat("(a) h = ",sci(r,3)," {neg} 6.37 {x} 10{^6} = ",sci(h,2)," m"),cat("(b) {D}GPE = GMm(1/R {neg} 1/r) = 3.98 {x} 10{^14} {x} ",n(ms)," {x} (1/6.37 {x} 10{^6} {neg} 1/",sci(r,3),") = ",sci(de,2)," J"),cat("(c) T = 2{pi}r/v = ",sci(t,3)," s = ",sig((t/60),3)," minutes")));
}

function genshm(s) {
  let nn = 0, tt = 0, a = 0, ms = 0, t = 0, w = 0, vm = 0, k = 0;
  nn = clng(ri(5,20));
  a = rs(3,15,0.5);
  ms = rs(0.2,2,0.05);
  tt = rd((nn*rs(0.5,3,0.01)),1);
  t = (tt/nn);
  w = ((2*3.14159265358979)/t);
  vm = ((w*a)/100);
  k = (((0.5*ms)*vm)*vm);
  sett(s,"QText",cat("A ",f(ms,2)," kg trolley between two springs makes ",nn," oscillations in ",f(tt,1)," s with an amplitude of ",f(a,1)," cm.|","(a) Find the period and angular frequency.   (b) Find the maximum speed and maximum kinetic energy.   (c) Find the maximum KE if the amplitude is doubled."));
  setsteps(s,array(cat("(a) T = ",f(tt,1)," {div} ",nn," = ",sig(t,3)," s;  {w} = 2{pi}/T = ",sig(w,3)," rad s{^-1}"),cat("(b) v(max) = {w}A = ",sig(w,3)," {x} ",f((a/100),3)," = ",sig(vm,3)," m s{^-1}"),cat("KE(max) = {half}mv{^2} = {half} {x} ",f(ms,2)," {x} ",sq(sig(vm,3)),"{^2} = ",sig(k,3)," J"),cat("(c) Same {w}, double A: v(max) doubles, so KE(max) {x} 4 = ",sig((4*k),3)," J")));
}

function gencurl(s) {
  let ms = 0, ta = 0, sd = 0, td = 0, uu = 0, ek = 0, dec = 0;
  ms = rs(17,20,0.1);
  ta = rs(1,2.5,0.05);
  sd = rs(20,40,0.5);
  td = rs(12,25,0.5);
  uu = ((2*sd)/td);
  ek = (((0.5*ms)*uu)*uu);
  dec = (uu/td);
  sett(s,"QText",cat("A curling stone of mass ",f(ms,1)," kg is accelerated uniformly for ",f(ta,2)," s, then released. It decelerates uniformly to rest, travelling ",f(sd,1)," m in ",f(td,1)," s.|","(a) Find its speed on release.   (b) Find the average useful power of the curler.   (c) Find the friction force on the moving stone."));
  setsteps(s,array(cat("(a) s = (u + v)t/2 with v = 0: u = 2s/t = 2 {x} ",f(sd,1)," {div} ",f(td,1)," = ",sig(uu,3)," m s{^-1}"),cat("Kinetic energy given = {half}mu{^2} = {half} {x} ",f(ms,1)," {x} ",sq(sig(uu,3)),"{^2} = ",sig(ek,3)," J"),cat("(b) P = E/t = ",sig(ek,3)," {div} ",f(ta,2)," = ",sig((ek/ta),3)," W"),cat("(c) Deceleration = u/t = ",sig(uu,3)," {div} ",f(td,1)," = ",sig(dec,3)," m s{^-2};  F = ma = ",sig((ms*dec),3)," N")));
}

function genbeau(s) {
  let k = 0, pp = 0, b1 = 0, b2 = 0, v1 = 0, v2 = 0, l1 = 0, l2 = 0, b1l = 0, b2l = 0, lk = 0;
  k = rs(1,5,0.1);
  pp = rs(0.8,2.5,0.01);
  b1 = clng(ri(1,3));
  b2 = clng(ri(8,12));
  v1 = rd((k*Math.pow(b1,pp)),2);
  v2 = rd((k*Math.pow(b2,pp)),1);
  l1 = (log(v1)/log(10));
  l2 = (log(v2)/log(10));
  b1l = (log(b1)/log(10));
  b2l = (log(b2)/log(10));
  pp = (((l2-l1))/((b2l-b1l)));
  lk = (l1-(pp*b1l));
  sett(s,"QText",cat("Wind speed v is related to Beaufort number B by v = kB^p. When B = ",b1,", v = ",f(v1,2)," m s{^-1}; when B = ",b2,", v = ",f(v2,1)," m s{^-1}.|","(a) Why does a graph of log v against log B give a straight line?   (b) Find p.   (c) Find k."));
  setsteps(s,array("(a) log v = p log B + log k: compare with y = mx + c, gradient p, intercept log k",cat("log v: ",f(l1,3)," and ",f(l2,3),";  log B: ",f(b1l,3)," and ",f(b2l,3)),cat("(b) p = gradient = (",f(l2,3)," {neg} ",f(l1,3),") {div} (",f(b2l,3)," {neg} ",f(b1l,3),") = ",f(pp,2)),cat("(c) log k = ",f(l1,3)," {neg} ",f(pp,2)," {x} ",f(b1l,3)," = ",f(lk,3),", so k = 10^",f(lk,3)," = ",sig(Math.pow(10,lk),3)," m s{^-1}")));
}

function genbelt(s) {
  let vs = 0, ms = 0, a = 0, l = 0, sg = 0, ep = 0, vol = 0, ek = 0, ev = 0, eb = 0;
  vs = rs(10,30,1);
  ms = rs(50,100,1);
  a = rs(0.5,1.5,0.05);
  l = rs(1.5,3,0.1);
  sg = rs(10,40,1);
  ep = rs(0.05,0.15,0.005);
  vol = ((a*0.0001)*l);
  ek = (((0.5*ms)*vs)*vs);
  ev = (ek/vol);
  eb = (((0.5*sg)*1000000)*ep);
  sett(s,"QText",cat("A ",n(ms)," kg crash-test dummy at ",n(vs)," m s{^-1} is stopped by a seat belt of cross-sectional area ",f(a,2)," cm{^2} and length ",f(l,1)," m. The belt's stress{ndash}strain graph is a straight line up to ",n(sg)," MPa at a strain of ",n(ep),".|","(a) Find the energy per unit volume the belt would need to absorb.   (b) Find the energy per unit volume it actually stores at that strain.   (c) Does the belt absorb all the kinetic energy?"));
  setsteps(s,array(cat("Volume = ",f(a,2)," {x} 10{^-4} {x} ",f(l,1)," = ",sci(vol,3)," m{^3};  KE = {half}mv{^2} = ",sci(ek,3)," J"),cat("(a) Energy per unit volume = ",sci(ek,3)," {div} ",sci(vol,3)," = ",sci(ev,2)," J m{^-3}"),cat("(b) Area under the graph = {half} {x} stress {x} strain = {half} {x} ",n(sg)," {x} 10{^6} {x} ",n(ep)," = ",sci(eb,2)," J m{^-3}"),cat("(c) ",sci(eb,2)," is far less than ",sci(ev,2),", so NO: the belt does not absorb all the KE")));
}

function genmix(s) {
  let vg = 0, dg = 0, k = 0, c = 0, wv = newarr(3,0), i = 0, mn = 0, wmax = 0, wmin = 0, lst = "", pa = 0, pb = 0, tk = 0, z = 0, rdg = 0, _ef1 = undefined;
  vg = clng((ri(5,45)*1000));
  dg = rs(0.2,2.5,0.05);
  sett(s,"Q1",cat("A galaxy ",f(dg,2)," {x} 10{^22} km away recedes at ",n(vg)," km s{^-1}. Estimate the age of the universe."));
  sett(s,"Ans1",cat("t = 1/H = d/v = ",f(dg,2)," {x} 10{^22} {div} ",n(vg)," = ",sci(((dg*1E+22)/vg),2)," s"));
  k = clng(pick(2,3,4));
  sett(s,"Q2",cat("A clay sphere's diameter is multiplied by ",k,"; it is dropped from the same height. By what factor does its KE at impact increase?"));
  sett(s,"Ans2",cat("Same speed; mass {prop} diameter{^3}, so KE {x} ",k,"{^3} = {x} ",(Math.pow(k,3))));
  c = rs(0.1,2,0.01);
  mn = 0;
  wmax = (-1);
  wmin = 1000;
  lst = "";
  F1: for (i = 1, _eF1 = 3; i<=_eF1; i += 1) {
    wv[i] = rd((c*((1+rs((-0.05),0.05,0.005)))),3);
    mn = (mn+(wv[i]/3));
    if ((wv[i]>wmax)) {
      wmax = wv[i];
    }
    if ((wv[i]<wmin)) {
      wmin = wv[i];
    }
    if ((i>1)) {
      lst = cat(lst,", ");
    }
    lst = cat(lst,f(wv[i],3));
  }
  sett(s,"Q3",cat("Readings: ",lst,". Find the mean and its % uncertainty (half the range)."));
  sett(s,"Ans3",cat("Mean = ",f(mn,4),";  half range = ",f((((wmax-wmin))/2),4),";  % = ",sig((((((wmax-wmin))/2)/mn)*100),2),"%"));
  pa = rs(1,8,0.5);
  pb = rs(0.5,3,0.1);
  sett(s,"Q4",cat("a = {w}{^2}r. {w} has a ",f(pa,1),"% uncertainty and r a ",f(pb,1),"% uncertainty. Find the % uncertainty in a."));
  sett(s,"Ans4",cat("2 {x} ",f(pa,1)," + ",f(pb,1)," = ",f(((2*pa)+pb),1),"%"));
  tk = rs(2000,12000,100);
  sett(s,"Q5",cat("Find the peak wavelength emitted by a body at ",n(tk)," K."));
  sett(s,"Ans5",cat("{lam}(max) = 2.898 {x} 10{^-3} {div} ",n(tk)," = ",sig(((0.002898/tk)*1000000000),3)," nm"));
  z = pick(0.01,0.02,0.03,(-0.01),(-0.02));
  rdg = rs(5,25,0.01);
  sett(s,"Q6",cat("A micrometer reads ",f(z,2)," mm when closed. A diameter reading is ",f(rdg,2)," mm. Find the corrected diameter. What type of error is this?"));
  sett(s,"Ans6",cat(f(rdg,2),(z<0?" + ":" {neg} "),f(Math.abs(z),2)," = ",f((rdg-z),2)," mm: a zero error is a SYSTEMATIC error"));
}

function genexit(s) {
  let a = 0, b = 0, h = 0, k = 0;
  a = rs(2,6,0.1);
  b = rd((a+rs(5,25,0.1)),1);
  sett(s,"Q1",cat("A length is found from readings of ",f(a,1)," cm and ",f(b,1)," cm on a mm scale. Find its % uncertainty."));
  sett(s,"Ans1",cat("{pm} 2 {x} 0.05 = {pm} 0.1 cm;  0.1 {div} ",f((b-a),1)," {x} 100 = ",sig((10/((b-a))),2),"%"));
  h = rs(1.5,3,0.01);
  sett(s,"Q2",cat("The Hubble constant is ",f(h,2)," {x} 10{^-18} s{^-1}. Estimate the age of the universe."));
  sett(s,"Ans2",cat("t = 1/H = ",sci((1/((h*1E-18))),2)," s"));
  k = clng(pick(2,3,4));
  sett(s,"Q3",cat("The amplitude of an oscillator is multiplied by ",k," at the same frequency. What happens to its maximum KE?"));
  sett(s,"Ans3",cat("v(max) = {w}A {x} ",k,", so KE {x} ",k,"{^2} = {x} ",((k*k))));
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  const q1 = pick(["What is the difference between a systematic and a random error?", "Systematic: same shift every time (e.g. zero error). Random: scatter, reduced by repeating."], ["Give one way to reduce random errors and one way to spot a systematic error.", "Repeat and average; check the zero reading (or plot a graph and look for a non-zero intercept)."]);
  const L = RSj(5, 30, 0.5), dL = pick(0.1, 0.05, 0.2), [A, B, C] = pick(["v", "k", "B"], ["T", "a", "r"], ["P", "c", "d"]);
  const q4 = pick(["State the equation linking orbital speed v and radius r.", "GMm/r{^2} = mv{^2}/r, so v{^2} = GM/r"], ["State the equation linking orbital period T and radius r.", "T{^2} = 4{pi}{^2}r{^3}/GM"]);
  const t = RSj(8, 25, 0.5), d = RSj(15, 60, 0.5);
  return DN([q1, ["A length of " + f(L, 1) + " cm is measured to {pm} " + n(dL) + " cm. Find the % uncertainty.", n(dL) + " {div} " + f(L, 1) + " {x} 100 = " + sig(dL / L * 100, 2) + "%"],
    ["If " + A + " = " + B + C + "ᵖ, what graph gives a straight line?", "log " + A + " against log " + C + ": gradient p, intercept log " + B], q4,
    ["An object decelerates uniformly from u to rest in " + f(t, 1) + " s over " + f(d, 1) + " m. Find u.", "s = (u + v)t/2: u = 2 {x} " + f(d, 1) + " {div} " + f(t, 1) + " = " + sig(2 * d / t, 2) + " m s{^-1}"]]);
}
function genh8(s) {
  const pw = pick(2, 3), pa = RIj(2, 8), pb = RIj(1, 4), right = pw * pa + pb;
  const [o, ci] = NUMOPTS(right, [pa + pb, pa * pw, pa ** pw + pb, right + pw, pa * pb], x => x + "%");
  const q1 = HQ("a = " + (pw === 2 ? "{w}{^2}r" : "k{w}{^3}r") + ". {w} has " + pa + "% uncertainty, r has " + pb + "%. The uncertainty in a is", o, ci, pw + " {x} " + pa + " + " + pb + " = " + right + "%");
  const q2 = HQ("A satellite is given extra energy and settles into a higher circular orbit. Its speed", ["increases", "stays the same", "decreases", "becomes zero"], 2, "v{^2} = GM/r, so a larger r means a smaller v");
  return [q1, q2];
}

const M={SHC:genshc,TURN:genturn,LENS:genlens,ATTEN:genatten,HST:genhst,SHM:genshm,CURL:gencurl,BEAU:genbeau,BELT:genbelt,MIX:genmix,EXIT:genexit,DONOW:gendonow,H8:genh8};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['20p1']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  p = clng(instr(1,t,"{"));
  D1: while ((p>0)) {
    q = clng(instr(p,t,"}"));
    if ((q==0)) {
      break D1;
    }
    tok = mid(t,(p+1),((q-p)-1));
    rep = tok2(tok);
    t = cat(left(t,(p-1)),rep,mid(t,(q+1)));
    p = clng(instr((p+len(rep)),t,"{"));
  }
  __r = replace(t,"|",vbcr);
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  _sc0 = tok;
  if (false) {
  } else if ((_sc0=="x")) {
    __r = chrw(215);
  } else if ((_sc0=="div")) {
    __r = chrw(247);
  } else if ((_sc0=="deg")) {
    __r = chrw(176);
  } else if ((_sc0=="th")) {
    __r = chrw(952);
  } else if ((_sc0=="w")) {
    __r = chrw(969);
  } else if ((_sc0=="rho")) {
    __r = chrw(961);
  } else if ((_sc0=="mu")) {
    __r = chrw(956);
  } else if ((_sc0=="Ohm")) {
    __r = chrw(937);
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="D")) {
    __r = chrw(916);
  } else if ((_sc0=="sub0")) {
    __r = chrw(8320);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="23")) {
    __r = chrw(8532);
  } else if ((_sc0=="13")) {
    __r = chrw(8531);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="mdash")) {
    __r = chrw(8212);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="lam")) {
    __r = chrw(955);
  } else if ((_sc0=="eps")) {
    __r = chrw(949);
  } else if ((_sc0=="eta")) {
    __r = chrw(951);
  } else if ((_sc0=="phi")) {
    __r = chrw(966);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="frac14")) {
    __r = chrw(188);
  } else if ((_sc0=="sig")) {
    __r = chrw(963);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="lang")) {
    __r = chrw(10216);
  } else if ((_sc0=="rang")) {
    __r = chrw(10217);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else {
    __r = cat("{",tok,"}");
  }
  return __r;
}

function sup(e) {
  let i = 0, c = "", r = "", _ef1 = undefined, _sc0 = undefined, __r = "";
  F1: for (i = 1, _eF1 = len(e); i<=_eF1; i += 1) {
    c = mid(e,i,1);
    _sc0 = c;
    if (false) {
    } else if ((_sc0=="-")) {
      r = cat(r,chrw(8315));
    } else if ((_sc0=="+")) {
      r = cat(r,chrw(8314));
    } else if ((_sc0=="0")) {
      r = cat(r,chrw(8304));
    } else if ((_sc0=="1")) {
      r = cat(r,chrw(185));
    } else if ((_sc0=="2")) {
      r = cat(r,chrw(178));
    } else if ((_sc0=="3")) {
      r = cat(r,chrw(179));
    } else {
      r = cat(r,({'4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','t':'ᵗ','x':'ˣ','i':'ⁱ','k':'ᵏ','r':'ʳ','m':'ᵐ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','p':'ᵖ','s':'ˢ','y':'ʸ','(':'⁽',')':'⁾','=':'⁼'})[c]??c);
    }
  }
  __r = r;
  return __r;
}

function rd(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function f(x, dp) {
  dp = clng(dp);
  let v = 0, s = "", __r = "";
  v = rd(x,dp);
  if ((dp>0)) {
    s = format(abs(v),cat("0.",string(dp,"0")));
  } else {
    s = format(abs(v),"0");
  }
  if ((v<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function n(x) {
  let s = "", __r = "";
  s = format(abs(x),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function expo(x) {
  let __r = 0;
  __r = clng(int(((log(abs(x))/log(10))+0.000000001)));
  return __r;
}

function sci(x, sf) {
  sf = clng(sf);
  let e = 0, m = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  e = clng(expo(x));
  m = (x/Math.pow(10,e));
  if ((abs(rd(m,(sf-1)))>=10)) {
    m = (m/10);
    e = clng((e+1));
  }
  __r = cat(f(m,(sf-1))," ",chrw(215)," 10",sup(cstr(e)));
  return __r;
}

function sig(x, sf) {
  sf = clng(sf);
  let e = 0, dp = 0, k = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  if (((abs(x)<0.01)||(abs(x)>=10000))) {
    __r = sci(x,sf);
    return __r;
  }
  e = clng(expo(x));
  dp = clng(((sf-1)-e));
  if ((dp<=0)) {
    k = Math.pow(10,(((e-sf)+1)));
    __r = f(((sgn(x)*int(((abs(x)/k)+0.5)))*k),0);
  } else {
    __r = f(x,dp);
  }
  return __r;
}

function ri(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng((int(((((b-a)+1))*rnd()))+a));
  return __r;
}

function rs(a, b, st) {
  let __r = 0;
  __r = rd((a+(st*int((((int(((((b-a))/st)+0.5))+1))*rnd())))),6);
  return __r;
}

function deg2rad(d) {
  let __r = 0;
  __r = ((d*3.14159265358979)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}


// June 2020 Paper 1: generators written from the worked examples on the slides (the file arrived without macros)
const PI = Math.PI;

function genslab(s) {
  let W, L, d, m, over, cg, pw, Mp, Ms;
  do {
    W = RSj(200, 450, 10); L = RSj(80, 120, 5); d = RSj(50, L - 10, 5); m = RIj(40, 95);
    over = L - d; cg = L / 2 - over; pw = m * g; Mp = pw * over / 100; Ms = W * cg / 100;
  } while (!(over >= 5 && cg > 0 && Math.abs(Mp - Ms) / Ms > 0.04));
  sett(s, "QText", "A uniform paving slab of weight " + n(W) + " N and length " + n(L) + " cm rests on supports P and Q, " + n(d) + " cm apart, with one end overhanging P. A person of mass " + m + " kg stands on the overhanging end.|(a) How far is the slab's centre of gravity from P?   (b) Find the moment of each weight about P.   (c) Will the slab tip?");
  setsteps(s, ["Overhang beyond P = " + n(L) + " {neg} " + n(d) + " = " + n(over) + " cm",
    "(a) Centre of gravity is " + n(L / 2) + " cm from the end, so " + n(cg) + " cm from P (on the other side)",
    "Person's weight = mg = " + m + " {x} 9.81 = " + sig(pw, 3) + " N",
    "(b) Person: " + sig(pw, 3) + " {x} " + f(over / 100, 2) + " = " + sig(Mp, 3) + " N m;  slab: " + n(W) + " {x} " + f(cg / 100, 3) + " = " + sig(Ms, 3) + " N m",
    Mp > Ms ? "(c) " + sig(Mp, 3) + " > " + sig(Ms, 3) + " N m, so the slab DOES tip" : "(c) " + sig(Mp, 3) + " < " + sig(Ms, 3) + " N m, so the slab does NOT tip"]);
}
function genshunt(s) {
  const Rm = RIj(10, 50), Ig = pick(0.5, 1, 2, 5), It = pick(1, 2, 5, 10), r = RSj(0.3, 1.2, 0.05), rho = pick(4.55e-7, 4.9e-7, 1.1e-6, 1.7e-8);
  const V = Ig * 1e-3 * Rm, Is = It - Ig * 1e-3, Rs = V / Is, A = PI * (r * 1e-3) ** 2, l = Rs * A / rho;
  sett(s, "QText", "A meter of resistance " + Rm + " {Ohm} reads full scale at " + f(Ig, 1) + " mA. A shunt resistor in parallel lets it read up to " + f(It, 1) + " A. The shunt is made of wire of radius " + f(r, 2) + " mm and resistivity " + sci(rho, 3) + " {Ohm} m.|(a) Find the p.d. across the meter at full scale.   (b) Find the shunt resistance.   (c) Find the length of wire needed.");
  setsteps(s, ["(a) V = IR = " + sci(Ig * 1e-3, 2) + " {x} " + Rm + " = " + sig(V, 3) + " V",
    "Parallel: same p.d.; shunt current = " + f(It, 1) + " {neg} " + n(Ig / 1000) + " = " + sig(Is, 5) + " A",
    "(b) R = V/I = " + sig(V, 3) + " {div} " + sig(Is, 5) + " = " + sig(Rs, 2) + " {Ohm}",
    "A = {pi}r{^2} = {pi} {x} (" + f(r, 2) + " {x} 10{^-3}){^2} = " + sci(A, 3) + " m{^2}",
    "(c) l = RA/{rho} = " + sig(Rs, 2) + " {x} " + sci(A, 3) + " {div} " + sci(rho, 3) + " = " + sig(l, 2) + " m"]);
}
function gentrack(s) {
  const m = RSj(0.03, 0.09, 0.005), d = RSj(0.8, 2, 0.1), t = RSj(0.6, 1.2, 0.01), r1 = RSj(0.03, 0.06, 0.002), k = pick(1.5, 2, 2.5);
  const r2 = rd(r1 * k, 3), v = 2 * d / t, F = m * v * v / r1, v2 = Math.sqrt(F * r2 / m);
  sett(s, "QText", "A model car of mass " + f(m, 3) + " kg starts from rest and travels " + f(d, 1) + " m in " + f(t, 2) + " s with constant acceleration. This is the fastest it can take a bend of radius " + f(r1, 3) + " m without slipping.|(a) Find its final velocity.   (b) Find the maximum sideways friction force.   (c) Find the maximum speed on the outer lane, radius " + f(r2, 3) + " m.");
  setsteps(s, ["(a) s = (u + v)t/2 with u = 0: v = 2s/t = 2 {x} " + f(d, 1) + " {div} " + f(t, 2) + " = " + sig(v, 3) + " m s{^-1}",
    "(b) Friction provides the centripetal force: F = mv{^2}/r = " + f(m, 3) + " {x} " + sig(v, 3) + "{^2} {div} " + f(r1, 3) + " = " + sig(F, 3) + " N",
    "(c) Same maximum force: v = {sqrt}(Fr/m) = {sqrt}(" + sig(F, 3) + " {x} " + f(r2, 3) + " {div} " + f(m, 3) + ") = " + sig(v2, 3) + " m s{^-1}",
    "Faster on the outer lane, but a longer path: the race is hard to predict"]);
}
function genspider(s) {
  const mg = RIj(8, 30) * 10, h = RSj(0.6, 2.5, 0.1), x = RSj(4, 12, 0.5), t = RSj(0.05, 0.15, 0.01), e = RSj(1.5, 4.5, 0.5);
  const uv = Math.sqrt(2 * g * h / 100), uh = x / 100 / t, v = Math.sqrt(uv * uv + uh * uh), F = 0.5 * mg * 1e-6 * v * v / (2 * e / 1000);
  sett(s, "QText", "A " + mg + " mg spider jumps from a platform. Its centre of gravity rises " + f(h, 1) + " cm to the top of the jump and moves " + f(x, 1) + " cm horizontally in " + f(t, 2) + " s. It pushes off by extending its two back legs by " + f(e, 1) + " mm.|(a) Find the vertical and horizontal components of its initial velocity.   (b) Find its initial speed.   (c) Find the average force in each leg.");
  setsteps(s, ["Vertically, v = 0 at the top: u{^2} = 2gh, u(v) = {sqrt}(2 {x} 9.81 {x} " + n(h / 100) + ") = " + sig(uv, 2) + " m s{^-1}",
    "(a) Horizontal velocity is constant: v(h) = " + f(x / 100, 3) + " {div} " + f(t, 2) + " = " + sig(uh, 2) + " m s{^-1}",
    "(b) Pythagoras: v = {sqrt}(" + sig(uv, 2) + "{^2} + " + sig(uh, 2) + "{^2}) = " + sig(v, 2) + " m s{^-1}",
    "Work done by two legs = KE: 2F {x} " + f(e / 1000, 4) + " = {half} {x} " + mg + " {x} 10{^-6} {x} " + sig(v, 2) + "{^2}",
    "(c) F = " + sci(F, 2) + " N"]);
}
function gencap(s) {
  const C = pick(1, 1.5, 2.2, 3.3, 4.7), V0 = pick(6, 8, 9, 12), R1 = pick(1, 1.5, 2.2, 3.3, 4.7), R2 = pick(1.2, 2.7, 3.9, 5.6), V = RSj(1, V0 / 2, 0.5);
  const T1 = (R1 + R2) * C, T2 = R2 * C, t = T2 * Math.log(V0 / V), W = 0.5 * C * 1e-6 * V * V, I = (V0 - V) / (R1 + R2), P = (I / 1000) ** 2 * R1 * 1000;
  sett(s, "QText", "A " + n(C) + " {mu}F capacitor charges to " + f(V0, 1) + " V through R{sub1} = " + n(R1) + " k{Ohm} and R{sub2} = " + n(R2) + " k{Ohm} in series. It is then discharged through R{sub2} alone until its p.d. is " + f(V, 1) + " V.|(a) Find the charging time constant.   (b) Find the discharge time.   (c) Find the energy stored at the end.   (d) Charging restarts. Find the power in R{sub1} at that moment.");
  setsteps(s, ["(a) RC = (" + n(R1) + " + " + n(R2) + ") {x} 10{^3} {x} " + n(C) + " {x} 10{^-6} = " + sig(T1, 3) + " ms",
    "Discharge through R{sub2} only: RC = " + n(R2) + " {x} 10{^3} {x} " + n(C) + " {x} 10{^-6} = " + sig(T2, 3) + " ms",
    "(b) V = V{sub0}e^({neg}t/RC): t = RC ln(V{sub0}/V) = " + sig(T2, 3) + " {x} ln(" + f(V0, 1) + "/" + f(V, 1) + ") = " + sig(t, 3) + " ms",
    "(c) W = {half}CV{^2} = {half} {x} " + n(C) + " {x} 10{^-6} {x} " + f(V, 1) + "{^2} = " + sci(W, 2) + " J",
    "(d) p.d. across R{sub1} + R{sub2} = " + f(V0, 1) + " {neg} " + f(V, 1) + " = " + f(V0 - V, 1) + " V;  I = " + sig(I, 3) + " mA;  P = I{^2}R{sub1} = " + sci(P, 2) + " W"]);
}
function gengen(s) {
  let e, r, P, cap, t, disc, I, Q, T;
  do {
    e = RIj(15, 25) * 10; r = RSj(0.02, 0.06, 0.002); P = RIj(40, 120); cap = RSj(4, 8, 0.1); t = RIj(5, 60);
    disc = e * e - 4 * r * P * 1000;
  } while (disc <= 0);
  I = (e - Math.sqrt(disc)) / (2 * r); Q = cap * 3600; T = Q / I;
  sett(s, "QText", "A battery of e.m.f. " + e + " V and internal resistance " + f(r, 3) + " {Ohm} drives a motor at " + P + " kW. The battery's capacity is " + f(cap, 1) + " A h.|(a) Show that the current satisfies " + f(r, 3) + "I{^2} {neg} " + e + "I + " + P * 1000 + " = 0 and solve it.   (b) Can the battery supply this current for " + t + " s?");
  setsteps(s, ["P = VI and V = {eps} {neg} Ir, so P = {eps}I {neg} I{^2}r",
    "" + P * 1000 + " = " + e + "I {neg} " + f(r, 3) + "I{^2}, so " + f(r, 3) + "I{^2} {neg} " + e + "I + " + P * 1000 + " = 0",
    "(a) I = [" + e + " {neg} {sqrt}(" + e + "{^2} {neg} 4 {x} " + f(r, 3) + " {x} " + P * 1000 + ")] {div} (2 {x} " + f(r, 3) + ") = " + sig(I, 3) + " A  (the smaller root)",
    "(b) Charge = " + f(cap, 1) + " {x} 3600 = " + n(Q) + " C",
    "Time = Q/I = " + n(Q) + " {div} " + sig(I, 3) + " = " + sig(T, 2) + " s, " + (T > t ? "more than " + t + " s: YES" : "less than " + t + " s: NO")]);
}
function genpion(s) {
  const p = RSj(6, 12, 0.1) * 1e-20, rd_ = RSj(3, 8, 0.1), sc = pick(5, 10, 20), pm = RSj(1.2, 2, 0.01) * 1e-19, a = pick(20, 25, 30, 35, 40);
  const r = rd_ * sc / 100, B = p / (1.6e-19 * r), p2 = p * p + pm * pm - 2 * p * pm * Math.cos(a * PI / 180);
  sett(s, "QText", "A pion (charge {neg}1.6 {x} 10{^-19} C, momentum " + sci(p, 2) + " N s) moves in a circle of radius " + f(rd_, 1) + " cm on a diagram drawn to scale 1 cm : " + sc + " cm. It decays into a muon of momentum " + sci(pm, 3) + " N s, at " + a + "{deg} to the pion's direction, and an antineutrino.|(a) Find the magnetic flux density.   (b) Find the momentum of the antineutrino.");
  setsteps(s, ["Real radius = " + f(rd_, 1) + " {x} " + sc + " cm = " + n(rd(r, 4)) + " m",
    "(a) r = p/BQ, so B = p/(Qr) = " + sci(p, 2) + " {div} (1.6 {x} 10{^-19} {x} " + n(rd(r, 4)) + ") = " + sig(B, 2) + " T",
    "Momentum is conserved as a vector: p({pi}) = p({mu}) + p(ν̄)",
    "Cosine rule: p(ν̄){^2} = p({pi}){^2} + p({mu}){^2} {neg} 2p({pi})p({mu})cos " + a + "{deg} = " + sci(p2, 3),
    "(b) p(ν̄) = " + sci(Math.sqrt(p2), 2) + " N s"]);
}
function genmix(s) {
  const fq = RIj(10, 90);
  sett(s, "Q1", "A blade rotates at " + fq + " revolutions per second. Find its angular speed.");
  sett(s, "Ans1", "{w} = 2{pi}f = 2{pi} {x} " + fq + " = " + sig(2 * PI * fq, 3) + " rad s{^-1}");
  const k = pick(2, 3, 4, 0.5), kt = k === 0.5 ? "halved" : "multiplied by " + k;
  sett(s, "Q2", "The distance between two point charges is " + kt + ". What happens to the force?");
  sett(s, "Ans2", "Inverse square law: F {div} " + (k === 0.5 ? "(½)" : k) + "{^2} = " + (k === 0.5 ? "4F" : "F/" + k * k));
  const Rm = RIj(10, 50), Ig = pick(0.5, 1, 2), It = pick(1, 2, 5), V = Rm * Ig / 1000;
  sett(s, "Q3", "A meter of resistance " + Rm + " {Ohm} carries " + f(Ig, 1) + " mA in parallel with a shunt. The total current is " + f(It, 1) + " A. Find the shunt resistance.");
  sett(s, "Ans3", "V = " + sig(V, 3) + " V;  R = V {div} (" + f(It, 1) + " {neg} " + n(Ig / 1000) + ") = " + sig(V / (It - Ig / 1000), 2) + " {Ohm}");
  const pm = pick([1.67e-27, "a proton"], [1.675e-27, "a neutron"], [6.64e-27, "an alpha particle"], [3.34e-27, "a deuteron"]);
  sett(s, "Q4", "Convert the mass of " + pm[1] + ", " + sci(pm[0], 3) + " kg, into GeV/c{^2}.");
  sett(s, "Ans4", "E = mc{^2} = " + sci(pm[0] * 9e16, 3) + " J; {div} 1.60 {x} 10{^-10} = " + sig(pm[0] * 9e16 / 1.6e-10, 3) + " GeV, so " + sig(pm[0] * 9e16 / 1.6e-10, 3) + " GeV/c{^2}");
  const C = pick(1, 1.5, 2.2, 4.7), R = pick(1.2, 2.7, 3.3, 5.6), fr = pick(["half", 2], ["a quarter", 4]);
  sett(s, "Q5", "How long does a " + n(C) + " {mu}F capacitor take to fall to " + fr[0] + " of its charge through a " + n(R) + " k{Ohm} resistor?");
  sett(s, "Ans5", "t = RC ln " + fr[1] + " = " + sig(R * C, 3) + " ms {x} " + f(Math.log(fr[1]), 3) + " = " + sig(R * C * Math.log(fr[1]), 3) + " ms");
  let mx, my, ux, uy, vx, vy;
  do { mx = pick(0.2, 0.5, 1); my = pick(0.5, 1, 1.5, 2); ux = RSj(1, 3, 0.5); uy = -RSj(0.5, 2, 0.5); vx = -RSj(0.5, 1.5, 0.5); vy = (mx * ux + my * uy - mx * vx) / my; }
  while (!(0.5 * mx * vx * vx + 0.5 * my * vy * vy <= 0.5 * mx * ux * ux + 0.5 * my * uy * uy + 1e-9 && vy > vx));
  sett(s, "Q6", "Glider X (" + n(mx) + " kg) moves at " + f(ux, 1) + " m s{^-1} towards glider Y (" + n(my) + " kg) moving at " + f(-uy, 1) + " m s{^-1} the other way. After colliding, X moves at " + f(vx, 1) + " m s{^-1}. Find Y's velocity.");
  sett(s, "Ans6", "Total momentum = " + n(mx) + " {x} " + f(ux, 1) + " + " + n(my) + " {x} (" + f(uy, 1) + ") = " + f(mx * ux + my * uy, 2) + " kg m s{^-1};  v(Y) = (" + f(mx * ux + my * uy, 2) + " {neg} " + n(mx) + " {x} (" + f(vx, 1) + ")) {div} " + n(my) + " = " + sig(vy, 3) + " m s{^-1}");
}
function genexit(s) {
  const fq = RIj(10, 90);
  sett(s, "Q1", "Convert " + fq + " revolutions per second into rad s{^-1}.");
  sett(s, "Ans1", "2{pi} {x} " + fq + " = " + sig(2 * PI * fq, 3) + " rad s{^-1}");
  const m = RSj(0.03, 0.09, 0.005), r = RSj(0.03, 0.08, 0.002), v = RSj(2, 4, 0.1);
  sett(s, "Q2", "A " + f(m, 3) + " kg car takes a bend of radius " + f(r, 3) + " m at " + f(v, 1) + " m s{^-1}. Find the centripetal force.");
  sett(s, "Ans2", "F = mv{^2}/r = " + f(m, 3) + " {x} " + f(v, 1) + "{^2} {div} " + f(r, 3) + " = " + sig(m * v * v / r, 3) + " N");
  const C = pick(1, 1.5, 2.2, 4.7), R = pick(1.2, 2.7, 3.3, 5.6), V0 = pick(6, 8, 9, 12), V = RSj(1, V0 / 2, 0.5);
  sett(s, "Q3", "A " + n(C) + " {mu}F capacitor discharges from " + f(V0, 1) + " V to " + f(V, 1) + " V through " + n(R) + " k{Ohm}. How long does it take?");
  sett(s, "Ans3", "t = RC ln(V{sub0}/V) = " + sig(R * C, 3) + " ms {x} ln(" + f(V0, 1) + "/" + f(V, 1) + ") = " + sig(R * C * Math.log(V0 / V), 3) + " ms");
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  const W = RIj(15, 45) * 10, x = RSj(0.1, 0.6, 0.05), d = RSj(0.8, 2, 0.1), t = RSj(0.5, 1.2, 0.01), h = RSj(0.5, 3, 0.1);
  const q4 = pick(["What is the same for two components in parallel?", "The potential difference across them"], ["What is the same for two components in series?", "The current through them"]);
  const Ah = pick(1, 2, 5, 0.5), mA = pick(false, true);
  return DN([["A " + W + " N weight acts " + f(x, 2) + " m from a pivot. Find its moment.", "Moment = Fx = " + W + " {x} " + f(x, 2) + " = " + sig(W * x, 2) + " N m"],
    ["A car starts from rest and covers " + f(d, 1) + " m in " + f(t, 2) + " s with constant acceleration. Find its final speed.", "s = (u + v)t/2: v = 2 {x} " + f(d, 1) + " {div} " + f(t, 2) + " = " + sig(2 * d / t, 2) + " m s{^-1}"],
    ["A projectile reaches a height of " + f(h, 1) + " cm. Find its initial vertical speed.", "u = {sqrt}(2gh) = {sqrt}(2 {x} 9.81 {x} " + n(rd(h / 100, 4)) + ") = " + sig(Math.sqrt(2 * g * h / 100), 2) + " m s{^-1}"], q4,
    [mA ? "How many coulombs is " + n(Ah * 1000) + " mA h?" : "How many coulombs is " + n(Ah) + " A h?", (mA ? n(Ah) + " A" : n(Ah) + " A") + " {x} 3600 s = " + n(Ah * 3600) + " C"]]);
}
function genh8(s) {
  const fq = RIj(10, 80), w = 2 * PIc * fq;
  const [o, ci] = NUMOPTS(w, [fq / (2 * PIc), w / 2, w / 4, fq * PIc / 30], x => sig(x, 3) + " rad s{^-1}");
  const q1 = HQ("A blade turns at " + fq + " revolutions per second. Its angular speed is", o, ci, "{w} = 2{pi}f = 2{pi} {x} " + fq);
  let mx, my, ux, uy, P, vx, vy;
  do { mx = pick(0.5, 1, 2); my = pick(1, 2, 3); ux = RIj(1, 4); uy = -RIj(1, 3); P = mx * ux + my * uy; vx = -RIj(1, 3) * 0.5; vy = rd((P - mx * vx) / my, 2); }
  while (!(0.5 * mx * vx * vx + 0.5 * my * vy * vy <= 0.5 * mx * ux * ux + 0.5 * my * uy * uy && vy > vx && Math.abs(vy * 10 - Math.round(vy * 10)) < 1e-9));
  const pr = (a, b) => f(a, 1) + ", " + f(b, 1), right = pr(vx, vy), wr = [pr(vx, -vy), pr(vx * 2, vy * 2 + 1), pr(-vx, vy), pr(vx, vy + 1)].filter(x => x !== right);
  const opts = [right, ...[...new Set(wr)].slice(0, 3)].sort(() => Math.random() - 0.5);
  const q2 = HQ("X (" + n(mx) + " kg, " + f(ux, 1) + " m s{^-1}) meets Y (" + n(my) + " kg, " + f(-uy, 1) + " m s{^-1} the other way). Possible velocities after (X, Y)?", opts, opts.indexOf(right), "total momentum is " + f(P, 1) + " kg m s{^-1} before and after: " + n(mx) + " {x} (" + f(vx, 1) + ") + " + n(my) + " {x} " + f(vy, 1) + " = " + f(mx * vx + my * vy, 1));
  return [q1, q2];
}

const M={SLAB:genslab,SHUNT:genshunt,TRACK:gentrack,SPIDER:genspider,CAP:gencap,GEN:gengen,PION:genpion,MIX:genmix,EXIT:genexit,DONOW:gendonow,H8:genh8};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['20p2']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  p = clng(instr(1,t,"{"));
  D1: while ((p>0)) {
    q = clng(instr(p,t,"}"));
    if ((q==0)) {
      break D1;
    }
    tok = mid(t,(p+1),((q-p)-1));
    rep = tok2(tok);
    t = cat(left(t,(p-1)),rep,mid(t,(q+1)));
    p = clng(instr((p+len(rep)),t,"{"));
  }
  __r = replace(t,"|",vbcr);
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  _sc0 = tok;
  if (false) {
  } else if ((_sc0=="x")) {
    __r = chrw(215);
  } else if ((_sc0=="div")) {
    __r = chrw(247);
  } else if ((_sc0=="deg")) {
    __r = chrw(176);
  } else if ((_sc0=="th")) {
    __r = chrw(952);
  } else if ((_sc0=="w")) {
    __r = chrw(969);
  } else if ((_sc0=="rho")) {
    __r = chrw(961);
  } else if ((_sc0=="mu")) {
    __r = chrw(956);
  } else if ((_sc0=="Ohm")) {
    __r = chrw(937);
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="D")) {
    __r = chrw(916);
  } else if ((_sc0=="sub0")) {
    __r = chrw(8320);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="23")) {
    __r = chrw(8532);
  } else if ((_sc0=="13")) {
    __r = chrw(8531);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="mdash")) {
    __r = chrw(8212);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="lam")) {
    __r = chrw(955);
  } else if ((_sc0=="eps")) {
    __r = chrw(949);
  } else if ((_sc0=="eta")) {
    __r = chrw(951);
  } else if ((_sc0=="phi")) {
    __r = chrw(966);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="frac14")) {
    __r = chrw(188);
  } else if ((_sc0=="sig")) {
    __r = chrw(963);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="lang")) {
    __r = chrw(10216);
  } else if ((_sc0=="rang")) {
    __r = chrw(10217);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else {
    __r = cat("{",tok,"}");
  }
  return __r;
}

function sup(e) {
  let i = 0, c = "", r = "", _ef1 = undefined, _sc0 = undefined, __r = "";
  F1: for (i = 1, _eF1 = len(e); i<=_eF1; i += 1) {
    c = mid(e,i,1);
    _sc0 = c;
    if (false) {
    } else if ((_sc0=="-")) {
      r = cat(r,chrw(8315));
    } else if ((_sc0=="+")) {
      r = cat(r,chrw(8314));
    } else if ((_sc0=="0")) {
      r = cat(r,chrw(8304));
    } else if ((_sc0=="1")) {
      r = cat(r,chrw(185));
    } else if ((_sc0=="2")) {
      r = cat(r,chrw(178));
    } else if ((_sc0=="3")) {
      r = cat(r,chrw(179));
    } else {
      r = cat(r,({'4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','t':'ᵗ','x':'ˣ','i':'ⁱ','k':'ᵏ','r':'ʳ','m':'ᵐ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','p':'ᵖ','s':'ˢ','y':'ʸ','(':'⁽',')':'⁾','=':'⁼'})[c]??c);
    }
  }
  __r = r;
  return __r;
}

function rd(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function f(x, dp) {
  dp = clng(dp);
  let v = 0, s = "", __r = "";
  v = rd(x,dp);
  if ((dp>0)) {
    s = format(abs(v),cat("0.",string(dp,"0")));
  } else {
    s = format(abs(v),"0");
  }
  if ((v<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function n(x) {
  let s = "", __r = "";
  s = format(abs(x),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function expo(x) {
  let __r = 0;
  __r = clng(int(((log(abs(x))/log(10))+0.000000001)));
  return __r;
}

function sci(x, sf) {
  sf = clng(sf);
  let e = 0, m = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  e = clng(expo(x));
  m = (x/Math.pow(10,e));
  if ((abs(rd(m,(sf-1)))>=10)) {
    m = (m/10);
    e = clng((e+1));
  }
  __r = cat(f(m,(sf-1))," ",chrw(215)," 10",sup(cstr(e)));
  return __r;
}

function sig(x, sf) {
  sf = clng(sf);
  let e = 0, dp = 0, k = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  if (((abs(x)<0.01)||(abs(x)>=10000))) {
    __r = sci(x,sf);
    return __r;
  }
  e = clng(expo(x));
  dp = clng(((sf-1)-e));
  if ((dp<=0)) {
    k = Math.pow(10,(((e-sf)+1)));
    __r = f(((sgn(x)*int(((abs(x)/k)+0.5)))*k),0);
  } else {
    __r = f(x,dp);
  }
  return __r;
}

function ri(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng((int(((((b-a)+1))*rnd()))+a));
  return __r;
}

function rs(a, b, st) {
  let __r = 0;
  __r = rd((a+(st*int((((int(((((b-a))/st)+0.5))+1))*rnd())))),6);
  return __r;
}

function deg2rad(d) {
  let __r = 0;
  __r = ((d*3.14159265358979)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}


// June 2020 Paper 2: generators written from the worked examples on the slides (the file arrived without macros)
const PI = Math.PI;
function gencoffee(s) {
  const mc = RIj(15, 30) * 10, tc = RIj(75, 95), mm = RIj(20, 90), cm = pick(3800, 3900, 4000), tm = RSj(2, 8, 0.1), lo = 50, hi = 60;
  const A = mc / 1000 * 4200, B = mm / 1000 * cm, th = (A * tc + B * tm) / (A + B);
  const v = th > hi ? "ABOVE the range" : th < lo ? "BELOW the range" : "IN the ideal range";
  sett(s, "QText", mc + " g of coffee (c = 4200 J kg{^-1} K{^-1}) at " + tc + " {deg}C is mixed with " + mm + " g of milk (c = " + cm + " J kg{^-1} K{^-1}) at " + f(tm, 1) + " {deg}C. The ideal drinking range is " + lo + " {deg}C to " + hi + " {deg}C.|(a) Write the energy equation.   (b) Find the final temperature.   (c) Is it in the ideal range?");
  setsteps(s, ["Energy lost by the coffee = energy gained by the milk",
    "(a) " + f(mc / 1000, 3) + " {x} 4200 {x} (" + tc + " {neg} {th}) = " + f(mm / 1000, 3) + " {x} " + cm + " {x} ({th} {neg} " + f(tm, 1) + ")",
    f(A, 1) + "(" + tc + " {neg} {th}) = " + f(B, 1) + "({th} {neg} " + f(tm, 1) + ")",
    "(b) {th} = (" + f(A, 1) + " {x} " + tc + " + " + f(B, 1) + " {x} " + f(tm, 1) + ") {div} (" + f(A, 1) + " + " + f(B, 1) + ") = " + f(th, 1) + " {deg}C",
    "(c) " + f(th, 1) + " {deg}C is " + v]);
}
function genshadow(s) {
  const i = RSj(5, 15, 0.1), w = RSj(2, 6, 0.5), L = RSj(25, 45, 0.5), nn = RSj(1.33, 1.6, 0.01);
  const r = Math.asin(Math.sin(i * PI / 180) / nn) * 180 / PI, spread = L * Math.tan(r * PI / 180), W = rd(w + 2 * spread, 1);
  const sp = (W - w) / 2, r2 = Math.atan(sp / L) * 180 / PI, n2 = Math.sin(i * PI / 180) / Math.sin(r2 * PI / 180);
  sett(s, "QText", "Light enters a liquid tank at " + f(i, 1) + "{deg} to the normal. A card " + f(w, 1) + " cm wide on the front casts a shadow " + f(W, 1) + " cm wide on the back, " + f(L, 1) + " cm away.|(a) Find the angle of refraction.   (b) Find the refractive index.   (c) Find the speed of light in the liquid.");
  setsteps(s, ["The shadow spreads by (" + f(W, 1) + " {neg} " + f(w, 1) + ") {div} 2 = " + f(sp, 2) + " cm on each side",
    "(a) tan r = " + f(sp, 2) + " {div} " + f(L, 1) + ", so r = " + f(r2, 2) + "{deg}",
    "(b) n = sin i/sin r = sin " + f(i, 1) + "{deg} {div} sin " + f(r2, 2) + "{deg} = " + f(n2, 2),
    "(c) v = c/n = 3.00 {x} 10{^8} {div} " + f(n2, 2) + " = " + sci(3e8 / n2, 2) + " m s{^-1}"]);
}
function genstrip(s) {
  const x = RSj(0.04, 0.1, 0.005), F = RSj(0.3, 1.2, 0.05), fm = pick(1.5, 2, 2.5, 3);
  const k = F / x, T = 1 / fm, m = k * T * T / (4 * PI * PI);
  sett(s, "QText", "A force{ndash}deflection graph for a metal strip passes through the origin and (" + f(x, 3) + " m, " + f(F, 2) + " N). A student can count at most " + n(fm) + " oscillations per second.|(a) Find the stiffness k.   (b) Find the smallest mass the student can use (treat it as a mass on a spring).");
  setsteps(s, ["(a) k = gradient = F/x = " + f(F, 2) + " {div} " + f(x, 3) + " = " + sig(k, 3) + " N m{^-1}",
    "Largest frequency " + n(fm) + " Hz, so the shortest period T = 1/f = " + f(T, 3) + " s",
    "(b) T = 2{pi}{sqrt}(m/k), so m = kT{^2}/4{pi}{^2} = " + sig(k, 3) + " {x} " + f(T, 3) + "{^2} {div} 4{pi}{^2} = " + sig(m, 2) + " kg = " + sig(m * 1000, 2) + " g",
    "A smaller mass would oscillate faster than " + n(fm) + " Hz, so " + sig(m * 1000, 2) + " g is the smallest"]);
}
function genguitar(s) {
  const L = RIj(55, 75), loops = RIj(1, 4), T = RSj(50, 120, 0.1), mu = RSj(2, 8, 0.01) * 1e-3;
  const lam = 2 * L / loops, v = Math.sqrt(T / mu), fr = v / (lam / 100);
  sett(s, "QText", "A guitar string vibrates over a length of " + L + " cm, with a standing wave of " + loops + " loop" + (loops > 1 ? "s" : "") + ". The tension is " + f(T, 1) + " N and the mass per unit length is " + sci(mu, 3) + " kg m{^-1}.|(a) Find the wavelength.   (b) Find the wave speed and the frequency.   (c) What happens to the frequency if the string is tightened?");
  setsteps(s, ["(a) Each loop is {lam}/2: " + L + " = " + loops + " {x} {lam}/2, so {lam} = " + f(lam, 1) + " cm",
    "v = {sqrt}(T/{mu}) = {sqrt}(" + f(T, 1) + " {div} " + sci(mu, 3) + ") = " + sig(v, 3) + " m s{^-1}",
    "(b) f = v/{lam} = " + sig(v, 3) + " {div} " + f(lam / 100, 3) + " = " + sig(fr, 3) + " Hz",
    "(c) More tension {arr} faster waves; {lam} is fixed by the length, so the frequency INCREASES"]);
}
function genbulb(s) {
  const e = RIj(20, 50), V = RSj(1.5, 6, 0.5), I = RSj(0.2, 0.6, 0.01), A = RSj(2, 8, 0.1) * 1e-6;
  const P = V * I, T4 = P / (e / 100 * A * 5.67e-8), T = Math.pow(T4, 0.25), lm = 2.898e-3 / T;
  sett(s, "QText", "A filament emits " + e + "% of the power of a black body at the same temperature. With " + f(V, 1) + " V across it, the current is " + f(I, 2) + " A. The filament's surface area is " + sci(A, 2) + " m{^2}.|(a) Find the filament temperature.   (b) Find the peak wavelength.   (c) Why is the bulb inefficient?");
  setsteps(s, ["P = IV = " + f(I, 2) + " {x} " + f(V, 1) + " = " + sig(P, 3) + " W",
    "P = " + f(e / 100, 2) + " {x} A{sig}T{^4}: T{^4} = " + sig(P, 3) + " {div} (" + f(e / 100, 2) + " {x} " + sci(A, 2) + " {x} 5.67 {x} 10{^-8}) = " + sci(T4, 3),
    "(a) T = " + sig(T, 3) + " K",
    "(b) Wien: {lam}(max) = 2.898 {x} 10{^-3} {div} " + sig(T, 3) + " = " + sci(lm, 2) + " m",
    "(c) The peak is in the INFRARED: only a small fraction of the power is visible light"]);
}
function genuran(s) {
  const ch = pick([238, 92, 206, 82, "Uranium-238", 4.47e9], [235, 92, 207, 82, "Uranium-235", 7.04e8], [232, 90, 208, 82, "Thorium-232", 1.4e10]);
  const N0 = RIj(100, 200), Pb = RIj(20, Math.floor(N0 * 0.7));
  const a = (ch[0] - ch[2]) / 4, b = 2 * a - (ch[1] - ch[3]), lam = Math.LN2 / ch[5], Nn = N0 - Pb, t = Math.log(N0 / Nn) / lam;
  sett(s, "QText", ch[4] + " (Z = " + ch[1] + ") decays through a chain to lead-" + ch[2] + " (Z = " + ch[3] + "), with a half-life of " + sci(ch[5], 3) + " years (the other stages are very short). A rock had no lead when it formed. For every " + N0 + " parent nuclei at the start, " + Pb + " are now lead.|(a) How many α and β⁻ decays are in the chain?   (b) Find the age of the rock.");
  setsteps(s, ["Mass number falls by " + ch[0] + " {neg} " + ch[2] + " = " + (ch[0] - ch[2]) + ", so " + (ch[0] - ch[2]) + " {div} 4 = " + a + " α decays",
    "(a) " + a + " α reduce Z by " + 2 * a + ", but Z only falls by " + (ch[1] - ch[3]) + ", so " + b + " β⁻ decays",
    "λ = ln 2 {div} t{half} = " + sci(lam, 3) + " year{^-1}",
    "Parent nuclei left: N = " + N0 + " {neg} " + Pb + " = " + Nn + ";  N = N{sub0}e^({neg}λt)",
    "(b) t = ln(N{sub0}/N) {div} λ = ln(" + N0 + "/" + Nn + ") {div} " + sci(lam, 3) + " = " + sci(t, 2) + " years"]);
}
function gengrav(s) {
  const Vm = RSj(1.1, 1.5, 0.01), r = RSj(0.8, 3, 0.01) * 1e8, GM = 6.67e-11 * 5.97e24;
  const Vs = GM / 6.37e6 / 1e6, dV = Vs - Vm, v = Math.sqrt(2 * dV * 1e6), T = Math.sqrt(4 * PI * PI * r ** 3 / GM);
  sett(s, "QText", "Between the Earth and the Moon, the gravitational potential reaches a maximum of {neg}" + f(Vm, 2) + " MJ kg{^-1}. Earth: M = 5.97 {x} 10{^24} kg, R = 6370 km.|(a) Find the minimum launch speed for a rock to reach the Moon.   (b) Find the period of a moon orbiting at " + sci(r, 3) + " m.");
  setsteps(s, ["V at Earth's surface = {neg}GM/R = {neg}6.67 {x} 10{^-11} {x} 5.97 {x} 10{^24} {div} 6.37 {x} 10{^6} = {neg}" + f(Vs, 1) + " MJ kg{^-1}",
    "{D}V = {neg}" + f(Vm, 2) + " {neg} ({neg}" + f(Vs, 1) + ") = " + f(dV, 1) + " MJ kg{^-1}",
    "(a) {half}v{^2} = {D}V: v = {sqrt}(2 {x} " + f(dV, 1) + " {x} 10{^6}) = " + sci(v, 3) + " m s{^-1}",
    "GMm/r{^2} = mv{^2}/r with v = 2{pi}r/T gives T{^2} = 4{pi}{^2}r{^3}/GM",
    "(b) T = " + sci(T, 3) + " s = " + sig(T / 86400, 2) + " days"]);
}
function genphoto(s) {
  const f0 = RSj(4.5, 6.5, 0.05), f1 = RSj(9, 11, 0.05), h = pick(6.63, 6.6, 6.7, 6.5, 6.8, 6.74) * 1e-34;
  const Ek = rd(h * (f1 - f0) * 1e14 / 1e-19, 2), hh = Ek * 1e-19 / ((f1 - f0) * 1e14), diff = Math.abs(hh - 6.63e-34) / 6.63e-34 * 100;
  const lam = RIj(450, 700), N = pick(300, 400, 500, 600), E = 6.63e-34 * 3e8 / (lam * 1e-9), d = 1 / (N * 1e3), sn = lam * 1e-9 / d;
  sett(s, "QText", "A graph of maximum KE against frequency has E(k) = 0 at " + f(f0, 2) + " {x} 10{^14} Hz and E(k) = " + f(Ek, 2) + " {x} 10{^-19} J at " + f(f1, 2) + " {x} 10{^14} Hz. Light of wavelength " + lam + " nm is selected with a grating of " + N + " lines per mm.|(a) Find h from the graph. Is it within 1% of 6.63 {x} 10{^-34} J s?   (b) Find the photon energy in eV.   (c) Find the first-order angle.");
  setsteps(s, ["h = gradient = " + f(Ek, 2) + " {x} 10{^-19} {div} (" + f(f1, 2) + " {neg} " + f(f0, 2) + ") {x} 10{^14} = " + sci(hh, 3) + " J s",
    "(a) Difference = " + sig(diff, 2) + "%: " + (diff <= 1 ? "within 1%" : "NOT within 1%"),
    "(b) E = hc/{lam} = " + sci(E, 3) + " J {div} 1.60 {x} 10{^-19} = " + sig(E / 1.6e-19, 3) + " eV",
    "d = 1 {div} (" + N + " {x} 10{^3}) = " + sci(d, 3) + " m",
    "(c) First order: sin {th} = {lam}/d = " + f(sn, 3) + ", {th} = " + f(Math.asin(sn) * 180 / PI, 1) + "{deg}"]);
}
function genfuse(s) {
  const R = pick(["{^2}H + {^3}H {arr} {^4}He + n", [2.013553, 3.015501], [4.001506, 1.008665]],
    ["{^2}H + {^2}H {arr} {^3}He + n", [2.013553, 2.013553], [3.014932, 1.008665]],
    ["{^2}H + {^2}H {arr} {^3}H + p", [2.013553, 2.013553], [3.015501, 1.007276]],
    ["{^2}H + {^3}He {arr} {^4}He + p", [2.013553, 3.014932], [4.001506, 1.007276]]);
  const dm = R[1][0] + R[1][1] - R[2][0] - R[2][1], kg = dm * 1.66e-27, E = 9e16 * kg;
  sett(s, "QText", "Fusion reaction: " + R[0] + ". Nuclear masses: " + R[1][0].toFixed(6) + " u, " + R[1][1].toFixed(6) + " u {arr} " + R[2][0].toFixed(6) + " u, " + R[2][1].toFixed(6) + " u.|(a) Find the mass defect in u and in kg.   (b) Find the energy released in J and in MeV.");
  setsteps(s, ["{D}m = (" + R[1][0].toFixed(6) + " + " + R[1][1].toFixed(6) + ") {neg} (" + R[2][0].toFixed(6) + " + " + R[2][1].toFixed(6) + ") = " + dm.toFixed(6) + " u",
    "(a) {D}m = " + dm.toFixed(6) + " {x} 1.66 {x} 10{^-27} = " + sci(kg, 3) + " kg",
    "{D}E = c{^2}{D}m = (3.00 {x} 10{^8}){^2} {x} " + sci(kg, 3) + " = " + sci(E, 2) + " J",
    "(b) In MeV: " + sci(E, 2) + " {div} 1.60 {x} 10{^-13} = " + sig(E / 1.6e-13, 3) + " MeV"]);
}
function genplasma(s) {
  const mg = RSj(2, 9, 0.5), mi = pick(3.3, 5.0, 6.6) * 1e-27, V = RIj(50, 150), T = RSj(0.8, 2, 0.1) * 1e8, lam = pick(1064, 532, 694), vi = RSj(0.8, 2.5, 0.1) * 1e6;
  const N = mg * 1e-6 / mi, p = N * 1.38e-23 * T / V, c = Math.sqrt(3 * 1.38e-23 * T / mi), dl = lam * vi / 3e8;
  sett(s, "QText", f(mg, 1) + " mg of ions, each of mass " + sci(mi, 2) + " kg, fill " + V + " m{^3} at " + sci(T, 2) + " K. Laser light of wavelength " + lam + " nm reflects from an ion moving at " + sci(vi, 2) + " m s{^-1} (the reflected shift is twice the source shift).|(a) Find the pressure.   (b) Find the r.m.s. speed of the ions.   (c) Find the maximum reflected wavelength.");
  setsteps(s, ["N = " + f(mg, 1) + " {x} 10{^-6} {div} " + sci(mi, 2) + " = " + sci(N, 3),
    "(a) p = NkT/V = " + sci(N, 3) + " {x} 1.38 {x} 10{^-23} {x} " + sci(T, 2) + " {div} " + V + " = " + sci(p, 2) + " Pa",
    "(b) {half}m{lang}c{^2}{rang} = 3/2 kT: c(rms) = {sqrt}(3kT/m) = " + sci(c, 2) + " m s{^-1}",
    "{D}{lam} = {lam}v/c = " + lam + " {x} " + sci(vi, 2) + " {div} 3.00 {x} 10{^8} = " + sig(dl, 3) + " nm; reflection doubles it",
    "(c) {lam}(max) = " + lam + " + 2 {x} " + sig(dl, 3) + " = " + f(lam + 2 * dl, 1) + " nm (ion moving away)"]);
}
function genmix(s) {
  const A = RSj(4, 9, 0.1) * 1e-7, E = RSj(1.5, 3, 0.1) * 1e9, L = RSj(0.5, 0.8, 0.01), Tn = RSj(60, 120, 0.1);
  const st = Tn / A, sn = st / E;
  sett(s, "Q1", "A string of area " + sci(A, 2) + " m{^2} and Young modulus " + sci(E, 2) + " Pa is " + f(L, 2) + " m long. Find its extension under a tension of " + f(Tn, 1) + " N.");
  sett(s, "Ans1", "Stress = " + sci(st, 3) + " Pa; strain = " + sig(sn, 3) + "; extension = " + sig(sn * L, 2) + " m");
  const d = RIj(20, 40), C = RIj(50, 150), B = RIj(15, 30), k = pick(2, 3);
  sett(s, "Q2", "At " + d + " cm a detector reads " + C + " counts per minute; background is " + B + " per minute. Predict the count rate at " + d * k + " cm (gamma source, inverse square law).");
  sett(s, "Ans2", "(" + C + " {neg} " + B + ") {div} " + k * k + " + " + B + " = " + f((C - B) / (k * k) + B, 1) + " counts per minute");
  const a = pick(2, 3), b = pick(2, 3, 4);
  sett(s, "Q3", "A force " + a + "F is applied to a spring of stiffness " + b + "k. The original spring (F, k) stored energy E. Find the new energy.");
  sett(s, "Ans3", "E = F{^2}/2k: " + a + "{^2} {div} " + b + " = " + sig(a * a / b, 3) + "E");
  const m = pick(4, 9, 16, 0.25);
  sett(s, "Q4", "A pendulum's length is multiplied by " + n(m) + ". What happens to its frequency?");
  sett(s, "Ans4", "f {prop} 1/{sqrt}l: f {div} {sqrt}" + n(m) + " = " + sig(1 / Math.sqrt(m), 3) + "f");
  const dm = RSj(0.005, 0.03, 0.0001);
  sett(s, "Q5", "A fusion reaction has a mass defect of " + dm.toFixed(4) + " u. Find the energy released in MeV.");
  sett(s, "Ans5", dm.toFixed(4) + " {x} 1.66 {x} 10{^-27} {x} (3.00 {x} 10{^8}){^2} = " + sci(dm * 1.66e-27 * 9e16, 3) + " J = " + sig(dm * 1.66e-27 * 9e16 / 1.6e-13, 3) + " MeV");
  const lam = RIj(400, 700), N = pick(300, 400, 500, 600), dd = 1 / (N * 1e3), r = dd / (lam * 1e-9);
  sett(s, "Q6", "Light of " + lam + " nm falls on a grating with " + N + " lines per mm. What is the highest order visible?");
  sett(s, "Ans6", "d = " + sci(dd, 3) + " m; d/{lam} = " + f(r, 2) + ", so the highest order is " + Math.floor(r));
}
function genexit(s) {
  const L = RIj(55, 75), lp = RIj(1, 4), v = RIj(100, 200), lam = 2 * L / lp;
  sett(s, "Q1", "A " + L + " cm string vibrates with " + lp + " loop" + (lp > 1 ? "s" : "") + ". The wave speed is " + v + " m s{^-1}. Find the frequency.");
  sett(s, "Ans1", "{lam} = 2 {x} " + L + " {div} " + lp + " = " + f(lam, 1) + " cm;  f = " + v + " {div} " + f(lam / 100, 3) + " = " + sig(v / (lam / 100), 3) + " Hz");
  const T = RIj(1500, 3500);
  sett(s, "Q2", "Find the peak wavelength emitted by a black body at " + T + " K.");
  sett(s, "Ans2", "{lam}(max) = 2.898 {x} 10{^-3} {div} " + T + " = " + sci(2.898e-3 / T, 3) + " m");
  const h = pick(4.47, 1.25, 0.704, 5.73), t = RSj(0.5, 6, 0.1);
  sett(s, "Q3", "A nuclide has a half-life of " + n(h) + " billion years. What fraction remains after " + f(t, 1) + " billion years?");
  sett(s, "Ans3", "N/N{sub0} = e^({neg}λt) = e^({neg}0.693 {x} " + f(t, 1) + " {div} " + n(h) + ") = " + sig(Math.exp(-Math.LN2 * t / h), 3));
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  const q1 = pick(["State the condition for simple harmonic motion.", "Acceleration {prop} displacement, directed towards equilibrium"], ["Write the equation for the maximum speed of an object in SHM.", "v(max) = {w}A"]);
  const q2 = pick(["Write the equation for the period of a circular orbit of radius r about mass M.", "T{^2} = 4{pi}{^2}r{^3}/GM"], ["Write the equation for the gravitational potential at distance r from mass M.", "V = {neg}GM/r"]);
  const m = RSj(0.1, 0.5, 0.01), dT = RIj(10, 60), L = RIj(50, 80), lp = RIj(1, 4), h = pick([4.47e9, "4.47 {x} 10{^9} years", "year"], [5730, "5730 years", "year"], [8.0, "8.0 days", "day"], [1600, "1600 years", "year"]);
  return DN([q1, q2, ["How much energy heats " + f(m, 2) + " kg of water (c = 4200 J kg{^-1} K{^-1}) by " + dT + " K?", "{D}E = mc{D}{th} = " + f(m, 2) + " {x} 4200 {x} " + dT + " = " + sig(m * 4200 * dT, 3) + " J"],
    ["A string vibrates with " + lp + " loop" + (lp > 1 ? "s" : "") + " along " + L + " cm. Find the wavelength.", "Each loop is {lam}/2: {lam} = 2 {x} " + L + " {div} " + lp + " = " + sig(2 * L / lp, 3) + " cm"],
    ["Find the decay constant for a half-life of " + h[1] + ".", "{lam} = ln 2 {div} t{half} = " + sci(Math.LN2 / h[0], 3) + " " + h[2] + "{^-1}"]]);
}
function genh13(s) {
  const q1 = HQ("Which process increases stability for a small nucleus X and a large nucleus Y?", ["X fission, Y fission", "X fission, Y fusion", "X fusion, Y fission", "X fusion, Y fusion"], 2, "both move towards iron, the peak of the curve");
  const d = RIj(2, 4) * 10, k = pick(2, 3), B = RIj(15, 30), net = RIj(4, 10) * k * k, C = net + B, right = net / (k * k) + B;
  const [o, ci] = NUMOPTS(right, [C / k, C / (k * k), net / k + B, C / k + B, right + B], x => sig(x, 3));
  const q2 = HQ(C + " counts/min at " + d + " cm; background " + B + "/min. The expected count at " + d * k + " cm is", o, ci, "(" + C + " {neg} " + B + ") {div} " + k * k + " + " + B + " = " + sig(right, 3));
  return [q1, q2];
}

const M={COFFEE:gencoffee,SHADOW:genshadow,STRIP:genstrip,GUITAR:genguitar,BULB:genbulb,URAN:genuran,GRAV:gengrav,PHOTO:genphoto,FUSE:genfuse,PLASMA:genplasma,MIX:genmix,EXIT:genexit,DONOW:gendonow,H13:genh13};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['20p3']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  p = clng(instr(1,t,"{"));
  D1: while ((p>0)) {
    q = clng(instr(p,t,"}"));
    if ((q==0)) {
      break D1;
    }
    tok = mid(t,(p+1),((q-p)-1));
    rep = tok2(tok);
    t = cat(left(t,(p-1)),rep,mid(t,(q+1)));
    p = clng(instr((p+len(rep)),t,"{"));
  }
  __r = replace(t,"|",vbcr);
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  _sc0 = tok;
  if (false) {
  } else if ((_sc0=="x")) {
    __r = chrw(215);
  } else if ((_sc0=="div")) {
    __r = chrw(247);
  } else if ((_sc0=="deg")) {
    __r = chrw(176);
  } else if ((_sc0=="th")) {
    __r = chrw(952);
  } else if ((_sc0=="w")) {
    __r = chrw(969);
  } else if ((_sc0=="rho")) {
    __r = chrw(961);
  } else if ((_sc0=="mu")) {
    __r = chrw(956);
  } else if ((_sc0=="Ohm")) {
    __r = chrw(937);
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="D")) {
    __r = chrw(916);
  } else if ((_sc0=="sub0")) {
    __r = chrw(8320);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="23")) {
    __r = chrw(8532);
  } else if ((_sc0=="13")) {
    __r = chrw(8531);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="mdash")) {
    __r = chrw(8212);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="lam")) {
    __r = chrw(955);
  } else if ((_sc0=="eps")) {
    __r = chrw(949);
  } else if ((_sc0=="eta")) {
    __r = chrw(951);
  } else if ((_sc0=="phi")) {
    __r = chrw(966);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="frac14")) {
    __r = chrw(188);
  } else if ((_sc0=="sig")) {
    __r = chrw(963);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="lang")) {
    __r = chrw(10216);
  } else if ((_sc0=="rang")) {
    __r = chrw(10217);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else {
    __r = cat("{",tok,"}");
  }
  return __r;
}

function sup(e) {
  let i = 0, c = "", r = "", _ef1 = undefined, _sc0 = undefined, __r = "";
  F1: for (i = 1, _eF1 = len(e); i<=_eF1; i += 1) {
    c = mid(e,i,1);
    _sc0 = c;
    if (false) {
    } else if ((_sc0=="-")) {
      r = cat(r,chrw(8315));
    } else if ((_sc0=="+")) {
      r = cat(r,chrw(8314));
    } else if ((_sc0=="0")) {
      r = cat(r,chrw(8304));
    } else if ((_sc0=="1")) {
      r = cat(r,chrw(185));
    } else if ((_sc0=="2")) {
      r = cat(r,chrw(178));
    } else if ((_sc0=="3")) {
      r = cat(r,chrw(179));
    } else {
      r = cat(r,({'4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','t':'ᵗ','x':'ˣ','i':'ⁱ','k':'ᵏ','r':'ʳ','m':'ᵐ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','p':'ᵖ','s':'ˢ','y':'ʸ','(':'⁽',')':'⁾','=':'⁼'})[c]??c);
    }
  }
  __r = r;
  return __r;
}

function rd(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function f(x, dp) {
  dp = clng(dp);
  let v = 0, s = "", __r = "";
  v = rd(x,dp);
  if ((dp>0)) {
    s = format(abs(v),cat("0.",string(dp,"0")));
  } else {
    s = format(abs(v),"0");
  }
  if ((v<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function n(x) {
  let s = "", __r = "";
  s = format(abs(x),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function expo(x) {
  let __r = 0;
  __r = clng(int(((log(abs(x))/log(10))+0.000000001)));
  return __r;
}

function sci(x, sf) {
  sf = clng(sf);
  let e = 0, m = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  e = clng(expo(x));
  m = (x/Math.pow(10,e));
  if ((abs(rd(m,(sf-1)))>=10)) {
    m = (m/10);
    e = clng((e+1));
  }
  __r = cat(f(m,(sf-1))," ",chrw(215)," 10",sup(cstr(e)));
  return __r;
}

function sig(x, sf) {
  sf = clng(sf);
  let e = 0, dp = 0, k = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  if (((abs(x)<0.01)||(abs(x)>=10000))) {
    __r = sci(x,sf);
    return __r;
  }
  e = clng(expo(x));
  dp = clng(((sf-1)-e));
  if ((dp<=0)) {
    k = Math.pow(10,(((e-sf)+1)));
    __r = f(((sgn(x)*int(((abs(x)/k)+0.5)))*k),0);
  } else {
    __r = f(x,dp);
  }
  return __r;
}

function ri(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng((int(((((b-a)+1))*rnd()))+a));
  return __r;
}

function rs(a, b, st) {
  let __r = 0;
  __r = rd((a+(st*int((((int(((((b-a))/st)+0.5))+1))*rnd())))),6);
  return __r;
}

function deg2rad(d) {
  let __r = 0;
  __r = ((d*3.14159265358979)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}


// June 2020 Paper 3: generators written from the worked examples on the slides (the file arrived without macros)
const PI = Math.PI;
function genterm(s) {
  const fps = pick(30, 50, 60, 120, 240), k = RIj(2, 6), v0 = RSj(3, 12, 0.5), d = rd(v0 * k / fps * 100, 1), fr = fps - pick(1, 2);
  const t = k / fps, v = d / 100 / t, vr = d / 100 / (k / fr), pc = (v - vr) / vr * 100;
  sett(s, "QText", "A phone camera records " + fps + " images per second. Once the ball reaches terminal velocity, it falls " + f(d, 1) + " cm in " + k + " frame intervals.|(a) Find the time taken.   (b) Find the terminal velocity.   (c) If the frame rate were really " + fr + " images per second, how would the answer change?");
  setsteps(s, ["(a) Each interval is 1/" + fps + " s, so t = " + k + " {div} " + fps + " = " + sig(t, 3) + " s",
    "(b) v = d/t = " + f(d / 100, 3) + " {div} " + sig(t, 3) + " = " + sig(v, 3) + " m s{^-1}",
    "(c) Fewer frames per second means a longer real time: v = " + sig(vr, 3) + " m s{^-1}, so the value calculated was " + sig(pc, 2) + "% too large (a systematic error)"]);
}
function genpend(s) {
  const gg = RSj(9.3, 10.3, 0.01), h = RSj(2, 3.5, 0.01), d2 = RSj(0.5, 1.2, 0.05);
  const c = rd(4 * PI * PI * h / gg, 1), T2 = rd(c - 4 * PI * PI / gg * d2, 1), m = (T2 - c) / d2, g2 = 4 * PI * PI / -m, h2 = c / -m;
  sett(s, "QText", "A pendulum hangs from a support at unknown height h. A student plots T{^2} against d, the height of the bob above the floor. The best-fit line passes through (0, " + f(c, 1) + " s{^2}) and (" + f(d2, 2) + " m, " + f(T2, 1) + " s{^2}).|(a) Show that T{^2} = {neg}(4{pi}{^2}/g)d + (4{pi}{^2}/g)h.   (b) Find g.   (c) Find h.");
  setsteps(s, ["(a) T = 2{pi}{sqrt}(l/g) with l = h {neg} d: T{^2} = (4{pi}{^2}/g)(h {neg} d) = {neg}(4{pi}{^2}/g)d + (4{pi}{^2}/g)h",
    "Gradient = (" + f(T2, 1) + " {neg} " + f(c, 1) + ") {div} (" + f(d2, 2) + " {neg} 0) = " + f(m, 2) + " s{^2} m{^-1}",
    "(b) Gradient = {neg}4{pi}{^2}/g, so g = 4{pi}{^2} {div} " + f(-m, 2) + " = " + sig(g2, 3) + " m s{^-2}",
    "(c) Intercept = 4{pi}{^2}h/g = (size of the gradient) {x} h, so h = " + f(c, 1) + " {div} " + f(-m, 2) + " = " + sig(h2, 3) + " m"]);
}
function genlight(s) {
  const I = RIj(15, 35), t = RSj(5, 10, 0.5), V = RSj(1.5, 4, 0.1), d = RSj(8, 14, 0.5), H = RIj(20, 40), top = RSj(1, 2, 0.5);
  const A = PI * (d / 1000) ** 2 / 4, Hs = H + RSj(-4, 4, 0.5), L = Hs + top, R = rd(L * 1.7e-8 / A * 1000, 2), l = R / 1000 * A / 1.7e-8;
  const Q = I * 1e3 * t * 1e-3, W = Q * V * 1e6, sh = l - top;
  sett(s, "QText", "Lightning delivers " + I + " kA for " + f(t, 1) + " ms through a p.d. of " + f(V, 1) + " MV. The copper lightning conductor (diameter " + f(d, 1) + " mm, resistance " + f(R, 2) + " m{Ohm}, {rho} = 1.7 {x} 10{^-8} {Ohm} m) runs from the base to " + f(top, 1) + " m above the top of a statue said to be over " + H + " m high.|(a) Find the charge and the energy transferred.   (b) Find the length of the conductor.   (c) Is the claim about the statue's height valid?");
  setsteps(s, ["Q = It = " + I + " {x} 10{^3} {x} " + f(t, 1) + " {x} 10{^-3} = " + sig(Q, 3) + " C",
    "(a) W = QV = " + sig(Q, 3) + " {x} " + f(V, 1) + " {x} 10{^6} = " + sci(W, 2) + " J",
    "(b) A = {pi}d{^2}/4 = " + sci(A, 3) + " m{^2};  l = RA/{rho} = " + f(R, 2) + " {x} 10{^-3} {x} " + sci(A, 3) + " {div} 1.7 {x} 10{^-8} = " + f(l, 1) + " m",
    "(c) Statue height = " + f(l, 1) + " {neg} " + f(top, 1) + " = " + f(sh, 1) + " m: " + (sh > H ? "over " + H + " m, so the claim is valid" : "NOT over " + H + " m, so the claim is false")]);
}
function genlatent(s) {
  const L0 = pick(2.26, 2.1, 2.0), V = RSj(10, 25, 0.5), I = RSj(5, 12, 0.5), t = pick(300, 600, 900), m1 = RIj(180, 260);
  const P = V * I, dm = Math.round(P * t / (L0 * 1e6 * RSj(0.9, 0.98, 0.01)) * 1000), m2 = m1 - dm, rate = dm / 1000 / t, L = P / rate;
  const opts = [[2.26, "pure water"], [2.1, "weak salt solution"], [2.0, "strong salt solution"]], best = opts.reduce((a, b) => Math.abs(b[0] - L / 1e6) < Math.abs(a[0] - L / 1e6) ? b : a);
  sett(s, "QText", "A heater (" + f(V, 1) + " V, " + f(I, 1) + " A) keeps a liquid boiling. Its mass falls from " + m1 + " g to " + m2 + " g in " + t + " s. Latent heats: pure water 2.26, weak salt solution 2.10, strong salt solution 2.00 MJ kg{^-1}.|(a) Find the rate of mass loss.   (b) Find L.   (c) What is the liquid, and how reliable is this conclusion?");
  setsteps(s, ["(a) {D}m/{D}t = (" + m1 + " {neg} " + m2 + ") {x} 10{^-3} {div} " + t + " = " + sci(rate, 3) + " kg s{^-1}",
    "P = VI = " + f(V, 1) + " {x} " + f(I, 1) + " = " + sig(P, 3) + " W",
    "(b) L = P {div} ({D}m/{D}t) = " + sig(P, 3) + " {div} " + sci(rate, 3) + " = " + sci(L, 3) + " J kg{^-1}",
    "Closest to " + best[1] + " (" + f(best[0], 2) + " MJ kg{^-1})",
    "(c) But heat is lost to the surroundings, so the true L is SMALLER than calculated: the conclusion is uncertain"]);
}
function genthom(s) {
  const V = RIj(15, 50) * 10, B = RSj(0.8, 2.5, 0.1) * 1e-3, em = RSj(1.68, 1.84, 0.01) * 1e11;
  const v0 = Math.sqrt(2 * em * V), E = +(v0 * B).toPrecision(2), v = E / B, em2 = v * v / (2 * V), pc = Math.abs(em2 - 1.76e11) / 1.76e11 * 100;
  sett(s, "QText", "Electrons are accelerated through " + V + " V and pass undeflected through crossed fields: E = " + sci(E, 2) + " V m{^-1} and B = " + sci(B, 2) + " T.|(a) Find the speed of the electrons.   (b) Find the specific charge e/m.   (c) Compare with the accepted 1.76 {x} 10{^11} C kg{^-1}.");
  setsteps(s, ["(a) Undeflected: Bev = eE, so v = E/B = " + sci(E, 2) + " {div} " + sci(B, 2) + " = " + sci(v, 3) + " m s{^-1}",
    "eV = {half}mv{^2}, so e/m = v{^2}/2V",
    "(b) e/m = (" + sci(v, 3) + "){^2} {div} (2 {x} " + V + ") = " + sci(em2, 3) + " C kg{^-1}",
    "(c) Difference = " + sig(pc, 2) + "% from the accepted value"]);
}
function gencool(s) {
  const room = RIj(18, 25), th0 = RIj(85, 98), b = RSj(5, 12, 0.1) * 1e-4, dt = pick(60, 100, 120, 150);
  const ts = [0, 1, 2, 3, 4].map(i => i * dt), th = ts.map(t => Math.round(room + (th0 - room) * Math.exp(-b * t))), dth = th.map(x => x - room), ln = dth.map(x => Math.log(x));
  const gr = (ln[4] - ln[0]) / ts[4];
  sett(s, "QText", "Water cools in a room at " + room + " {deg}C. Its temperatures at t = " + ts.slice(0, 4).join(", ") + " and " + ts[4] + " s are " + th.join(", ") + " {deg}C. Theory: {D}{th} = {D}{th}{sub0}e^({neg}bt).|(a) Process the data for a graph of ln {D}{th} against t.   (b) Explain why it is a straight line.   (c) Find b.");
  setsteps(s, ["{D}{th} = {th} {neg} " + room + ": " + dth.join(", "),
    "(a) ln {D}{th}: " + ln.map(x => f(x, 3)).join(", "),
    "(b) ln {D}{th} = ln {D}{th}{sub0} {neg} bt: like y = mx + c, gradient {neg}b",
    "Gradient = (" + f(ln[4], 3) + " {neg} " + f(ln[0], 3) + ") {div} " + ts[4] + " = " + sci(gr, 2) + " s{^-1}",
    "(c) b = " + sci(-gr, 2) + " s{^-1}"]);
}
function gentube(s) {
  const fq = RSj(2, 4.5, 0.05), vs = RIj(320, 360), d = rd(vs / fq / 1000 / 2 * 100, 1), lam = 2 * d / 100, v = fq * 1000 * lam, pc = Math.abs(v - 340) / 340 * 100;
  sett(s, "QText", "A loudspeaker at " + f(fq, 2) + " kHz sets up a standing wave in a tube. Sand collects in heaps whose centres are " + f(d, 1) + " cm apart.|(a) Why does the sand collect in heaps?   (b) Find the wavelength.   (c) Is the data consistent with a speed of sound of 340 m s{^-1}?");
  setsteps(s, ["(a) Sand is shaken away from antinodes and collects at the nodes",
    "(b) Adjacent nodes are {lam}/2 apart: {lam} = 2 {x} " + f(d / 100, 3) + " = " + f(lam, 3) + " m",
    "v = f{lam} = " + f(fq, 2) + " {x} 10{^3} {x} " + f(lam, 3) + " = " + sig(v, 3) + " m s{^-1}",
    "(c) Difference from 340 = " + sig(pc, 2) + "%: " + (pc <= 5 ? "CONSISTENT (within 5%)" : "NOT consistent (more than 5%)")]);
}
function genspring(s) {
  const nl = RIj(12, 25), w0 = RSj(12, 18, 0.1), dd = RSj(2, 3, 0.01), w = [0, 1, 2, 3].map(() => rd(w0 + RSj(-0.1, 0.1, 0.1), 1)), dm = 0.5;
  const mean = w.reduce((a, b) => a + b) / 4, hr = (Math.max(...w) - Math.min(...w)) / 2 || 0.05, l = PI * mean, pl = hr / mean * 100;
  const L = nl * l / 1000, V = L * PI * (dd / 1000) ** 2 / 4, m = rd(V * RSj(7400, 8100, 10) * 1000, 1), rho = m / 1000 / V, pm = dm / m * 100, pd = 0.005 / dd * 100, pr = pl + pm + 2 * pd;
  sett(s, "QText", "A spring has " + nl + " loops of steel wire. Loop widths w: " + w.map(x => f(x, 1)).join(", ") + " mm; each loop length is {pi}w. Wire diameter " + f(dd, 2) + " mm (micrometer, {pm}0.005 mm); mass " + f(m, 1) + " {pm} 0.5 g.|(a) Find the length of one loop and its % uncertainty.   (b) Find the density of steel and its % uncertainty.   (c) Does it agree with 7800 kg m{^-3}?");
  setsteps(s, ["Mean w = " + f(mean, 2) + " mm; l = {pi}w = " + f(l, 1) + " mm",
    "(a) Half range = " + f(hr, 2) + " mm, so % in l = " + sig(pl, 2) + "%",
    "L = " + nl + " {x} " + f(l, 1) + " mm = " + f(L, 3) + " m;  V = L {x} {pi}d{^2}/4 = " + sci(V, 3) + " m{^3}",
    "{rho} = m/V = " + f(m / 1000, 4) + " {div} " + sci(V, 3) + " = " + sig(rho, 3) + " kg m{^-3}",
    "(b) % in {rho} = " + sig(pl, 2) + " + " + sig(pm, 2) + " + 2 {x} " + f(pd, 2) + " = " + sig(pr, 2) + "%  (d is squared)",
    "(c) {rho} = " + sig(rho, 3) + " {pm} " + sig(rho * pr / 100, 2) + " kg m{^-3}: " + (Math.abs(rho - 7800) <= rho * pr / 100 ? "AGREES with 7800" : "does NOT agree with 7800")]);
}
function gensun(s) {
  const R = RSj(5, 9, 0.01) * 1e8, T = RIj(50, 65) * 100, d = RSj(1, 2.5, 0.01) * 1e11, claim = pick(1, 1.5, 2, 3), eff = pick(15, 20, 25), Is = RIj(120, 250), P = pick(50, 100, 200);
  const L = 4 * PI * R * R * 5.67e-8 * T ** 4, I = L / (4 * PI * d * d), A = P * 1e9 / (eff / 100 * Is), fr = A / (4 * PI * 6.4e6 ** 2) * 100;
  sett(s, "QText", "A star of radius " + sci(R, 3) + " m and surface temperature " + T + " K is " + sci(d, 3) + " m from a planet. An advert claims the intensity reaching the planet is over " + n(claim) + " kW m{^-2}. Solar panels (" + eff + "% efficient) receive an average of " + Is + " W m{^-2} at the surface of an Earth-sized planet (radius 6.4 {x} 10{^6} m).|(a) Find the luminosity.   (b) Find the intensity at the planet. Is the claim valid?   (c) What fraction of the surface is needed to generate " + P + " GW?");
  setsteps(s, ["(a) L = 4{pi}r{^2}{sig}T{^4} = 4{pi} {x} (" + sci(R, 3) + "){^2} {x} 5.67 {x} 10{^-8} {x} " + T + "{^4} = " + sci(L, 3) + " W",
    "I = L/4{pi}d{^2} = " + sci(L, 3) + " {div} 4{pi}(" + sci(d, 3) + "){^2} = " + sig(I, 3) + " W m{^-2}",
    "(b) " + sig(I / 1000, 3) + " kW m{^-2} " + (I / 1000 > claim ? "> " + n(claim) + ": the claim is valid" : "< " + n(claim) + ": the claim is NOT valid"),
    "Area = P {div} (efficiency {x} I) = " + P + " {x} 10{^9} {div} (" + f(eff / 100, 2) + " {x} " + Is + ") = " + sci(A, 3) + " m{^2}",
    "(c) Fraction of 4{pi}(6.4 {x} 10{^6}){^2} = " + sci(fr, 2) + "%"]);
}
function genmix(s) {
  const Th = pick(12, 24, 48), M = 6e24, r = Math.cbrt(6.67e-11 * M * (Th * 3600) ** 2 / (4 * PI * PI));
  sett(s, "Q1", "Find the height above the Earth (M = 6.00 {x} 10{^24} kg, R = 6.4 {x} 10{^6} m) of a satellite with a period of " + Th + " hours.");
  sett(s, "Ans1", "r = ∛(GMT{^2}/4{pi}{^2}) = " + sci(r, 3) + " m;  h = " + sci(r - 6.4e6, 2) + " m");
  const V = RIj(15, 50) * 10, v = Math.sqrt(2 * RSj(1.7, 1.82, 0.01) * 1e11 * V);
  sett(s, "Q2", "Electrons accelerated through " + V + " V reach " + sci(v, 3) + " m s{^-1}. Find e/m.");
  sett(s, "Ans2", "e/m = v{^2}/2V = " + sci(v * v / (2 * V), 3) + " C kg{^-1}");
  const w0 = RSj(10, 20, 0.1), rr = [0, 1, 2].map(() => rd(w0 + RSj(-0.2, 0.2, 0.1), 1)), mean = rr.reduce((a, b) => a + b) / 3, hr = (Math.max(...rr) - Math.min(...rr)) / 2 || 0.05;
  sett(s, "Q3", "Readings: " + rr.map(x => f(x, 1)).join(", ") + " mm. Find the mean and the % uncertainty (half the range).");
  sett(s, "Ans3", "Mean = " + f(mean, 2) + " mm; half range = " + f(hr, 2) + " mm; % = " + sig(hr / mean * 100, 2) + "%");
  const I = RIj(15, 35), t = RSj(5, 10, 0.5), Vl = RSj(1.5, 4, 0.1);
  sett(s, "Q4", "Lightning carries " + I + " kA for " + f(t, 1) + " ms across " + f(Vl, 1) + " MV. Find the energy transferred.");
  sett(s, "Ans4", "Q = It = " + sig(I * t, 3) + " C;  W = QV = " + sci(I * t * Vl * 1e6, 2) + " J");
  const fq = RSj(2, 4.5, 0.05), d = rd(RIj(320, 360) / fq / 20, 1);
  sett(s, "Q5", "Sand heaps are " + f(d, 1) + " cm apart in a tube driven at " + f(fq, 2) + " kHz. Find the speed of sound.");
  sett(s, "Ans5", "{lam} = 2d = " + f(2 * d / 100, 3) + " m;  v = f{lam} = " + sig(fq * 1000 * 2 * d / 100, 3) + " m s{^-1}");
  const d0 = RIj(55, 80), b = RSj(5, 12, 1) * 1e-4, tt = pick(300, 600, 900);
  sett(s, "Q6", "{D}{th} = {D}{th}{sub0}e^({neg}bt) with {D}{th}{sub0} = " + d0 + " {deg}C and b = " + sci(b, 2) + " s{^-1}. Find {D}{th} after " + tt + " s.");
  sett(s, "Ans6", "{D}{th} = " + d0 + " {x} e^({neg}" + sci(b, 2) + " {x} " + tt + ") = " + f(d0 * Math.exp(-b * tt), 1) + " {deg}C");
}
function genexit(s) {
  const pl = RSj(0.3, 1, 0.1), pm = RSj(0.5, 2.5, 0.1), pd = RSj(0.1, 0.5, 0.1);
  sett(s, "Q1", "{rho} = m/(L{pi}d{^2}/4). The % uncertainties are L " + f(pl, 1) + "%, m " + f(pm, 1) + "%, d " + f(pd, 1) + "%. Find the % uncertainty in {rho}.");
  sett(s, "Ans1", f(pl, 1) + " + " + f(pm, 1) + " + 2 {x} " + f(pd, 1) + " = " + f(pl + pm + 2 * pd, 1) + "%");
  const E = RSj(0.8, 3, 0.1) * 1e4, B = RSj(0.8, 2.5, 0.1) * 1e-3;
  sett(s, "Q2", "Electrons pass undeflected through E = " + sci(E, 2) + " V m{^-1} and B = " + sci(B, 2) + " T. Find their speed.");
  sett(s, "Ans2", "v = E/B = " + sci(E / B, 3) + " m s{^-1}");
  const fq = RSj(2, 4.5, 0.05), d = rd(RIj(320, 360) / fq / 20, 1);
  sett(s, "Q3", "Nodes are " + f(d, 1) + " cm apart in a " + f(fq, 2) + " kHz standing sound wave. Find the speed of sound.");
  sett(s, "Ans3", "v = f {x} 2d = " + f(fq, 2) + " {x} 10{^3} {x} " + f(2 * d / 100, 3) + " = " + sig(fq * 1000 * 2 * d / 100, 3) + " m s{^-1}");
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  const q1 = pick(["Define precision and accuracy.", "Precision: small spread of readings. Accuracy: close to the true value."], ["What is a systematic error? Give an example.", "An error that shifts every reading the same way, e.g. a zero error on a micrometer"]);
  const q2 = pick(["If T = 2{pi}{sqrt}(l/g), what graph gives a straight line through the origin?", "T{^2} against l: gradient 4{pi}{^2}/g"], ["If T = 2{pi}{sqrt}(m/k), what graph gives a straight line through the origin?", "T{^2} against m: gradient 4{pi}{^2}/k"]);
  const d = RSj(1, 4, 0.01), pw = pick(2, 3), pc = 0.005 / d * 100;
  const q4 = pick(["What is true of the forces on a ball at terminal velocity?", "Weight = drag: resultant force zero, so constant velocity"], ["Why does a falling ball's acceleration decrease before it reaches terminal velocity?", "Drag increases with speed, so the resultant force decreases"]);
  const q5 = pick(["Take natural logs of y = Ae^({neg}bt).", "ln y = ln A {neg} bt"], ["Take natural logs of N = N{sub0}e^({neg}{lam}t).", "ln N = ln N{sub0} {neg} {lam}t"]);
  return DN([q1, q2, ["d = " + f(d, 2) + " mm measured with a micrometer ({pm}0.005 mm). Find the % uncertainty in d{^" + pw + "}.", "0.005/" + f(d, 2) + " = " + sig(pc, 2) + "%; {x} " + pw + " = " + sig(pc * pw, 2) + "%"], q4, q5]);
}
function genh12(s) {
  const L = RSj(0.3, 1, 0.1), m = RSj(0.5, 2.5, 0.1), d = RSj(0.1, 0.5, 0.1), right = L + m + 2 * d;
  const [o, ci] = NUMOPTS(right, [L + m + d, L + m + 4 * d, L + m - 2 * d, 2 * (L + m + d)], x => f(x, 1) + "%");
  const q1 = HQ("{rho} = m/(L{pi}d{^2}/4). Uncertainties: L " + f(L, 1) + "%, m " + f(m, 1) + "%, d " + f(d, 1) + "%. The uncertainty in {rho} is", o, ci, f(L, 1) + " + " + f(m, 1) + " + 2 {x} " + f(d, 1));
  const q2 = HQ("Sand in a tube with a standing sound wave collects at the", ["antinodes", "nodes", "ends only", "middle only"], 1, "it is shaken away from the antinodes");
  return [q1, q2];
}

const M={TERM:genterm,PEND:genpend,LIGHT:genlight,LATENT:genlatent,THOM:genthom,COOL:gencool,TUBE:gentube,SPRING:genspring,SUN:gensun,MIX:genmix,EXIT:genexit,DONOW:gendonow,H12:genh12};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['21p1']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  p = clng(instr(1,t,"{"));
  D1: while ((p>0)) {
    q = clng(instr(p,t,"}"));
    if ((q==0)) {
      break D1;
    }
    tok = mid(t,(p+1),((q-p)-1));
    rep = tok2(tok);
    t = cat(left(t,(p-1)),rep,mid(t,(q+1)));
    p = clng(instr((p+len(rep)),t,"{"));
  }
  __r = replace(t,"|",vbcr);
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  _sc0 = tok;
  if (false) {
  } else if ((_sc0=="x")) {
    __r = chrw(215);
  } else if ((_sc0=="div")) {
    __r = chrw(247);
  } else if ((_sc0=="deg")) {
    __r = chrw(176);
  } else if ((_sc0=="th")) {
    __r = chrw(952);
  } else if ((_sc0=="w")) {
    __r = chrw(969);
  } else if ((_sc0=="rho")) {
    __r = chrw(961);
  } else if ((_sc0=="mu")) {
    __r = chrw(956);
  } else if ((_sc0=="Ohm")) {
    __r = chrw(937);
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="D")) {
    __r = chrw(916);
  } else if ((_sc0=="sub0")) {
    __r = chrw(8320);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="23")) {
    __r = chrw(8532);
  } else if ((_sc0=="13")) {
    __r = chrw(8531);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="mdash")) {
    __r = chrw(8212);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="lam")) {
    __r = chrw(955);
  } else if ((_sc0=="eps")) {
    __r = chrw(949);
  } else if ((_sc0=="eta")) {
    __r = chrw(951);
  } else if ((_sc0=="phi")) {
    __r = chrw(966);
  } else if ((_sc0=="nu")) {
    __r = chrw(957);
  } else if ((_sc0=="alpha")) {
    __r = chrw(945);
  } else if ((_sc0=="beta")) {
    __r = chrw(946);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="frac14")) {
    __r = chrw(188);
  } else if ((_sc0=="sig")) {
    __r = chrw(963);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="lang")) {
    __r = chrw(10216);
  } else if ((_sc0=="rang")) {
    __r = chrw(10217);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else {
    __r = cat("{",tok,"}");
  }
  return __r;
}

function sup(e) {
  let i = 0, c = "", r = "", _ef1 = undefined, _sc0 = undefined, __r = "";
  F1: for (i = 1, _eF1 = len(e); i<=_eF1; i += 1) {
    c = mid(e,i,1);
    _sc0 = c;
    if (false) {
    } else if ((_sc0=="-")) {
      r = cat(r,chrw(8315));
    } else if ((_sc0=="+")) {
      r = cat(r,chrw(8314));
    } else if ((_sc0=="0")) {
      r = cat(r,chrw(8304));
    } else if ((_sc0=="1")) {
      r = cat(r,chrw(185));
    } else if ((_sc0=="2")) {
      r = cat(r,chrw(178));
    } else if ((_sc0=="3")) {
      r = cat(r,chrw(179));
    } else {
      r = cat(r,({'4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','t':'ᵗ','x':'ˣ','i':'ⁱ','k':'ᵏ','r':'ʳ','m':'ᵐ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','p':'ᵖ','s':'ˢ','y':'ʸ','(':'⁽',')':'⁾','=':'⁼'})[c]??c);
    }
  }
  __r = r;
  return __r;
}

function rd(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function f(x, dp) {
  dp = clng(dp);
  let v = 0, s = "", __r = "";
  v = rd(x,dp);
  if ((dp>0)) {
    s = format(abs(v),cat("0.",string(dp,"0")));
  } else {
    s = format(abs(v),"0");
  }
  if ((v<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function n(x) {
  let s = "", __r = "";
  s = format(abs(x),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function expo(x) {
  let __r = 0;
  __r = clng(int(((log(abs(x))/log(10))+0.000000001)));
  return __r;
}

function sci(x, sf) {
  sf = clng(sf);
  let e = 0, m = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  e = clng(expo(x));
  m = (x/Math.pow(10,e));
  if ((abs(rd(m,(sf-1)))>=10)) {
    m = (m/10);
    e = clng((e+1));
  }
  __r = cat(f(m,(sf-1))," ",chrw(215)," 10",sup(cstr(e)));
  return __r;
}

function sig(x, sf) {
  sf = clng(sf);
  let e = 0, dp = 0, k = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  if (((abs(x)<0.01)||(abs(x)>=10000))) {
    __r = sci(x,sf);
    return __r;
  }
  e = clng(expo(x));
  dp = clng(((sf-1)-e));
  if ((dp<=0)) {
    k = Math.pow(10,(((e-sf)+1)));
    __r = f(((sgn(x)*int(((abs(x)/k)+0.5)))*k),0);
  } else {
    __r = f(x,dp);
  }
  return __r;
}

function ri(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng((int(((((b-a)+1))*rnd()))+a));
  return __r;
}

function rs(a, b, st) {
  let __r = 0;
  __r = rd((a+(st*int((((int(((((b-a))/st)+0.5))+1))*rnd())))),6);
  return __r;
}

function deg2rad(d) {
  let __r = 0;
  __r = ((d*3.14159265358979)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

function geniss(s) {
  let tm = 0, rk = 0, ts = 0, w = 0, v = 0, a = 0;
  tm = clng(ri(88,100));
  rk = rs(6600,7200,50);
  ts = (tm*60);
  w = ((2*3.14159265358979)/ts);
  v = ((w*rk)*1000);
  a = ((v*v)/((rk*1000)));
  sett(s,"QText",cat("A space station moves in a circular orbit of radius ",n(rk)," km. It completes one orbit in ",tm," minutes.|","(a) Find its angular speed.   (b) Find its orbital speed.   (c) Find its centripetal acceleration.   (d) Are the astronauts weightless?"));
  setsteps(s,array(cat("T = ",tm," {x} 60 = ",n(ts)," s;  r = ",n(rk)," {x} 10{^3} m"),cat("(a) {w} = 2{pi}/T = 2{pi} {div} ",n(ts)," = ",sci(w,3)," rad s{^-1}"),cat("(b) v = {w}r = ",sci(w,3)," {x} ",n(rk)," {x} 10{^3} = ",sig(v,3)," m s{^-1}"),cat("(c) a = v{^2}/r = ",sq(sig(v,3)),"{^2} {div} ",n(rk)," {x} 10{^3} = ",sig(a,2)," m s{^-2}"),cat("(d) No: g there is ",sig(a,2)," N kg{^-1}, so they have weight. It provides the centripetal force; no reaction force, so they feel weightless")));
}

function gengolf(s) {
  let fk = 0, tc = 0, ms = 0, tf = 0, h = 0, j = 0, v = 0, sv = 0, sn = 0, th = 0, xd = 0;
  D1: do {
    fk = rs(3,8,0.5);
    tc = rs(0.3,0.8,0.1);
    ms = 0.046;
    tf = rs(2.5,4.5,0.1);
    h = rs(0,10,0.5);
    v = (((0.5*fk)*tc)/ms);
  } while (!(((((h+(((0.5*g)*tf)*tf)))/((v*tf)))<0.95)));
  j = ((((0.5*fk)*1000)*tc)/1000);
  v = (j/ms);
  sv = (h+(((0.5*g)*tf)*tf));
  sn = (sv/((v*tf)));
  th = ((asin(sn)*180)/3.14159265358979);
  xd = ((v*cos(deg2rad(th)))*tf);
  sett(s,"QText",cat("A golf club exerts a force on a ",f(ms,3)," kg ball that rises steadily from 0 to ",f(fk,1)," kN and falls back to 0, a triangle lasting ",f(tc,1)," ms in total. The ball lands ",f(h,1)," m above where it was hit, ",f(tf,1)," s later. Ignore air resistance.|","(a) Find the impulse and the launch speed.   (b) Find the launch angle.   (c) Find the horizontal distance travelled."));
  setsteps(s,array(cat("(a) Impulse = area under the F{ndash}t graph = {half} {x} ",f(fk,1)," {x} 10{^3} {x} ",f(tc,1)," {x} 10{^-3} = ",sig(j,3)," N s"),cat("Impulse = change in momentum: v = ",sig(j,3)," {div} ",f(ms,3)," = ",sig(v,3)," m s{^-1}"),cat("Vertically, up positive: ",f(h,1)," = ",sig(v,3)," sin {th} {x} ",f(tf,1)," {neg} {half} {x} 9.81 {x} ",f(tf,1),"{^2}"),cat("(b) sin {th} = (",f(h,1)," + ",sig((((0.5*g)*tf)*tf),3),") {div} (",sig(v,3)," {x} ",f(tf,1),") = ",f(sn,3),", {th} = ",f(th,1),"{deg}"),cat("(c) x = v cos {th} {x} t = ",sig(v,3)," {x} cos ",f(th,1),"{deg} {x} ",f(tf,1)," = ",sig(xd,2)," m")));
}

function genleak(s) {
  let c = 0, v0 = 0, v = 0, th = 0, a = 0, d = 0, ts = 0, lg = 0, r = 0, rho = 0, verdict = "";
  c = pick(0.1,0.22,0.47);
  v0 = pick(50,100,200);
  th = clng(ri(10,40));
  v = rd((v0*rs(0.04,0.3,0.01)),0);
  a = (rs(2,8,0.1)*0.001);
  d = (rs(0.3,1,0.1)*0.000001);
  ts = (th*3600);
  lg = log((v0/v));
  r = (ts/(((c*0.000001)*lg)));
  rho = ((r*a)/d);
  if ((rho>100000000000000)) {
    verdict = cat(sci(rho,2)," > 10{^14}: YES");
  } else {
    verdict = cat(sci(rho,2)," < 10{^14}: NO");
  }
  sett(s,"QText",cat("A ",n(c)," {mu}F capacitor is charged to ",n(v0)," V and disconnected. Charge leaks through its plastic insulator: the p.d. falls to ",n(v)," V in ",th," hours. The insulator has area ",sci(a,2)," m{^2} and thickness ",sci(d,2)," m.|","(a) Find the resistance of the insulator.   (b) Find its resistivity.   (c) Is the resistivity greater than 10{^14} {Ohm} m?"));
  setsteps(s,array(cat("t = ",th," {x} 3600 = ",n(ts)," s"),"ln V = ln V{sub0} {neg} t/RC, so R = t {div} (C ln(V{sub0}/V))",cat("(a) R = ",n(ts)," {div} (",n(c)," {x} 10{^-6} {x} ln(",n(v0),"/",n(v),")) = ",sci(r,2)," {Ohm}"),cat("(b) {rho} = RA/d = ",sci(r,2)," {x} ",sci(a,2)," {div} ",sci(d,2)," = ",sci(rho,2)," {Ohm} m"),cat("(c) ",verdict)));
}

function gensolar(s) {
  let e = 0, v = 0, i = 0, npn = 0, ek = 0, pk = 0, vm = 0, ms = 0, r = 0, p = 0, hrs = 0, fd = 0, a = 0;
  e = rs(6,10,0.1);
  v = rd((e*rs(0.55,0.8,0.05)),1);
  i = rs(0.3,0.6,0.05);
  npn = clng((ri(20,50)*10));
  ek = rs(8,15,1);
  pk = rs(3,6,0.5);
  vm = rs(25,40,1);
  ms = rs(300,500,10);
  r = (((e-v))/i);
  p = ((npn*v)*i);
  hrs = ((ek*1000)/p);
  fd = ((pk*1000)/vm);
  a = (fd/ms);
  sett(s,"QText",cat("A solar panel has e.m.f. ",f(e,1)," V and terminal p.d. ",f(v,1)," V when it supplies ",f(i,2)," A. ",npn," such panels in parallel charge a ",n(ek)," kW h battery. The car's ",f(pk,1)," kW motor gives a top speed of ",n(vm)," m s{^-1}; car + driver = ",n(ms)," kg.|","(a) Find the internal resistance.   (b) Find the charging time in hours.   (c) Find the driving force and the initial acceleration."));
  setsteps(s,array(cat("Lost volts = {eps} {neg} V = ",f(e,1)," {neg} ",f(v,1)," = ",f((e-v),1)," V"),cat("(a) r = ",f((e-v),1)," {div} ",f(i,2)," = ",sig(r,2)," {Ohm}"),cat("Power = ",npn," {x} ",f(v,1)," {x} ",f(i,2)," = ",sig(p,3)," W"),cat("(b) t = E/P = ",n(ek)," {x} 1000 W h {div} ",sig(p,3)," W = ",sig(hrs,2)," hours"),cat("(c) P = Fv: F = ",f(pk,1)," {x} 10{^3} {div} ",n(vm)," = ",sig(fd,3)," N;  a = F/m = ",sig(fd,3)," {div} ",n(ms)," = ",sig(a,2)," m s{^-2}"),"Assumes the driving force does not depend on speed (no friction at the start)"));
}

function genalpha(s) {
  let em = 0, k = 0, z = 0, nm = "", ej = 0, top = 0, r = 0;
  em = rs(4,9,0.1);
  k = clng(ri(1,5));
  z = clng(choose(k,79,13,29,47,82));
  nm = choose(k,"gold","aluminium","copper","silver","lead");
  ej = ((em*1000000)*1.6E-19);
  top = ((((8990000000*2)*z)*1.6E-19)*1.6E-19);
  r = (top/ej);
  sett(s,"QText",cat("Alpha particles of kinetic energy ",f(em,1)," MeV are fired at ",nm," nuclei (Z = ",z,"). The nucleus stays at rest.|","(a) Convert the kinetic energy to joules.   (b) Find the distance of closest approach."));
  setsteps(s,array(cat("(a) ",f(em,1)," {x} 10{^6} {x} 1.6 {x} 10{^-19} = ",sci(ej,3)," J"),"At closest approach all the KE has become electric potential energy: E(k) = kQq/r",cat("Q = ",z,"e, q = 2e:  kQq = 8.99 {x} 10{^9} {x} 2 {x} ",z," {x} (1.6 {x} 10{^-19}){^2} = ",sci(top,3)," J m"),cat("(b) r = kQq / E(k) = ",sci(top,3)," {div} ",sci(ej,3)," = ",sci(r,2)," m")));
}

function genlam(s) {
  let ke = 0, k = 0, nm = "", mr = 0, a1 = "", m1 = 0, a2 = "", m2 = 0, ej = 0, mk = 0, kk = 0, tot = 0, keo = 0;
  ke = rs(1,6,0.05);
  k = clng(ri(1,4));
  nm = choose(k,"lambda","sigma-plus","neutral kaon","xi-minus");
  mr = clng(choose(k,1115,1189,498,1322));
  a1 = choose(k,"a proton","a proton","a positive pion","a lambda");
  m1 = clng(choose(k,940,938,140,1115));
  a2 = choose(k,"a pion","a neutral pion","a negative pion","a pion");
  m2 = clng(choose(k,140,135,140,140));
  ej = ((mr*1000000)*1.6E-19);
  mk = (ej/9E+16);
  kk = (ke*1000);
  tot = (mr+kk);
  keo = ((tot-m1)-m2);
  sett(s,"QText",cat("A ",nm," particle (rest mass ",mr," MeV/c{^2}) with kinetic energy ",f(ke,2)," GeV decays into ",a1," (",m1," MeV/c{^2}) and ",a2," (",m2," MeV/c{^2}).|","(a) Find the mass of the ",nm," in kg.   (b) Find the total kinetic energy of the products in MeV."));
  setsteps(s,array(cat("E = ",mr," {x} 10{^6} {x} 1.6 {x} 10{^-19} = ",sci(ej,3)," J"),cat("(a) m = E/c{^2} = ",sci(ej,3)," {div} (3.00 {x} 10{^8}){^2} = ",sci(mk,3)," kg"),cat(f(ke,2)," GeV = ",n(kk)," MeV;  total energy before = ",mr," + ",n(kk)," = ",n(tot)," MeV"),cat("After: ",m1," + ",m2," + E(k) = ",n(tot)),cat("(b) E(k) = ",n(tot)," {neg} ",((m1+m2))," = ",n(keo)," MeV")));
}

function genmult(s) {
  let rm = 0, im = 0, vr = 0, vm = 0, vx = 0, rx = 0;
  rm = rs(100,1000,25);
  im = pick(1,1.6,2,2.5,5);
  vr = pick(5,10,12,20);
  vm = ((im*0.001)*rm);
  if ((vm>=vr)) {
    vr = (vr*4);
  }
  vx = (vr-vm);
  rx = (vx/((im*0.001)));
  sett(s,"QText",cat("A moving-coil meter of resistance ",n(rm)," {Ohm} reads full scale at ",f(im,1)," mA. A multiplier resistor in series turns it into a voltmeter reading up to ",f(vr,1)," V.|","(a) Find the p.d. across the meter at full scale.   (b) Find the p.d. across the multiplier.   (c) Find the multiplier's resistance."));
  setsteps(s,array(cat("(a) V = IR = ",f(im,1)," {x} 10{^-3} {x} ",n(rm)," = ",sig(vm,3)," V"),cat("(b) Series: the p.d.s add, so V = ",f(vr,1)," {neg} ",sig(vm,3)," = ",sig(vx,3)," V"),cat("(c) Same current: R = ",sig(vx,3)," {div} ",f(im,1)," {x} 10{^-3} = ",sig(rx,3)," {Ohm}"),cat("Check: total R = ",f(vr,1)," {div} ",f(im,1)," {x} 10{^-3} = ",sig((vr/((im*0.001))),4)," {Ohm} = ",n(rm)," + ",sig(rx,4))));
}

function genmix(s) {
  let vp = 0, r1 = 0, i1 = 0, r2 = 0, vv = 0, vd = 0, dd = 0, kwh = 0, mr = 0, fk = 0, tc = 0, ms = 0;
  vp = rs(1,12,0.5);
  sett(s,"Q1",cat("An alternating p.d. has a peak value of ",f(vp,1)," V. Find its r.m.s. value."));
  sett(s,"Ans1",cat("V(rms) = V{sub0}/{sqrt}2 = ",f(vp,1)," {div} 1.41 = ",sig((vp/sqr(2)),3)," V"));
  r1 = pick(20,30,60,120,150);
  i1 = rs(0.5,3,0.5);
  r2 = pick(10,40,50,75,100);
  vv = (r1*i1);
  sett(s,"Q2",cat(n(r1)," {Ohm} and ",n(r2)," {Ohm} are in parallel. The current in the ",n(r1)," {Ohm} resistor is ",f(i1,1)," A. Find the total current."));
  sett(s,"Ans2",cat("V = ",f(i1,1)," {x} ",n(r1)," = ",n(vv)," V;  I = ",f(i1,1)," + ",n(vv),"/",n(r2)," = ",sig((i1+(vv/r2)),3)," A"));
  vd = pick(50,100,200,500);
  dd = rs(1,10,0.5);
  sett(s,"Q3",cat("Plates ",f(dd,1)," cm apart have a p.d. of ",n(vd)," V. Find the field strength. What is it if the gap is halved?"));
  sett(s,"Ans3",cat("E = V/d = ",n(vd)," {div} ",f((dd/100),3)," = ",sig((vd/((dd/100))),3)," V m{^-1}; halving d doubles E: ",sig(((2*vd)/((dd/100))),3)," V m{^-1}"));
  kwh = rs(2,60,1);
  sett(s,"Q4",cat("Convert ",n(kwh)," kW h into joules."));
  sett(s,"Ans4",cat(n(kwh)," {x} 1000 W {x} 3600 s = ",sci((kwh*3600000),3)," J"));
  mr = clng(ri(100,2000));
  sett(s,"Q5",cat("Convert ",mr," MeV/c{^2} into kg."));
  sett(s,"Ans5",cat("m = E/c{^2} = ",mr," {x} 10{^6} {x} 1.6 {x} 10{^-19} {div} (3.00 {x} 10{^8}){^2} = ",sci((((mr*1000000)*1.6E-19)/9E+16),3)," kg"));
  fk = rs(2,8,0.5);
  tc = rs(0.2,1,0.1);
  ms = rs(0.04,0.2,0.01);
  sett(s,"Q6",cat("A force rises from 0 to ",f(fk,1)," kN and falls to 0 in ",f(tc,1)," ms (a triangle) on a ",f(ms,3)," kg ball at rest. Find its speed."));
  sett(s,"Ans6",cat("Impulse = {half} {x} ",f((fk*1000),0)," {x} ",f((tc/1000),4)," = ",sig(((0.5*fk)*tc),3)," N s;  v = ",sig(((0.5*fk)*tc),3)," {div} ",f(ms,3)," = ",sig((((0.5*fk)*tc)/ms),3)," m s{^-1}"));
}

function genexit(s) {
  let tm = 0, rk = 0, a = 0, e = 0, v = 0, i = 0, rm = 0, im = 0, vr = 0;
  tm = clng(ri(85,130));
  rk = rs(6500,8000,100);
  a = ((((4*Math.pow(3.14159265358979,2))*rk)*1000)/Math.pow(((tm*60)),2));
  sett(s,"Q1",cat("A satellite orbits at radius ",n(rk)," km with period ",tm," minutes. Find its centripetal acceleration."));
  sett(s,"Ans1",cat("a = r{w}{^2} = 4{pi}{^2}r/T{^2} = 4{pi}{^2} {x} ",n((rk*1000))," {div} (",n((tm*60)),"){^2} = ",sig(a,2)," m s{^-2}"));
  e = rs(3,12,0.1);
  i = rs(0.2,2,0.05);
  v = rd((e*rs(0.5,0.9,0.05)),1);
  sett(s,"Q2",cat("A cell of e.m.f. ",f(e,1)," V has terminal p.d. ",f(v,1)," V when it supplies ",f(i,2)," A. Find its internal resistance."));
  sett(s,"Ans2",cat("r = ({eps} {neg} V)/I = (",f(e,1)," {neg} ",f(v,1),") {div} ",f(i,2)," = ",sig((((e-v))/i),2)," {Ohm}"));
  rm = rs(100,500,25);
  im = pick(1,2,5);
  vr = pick(10,20);
  sett(s,"Q3",cat("A ",n(rm)," {Ohm} meter reads full scale at ",f(im,1)," mA. Find the multiplier needed for a ",f(vr,1)," V range."));
  sett(s,"Ans3",cat("Total R = ",f(vr,1)," {div} ",f((im/1000),4)," = ",sig((vr/((im/1000))),4)," {Ohm};  multiplier = ",sig((vr/((im/1000))),4)," {neg} ",n(rm)," = ",sig(((vr/((im/1000)))-rm),4)," {Ohm}"));
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  const T = RIj(85, 120), Ts = T * 60;
  const q2 = pick(["What does the area under a force{ndash}time graph represent?", "Impulse = change in momentum (N s)"], ["What does the gradient of a momentum{ndash}time graph represent?", "The resultant force (N)"], ["What does the area under a velocity{ndash}time graph represent?", "The displacement (m)"]);
  const q3 = pick(["Write the equation for the p.d. across a discharging capacitor.", "V = V{sub0}e^({neg}t/RC), or ln V = ln V{sub0} {neg} t/RC"], ["Write the equation for the charge on a discharging capacitor.", "Q = Q{sub0}e^({neg}t/RC), or ln Q = ln Q{sub0} {neg} t/RC"], ["Write the equation for the current from a discharging capacitor.", "I = I{sub0}e^({neg}t/RC), or ln I = ln I{sub0} {neg} t/RC"]);
  const e = RSj(6, 12, 0.1), V = RSj(3, e - 1, 0.1);
  const M = pick(1, 2, 5, 140, 938);
  return DN([["An object completes one circle in " + T + " minutes. Find its angular speed.", "{w} = 2{pi}/T = 2{pi} {div} " + Ts + " s = " + sci(2 * PIc / Ts, 3) + " rad s{^-1}"],
    q2, q3,
    ["A cell has e.m.f. " + f(e, 1) + " V and terminal p.d. " + f(V, 1) + " V. What are the lost volts?", f(e, 1) + " {neg} " + f(V, 1) + " = " + f(e - V, 1) + " V (across the internal resistance)"],
    ["Convert " + M + " MeV into joules.", M + " {x} 10{^6} {x} 1.6 {x} 10{^-19} = " + sci(M * 1.6e-13, 3) + " J"]]);
}
function genh5(s) {
  let R1, k; do { R1 = pick(40, 60, 80, 120, 150, 180, 240); k = pick(2, 3, 4); } while (R1 % k); const R2 = R1 / k, I1 = RSj(1, 4, 0.5), V = R1 * I1, I2 = V / R2, It = I1 + I2;
  const [o1, c1] = NUMOPTS(It, [I1 + I1 / k, I2, I1 * 2, I1 + I2 + I1, It / 2], x => f(x, 1) + " A");
  const Rp = R1 * R2 / (R1 + R2);
  const [o2, c2] = NUMOPTS(Rp, [R1 + R2, (R1 + R2) / 2, R1 - R2, Rp / 2], x => (Number.isInteger(x) ? String(x) : sig(x, 3)) + " {Ohm}");
  return [HQ(R1 + " {Ohm} and " + R2 + " {Ohm} are in parallel. The current in the " + R1 + " {Ohm} resistor is " + f(I1, 1) + " A. The total current is", o1, c1, "V = " + V + " V, so " + f(I2, 1) + " A in the " + R2 + " {Ohm}; total " + f(It, 1) + " A"),
    HQ("The total resistance of " + R1 + " {Ohm} and " + R2 + " {Ohm} in parallel is", o2, c2, "1/R = 1/" + R1 + " + 1/" + R2 + ", so R = " + (Number.isInteger(Rp) ? String(Rp) : sig(Rp, 3)) + " {Ohm}")];
}
function genh8(s) {
  const q = pick(0.1, 0.2, 0.5), ch = pick(["halved", 2], ["doubled", 0.5], ["reduced to a third", 3]), base = 1 / q, right = base * ch[1];
  const fm = x => (Math.abs(x - Math.round(x)) < 1e-9 ? String(Math.round(x)) : sig(x, 2)) + "F";
  const [o, c] = NUMOPTS(right, [base, base / ch[1], right * 2, q * ch[1], right / 2], fm);
  return [HQ("A +" + q + " C charge between plates feels force F. The plate gap is " + ch[0] + " (same p.d.). The field strength is now", o, c, "E = F/q = " + fm(base) + ", and E = V/d, so it becomes " + fm(right)),
    HQ("At p.d. V{sub0} a small charge {D}Q is added to a capacitor (p.d. rises by {D}V). The extra energy stored is about", ["{D}V {x} {D}Q", "{D}V {x} {D}Q / 2", "V{sub0} {x} {D}Q", "V{sub0} {x} {D}Q / 2"], 2, "the thin strip under the V{ndash}Q graph")];
}

const M={ISS:geniss,GOLF:gengolf,LEAK:genleak,SOLAR:gensolar,ALPHA:genalpha,LAM:genlam,MULT:genmult,MIX:genmix,EXIT:genexit,DONOW:gendonow,H5:genh5,H8:genh8};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['21p2']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  p = clng(instr(1,t,"{"));
  D1: while ((p>0)) {
    q = clng(instr(p,t,"}"));
    if ((q==0)) {
      break D1;
    }
    tok = mid(t,(p+1),((q-p)-1));
    rep = tok2(tok);
    t = cat(left(t,(p-1)),rep,mid(t,(q+1)));
    p = clng(instr((p+len(rep)),t,"{"));
  }
  __r = replace(t,"|",vbcr);
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  _sc0 = tok;
  if (false) {
  } else if ((_sc0=="x")) {
    __r = chrw(215);
  } else if ((_sc0=="div")) {
    __r = chrw(247);
  } else if ((_sc0=="deg")) {
    __r = chrw(176);
  } else if ((_sc0=="th")) {
    __r = chrw(952);
  } else if ((_sc0=="w")) {
    __r = chrw(969);
  } else if ((_sc0=="rho")) {
    __r = chrw(961);
  } else if ((_sc0=="mu")) {
    __r = chrw(956);
  } else if ((_sc0=="Ohm")) {
    __r = chrw(937);
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="D")) {
    __r = chrw(916);
  } else if ((_sc0=="sub0")) {
    __r = chrw(8320);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="23")) {
    __r = chrw(8532);
  } else if ((_sc0=="13")) {
    __r = chrw(8531);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="mdash")) {
    __r = chrw(8212);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="lam")) {
    __r = chrw(955);
  } else if ((_sc0=="eps")) {
    __r = chrw(949);
  } else if ((_sc0=="eta")) {
    __r = chrw(951);
  } else if ((_sc0=="phi")) {
    __r = chrw(966);
  } else if ((_sc0=="nu")) {
    __r = chrw(957);
  } else if ((_sc0=="alpha")) {
    __r = chrw(945);
  } else if ((_sc0=="beta")) {
    __r = chrw(946);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="frac14")) {
    __r = chrw(188);
  } else if ((_sc0=="sig")) {
    __r = chrw(963);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="lang")) {
    __r = chrw(10216);
  } else if ((_sc0=="rang")) {
    __r = chrw(10217);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else {
    __r = cat("{",tok,"}");
  }
  return __r;
}

function sup(e) {
  let i = 0, c = "", r = "", _ef1 = undefined, _sc0 = undefined, __r = "";
  F1: for (i = 1, _eF1 = len(e); i<=_eF1; i += 1) {
    c = mid(e,i,1);
    _sc0 = c;
    if (false) {
    } else if ((_sc0=="-")) {
      r = cat(r,chrw(8315));
    } else if ((_sc0=="+")) {
      r = cat(r,chrw(8314));
    } else if ((_sc0=="0")) {
      r = cat(r,chrw(8304));
    } else if ((_sc0=="1")) {
      r = cat(r,chrw(185));
    } else if ((_sc0=="2")) {
      r = cat(r,chrw(178));
    } else if ((_sc0=="3")) {
      r = cat(r,chrw(179));
    } else {
      r = cat(r,({'4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','t':'ᵗ','x':'ˣ','i':'ⁱ','k':'ᵏ','r':'ʳ','m':'ᵐ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','p':'ᵖ','s':'ˢ','y':'ʸ','(':'⁽',')':'⁾','=':'⁼'})[c]??c);
    }
  }
  __r = r;
  return __r;
}

function rd(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function f(x, dp) {
  dp = clng(dp);
  let v = 0, s = "", __r = "";
  v = rd(x,dp);
  if ((dp>0)) {
    s = format(abs(v),cat("0.",string(dp,"0")));
  } else {
    s = format(abs(v),"0");
  }
  if ((v<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function n(x) {
  let s = "", __r = "";
  s = format(abs(x),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function expo(x) {
  let __r = 0;
  __r = clng(int(((log(abs(x))/log(10))+0.000000001)));
  return __r;
}

function sci(x, sf) {
  sf = clng(sf);
  let e = 0, m = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  e = clng(expo(x));
  m = (x/Math.pow(10,e));
  if ((abs(rd(m,(sf-1)))>=10)) {
    m = (m/10);
    e = clng((e+1));
  }
  __r = cat(f(m,(sf-1))," ",chrw(215)," 10",sup(cstr(e)));
  return __r;
}

function sig(x, sf) {
  sf = clng(sf);
  let e = 0, dp = 0, k = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  if (((abs(x)<0.01)||(abs(x)>=10000))) {
    __r = sci(x,sf);
    return __r;
  }
  e = clng(expo(x));
  dp = clng(((sf-1)-e));
  if ((dp<=0)) {
    k = Math.pow(10,(((e-sf)+1)));
    __r = f(((sgn(x)*int(((abs(x)/k)+0.5)))*k),0);
  } else {
    __r = f(x,dp);
  }
  return __r;
}

function ri(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng((int(((((b-a)+1))*rnd()))+a));
  return __r;
}

function rs(a, b, st) {
  let __r = 0;
  __r = rd((a+(st*int((((int(((((b-a))/st)+0.5))+1))*rnd())))),6);
  return __r;
}

function deg2rad(d) {
  let __r = 0;
  __r = ((d*3.14159265358979)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

function round3sf(x) {
  let ex = 0, __r = 0;
  ex = clng((int((log(abs(x))/log(10)))-2));
  __r = (rd((x/Math.pow(10,ex)),0)*Math.pow(10,ex));
  return __r;
}

function genpend(s) {
  let l = 0, lb = 0, t1 = 0, t2 = 0, tp = 0;
  l = rs(0.5,1.2,0.01);
  lb = rd((l*rs(0.4,0.8,0.05)),2);
  t1 = ((2*3.14159265358979)*sqr((l/g)));
  t2 = ((2*3.14159265358979)*sqr((lb/g)));
  tp = (((t1+t2))/2);
  sett(s,"QText",cat("A pendulum of length ",f(l,2)," m swings past a horizontal rod. On one side of each swing the thread catches on the rod, so only the lower ",f(lb,2)," m swings.|","(a) Find the period at each length.   (b) Find the period of the combined motion.   (c) Find its frequency."));
  setsteps(s,array(cat("(a) T = 2{pi}{sqrt}(l/g):  full length T = 2{pi}{sqrt}(",f(l,2)," {div} 9.81) = ",f(t1,2)," s"),cat("Lower part: T = 2{pi}{sqrt}(",f(lb,2)," {div} 9.81) = ",f(t2,2)," s"),"Each cycle is half a swing at each length",cat("(b) T = (",f(t1,2)," + ",f(t2,2),") {div} 2 = ",f(tp,2)," s"),cat("(c) f = 1/T = 1 {div} ",f(tp,2)," = ",sig((1/tp),2)," Hz")));
}

function gensteam(s) {
  let ms = 0, t0 = 0, tf = 0, ql = 0, qw = 0, mm = 0;
  ms = rs(5,30,1);
  t0 = rs(2,20,0.5);
  tf = rs(50,80,1);
  ql = ((ms/1000)*2300000);
  qw = (((ms/1000)*4200)*((100-tf)));
  mm = (((ql+qw))/((3900*((tf-t0)))));
  sett(s,"QText",cat("Steam at 100 {deg}C is bubbled through milk at ",f(t0,1)," {deg}C. ",n(ms)," g of steam condenses and the milk (with the condensed water) reaches ",n(tf)," {deg}C.|","c(milk) = 3900 J kg{^-1} K{^-1}, c(water) = 4200 J kg{^-1} K{^-1}, L(steam) = 2.3 {x} 10{^6} J kg{^-1}.   Find the maximum mass of milk that can be heated."));
  setsteps(s,array(cat("Steam condenses: {D}Q = L{D}m = 2.3 {x} 10{^6} {x} ",f((ms/1000),3)," = ",n(rd(ql,0))," J"),cat("Condensed water cools 100 {arr} ",n(tf)," {deg}C: {D}Q = mc{D}{th} = ",f((ms/1000),3)," {x} 4200 {x} ",n((100-tf))," = ",n(rd(qw,0))," J"),cat("Energy gained by milk = ",n(rd(ql,0))," + ",n(rd(qw,0))," = ",n(rd((ql+qw),0))," J"),cat("Milk: m {x} 3900 {x} (",n(tf)," {neg} ",f(t0,1),") = ",n(rd((ql+qw),0))),cat("m = ",n(rd((ql+qw),0))," {div} (3900 {x} ",f((tf-t0),1),") = ",sig(mm,2)," kg")));
}

function genstokes(s) {
  let r = 0, ms = 0, v = 0, rho = 0, vb = 0, wt = 0, up = 0, dg = 0, eta = 0;
  r = rs(1,3,0.1);
  v = rs(0.3,1.5,0.01);
  rho = pick(880,900,918,950);
  vb = (((4/3)*3.14159265358979)*Math.pow(((r*0.001)),3));
  ms = round3sf((vb*7800));
  wt = (ms*g);
  up = ((rho*vb)*g);
  dg = (wt-up);
  eta = (dg/(((((6*3.14159265358979)*r)*0.001)*v)));
  sett(s,"QText",cat("A steel ball of radius ",f(r,2)," mm and mass ",sci(ms,3)," kg falls through oil of density ",n(rho)," kg m{^-3} at a terminal velocity of ",f(v,3)," m s{^-1}.|","(a) Find the upthrust.   (b) Find the viscous drag.   (c) Find the viscosity of the oil."));
  setsteps(s,array(cat("V = (4/3){pi}r{^3} = (4/3){pi}(",f(r,2)," {x} 10{^-3}){^3} = ",sci(vb,3)," m{^3}"),cat("(a) Upthrust = weight of oil displaced = ",n(rho)," {x} ",sci(vb,3)," {x} 9.81 = ",sci(up,3)," N"),cat("Weight = mg = ",sci(ms,3)," {x} 9.81 = ",sci(wt,3)," N"),cat("(b) Terminal velocity: W = U + D, so D = ",sci(wt,3)," {neg} ",sci(up,3)," = ",sci(dg,3)," N"),cat("(c) D = 6{pi}{eta}rv: {eta} = ",sci(dg,3)," {div} (6{pi} {x} ",f(r,2)," {x} 10{^-3} {x} ",f(v,3),") = ",sig(eta,2)," Pa s")));
}

function genstar(s) {
  let rr = 0, ll = 0, ratio = 0, ts = 0, lm = 0, verdict = "";
  if ((rnd()<0.5)) {
    rr = rs(1.5,50,0.5);
  } else {
    rr = rs(100,1500,10);
  }
  ll = round3sf(((rr*rr)*Math.pow(((rs(3000,30000,100)/5780)),4)));
  ratio = Math.pow(((ll/Math.pow(rr,2))),0.25);
  ts = (ratio*5780);
  lm = (0.002898/ts);
  if ((ts>5780)) {
    verdict = "Hotter than the Sun";
  } else {
    verdict = "Cooler than the Sun";
  }
  sett(s,"QText",cat("A star has radius ",n(rr)," times the Sun's and luminosity ",n(ll)," times the Sun's. The Sun's surface temperature is 5780 K.|","(a) Find the star's surface temperature.   (b) Find the peak wavelength of its spectrum.   (c) Is it hotter than the Sun?"));
  setsteps(s,array("L = 4{pi}r{^2}{sig}T{^4}, so T/T(Sun) = (L-ratio {div} r-ratio{^2})^(1/4)",cat("= (",n(ll)," {div} ",n(rr),"{^2})^(1/4) = ",f(ratio,3)),cat("(a) T = ",f(ratio,3)," {x} 5780 = ",sig(ts,3)," K"),cat("(b) {lam}(max)T = 2.898 {x} 10{^-3}:  {lam}(max) = 2.898 {x} 10{^-3} {div} ",sig(ts,3)," = ",sci(lm,2)," m"),cat("(c) ",verdict,": luminosity depends on size as well as temperature")));
}

function genplanck(s) {
  let hh = 0, wf = 0, f1 = 0, f2 = 0, v1 = 0, v2 = 0, gr = 0, h2 = 0;
  hh = (rs(6.3,7.2,0.1)*1E-34);
  wf = rs(0,0.3,0.05);
  f1 = (rs(4,5,0.025)*100000000000000);
  f2 = (rs(6.5,7.5,0.025)*100000000000000);
  v1 = rd((((hh*f1)/1.6E-19)-wf),2);
  v2 = rd((((hh*f2)/1.6E-19)-wf),2);
  gr = (((v2-v1))/((f2-f1)));
  h2 = (gr*1.6E-19);
  sett(s,"QText",cat("LEDs of different frequency are tested. The best-fit line of p.d. V against frequency f passes through (",sci(f1,4)," Hz, ",f(v1,2)," V) and (",sci(f2,4)," Hz, ",f(v2,2)," V).|","(a) Show why the gradient is h/e.   (b) Find the gradient.   (c) Find the Planck constant."));
  setsteps(s,array("hf = {phi} + eV  (eV replaces {half}mv{^2}(max)), so V = (h/e)f {neg} {phi}/e","(a) Compare with y = mx + c: gradient = h/e",cat("(b) Gradient = (",f(v2,2)," {neg} ",f(v1,2),") {div} (",sci(f2,4)," {neg} ",sci(f1,4),") = ",sci(gr,3)," V s"),cat("(c) h = gradient {x} e = ",sci(gr,3)," {x} 1.6 {x} 10{^-19} = ",sci(h2,2)," J s")));
}

function genbh(s) {
  let mb = 0, r = 0, r1 = 0, r2 = 0, v1 = 0, tp = 0, dv = 0, v2 = 0;
  mb = (rs(5,10,0.1)*1E+36);
  r = (rs(1,3,0.1)*100000000000000);
  r1 = (rs(1,3,0.1)*10000000000000);
  r2 = (rs(2,4,0.1)*100000000000000);
  dv = ((0.0000000000667*mb)*(((1/r1)-(1/r2))));
  v1 = (rd(((sqr((2*dv))*rs(1.02,1.2,0.01))/1000000),1)*1000000);
  tp = sqr((((4*Math.pow(3.14159265358979,2))*Math.pow(r,3))/((0.0000000000667*mb))));
  v2 = sqr(((v1*v1)-(2*dv)));
  sett(s,"QText",cat("Stars orbit a black hole of mass ",sci(mb,2)," kg. Star A has a circular orbit of radius ",sci(r,2)," m. Star B moves between ",sci(r1,2)," m and ",sci(r2,2)," m from the black hole; its speed at the closest point is ",sci(v1,2)," m s{^-1}.|","(a) Find the period of star A.   (b) Find the change in gravitational potential for star B.   (c) Find B's speed at its furthest point."));
  setsteps(s,array("GMm/r{^2} = mv{^2}/r and v = 2{pi}r/T give T = {sqrt}(4{pi}{^2}r{^3}/GM)",cat("(a) T = {sqrt}(4{pi}{^2} {x} (",sci(r,2),"){^3} {div} (6.67 {x} 10{^-11} {x} ",sci(mb,2),")) = ",sci(tp,2)," s"),cat("(b) V = {neg}GM/r:  {D}V = GM(1/",sci(r1,2)," {neg} 1/",sci(r2,2),") = ",sci(dv,3)," J kg{^-1}"),cat("Per kg: {half}v{sub1}{^2} {neg} {half}v{sub2}{^2} = {D}V, so v{sub2}{^2} = (",sci(v1,2),"){^2} {neg} 2 {x} ",sci(dv,3)),cat("(c) v{sub2} = ",sci(v2,2)," m s{^-1}")));
}

function genpop(s) {
  let fc = 0, a = 0, v1 = 0, v2 = 0, tc = 0, t1 = 0, pc = 0, p2 = 0, t2 = 0, crms = 0;
  fc = rs(4,12,0.1);
  a = (rs(5,9.9,0.1)*0.00001);
  v1 = (rs(10,15,1)*0.000001);
  tc = rs(15,25,1);
  v2 = +(v1*rs(0.45,0.7,0.01)).toPrecision(2);
  t1 = (tc+273);
  pc = (fc/a);
  p2 = (pc+100000);
  t2 = (((p2*v2)*t1)/((100000*v1)));
  crms = sqr((((3*1.38E-23)*t1)/4.8E-26));
  sett(s,"QText",cat("A pop gun holds ",sci(v1,2)," m{^3} of air at 1.0 {x} 10{^5} Pa and ",n(tc)," {deg}C. The cork (area ",sci(a,2)," m{^2}) needs a force of ",f(fc,1)," N to overcome friction. The air is compressed to ",sci(v2,2)," m{^3} when the cork flies out.|","(a) Find the pressure needed.   (b) Find the air temperature then.   (c) Find the r.m.s. speed of the molecules at the start (mass 4.8 {x} 10{^-26} kg)."));
  setsteps(s,array(cat("Extra pressure = F/A = ",f(fc,1)," {div} ",sci(a,2)," = ",sci(pc,3)," Pa"),cat("(a) Add atmospheric pressure: p = ",sci(pc,3)," + 1.0 {x} 10{^5} = ",sci(p2,3)," Pa"),cat("pV/T = constant, with T{sub1} = ",n(tc)," + 273 = ",n(t1)," K"),cat("(b) T{sub2} = ",sci(p2,3)," {x} ",sci(v2,2)," {x} ",n(t1)," {div} (1.0 {x} 10{^5} {x} ",sci(v1,2),") = ",sig(t2,3)," K"),cat("(c) {half}m{lang}c{^2}{rang} = (3/2)kT:  c(rms) = {sqrt}(3 {x} 1.38 {x} 10{^-23} {x} ",n(t1)," {div} 4.8 {x} 10{^-26}) = ",sig(crms,3)," m s{^-1}")));
}

function genocto(s) {
  let p = 0, vmm = 0, nr = 0, fmm = 0, ud = 0, c2 = 0;
  p = clng(ri(50,150));
  vmm = rs(12,30,1);
  nr = pick(1.33,1.34,1.37);
  fmm = (1000/p);
  if ((vmm<=(fmm+1))) {
    vmm = rd((fmm+rs(3,10,1)),0);
  }
  ud = (1/(((1/fmm)-(1/vmm))));
  c2 = (300000000/nr);
  sett(s,"QText",cat("The lens in an octopus eye has power ",p," D. The octopus focuses by moving the lens; the lens{ndash}retina distance can be at most ",n(vmm)," mm. Seawater has refractive index ",f(nr,2),".|","(a) Find the focal length.   (b) Find the closest object distance it can focus.   (c) Find the speed of light in seawater."));
  setsteps(s,array(cat("(a) f = 1/P = 1 {div} ",p," = ",sci((1/p),3)," m = ",f(fmm,2)," mm"),cat("1/u + 1/v = 1/f with v = ",n(vmm)," mm"),cat("1/u = 1/",f(fmm,2)," {neg} 1/",n(vmm)," = ",f(((1/fmm)-(1/vmm)),4)," mm{^-1}"),cat("(b) u = ",sig(ud,3)," mm"),cat("(c) n = c/v: v = 3.00 {x} 10{^8} {div} ",f(nr,2)," = ",sci(c2,2)," m s{^-1}")));
}

function genuran(s) {
  let cb = 0, tb = 0, cs = 0, ts = 0, sc = 0, mv = 0, lam = 0, rb = 0, rv = 0, rc = 0, a = 0, nn = 0, mu = 0, pc = 0;
  cb = clng(ri(300,700));
  tb = clng(600);
  cs = clng(ri(2000,6000));
  ts = clng(300);
  sc = rs(150,400,5);
  mv = rs(0.1,0.4,0.001);
  lam = (log(2)/1.41E+17);
  rb = (cb/tb);
  rv = (cs/ts);
  rc = (rv-rb);
  a = (rc*sc);
  nn = (a/lam);
  mu = ((nn*238)*1.66E-27);
  pc = ((mu/mv)*100);
  sett(s,"QText",cat("A uranium-glass vase (mass ",f(mv,3)," kg) is tested with a GM tube: ",cb," counts in ",tb," s with no vase, ",cs," counts in ",ts," s next to it. The vase's whole activity is ",n(sc)," times the corrected count rate.|","Uranium-238: half-life 1.41 {x} 10{^17} s.   (a) Find the decay constant.   (b) Find the vase's activity.   (c) Find the percentage of uranium by mass."));
  setsteps(s,array(cat("(a) {lam} = ln 2/t{half} = 0.693 {div} 1.41 {x} 10{^17} = ",sci(lam,3)," s{^-1}"),cat("Background = ",cb," {div} ",tb," = ",f(rb,3)," s{^-1};  vase = ",cs," {div} ",ts," = ",f(rv,2)," s{^-1}"),cat("Corrected count rate = ",f(rv,2)," {neg} ",f(rb,3)," = ",sig(rc,3)," s{^-1}"),cat("(b) A = ",sig(rc,3)," {x} ",n(sc)," = ",sig(a,3)," Bq"),cat("A = {lam}N: N = ",sig(a,3)," {div} ",sci(lam,3)," = ",sci(nn,3)," nuclei;  mass = N {x} 238 {x} 1.66 {x} 10{^-27} = ",sci(mu,3)," kg"),cat("(c) ",sci(mu,3)," {div} ",f(mv,3)," {x} 100 = ",sig(pc,2),"%")));
}

function genmix(s) {
  let k = 0, mm = 0, lw = 0, aw = 0, ey = 0, x = 0, md = 0, dd = 0, ts = 0, th = 0, nr = 0;
  k = clng(pick(2,3,4));
  sett(s,"Q1",cat(k," identical springs, each of stiffness k, are joined in series. Find the stiffness of the combination."));
  sett(s,"Ans1",cat("Same force, ",k," times the extension: stiffness = k/",k));
  mm = rs(5,50,1);
  lw = rs(0.5,3,0.1);
  aw = (rs(1,5,0.1)*0.000001);
  ey = pick(180000000000,200000000000,110000000000,70000000000);
  x = (((mm*g)*lw)/((ey*aw)));
  sett(s,"Q2",cat("A ",n(mm)," kg mass hangs from a wire of length ",f(lw,1)," m and area ",sci(aw,2)," m{^2}. E = ",sci(ey,2)," Pa. Find the extension."));
  sett(s,"Ans2",cat("{D}x = Fl/EA = ",n(mm)," {x} 9.81 {x} ",f(lw,1)," {div} (",sci(ey,2)," {x} ",sci(aw,2),") = ",sci(x,2)," m"));
  md = clng(pick(2,3,4,5,8,9));
  dd = clng(pick(2,3,4));
  sett(s,"Q3",cat("A planet has 1/",md," of the Earth's mass and 1/",dd," of its diameter. Find g at its surface."));
  sett(s,"Ans3",cat("g = GM/r{^2}:  9.81 {x} (1/",md,") {x} ",dd,"{^2} = ",sig((((9.81*dd)*dd)/md),3)," m s{^-2}"));
  ts = rs(3000,30000,100);
  sett(s,"Q4",cat("A star has surface temperature ",n(ts)," K. Find its peak wavelength."));
  sett(s,"Ans4",cat("{lam}(max) = 2.898 {x} 10{^-3} {div} ",n(ts)," = ",sci((0.002898/ts),3)," m"));
  th = (rs(1,9.9,0.01)*Math.pow(10,ri(3,17)));
  sett(s,"Q5",cat("A nuclide has half-life ",sci(th,3)," s. Find its decay constant."));
  sett(s,"Ans5",cat("{lam} = ln 2/t{half} = 0.693 {div} ",sci(th,3)," = ",sci((log(2)/th),3)," s{^-1}"));
  nr = rs(1.31,1.65,0.01);
  sett(s,"Q6",cat("Find the speed of light in a material of refractive index ",f(nr,2),"."));
  sett(s,"Ans6",cat("v = c/n = 3.00 {x} 10{^8} {div} ",f(nr,2)," = ",sci((300000000/nr),3)," m s{^-1}"));
}

function genexit(s) {
  let l = 0, tc = 0, ms = 0, t0 = 0, tf = 0, q = 0;
  l = rs(0.2,2,0.01);
  sett(s,"Q1",cat("Find the period of a simple pendulum of length ",f(l,2)," m."));
  sett(s,"Ans1",cat("T = 2{pi}{sqrt}(l/g) = 2{pi}{sqrt}(",f(l,2)," {div} 9.81) = ",f(((2*3.14159265358979)*sqr((l/g))),2)," s"));
  tc = clng(ri((-20),100));
  sett(s,"Q2",cat("Find the r.m.s. speed of air molecules (mass 4.8 {x} 10{^-26} kg) at ",tc," {deg}C."));
  sett(s,"Ans2",cat("c(rms) = {sqrt}(3kT/m) = {sqrt}(3 {x} 1.38 {x} 10{^-23} {x} ",((tc+273))," {div} 4.8 {x} 10{^-26}) = ",sig(sqr((((3*1.38E-23)*((tc+273)))/4.8E-26)),3)," m s{^-1}"));
  ms = rs(5,30,1);
  t0 = rs(2,20,0.5);
  tf = rs(50,80,1);
  q = (((ms/1000)*2300000)+(((ms/1000)*4200)*((100-tf))));
  sett(s,"Q3",cat(n(ms)," g of steam at 100 {deg}C condenses and cools to ",n(tf)," {deg}C. How much energy does it give out? (L = 2.3 {x} 10{^6} J kg{^-1}, c(water) = 4200 J kg{^-1} K{^-1})"));
  sett(s,"Ans3",cat("L{D}m + mc{D}{th} = ",n(rd(((ms/1000)*2300000),0))," + ",n(rd((((ms/1000)*4200)*((100-tf))),0))," = ",n(rd(q,0))," J"));
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  const L = RSj(0.3, 1.5, 0.01), m = RIj(5, 40);
  const q3 = pick(["Name the three forces on a ball falling through oil at terminal velocity.", "Weight (down) = upthrust + viscous drag (up)"], ["Name the forces on a ball just released in oil. Which one is zero at first?", "Weight, upthrust and viscous drag; the drag is zero until it moves"]);
  const q4 = pick(["Which force provides the centripetal force for an orbiting star?", "Gravity: GMm/r{^2} = mv{^2}/r"], ["Which force provides the centripetal force for a car going round a roundabout?", "Friction between the tyres and the road"], ["Which force provides the centripetal force for a conker whirled on a string?", "The tension in the string"]);
  const th = RSj(1, 9.9, 0.01) * Math.pow(10, RIj(9, 17));
  return DN([["Find the period of a " + f(L, 2) + " m simple pendulum.", "T = 2{pi}{sqrt}(" + f(L, 2) + " {div} 9.81) = " + f(2 * PIc * Math.sqrt(L / 9.81), 2) + " s"],
    ["How much energy does " + m + " g of steam release as it condenses? (L = 2.3 {x} 10{^6} J kg{^-1})", "{D}Q = L{D}m = 2.3 {x} 10{^6} {x} " + m / 1000 + " = " + sci(2.3e6 * m / 1000, 3) + " J"],
    q3, q4,
    ["A nuclide has half-life " + sci(th, 3) + " s. Find {lam}.", "{lam} = ln 2/t{half} = " + sci(Math.LN2 / th, 3) + " s{^-1}"]]);
}
function genh9(s) {
  const mp = pick([9, "9"], [4, "4"], [8, "8"], [2, "2"]), dp = pick(2, 3, 4);
  const right = dp * dp / mp[0];
  const fr = (n, d) => { const gg = (a, b) => b ? gg(b, a % b) : a; const k = gg(n, d); return (d / k === 1) ? String(n / k) : (n / k) + "/" + (d / k); };
  const cands = [[dp * dp, mp[0]], [dp, mp[0]], [mp[0], dp * dp], [1, mp[0] * dp * dp], [dp * dp * dp, mp[0]]];
  const seen = {}, list = [];
  for (const [n, d] of cands) { const t = fr(n, d); if (!seen[t] && list.length < 4) { seen[t] = 1; list.push([n / d, t]); } }
  list.sort((a, b) => a[0] - b[0]);
  const ci = list.findIndex(x => Math.abs(x[0] - right) < 1e-12);
  return [HQ("A planet has mass M/" + mp[1] + " and diameter D/" + dp + " (Earth: M, D, g = 9.81). g at its surface is", list.map(x => "9.81 {x} " + x[1]), ci, "g = GM/r{^2}: (1/" + mp[0] + ") {div} (1/" + dp + "){^2} = " + fr(dp * dp, mp[0])),
    HQ("A string shows a standing wave with two nodes. Which single change could give three nodes?", ["shorter string", "lower frequency", "less mass on the hanger", "lighter string"], 2, "less tension, slower waves, shorter {lam}")];
}

const M={PEND:genpend,STEAM:gensteam,STOKES:genstokes,STAR:genstar,PLANCK:genplanck,BH:genbh,POP:genpop,OCTO:genocto,URAN:genuran,MIX:genmix,EXIT:genexit,DONOW:gendonow,H9:genh9};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['21p3']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  p = clng(instr(1,t,"{"));
  D1: while ((p>0)) {
    q = clng(instr(p,t,"}"));
    if ((q==0)) {
      break D1;
    }
    tok = mid(t,(p+1),((q-p)-1));
    rep = tok2(tok);
    t = cat(left(t,(p-1)),rep,mid(t,(q+1)));
    p = clng(instr((p+len(rep)),t,"{"));
  }
  __r = replace(t,"|",vbcr);
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  _sc0 = tok;
  if (false) {
  } else if ((_sc0=="x")) {
    __r = chrw(215);
  } else if ((_sc0=="div")) {
    __r = chrw(247);
  } else if ((_sc0=="deg")) {
    __r = chrw(176);
  } else if ((_sc0=="th")) {
    __r = chrw(952);
  } else if ((_sc0=="w")) {
    __r = chrw(969);
  } else if ((_sc0=="rho")) {
    __r = chrw(961);
  } else if ((_sc0=="mu")) {
    __r = chrw(956);
  } else if ((_sc0=="Ohm")) {
    __r = chrw(937);
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="D")) {
    __r = chrw(916);
  } else if ((_sc0=="sub0")) {
    __r = chrw(8320);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="23")) {
    __r = chrw(8532);
  } else if ((_sc0=="13")) {
    __r = chrw(8531);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="mdash")) {
    __r = chrw(8212);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="lam")) {
    __r = chrw(955);
  } else if ((_sc0=="eps")) {
    __r = chrw(949);
  } else if ((_sc0=="eta")) {
    __r = chrw(951);
  } else if ((_sc0=="phi")) {
    __r = chrw(966);
  } else if ((_sc0=="nu")) {
    __r = chrw(957);
  } else if ((_sc0=="alpha")) {
    __r = chrw(945);
  } else if ((_sc0=="beta")) {
    __r = chrw(946);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="frac14")) {
    __r = chrw(188);
  } else if ((_sc0=="sig")) {
    __r = chrw(963);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="lang")) {
    __r = chrw(10216);
  } else if ((_sc0=="rang")) {
    __r = chrw(10217);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else {
    __r = cat("{",tok,"}");
  }
  return __r;
}

function sup(e) {
  let i = 0, c = "", r = "", _ef1 = undefined, _sc0 = undefined, __r = "";
  F1: for (i = 1, _eF1 = len(e); i<=_eF1; i += 1) {
    c = mid(e,i,1);
    _sc0 = c;
    if (false) {
    } else if ((_sc0=="-")) {
      r = cat(r,chrw(8315));
    } else if ((_sc0=="+")) {
      r = cat(r,chrw(8314));
    } else if ((_sc0=="0")) {
      r = cat(r,chrw(8304));
    } else if ((_sc0=="1")) {
      r = cat(r,chrw(185));
    } else if ((_sc0=="2")) {
      r = cat(r,chrw(178));
    } else if ((_sc0=="3")) {
      r = cat(r,chrw(179));
    } else {
      r = cat(r,({'4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','t':'ᵗ','x':'ˣ','i':'ⁱ','k':'ᵏ','r':'ʳ','m':'ᵐ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','p':'ᵖ','s':'ˢ','y':'ʸ','(':'⁽',')':'⁾','=':'⁼'})[c]??c);
    }
  }
  __r = r;
  return __r;
}

function rd(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function f(x, dp) {
  dp = clng(dp);
  let v = 0, s = "", __r = "";
  v = rd(x,dp);
  if ((dp>0)) {
    s = format(abs(v),cat("0.",string(dp,"0")));
  } else {
    s = format(abs(v),"0");
  }
  if ((v<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function n(x) {
  let s = "", __r = "";
  s = format(abs(x),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function expo(x) {
  let __r = 0;
  __r = clng(int(((log(abs(x))/log(10))+0.000000001)));
  return __r;
}

function sci(x, sf) {
  sf = clng(sf);
  let e = 0, m = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  e = clng(expo(x));
  m = (x/Math.pow(10,e));
  if ((abs(rd(m,(sf-1)))>=10)) {
    m = (m/10);
    e = clng((e+1));
  }
  __r = cat(f(m,(sf-1))," ",chrw(215)," 10",sup(cstr(e)));
  return __r;
}

function sig(x, sf) {
  sf = clng(sf);
  let e = 0, dp = 0, k = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  if (((abs(x)<0.01)||(abs(x)>=10000))) {
    __r = sci(x,sf);
    return __r;
  }
  e = clng(expo(x));
  dp = clng(((sf-1)-e));
  if ((dp<=0)) {
    k = Math.pow(10,(((e-sf)+1)));
    __r = f(((sgn(x)*int(((abs(x)/k)+0.5)))*k),0);
  } else {
    __r = f(x,dp);
  }
  return __r;
}

function ri(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng((int(((((b-a)+1))*rnd()))+a));
  return __r;
}

function rs(a, b, st) {
  let __r = 0;
  __r = rd((a+(st*int((((int(((((b-a))/st)+0.5))+1))*rnd())))),6);
  return __r;
}

function deg2rad(d) {
  let __r = 0;
  __r = ((d*3.14159265358979)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

function round3sf(x) {
  let ex = 0, __r = 0;
  ex = clng((int((log(abs(x))/log(10)))-2));
  __r = (rd((x/Math.pow(10,ex)),0)*Math.pow(10,ex));
  return __r;
}

function lg10(x) {
  let __r = 0;
  __r = (log(x)/log(10));
  return __r;
}

function genbal(s) {
  let l = 0, i = 0, dm = 0, fm = 0, b = 0;
  l = rs(5,20,0.5);
  i = rs(1,6,0.05);
  dm = rs(1,9,0.01);
  fm = ((dm/1000)*g);
  b = (fm/(((i*l)/100)));
  sett(s,"QText",cat("A rigid wire carrying a current lies at right angles to a magnetic field, with ",f(l,1)," cm of it in the field. When the current is ",f(i,2)," A, the reading on a balance under the magnets increases by ",f(dm,2)," g.|","(a) Find the magnetic force.   (b) Find the magnetic flux density B."));
  setsteps(s,array("The balance reading rises because of the (equal and opposite) force on the magnets",cat("(a) F = mg = ",f(dm,2)," {x} 10{^-3} {x} 9.81 = ",sci(fm,3)," N"),"F = BIl sin {th} with {th} = 90{deg}",cat("(b) B = F/(Il) = ",sci(fm,3)," {div} (",f(i,2)," {x} ",f((l/100),3),") = ",sig(b,3)," T")));
}

function genball(s) {
  let d = 0, ms = 0, vb = 0, rho = 0, pd = 0, pm = 0, pr = 0, lo = 0, hi = 0, gl = false, qz = false, verdict = "";
  d = rs(4,7,0.01);
  ms = rd((((((4/3)*3.14159265358979)*Math.pow(((d/200)),3))*pick(2590,2650,rs(2560,2680,5)))*1000),0);
  vb = (((4/3)*3.14159265358979)*Math.pow(((d/200)),3));
  rho = ((ms/1000)/vb);
  pd = ((0.005/d)*100);
  pm = ((0.5/ms)*100);
  pr = ((3*rd(pd,2))+rd(pm,2));
  lo = (rho*((1-(pr/100))));
  hi = (rho*((1+(pr/100))));
  gl = (((lo<=2590)&&(2590<=hi)));
  qz = (((lo<=2650)&&(2650<=hi)));
  if ((gl&&(!qz))) {
    verdict = "Glass is in range but quartz is not, so it may not be genuine";
  } else if ((qz&&(!gl))) {
    verdict = "Quartz is in range but glass is not: it could be genuine";
  } else if ((gl&&qz)) {
    verdict = "Both are in range: we cannot tell";
  } else {
    verdict = "Neither is in range: it is some other material";
  }
  sett(s,"QText",cat("A crystal ball has diameter ",f(d,2)," cm (calipers, resolution 0.01 cm) and mass ",n(ms)," g (balance, resolution 1 g). Quartz: 2650 kg m{^-3}; glass: 2590 kg m{^-3}.|","(a) Find the density.   (b) Find the percentage uncertainty in the density.   (c) Is the ball genuine quartz?"));
  setsteps(s,array(cat("V = (4/3){pi}r{^3} = (4/3){pi} {x} (",f((d/200),5),"){^3} = ",sci(vb,3)," m{^3}"),cat("(a) {rho} = m/V = ",f((ms/1000),3)," {div} ",sci(vb,3)," = ",sig(rho,3)," kg m{^-3}"),cat("Half resolution: % in d = 0.005 {div} ",f(d,2)," {x} 100 = ",f(pd,2),"%;  % in m = 0.5 {div} ",n(ms)," {x} 100 = ",f(pm,2),"%"),cat("(b) % in {rho} = 3 {x} ",f(pd,2)," + ",f(pm,2)," = ",f(pr,2),"%"),cat("Range = ",sig(rho,3)," {pm} ",f(pr,2),"% = ",n(rd(lo,0))," to ",n(rd(hi,0))," kg m{^-3}"),cat("(c) ",verdict)));
}

function gencapil(s) {
  let b = 0, tp = 0, r = 0, r2 = 0, h = 0, pc = 0, k = 0, h2 = 0;
  b = rs(5,15,0.01);
  r = rs(0.08,0.2,0.01);
  tp = rd((b+((1.5/r)*rs(0.95,1.05,0.01))),2);
  r2 = rd((r+pick((-0.02),(-0.01),0.01,0.02,0.03)),2);
  h = (tp-b);
  pc = (((2*0.005)/h)*100);
  k = (h*r);
  h2 = (k/r2);
  sett(s,"QText",cat("A travelling microscope (vernier, resolution 0.01 cm) reads the bottom and top of a liquid column in a capillary tube of radius ",f(r,2)," mm as ",f(b,2)," cm and ",f(tp,2)," cm. Theory: h = k/r.|","(a) Find h and the uncertainty in each reading.   (b) Find the % uncertainty in h.   (c) Find k, then predict h for a tube of radius ",f(r2,2)," mm."));
  setsteps(s,array(cat("(a) h = ",f(tp,2)," {neg} ",f(b,2)," = ",f(h,2)," cm;  each reading {pm} 0.005 cm (half resolution)"),"Two readings, so the uncertainty in h is 2 {x} 0.005 = 0.01 cm",cat("(b) % uncertainty = 0.01 {div} ",f(h,2)," {x} 100 = ",sig(pc,2),"%"),cat("(c) k = hr = ",f(h,2)," {x} ",f(r,2)," = ",sig(k,3)," cm mm"),cat("h = k/r = ",sig(k,3)," {div} ",f(r2,2)," = ",sig(h2,3)," cm")));
}

function genosc(s) {
  let dv = 0, ys = 0, r1 = 0, r2 = 0, v0 = 0, i0 = 0, ir = 0, p = 0;
  dv = rs(1,4,0.2);
  ys = pick(0.5,1,2,5);
  r1 = clng(pick(47,100,150,220,330));
  r2 = clng(pick(68,120,180,270));
  v0 = (dv*ys);
  i0 = (v0/r1);
  ir = (i0/sqr(2));
  p = (Math.pow(ir,2)*((r1+r2)));
  sett(s,"QText",cat("An oscilloscope (y-sensitivity ",f(ys,1)," V per division) is connected across the ",r1," {Ohm} resistor of a series circuit (",r1," {Ohm} and ",r2," {Ohm}) driven by an a.c. supply. The trace peak is ",f(dv,1)," divisions above the centre line.|","(a) Find the peak p.d. across the resistor.   (b) Find the r.m.s. current.   (c) Find the power dissipated in the circuit."));
  setsteps(s,array(cat("(a) V{sub0} = ",f(dv,1)," {x} ",f(ys,1)," = ",sig(v0,2)," V"),cat("I{sub0} = V{sub0}/R = ",sig(v0,2)," {div} ",r1," = ",sig(i0,3)," A"),cat("(b) I(rms) = I{sub0}/{sqrt}2 = ",sig(i0,3)," {div} 1.41 = ",sig(ir,2)," A"),cat("Total resistance = ",r1," + ",r2," = ",((r1+r2))," {Ohm}"),cat("(c) P = I{^2}R = ",sq(sig(ir,2)),"{^2} {x} ",((r1+r2))," = ",sig(p,2)," W")));
}

function genlat(s) {
  let i = 0, v = 0, mw = 0, t0 = 0, mc = 0, tc = 0, p = 0, de = 0, th = 0, pt = 0;
  i = rs(4,10,0.05);
  v = clng(230);
  mw = rs(0.3,1,0.005);
  t0 = rs(15,25,0.5);
  mc = rd((((((i*v)*rs(0.85,0.95,0.01))*125)/2260000)*1000),1);
  tc = clng(125);
  p = (v*i);
  de = ((mw*4190)*((100-t0)));
  th = (de/p);
  pt = (((mc/1000)/tc)*2260000);
  sett(s,"QText",cat("A ",v," V heater carries ",f(i,2)," A. It heats ",f(mw,3)," kg of water from ",f(t0,1)," {deg}C to boiling, then ",f(mc,1)," g of steam is condensed in a heat exchanger and collected in ",tc," s.|","c = 4190 J kg{^-1} K{^-1}, L = 2.26 {x} 10{^6} J kg{^-1}.   (a) Find the heater power.   (b) Find the minimum time to reach 100 {deg}C.   (c) Find the rate of energy transfer in the heat exchanger and compare."));
  setsteps(s,array(cat("(a) P = VI = ",v," {x} ",f(i,2)," = ",sig(p,3)," W"),cat("{D}E = mc{D}{th} = ",f(mw,3)," {x} 4190 {x} ",f((100-t0),1)," = ",sci(de,3)," J"),cat("(b) t = {D}E/P = ",sci(de,3)," {div} ",sig(p,3)," = ",sig(th,3)," s"),cat("{D}m/{D}t = ",f((mc/1000),4)," {div} ",tc," = ",sci(((mc/1000)/tc),2)," kg s{^-1}"),cat("(c) P = L({D}m/{D}t) = 2.26 {x} 10{^6} {x} ",sci(((mc/1000)/tc),2)," = ",sig(pt,3)," W"),cat("Less than ",sig(p,3)," W: some energy heats the apparatus or is lost to the surroundings")));
}

function genhr(s) {
  let nn = 0, t1 = 0, t2 = 0, l1 = 0, l2 = 0, a1 = 0, b1 = 0, a2 = 0, b2 = 0, nv = 0;
  nn = rs(5,8,0.1);
  t1 = rs(8000,12000,100);
  t2 = rs(40000,60000,100);
  l1 = rs(10,100,0.5);
  l2 = round3sf((l1*Math.pow(((t2/t1)),nn)));
  a1 = lg10(l1);
  b1 = lg10(t1);
  a2 = lg10(l2);
  b2 = lg10(t2);
  nv = (((a2-a1))/((b2-b1)));
  sett(s,"QText",cat("For two main-sequence stars, L/L(Sun) = ",n(l1)," at T = ",n(t1)," K and L/L(Sun) = ",n(l2)," at T = ",n(t2)," K. Assume L = kT^n.|","(a) Explain why log L against log T is a straight line.   (b) Find the logs.   (c) Find n."));
  setsteps(s,array("log L = n log T + log k: compare with y = mx + c","(a) Straight line; gradient = n, intercept = log k",cat("(b) Star 1: log L = ",f(a1,3),", log T = ",f(b1,3),";  star 2: log L = ",f(a2,3),", log T = ",f(b2,3)),cat("(c) n = (",f(a2,3)," {neg} ",f(a1,3),") {div} (",f(b2,3)," {neg} ",f(b1,3),") = ",f(nv,2))));
}

function genspring(s) {
  let kk = 0, c = 0, m1 = 0, m2 = 0, y1 = 0, y2 = 0, gr = 0, k = 0;
  kk = rs(8,40,0.5);
  c = rs(0,0.05,0.01);
  m1 = rs(0.05,0.2,0.05);
  m2 = rs(0.5,0.8,0.05);
  y1 = rd(((((4*Math.pow(3.14159265358979,2))/kk)*m1)+c),3);
  y2 = rd(((((4*Math.pow(3.14159265358979,2))/kk)*m2)+c),3);
  gr = (((y2-y1))/((m2-m1)));
  k = ((4*Math.pow(3.14159265358979,2))/gr);
  sett(s,"QText",cat("A student plots T{^2} against m for a mass oscillating on a spring. The best-fit line passes through (",f(m1,2)," kg, ",f(y1,3)," s{^2}) and (",f(m2,2)," kg, ",f(y2,3)," s{^2}).|","(a) Explain why the gradient is 4{pi}{^2}/k.   (b) Find the gradient.   (c) Find the stiffness k."));
  setsteps(s,array("T = 2{pi}{sqrt}(m/k), so T{^2} = (4{pi}{^2}/k)m","(a) Compare with y = mx + c: gradient = 4{pi}{^2}/k",cat("(b) Gradient = (",f(y2,3)," {neg} ",f(y1,3),") {div} (",f(m2,2)," {neg} ",f(m1,2),") = ",sig(gr,3)," s{^2} kg{^-1}"),cat("(c) k = 4{pi}{^2}/gradient = 39.5 {div} ",sig(gr,3)," = ",sig(k,3)," N m{^-1}")));
}

function gengrat(s) {
  let dg = 0, x1 = 0, l1 = 0, x2 = 0, t1 = 0, t2 = 0, dsp = 0, l2 = 0;
  dg = rs(1,2.5,0.05);
  x1 = rs(0.3,0.7,0.01);
  l1 = clng(pick(405,532,633,650));
  x2 = rd((x1*rs(0.6,1.3,0.01)),3);
  if ((abs((x2-x1))<0.02)) {
    x2 = rd((x1*0.8),3);
  }
  t1 = ((atn((x1/dg))*180)/3.14159265358979);
  t2 = ((atn((x2/dg))*180)/3.14159265358979);
  dsp = ((l1*0.000000001)/sin(deg2rad(t1)));
  l2 = (dsp*sin(deg2rad(t2)));
  sett(s,"QText",cat("Laser light of wavelength ",l1," nm passes through a diffraction grating ",f(dg,2)," m from a screen. The first-order maximum is ",f(x1,3)," m from the centre. With a second laser it is ",f(x2,3)," m from the centre.|","(a) Find both angles.   (b) Find the grating spacing d.   (c) Find the second wavelength."));
  setsteps(s,array(cat("tan {th} = x/D:  {th}{sub1} = tan{^-1}(",f(x1,3)," {div} ",f(dg,2),") = ",f(t1,1),"{deg}"),cat("(a) {th}{sub2} = tan{^-1}(",f(x2,3)," {div} ",f(dg,2),") = ",f(t2,1),"{deg}"),cat("(b) d sin {th} = n{lam} with n = 1:  d = ",l1," {x} 10{^-9} {div} sin ",f(t1,1),"{deg} = ",sci(dsp,3)," m"),cat("(c) {lam}{sub2} = d sin {th}{sub2} = ",sci(dsp,3)," {x} sin ",f(t2,1),"{deg} = ",sci(l2,2)," m")));
}

function genmix(s) {
  let res = 0, pr = 0, pw = 0, v0 = 0, r = 0, mc = 0, tc = 0, l = 0, t = 0, gr = 0, pws = "";
  res = pick(0.001,0.01,0.1,1);
  sett(s,"Q1",cat("An instrument has a resolution of ",n(res),". What is the uncertainty in a single reading?"));
  sett(s,"Ans1",cat("Half the resolution: {pm} ",n((res/2))));
  pr = rs(0.05,2,0.01);
  pw = clng(pick(2,3));
  if ((pw==2)) {
    pws = "{^2}";
  } else {
    pws = "{^3}";
  }
  sett(s,"Q2",cat("r has a percentage uncertainty of ",f(pr,2),"%. Find the percentage uncertainty in r",pws,"."));
  sett(s,"Ans2",cat("Powers multiply the % uncertainty: ",pw," {x} ",f(pr,2)," = ",f((pw*pr),2),"%"));
  v0 = rs(1,20,0.5);
  r = clng(pick(47,100,220,470,1000));
  sett(s,"Q3",cat("A peak p.d. of ",f(v0,1)," V is across a ",r," {Ohm} resistor. Find the r.m.s. current."));
  sett(s,"Ans3",cat("I{sub0} = ",f(v0,1),"/",r," = ",sig((v0/r),3)," A;  I(rms) = I{sub0}/{sqrt}2 = ",sig(((v0/r)/sqr(2)),2)," A"));
  mc = rs(20,150,0.5);
  tc = clng(ri(60,300));
  sett(s,"Q4",cat(f(mc,1)," g of steam condenses in ",tc," s. Find the rate of energy transfer. (L = 2.26 {x} 10{^6} J kg{^-1})"));
  sett(s,"Ans4",cat("P = L{D}m/{D}t = 2.26 {x} 10{^6} {x} ",f((mc/1000),4)," {div} ",tc," = ",sig((((2260000*mc)/1000)/tc),3)," W"));
  l = round3sf(rs(10,1000000,10));
  t = rs(5000,50000,100);
  sett(s,"Q5",cat("Find log L and log T for L = ",n(l)," L(Sun), T = ",n(t)," K."));
  sett(s,"Ans5",cat("log ",n(l)," = ",f(lg10(l),3),";  log ",n(t)," = ",f(lg10(t),3)));
  gr = rs(0.5,5,0.01);
  sett(s,"Q6",cat("A T{^2}{ndash}m graph for a mass{ndash}spring system has gradient ",f(gr,2)," s{^2} kg{^-1}. Find the stiffness."));
  sett(s,"Ans6",cat("k = 4{pi}{^2}/gradient = 39.5 {div} ",f(gr,2)," = ",sig(((4*Math.pow(3.14159265358979,2))/gr),3)," N m{^-1}"));
}

function genexit(s) {
  let l = 0, i = 0, dm = 0, pd = 0, pm = 0, dg = 0, x = 0, l1 = 0, ang = 0;
  l = rs(5,20,0.5);
  i = rs(1,6,0.05);
  dm = rs(1,9,0.01);
  sett(s,"Q1",cat("A balance reading changes by ",f(dm,2)," g when ",f(i,2)," A flows in ",f(l,1)," cm of wire at right angles to a field. Find B."));
  sett(s,"Ans1",cat("B = mg/(Il) = ",f((dm/1000),5)," {x} 9.81 {div} (",f(i,2)," {x} ",f((l/100),3),") = ",sig((((dm/1000)*g)/(((i*l)/100))),3)," T"));
  pd = rs(0.05,1,0.01);
  pm = rs(0.1,2,0.01);
  sett(s,"Q2",cat("% uncertainty in a radius is ",f(pd,2),"% and in a mass is ",f(pm,2),"%. Find the % uncertainty in the density of a sphere."));
  sett(s,"Ans2",cat("{rho} = m/((4/3){pi}r{^3}): 3 {x} ",f(pd,2)," + ",f(pm,2)," = ",f(((3*pd)+pm),2),"%"));
  dg = rs(1,2.5,0.05);
  x = rs(0.2,0.7,0.01);
  l1 = clng(pick(405,532,633,650));
  ang = ((atn((x/dg))*180)/3.14159265358979);
  sett(s,"Q3",cat(l1," nm light gives a first-order maximum ",f(x,3)," m from the centre on a screen ",f(dg,2)," m away. Find the grating spacing."));
  sett(s,"Ans3",cat("{th} = tan{^-1}(",f(x,3),"/",f(dg,2),") = ",f(ang,1),"{deg};  d = {lam}/sin {th} = ",sci(((l1*0.000000001)/sin(deg2rad(ang))),3)," m"));
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  const q1 = pick(["Define precision and accuracy.", "Precision: small spread of readings. Accuracy: close to the true value."], ["What is the difference between a random and a systematic error?", "Random: readings scatter either side of the true value. Systematic: every reading shifted the same way."]);
  const ins = pick(["A balance reads to 1 g", "{pm} 0.5 g"], ["A balance reads to 0.1 g", "{pm} 0.05 g"], ["A thermometer reads to 1 {deg}C", "{pm} 0.5 {deg}C"], ["A metre rule reads to 1 mm", "{pm} 0.5 mm"]);
  const r = pick(0.005, 0.05, 0.5), un = r === 0.005 ? "cm" : "mm";
  const Vp = RSj(2, 12, 0.5);
  const q5 = pick(["Take logs of L = kTⁿ.", "log L = n log T + log k"], ["Take logs of y = axⁿ.", "log y = n log x + log a"], ["Take logs of F = kdⁿ.", "log F = n log d + log k"]);
  return DN([q1, [ins[0] + ". What is the uncertainty in a single reading?", "Half the resolution: " + ins[1]],
    ["h = top reading {neg} bottom reading, each {pm} " + r + " " + un + ". Find the uncertainty in h.", "Two readings: 2 {x} " + r + " = {pm} " + sig(2 * r, 1) + " " + un],
    ["A peak p.d. is " + f(Vp, 1) + " V. Find the r.m.s. p.d.", "V(rms) = " + f(Vp, 1) + " {div} {sqrt}2 = " + f(Vp / Math.SQRT2, 2) + " V"], q5]);
}

const M={BAL:genbal,BALL:genball,CAPIL:gencapil,OSC:genosc,LAT:genlat,HR:genhr,SPRING:genspring,GRAT:gengrat,MIX:genmix,EXIT:genexit,DONOW:gendonow};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['22p1']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  p = clng(instr(1,t,"{"));
  D1: while ((p>0)) {
    q = clng(instr(p,t,"}"));
    if ((q==0)) {
      break D1;
    }
    tok = mid(t,(p+1),((q-p)-1));
    rep = tok2(tok);
    t = cat(left(t,(p-1)),rep,mid(t,(q+1)));
    p = clng(instr((p+len(rep)),t,"{"));
  }
  __r = replace(t,"|",vbcr);
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  _sc0 = tok;
  if (false) {
  } else if ((_sc0=="x")) {
    __r = chrw(215);
  } else if ((_sc0=="div")) {
    __r = chrw(247);
  } else if ((_sc0=="deg")) {
    __r = chrw(176);
  } else if ((_sc0=="th")) {
    __r = chrw(952);
  } else if ((_sc0=="w")) {
    __r = chrw(969);
  } else if ((_sc0=="rho")) {
    __r = chrw(961);
  } else if ((_sc0=="mu")) {
    __r = chrw(956);
  } else if ((_sc0=="Ohm")) {
    __r = chrw(937);
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="D")) {
    __r = chrw(916);
  } else if ((_sc0=="sub0")) {
    __r = chrw(8320);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="23")) {
    __r = chrw(8532);
  } else if ((_sc0=="13")) {
    __r = chrw(8531);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="mdash")) {
    __r = chrw(8212);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="lam")) {
    __r = chrw(955);
  } else if ((_sc0=="eps")) {
    __r = chrw(949);
  } else if ((_sc0=="eta")) {
    __r = chrw(951);
  } else if ((_sc0=="phi")) {
    __r = chrw(966);
  } else if ((_sc0=="nu")) {
    __r = chrw(957);
  } else if ((_sc0=="alpha")) {
    __r = chrw(945);
  } else if ((_sc0=="beta")) {
    __r = chrw(946);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="frac14")) {
    __r = chrw(188);
  } else if ((_sc0=="sig")) {
    __r = chrw(963);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="lang")) {
    __r = chrw(10216);
  } else if ((_sc0=="rang")) {
    __r = chrw(10217);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else {
    __r = cat("{",tok,"}");
  }
  return __r;
}

function sup(e) {
  let i = 0, c = "", r = "", _ef1 = undefined, _sc0 = undefined, __r = "";
  F1: for (i = 1, _eF1 = len(e); i<=_eF1; i += 1) {
    c = mid(e,i,1);
    _sc0 = c;
    if (false) {
    } else if ((_sc0=="-")) {
      r = cat(r,chrw(8315));
    } else if ((_sc0=="+")) {
      r = cat(r,chrw(8314));
    } else if ((_sc0=="0")) {
      r = cat(r,chrw(8304));
    } else if ((_sc0=="1")) {
      r = cat(r,chrw(185));
    } else if ((_sc0=="2")) {
      r = cat(r,chrw(178));
    } else if ((_sc0=="3")) {
      r = cat(r,chrw(179));
    } else {
      r = cat(r,({'4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','t':'ᵗ','x':'ˣ','i':'ⁱ','k':'ᵏ','r':'ʳ','m':'ᵐ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','p':'ᵖ','s':'ˢ','y':'ʸ','(':'⁽',')':'⁾','=':'⁼'})[c]??c);
    }
  }
  __r = r;
  return __r;
}

function rd(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function f(x, dp) {
  dp = clng(dp);
  let v = 0, s = "", __r = "";
  v = rd(x,dp);
  if ((dp>0)) {
    s = format(abs(v),cat("0.",string(dp,"0")));
  } else {
    s = format(abs(v),"0");
  }
  if ((v<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function n(x) {
  let s = "", __r = "";
  s = format(abs(x),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function expo(x) {
  let __r = 0;
  __r = clng(int(((log(abs(x))/log(10))+0.000000001)));
  return __r;
}

function sci(x, sf) {
  sf = clng(sf);
  let e = 0, m = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  e = clng(expo(x));
  m = (x/Math.pow(10,e));
  if ((abs(rd(m,(sf-1)))>=10)) {
    m = (m/10);
    e = clng((e+1));
  }
  __r = cat(f(m,(sf-1))," ",chrw(215)," 10",sup(cstr(e)));
  return __r;
}

function sig(x, sf) {
  sf = clng(sf);
  let e = 0, dp = 0, k = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  if (((abs(x)<0.01)||(abs(x)>=10000))) {
    __r = sci(x,sf);
    return __r;
  }
  e = clng(expo(x));
  dp = clng(((sf-1)-e));
  if ((dp<=0)) {
    k = Math.pow(10,(((e-sf)+1)));
    __r = f(((sgn(x)*int(((abs(x)/k)+0.5)))*k),0);
  } else {
    __r = f(x,dp);
  }
  return __r;
}

function ri(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng((int(((((b-a)+1))*rnd()))+a));
  return __r;
}

function rs(a, b, st) {
  let __r = 0;
  __r = rd((a+(st*int((((int(((((b-a))/st)+0.5))+1))*rnd())))),6);
  return __r;
}

function deg2rad(d) {
  let __r = 0;
  __r = ((d*3.14159265358979)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

function genkart(s) {
  let ms = 0, th = 0, v = 0, fr = 0, pw = 0, i = 0, wc = 0, ft = 0, p = 0, r = 0;
  ms = rs(50,120,5);
  th = rs(2,12,0.1);
  v = rs(1.5,5,0.1);
  fr = rs(10,40,1);
  pw = rs(30,120,5);
  i = rs(10,40,1);
  wc = ((ms*g)*sin(deg2rad(th)));
  ft = (wc+fr);
  p = (ft*v);
  r = (pw/Math.pow(i,2));
  sett(s,"QText",cat("A go-kart and driver (mass ",n(ms)," kg) climb a slope at ",f(th,1),"{deg} to the horizontal at a constant ",f(v,1)," m s{^-1}. The resistive force is ",n(fr)," N. The motor wiring wastes ",n(pw)," W as heat when the current is ",n(i)," A.|","(a) Find the component of weight down the slope.   (b) Find the power of the go-kart.   (c) Find the resistance of the wiring."));
  setsteps(s,array(cat("(a) mg sin {th} = ",n(ms)," {x} 9.81 {x} sin ",f(th,1),"{deg} = ",sig(wc,3)," N"),cat("Constant velocity: driving force = ",sig(wc,3)," + ",n(fr)," = ",sig(ft,3)," N"),cat("(b) P = Fv = ",sig(ft,3)," {x} ",f(v,1)," = ",sig(p,3)," W"),cat("(c) P = I{^2}R:  R = ",n(pw)," {div} ",n(i),"{^2} = ",sig(r,2)," {Ohm}")));
}

function gencycle(s) {
  let sd = 0, tt = 0, ms = 0, u0 = 0, a = 0, fm = 0;
  sd = rs(4,15,0.1);
  tt = rs(3,8,0.1);
  ms = rs(20,100,0.5);
  u0 = ((2*sd)/tt);
  a = (u0/tt);
  fm = (ms*a);
  sett(s,"QText",cat("A cyclist stops pedalling and slows uniformly to rest, travelling ",f(sd,2)," m in ",f(tt,1)," s. Cyclist + bicycle = ",f(ms,1)," kg.|","(a) Find the initial speed.   (b) Find the deceleration.   (c) Find the average resistive force."));
  setsteps(s,array("s = (u + v)t/2 with v = 0",cat("(a) u = 2s/t = 2 {x} ",f(sd,2)," {div} ",f(tt,1)," = ",sig(u0,2)," m s{^-1}"),cat("(b) a = (v {neg} u)/t = (0 {neg} ",sig(u0,2),") {div} ",f(tt,1)," = {neg}",sig(a,2)," m s{^-2}"),cat("(c) F = ma = ",f(ms,1)," {x} ",sig(a,2)," = ",sig(fm,2)," N")));
}

function gencone(s) {
  let r = 0, v = 0, ang = 0, th = 0, verdict = "";
  r = rs(0.5,2,0.1);
  v = rs(2,6,0.1);
  th = ((atn(((v*v)/((r*g))))*180)/3.14159265358979);
  ang = clng(clng((th+pick((-12),(-8),(-1),0,1,8,12))));
  if ((abs((th-ang))<=2)) {
    verdict = cat("Within 2{deg} of ",ang,"{deg}: consistent");
  } else {
    verdict = cat("Not within 2{deg} of ",ang,"{deg}: not consistent");
  }
  sett(s,"QText",cat("A ball on a string moves in a horizontal circle of radius ",f(r,1)," m at ",f(v,1)," m s{^-1} (a conical pendulum). A photo suggests the string makes ",ang,"{deg} with the vertical.|","(a) Resolve the tension T horizontally and vertically.   (b) Find the angle {th}.   (c) Are the values consistent with the photo ({pm} 2{deg})?"));
  setsteps(s,array("(a) Horizontally: T sin {th} = mv{^2}/r;  vertically: T cos {th} = mg","Divide: tan {th} = v{^2}/(rg)  (the mass cancels)",cat("tan {th} = ",f(v,1),"{^2} {div} (",f(r,1)," {x} 9.81) = ",f(((v*v)/((r*g))),3)),cat("(b) {th} = ",f(th,1),"{deg}"),cat("(c) ",verdict)));
}

function gensmooth(s) {
  let tp = 0, v0 = 0, v = 0, tm = 0, rk = 0, fr = 0, vr = 0, c = 0;
  tp = pick(0.01,0.02,0.04);
  v0 = rs(3,12,0.5);
  tm = rs(3,10,1);
  rk = rs(1,10,0.1);
  v = rd((v0*rs(0.75,0.95,0.01)),2);
  fr = (1/tp);
  vr = (v0/sqr(2));
  c = ((tm/1000)/(((rk*1000)*log((v0/v)))));
  sett(s,"QText",cat("An a.c. supply has period ",f(tp,2)," s and peak p.d. ",f(v0,1)," V. It is rectified and smoothed by a capacitor across a ",f(rk,1)," k{Ohm} resistor; between peaks the output falls from ",f(v0,1)," V to ",f(v,2)," V in ",n(tm)," ms.|","(a) Find the frequency.   (b) Find the r.m.s. p.d. of the supply.   (c) Find the capacitance."));
  setsteps(s,array(cat("(a) f = 1/T = 1 {div} ",f(tp,2)," = ",n(fr)," Hz"),cat("(b) V(rms) = V{sub0}/{sqrt}2 = ",f(v0,1)," {div} {sqrt}2 = ",sig(vr,2)," V"),"Discharge: ln V = ln V{sub0} {neg} t/RC, so C = t {div} (R ln(V{sub0}/V))",cat("(c) C = ",n(tm)," {x} 10{^-3} {div} (",f(rk,1)," {x} 10{^3} {x} ln(",f(v0,1),"/",f(v,2),")) = ",sci(c,2)," F")));
}

function genscat(s) {
  let p0 = 0, pe = 0, th = 0, pp = 0, px = 0, py = 0, qx = 0, pq = 0, verdict = "";
  p0 = rs(10,30,1);
  th = clng(ri(15,40));
  pe = rd((p0*rs(0.3,0.6,0.01)),1);
  px = (pe*cos(deg2rad(th)));
  py = (pe*sin(deg2rad(th)));
  qx = (p0-px);
  pq = sqr(((qx*qx)+(py*py)));
  pp = rd((pq+pick(0,0,1.5,(-1.5))),1);
  if ((abs((rd(pq,1)-pp))<0.15)) {
    verdict = cat("Matches ",f(pp,1)," GeV/c: momentum is conserved");
  } else {
    verdict = cat("Does not match ",f(pp,1)," GeV/c: not conserved (or a measurement error)");
  }
  sett(s,"QText",cat("An electron of momentum ",n(p0)," GeV/c hits a stationary proton. It leaves at ",th,"{deg} to its original direction with momentum ",f(pe,1)," GeV/c. The proton's measured momentum afterwards is ",f(pp,1)," GeV/c.|","(a) Resolve the electron's final momentum.   (b) Find the proton's momentum predicted by conservation.   (c) Is momentum conserved?"));
  setsteps(s,array(cat("(a) p(x) = ",f(pe,1)," cos ",th,"{deg} = ",f(px,2)," GeV/c;  p(y) = ",f(pe,1)," sin ",th,"{deg} = ",f(py,2)," GeV/c"),cat("Proton: p(x) = ",n(p0)," {neg} ",f(px,2)," = ",f(qx,2)," GeV/c;  p(y) = ",f(py,2)," GeV/c (opposite side)"),cat("(b) p = {sqrt}(",f(qx,2),"{^2} + ",f(py,2),"{^2}) = ",f(pq,1)," GeV/c"),cat("(c) ",verdict)));
}

function genpot(s) {
  let rho = 0, l = 0, w = 0, rk = 0, vz = 0, xz = 0, emf = 0, tk = 0, vxy = 0, i = 0, r = 0;
  rho = rs(0.2,1,0.01);
  l = rs(80,150,5);
  w = rs(3,8,0.5);
  rk = rs(5,20,0.5);
  emf = clng(pick(9,12,15));
  xz = rs(30,(l-20),5);
  vz = rd((((emf*rs(0.3,0.6,0.05))*xz)/l),1);
  tk = (((rho*l)/1000)/((((rk*1000)*w)/1000)));
  vxy = ((vz*l)/xz);
  i = (vxy/((rk*1000)));
  r = (((emf-vxy))/i);
  sett(s,"QText",cat("A potentiometer track is ",n(l)," mm long and ",f(w,1)," mm wide, with resistance ",f(rk,1)," k{Ohm} and resistivity ",f(rho,2)," {Ohm} m. It is in series with a resistor R across a ",emf," V supply; a slider ",n(xz)," mm from end X must give ",f(vz,1)," V.|","(a) Find the track thickness.   (b) Find the p.d. across the whole track.   (c) Find R."));
  setsteps(s,array("R = {rho}l/A with A = width {x} thickness",cat("(a) t = {rho}l/(Rw) = ",f(rho,2)," {x} ",f((l/1000),3)," {div} (",f(rk,1)," {x} 10{^3} {x} ",f((w/1000),4),") = ",sci(tk,2)," m"),cat("(b) p.d. {prop} length: V = ",f(vz,1)," {x} ",n(l),"/",n(xz)," = ",sig(vxy,3)," V"),cat("I = V/R(track) = ",sig(vxy,3)," {div} ",f(rk,1)," {x} 10{^3} = ",sci(i,2)," A"),cat("(c) p.d. across R = ",emf," {neg} ",sig(vxy,3)," = ",sig((emf-vxy),3)," V;  R = ",sig((emf-vxy),3)," {div} ",sci(i,2)," = ",sig(r,2)," {Ohm}")));
}

function genpion(s) {
  let k = 0, nm = "", mv = 0, ej = 0, mk = 0;
  k = clng(ri(1,5));
  nm = choose(k,"neutral pion","positive pion","rho meson","phi meson","neutral pion");
  mv = clng(choose(k,135,140,775,1019,135));
  ej = (mv*0.00000000000016);
  mk = (ej/9E+16);
  sett(s,"QText",cat("A ",nm," of mass ",mv," MeV/c{^2} is created when a fast proton hits a stationary proton.|","(a) Convert the rest energy to joules.   (b) Find the mass in kg.   (c) Is the minimum kinetic energy of the incoming proton equal to the rest energy?"));
  setsteps(s,array(cat("(a) E = ",mv," {x} 1.6 {x} 10{^-13} = ",sci(ej,3)," J"),cat("(b) m = E/c{^2} = ",sci(ej,3)," {div} (3.00 {x} 10{^8}){^2} = ",sci(mk,2)," kg"),cat("{D}E = c{^2}{D}m: at least ",mv," MeV is needed to make the extra mass"),cat("(c) No: momentum is conserved, so the products must still move {mdash} more than ",mv," MeV is needed")));
}

function genmix(s) {
  let vv = 0, ek = 0, pp = 0, rpm = 0, tp = 0, v0 = 0, en = 0, z = 0, rr = 0, rho = 0, l = 0, a = 0, m2 = 0, fm = 0;
  vv = (rs(1,9.9,0.1)*1000000);
  ek = (((0.5*1.67E-27)*vv)*vv);
  pp = (1.67E-27*vv);
  sett(s,"Q1",cat("A proton has kinetic energy ",sci(ek,3)," J and momentum ",sci(pp,3)," kg m s{^-1}. Find its speed without using its mass."));
  sett(s,"Ans1",cat("E(k) = {half}mv{^2} and p = mv, so v = 2E(k)/p = 2 {x} ",sci(ek,3)," {div} ",sci(pp,3)," = ",sci(((2*ek)/pp),2)," m s{^-1}"));
  rpm = clng(ri(100,3000));
  sett(s,"Q2",cat("A motor turns at ",rpm," revolutions per minute. Find its angular speed."));
  sett(s,"Ans2",cat("{w} = ",rpm," {x} 2{pi} {div} 60 = ",sig((((rpm*2)*3.14159265358979)/60),3)," rad s{^-1}"));
  tp = pick(0.005,0.01,0.02,0.025);
  v0 = rs(2,20,0.5);
  sett(s,"Q3",cat("An a.c. p.d. has period ",f(tp,3)," s and peak ",f(v0,1)," V. Find f and V(rms)."));
  sett(s,"Ans3",cat("f = 1/T = ",n((1/tp))," Hz;  V(rms) = ",f(v0,1),"/{sqrt}2 = ",sig((v0/sqr(2)),3)," V"));
  en = (rs(4,12,0.1)*0.0000000000001);
  z = clng(pick(13,29,47,79,82));
  rr = ((((8990000000*2)*z)*Math.pow(1.6E-19,2))/en);
  sett(s,"Q4",cat("An alpha particle with kinetic energy ",sci(en,3)," J approaches a nucleus with Z = ",z,". Find the closest approach."));
  sett(s,"Ans4",cat("r = kQq/E(k) = 8.99 {x} 10{^9} {x} 2 {x} ",z," {x} (1.6 {x} 10{^-19}){^2} {div} ",sci(en,3)," = ",sci(rr,2)," m"));
  rho = rs(0.1,2,0.01);
  l = rs(0.05,0.5,0.005);
  a = (rs(1,9,0.1)*0.000001);
  sett(s,"Q5",cat("A track has resistivity ",f(rho,2)," {Ohm} m, length ",f(l,3)," m and cross-sectional area ",sci(a,2)," m{^2}. Find its resistance."));
  sett(s,"Ans5",cat("R = {rho}l/A = ",f(rho,2)," {x} ",f(l,3)," {div} ",sci(a,2)," = ",sci(((rho*l)/a),2)," {Ohm}"));
  m2 = rs(20,100,0.5);
  fm = rs(5,60,0.5);
  sett(s,"Q6",cat("A resultant force of ",f(fm,1)," N decelerates a ",f(m2,1)," kg cyclist. Find the deceleration."));
  sett(s,"Ans6",cat("a = F/m = ",f(fm,1)," {div} ",f(m2,1)," = ",sig((fm/m2),2)," m s{^-2}"));
}

function genexit(s) {
  let ms = 0, th = 0, v = 0, fr = 0, ft = 0, r = 0, v2 = 0, mv = 0;
  ms = rs(50,120,5);
  th = rs(2,12,0.1);
  v = rs(1.5,5,0.1);
  fr = rs(10,40,1);
  ft = (((ms*g)*sin(deg2rad(th)))+fr);
  sett(s,"Q1",cat("A ",n(ms)," kg go-kart climbs a ",f(th,1),"{deg} slope at a steady ",f(v,1)," m s{^-1} against ",n(fr)," N of resistance. Find its power."));
  sett(s,"Ans1",cat("F = ",n(ms)," {x} 9.81 {x} sin ",f(th,1),"{deg} + ",n(fr)," = ",sig(ft,3)," N;  P = Fv = ",sig((ft*v),3)," W"));
  r = rs(0.5,2,0.1);
  v2 = rs(2,6,0.1);
  sett(s,"Q2",cat("A conical pendulum moves in a circle of radius ",f(r,1)," m at ",f(v2,1)," m s{^-1}. Find the angle of the string to the vertical."));
  sett(s,"Ans2",cat("tan {th} = v{^2}/(rg) = ",f(((v2*v2)/((r*g))),3),";  {th} = ",f(((atn(((v2*v2)/((r*g))))*180)/3.14159265358979),1),"{deg}"));
  mv = clng(pick(106,135,140,494,548,938));
  sett(s,"Q3",cat("Convert ",mv," MeV/c{^2} into kg."));
  sett(s,"Ans3",cat("m = ",mv," {x} 1.6 {x} 10{^-13} {div} (3.00 {x} 10{^8}){^2} = ",sci(((mv*0.00000000000016)/9E+16),2)," kg"));
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  const W = RIj(4, 9) * 100, th = RSj(3, 12, 0.1), u0 = RSj(2, 8, 0.5), t = RSj(3, 9, 0.1);
  const q3 = pick(["Write two formulae for centripetal acceleration.", "a = v{^2}/r = r{w}{^2}"], ["Write two formulae for centripetal force.", "F = mv{^2}/r = mr{w}{^2}"]);
  const Vp = RSj(2, 12, 0.5), M = pick(5, 105, 140, 494, 938);
  return DN([["Find the component of a weight of " + W + " N down a slope of " + f(th, 1) + "{deg}.", W + " {x} sin " + f(th, 1) + "{deg} = " + sig(W * Math.sin(th * PIc / 180), 3) + " N"],
    ["A cyclist slows uniformly from " + f(u0, 1) + " m s{^-1} to rest in " + f(t, 1) + " s. Find the distance.", "s = (u + v)t/2 = (" + f(u0, 1) + " + 0) {x} " + f(t, 1) + " {div} 2 = " + sig(u0 * t / 2, 3) + " m"],
    q3,
    ["An a.c. p.d. has a peak of " + f(Vp, 1) + " V. Find the r.m.s. value.", f(Vp, 1) + " {div} {sqrt}2 = " + f(Vp / Math.SQRT2, 2) + " V"],
    ["Convert " + M + " MeV into joules.", M + " {x} 1.6 {x} 10{^-13} = " + sci(M * 1.6e-13, 3) + " J"]]);
}

const M={KART:genkart,CYCLE:gencycle,CONE:gencone,SMOOTH:gensmooth,SCAT:genscat,POT:genpot,PION:genpion,MIX:genmix,EXIT:genexit,DONOW:gendonow};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['22p2']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  p = clng(instr(1,t,"{"));
  D1: while ((p>0)) {
    q = clng(instr(p,t,"}"));
    if ((q==0)) {
      break D1;
    }
    tok = mid(t,(p+1),((q-p)-1));
    rep = tok2(tok);
    t = cat(left(t,(p-1)),rep,mid(t,(q+1)));
    p = clng(instr((p+len(rep)),t,"{"));
  }
  __r = replace(t,"|",vbcr);
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  _sc0 = tok;
  if (false) {
  } else if ((_sc0=="x")) {
    __r = chrw(215);
  } else if ((_sc0=="div")) {
    __r = chrw(247);
  } else if ((_sc0=="deg")) {
    __r = chrw(176);
  } else if ((_sc0=="th")) {
    __r = chrw(952);
  } else if ((_sc0=="w")) {
    __r = chrw(969);
  } else if ((_sc0=="rho")) {
    __r = chrw(961);
  } else if ((_sc0=="mu")) {
    __r = chrw(956);
  } else if ((_sc0=="Ohm")) {
    __r = chrw(937);
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="D")) {
    __r = chrw(916);
  } else if ((_sc0=="sub0")) {
    __r = chrw(8320);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="23")) {
    __r = chrw(8532);
  } else if ((_sc0=="13")) {
    __r = chrw(8531);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="mdash")) {
    __r = chrw(8212);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="lam")) {
    __r = chrw(955);
  } else if ((_sc0=="eps")) {
    __r = chrw(949);
  } else if ((_sc0=="eta")) {
    __r = chrw(951);
  } else if ((_sc0=="phi")) {
    __r = chrw(966);
  } else if ((_sc0=="nu")) {
    __r = chrw(957);
  } else if ((_sc0=="alpha")) {
    __r = chrw(945);
  } else if ((_sc0=="beta")) {
    __r = chrw(946);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="frac14")) {
    __r = chrw(188);
  } else if ((_sc0=="sig")) {
    __r = chrw(963);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="lang")) {
    __r = chrw(10216);
  } else if ((_sc0=="rang")) {
    __r = chrw(10217);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else {
    __r = cat("{",tok,"}");
  }
  return __r;
}

function sup(e) {
  let i = 0, c = "", r = "", _ef1 = undefined, _sc0 = undefined, __r = "";
  F1: for (i = 1, _eF1 = len(e); i<=_eF1; i += 1) {
    c = mid(e,i,1);
    _sc0 = c;
    if (false) {
    } else if ((_sc0=="-")) {
      r = cat(r,chrw(8315));
    } else if ((_sc0=="+")) {
      r = cat(r,chrw(8314));
    } else if ((_sc0=="0")) {
      r = cat(r,chrw(8304));
    } else if ((_sc0=="1")) {
      r = cat(r,chrw(185));
    } else if ((_sc0=="2")) {
      r = cat(r,chrw(178));
    } else if ((_sc0=="3")) {
      r = cat(r,chrw(179));
    } else {
      r = cat(r,({'4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','t':'ᵗ','x':'ˣ','i':'ⁱ','k':'ᵏ','r':'ʳ','m':'ᵐ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','p':'ᵖ','s':'ˢ','y':'ʸ','(':'⁽',')':'⁾','=':'⁼'})[c]??c);
    }
  }
  __r = r;
  return __r;
}

function rd(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function f(x, dp) {
  dp = clng(dp);
  let v = 0, s = "", __r = "";
  v = rd(x,dp);
  if ((dp>0)) {
    s = format(abs(v),cat("0.",string(dp,"0")));
  } else {
    s = format(abs(v),"0");
  }
  if ((v<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function n(x) {
  let s = "", __r = "";
  s = format(abs(x),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function expo(x) {
  let __r = 0;
  __r = clng(int(((log(abs(x))/log(10))+0.000000001)));
  return __r;
}

function sci(x, sf) {
  sf = clng(sf);
  let e = 0, m = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  e = clng(expo(x));
  m = (x/Math.pow(10,e));
  if ((abs(rd(m,(sf-1)))>=10)) {
    m = (m/10);
    e = clng((e+1));
  }
  __r = cat(f(m,(sf-1))," ",chrw(215)," 10",sup(cstr(e)));
  return __r;
}

function sig(x, sf) {
  sf = clng(sf);
  let e = 0, dp = 0, k = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  if (((abs(x)<0.01)||(abs(x)>=10000))) {
    __r = sci(x,sf);
    return __r;
  }
  e = clng(expo(x));
  dp = clng(((sf-1)-e));
  if ((dp<=0)) {
    k = Math.pow(10,(((e-sf)+1)));
    __r = f(((sgn(x)*int(((abs(x)/k)+0.5)))*k),0);
  } else {
    __r = f(x,dp);
  }
  return __r;
}

function ri(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng((int(((((b-a)+1))*rnd()))+a));
  return __r;
}

function rs(a, b, st) {
  let __r = 0;
  __r = rd((a+(st*int((((int(((((b-a))/st)+0.5))+1))*rnd())))),6);
  return __r;
}

function deg2rad(d) {
  let __r = 0;
  __r = ((d*3.14159265358979)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

function gencam(s) {
  let fm = 0, uc = 0, inv = 0, v = 0, dd = 0;
  fm = rs(3,8,0.05);
  uc = rs(10,60,0.5);
  inv = ((1/((fm/1000)))-(1/((uc/100))));
  v = ((1/inv)*1000);
  dd = (v-fm);
  sett(s,"QText",cat("A phone camera lens has focal length ",f(fm,2)," mm. Focused on a distant object, the lens is ",f(fm,2)," mm from the sensor. It refocuses on an object ",f(uc,1)," cm away.|","(a) Find the new image distance v.   (b) How far, and which way, must the lens move?"));
  setsteps(s,array(cat("Distant object: u {approx} infinity, so v = f = ",f(fm,2)," mm"),cat("1/u + 1/v = 1/f:  1/v = 1/",f((fm/1000),5)," {neg} 1/",f((uc/100),3)," = ",sig(inv,4)," m{^-1}"),cat("(a) v = ",f(v,3)," mm"),cat("(b) Move = v {neg} f = ",f(v,3)," {neg} ",f(fm,2)," = ",sig(dd,2)," mm, away from the sensor")));
}

function genmars(s) {
  let ms = 0, mp = 0, r = 0, h1 = 0, h2 = 0, r1 = 0, r2 = 0, dv = 0, de = 0;
  ms = rs(500,3000,10);
  mp = (rs(1,9,0.01)*1E+23);
  r = rs(2000,6000,10);
  h1 = rs(8,20,0.5);
  h2 = rs(1,5,0.1);
  r1 = ((r*1000)+(h1*1000));
  r2 = ((r*1000)+(h2*1000));
  dv = ((0.0000000000667*mp)*(((1/r2)-(1/r1))));
  de = (ms*dv);
  sett(s,"QText",cat("A ",n(ms)," kg spacecraft descends from ",f(h1,1)," km to ",f(h2,1)," km above a planet of mass ",sci(mp,3)," kg and radius ",n(r)," km.|","(a) Find the two distances from the planet's centre.   (b) Find the change in gravitational potential.   (c) Find the change in gravitational potential energy."));
  setsteps(s,array(cat("(a) r{sub1} = ",n(r)," + ",f(h1,1)," = ",sci(r1,4)," m;  r{sub2} = ",n(r)," + ",f(h2,1)," = ",sci(r2,4)," m"),"V = {neg}GM/r",cat("(b) {D}V = GM(1/r{sub1} {neg} 1/r{sub2}) = {neg}",sci(dv,3)," J kg{^-1}"),cat("(c) {D}E = m{D}V = ",n(ms)," {x} {neg}",sci(dv,3)," = {neg}",sci(de,2)," J (a decrease)")));
}

function genredsh(s) {
  let l0 = 0, l1 = 0, dl = 0, v = 0, verdict = "";
  l0 = clng(pick(656,486,434,589,393));
  l1 = clng(clng((l0*((1+(pick(1,1,(-1))*rs(0.005,0.15,0.005)))))));
  dl = clng((l1-l0));
  v = ((abs(dl)/l0)*300000000);
  if ((dl>0)) {
    verdict = "Longer wavelength (red shift): moving away";
  } else {
    verdict = "Shorter wavelength (blue shift): moving towards us";
  }
  sett(s,"QText",cat("A hydrogen line has wavelength ",l0," nm in the laboratory. In a star's spectrum it is observed at ",l1," nm.|","(a) Find {D}{lam}.   (b) Find the star's speed relative to Earth.   (c) Is it moving towards or away from us?"));
  setsteps(s,array(cat("(a) {D}{lam} = ",l1," {neg} ",l0," = ",dl," nm"),"{D}{lam}/{lam} = v/c, with the laboratory wavelength on the bottom",cat("(b) v = ",abs(dl)," {div} ",l0," {x} 3.00 {x} 10{^8} = ",sci(v,2)," m s{^-1}"),cat("(c) ",verdict)));
}

function gencan(s) {
  let mg = 0, tr = 0, pc = 0, v = 0, im = 0, days = 0, e1 = 0, e2 = 0, es = 0, p = 0, ep = 0, verdict = "";
  mg = rs(10,20,1);
  tr = rs(288,298,1);
  pc = clng(pick(5,8,10));
  v = rs(3.6,4.2,0.1);
  im = rs(80,250,10);
  days = clng(ri(3,10));
  e1 = (((mg/1000)*902)*((660-tr)));
  e2 = ((mg/1000)*396000);
  es = ((((e1+e2))*((100-pc)))/pc);
  p = ((v*im)/1000);
  ep = ((p*days)*86400);
  if ((es>=ep)) {
    verdict = cat(sci(es,3)," J {ge} ",sci(ep,3)," J: the claim is valid");
  } else {
    verdict = cat(sci(es,3)," J < ",sci(ep,3)," J: the claim is not valid (",f(((es/p)/86400),1)," days)");
  }
  sett(s,"QText",cat("Recycling a ",n(mg)," g aluminium can (heating from ",n(tr)," K to its melting point 660 K, then melting) uses only ",pc,"% of the energy needed to make new aluminium. A claim says this saves enough energy to run a phone (",f(v,1)," V, ",n(im)," mA) for ",days," days.|","c = 902 J kg{^-1} K{^-1}, L = 396 kJ kg{^-1}.   (a) Find the energy to recycle the can.   (b) Find the energy saved.   (c) Assess the claim."));
  setsteps(s,array(cat("Heating: {D}E = mc{D}{th} = ",f((mg/1000),3)," {x} 902 {x} ",n((660-tr))," = ",n(rd(e1,0))," J"),cat("(a) Melting: {D}E = L{D}m = ",f((mg/1000),3)," {x} 396 000 = ",n(rd(e2,0))," J;  total = ",n(rd((e1+e2),0))," J"),cat("(b) Saved = ",((100-pc)),"/",pc," {x} ",n(rd((e1+e2),0))," = ",sci(es,3)," J"),cat("Phone: P = VI = ",f(v,1)," {x} ",f((im/1000),3)," = ",sig(p,3)," W;  ",days," days needs ",sig(p,3)," {x} ",days," {x} 86 400 = ",sci(ep,3)," J"),cat("(c) ",verdict)));
}

function genphoto(s) {
  let hh = 0, phi = 0, f0 = 0, f2 = 0, e2 = 0, gr = 0, h2 = 0, phi2 = 0, metal = "";
  hh = (rs(6.4,6.9,0.1)*1E-34);
  phi = pick(2,2.3,2.9,3.7);
  f0 = (rd((((phi*1.6E-19)/hh)/10000000000000),0)*10000000000000);
  f2 = (f0+(ri(30,60)*10000000000000));
  e2 = rd(((hh*((f2-f0)))/1.6E-19),2);
  gr = (e2/((f2-f0)));
  h2 = (gr*1.6E-19);
  phi2 = ((h2*f0)/1.6E-19);
  if ((abs((phi2-2))<=abs((phi2-2.9)))) {
    metal = "caesium";
  } else if ((abs((phi2-2.9))<=abs((phi2-3.7)))) {
    metal = "calcium";
  } else {
    metal = "magnesium";
  }
  sett(s,"QText",cat("A graph of maximum photoelectron kinetic energy E (in eV) against frequency f is a straight line through (",sci(f0,3)," Hz, 0) and (",sci(f2,3)," Hz, ",f(e2,2)," eV). Work functions: caesium 2.0 eV, calcium 2.9 eV, magnesium 3.7 eV.|","(a) Find the gradient.   (b) Find h in J s.   (c) Find the work function and identify the metal."));
  setsteps(s,array("E = hf {neg} {phi}: compare with y = mx + c, gradient = h",cat("(a) Gradient = ",f(e2,2)," {div} (",sci(f2,3)," {neg} ",sci(f0,3),") = ",sci(gr,3)," eV s"),cat("(b) h = ",sci(gr,3)," {x} 1.6 {x} 10{^-19} = ",sci(h2,3)," J s"),cat("x-intercept is the threshold frequency f{sub0} = ",sci(f0,3)," Hz"),cat("(c) {phi} = hf{sub0} = ",sci((h2*f0),3)," J = ",f(phi2,1)," eV, so ",metal)));
}

function genharp(s) {
  let rho = 0, d = 0, fr = 0, lc = 0, mu = 0, lam = 0, v = 0, tn = 0;
  rho = clng(pick(1070,1140,1150));
  d = rs(0.6,2,0.02);
  fr = clng(pick(196,220,262,330,392,440,523));
  lc = rs(20,80,0.5);
  mu = ((rho*3.14159265358979)*Math.pow(((d/2000)),2));
  lam = ((2*lc)/100);
  v = (fr*lam);
  tn = ((v*v)*mu);
  sett(s,"QText",cat("A nylon harp string (density ",rho," kg m{^-3}, diameter ",f(d,2)," mm) is ",f(lc,1)," cm long and vibrates at ",fr," Hz in its fundamental mode.|","(a) Find the mass per unit length {mu}.   (b) Find the wave speed.   (c) Find the tension."));
  setsteps(s,array(cat("(a) {mu} = {rho}A = ",rho," {x} {pi} {x} (",f((d/2000),5),"){^2} = ",sci(mu,3)," kg m{^-1}"),cat("Fundamental: {lam} = 2L = 2 {x} ",f((lc/100),3)," = ",f(lam,3)," m"),cat("(b) v = f{lam} = ",fr," {x} ",f(lam,3)," = ",sig(v,3)," m s{^-1}"),cat("(c) v = {sqrt}(T/{mu}):  T = v{^2}{mu} = ",sq(sig(v,3)),"{^2} {x} ",sci(mu,3)," = ",sig(tn,3)," N")));
}

function genneon(s) {
  let pr = 0, tc = 0, dcm = 0, vb = 0, tk = 0, nn = 0;
  pr = rs(0.5,5,0.05);
  tc = rs(15,30,1);
  dcm = rs(10,20,0.5);
  vb = (((4/3)*3.14159265358979)*Math.pow(((dcm/200)),3));
  tk = (tc+273);
  nn = ((pr*vb)/((1.38E-23*tk)));
  sett(s,"QText",cat("A spherical bulb of diameter ",f(dcm,1)," cm contains neon at ",f(pr,2)," Pa and ",n(tc)," {deg}C.|","(a) Find the volume.   (b) Find the number of neon atoms."));
  setsteps(s,array(cat("(a) V = (4/3){pi}r{^3} = (4/3){pi} {x} (",f((dcm/200),4),"){^3} = ",sci(vb,3)," m{^3}"),cat("T = ",n(tc)," + 273 = ",n(tk)," K"),"pV = NkT, so N = pV/kT",cat("(b) N = ",f(pr,2)," {x} ",sci(vb,3)," {div} (1.38 {x} 10{^-23} {x} ",n(tk),") = ",sci(nn,2))));
}

function genflam(s) {
  let mg = 0, xc = 0, fc = 0, l = 0, a = 0, k = 0, ts = 0, fr = 0, tp = 0, vm = 0, verdict = "";
  mg = rs(30,200,5);
  xc = rs(3,15,0.5);
  fc = pick(1.5,2,2.5,3);
  l = rs(0.5,2,0.05);
  a = rs(3,15,0.5);
  k = (((mg/1000)*g)/((xc/100)));
  ts = ((2*3.14159265358979)*sqr(((mg/1000)/k)));
  fr = (1/ts);
  tp = ((2*3.14159265358979)*sqr((l/g)));
  vm = ((((a/100)*2)*3.14159265358979)/tp);
  if ((abs((fr-fc))<0.15)) {
    verdict = "the statement is correct";
  } else {
    verdict = "the statement is incorrect";
  }
  sett(s,"QText",cat("A ",n(mg)," g garden ornament stretches its spring by ",f(xc,1)," cm. The instructions say it bounces at ",f(fc,1)," Hz. In a breeze it also swings as a pendulum of length ",f(l,2)," m with amplitude ",f(a,1)," cm.|","(a) Find the spring constant.   (b) Is the stated frequency correct?   (c) Find the pendulum's period and maximum speed."));
  setsteps(s,array(cat("(a) k = F/{D}x = ",f((mg/1000),3)," {x} 9.81 {div} ",f((xc/100),3)," = ",sig(k,3)," N m{^-1}"),cat("T = 2{pi}{sqrt}(m/k) = 2{pi}{sqrt}(",f((mg/1000),3)," {div} ",sig(k,3),") = ",f(ts,3)," s"),cat("(b) f = 1/T = ",f(fr,2)," Hz: ",verdict),cat("Pendulum: T = 2{pi}{sqrt}(l/g) = 2{pi}{sqrt}(",f(l,2)," {div} 9.81) = ",f(tp,2)," s"),cat("(c) v(max) = A{w} = ",f((a/100),3)," {x} 2{pi}/",f(tp,2)," = ",sig(vm,2)," m s{^-1}")));
}

function genrub(s) {
  let ratio = 0, th = 0, age = 0, lam = 0, ty = 0, cmp = "";
  ratio = rs(0.01,0.12,0.0001);
  th = pick(48800000000,1250000000,704000000);
  age = 4500000000;
  lam = (log(2)/th);
  ty = (log((1+ratio))/lam);
  if ((ty<age)) {
    cmp = "less than";
  } else {
    cmp = "more than";
  }
  sett(s,"QText",cat("A rock sample has N(Sr)/N(Rb) = ",f(ratio,4),". All the strontium came from rubidium decay (half-life ",sci(th,3)," years). The Earth is ",sci(age,2)," years old.|","(a) Find the decay constant.   (b) Find N{sub0}/N.   (c) Find the age of the rock and compare."));
  setsteps(s,array(cat("(a) {lam} = ln 2/t{half} = 0.693 {div} ",sci(th,3)," = ",sci(lam,3)," year{^-1}"),cat("(b) N{sub0}/N = (N(Rb) + N(Sr))/N(Rb) = 1 + ",f(ratio,4)," = ",f((1+ratio),4)),cat("N = N{sub0}e^({neg}{lam}t), so t = ln(N{sub0}/N)/{lam} = ln ",f((1+ratio),4)," {div} ",sci(lam,3)),cat("(c) t = ",sci(ty,3)," years: ",cmp," ",sci(age,2)," years")));
}

function genmix(s) {
  let ng = 0, nw = 0, du = 0, fr = 0, nc = 0, lam = 0, t1 = 0, t2 = 0, l = 0, e0 = 0;
  ng = rs(1.45,1.9,0.01);
  nw = rs(1,1.4,0.01);
  sett(s,"Q1",cat("Find the critical angle for light going from glass (n = ",f(ng,2),") into a medium of n = ",f(nw,2),"."));
  sett(s,"Ans1",cat("sin C = n{sub2}/n{sub1} = ",f(nw,2),"/",f(ng,2)," = ",f((nw/ng),3),";  C = ",f(((asin((nw/ng))*180)/3.14159265358979),1),"{deg}"));
  du = rs(0.005,0.2,0.005);
  sett(s,"Q2",cat("A mass decrease of ",f(du,3)," u occurs in a decay. Find the energy released in MeV."));
  sett(s,"Ans2",cat("E = ",f(du,3)," {x} 1.66 {x} 10{^-27} {x} (3.00 {x} 10{^8}){^2} {div} 1.6 {x} 10{^-13} = ",sig((((du*1.66E-27)*9E+16)/0.00000000000016),3)," MeV"));
  fr = (rs(4.3,7.5,0.05)*100000000000000);
  nc = rs(1.2,1.6,0.01);
  lam = ((300000000/nc)/fr);
  sett(s,"Q3",cat("Find the minimum thickness of an anti-reflective coating (n = ",f(nc,2),") for light of frequency ",sci(fr,3)," Hz."));
  sett(s,"Ans3",cat("{lam}(coating) = c/(nf) = ",sci(lam,3)," m;  d = {lam}/4 = ",sci((lam/4),2)," m"));
  t1 = clng(pick(4,6,8,10,12));
  t2 = clng(idiv(t1,2));
  sett(s,"Q4",cat("Two samples start with the same N. Half-lives are ",t1," and ",t2," days. Compare their activities after ",t1," days."));
  sett(s,"Ans4","A = {lam}N: first {lam}N/2 (1 half-life);  second 2{lam} {x} N/4 = {lam}N/2 (2 half-lives): equal");
  l = rs(0.3,3,0.05);
  sett(s,"Q5",cat("Find the period of a simple pendulum of length ",f(l,2)," m."));
  sett(s,"Ans5",cat("T = 2{pi}{sqrt}(l/g) = 2{pi}{sqrt}(",f(l,2)," {div} 9.81) = ",f(((2*3.14159265358979)*sqr((l/g))),2)," s"));
  e0 = pick(2,2.3,2.9,3.7,4.3);
  sett(s,"Q6",cat("A metal has work function ",f(e0,1)," eV. Find its threshold frequency."));
  sett(s,"Ans6",cat("f{sub0} = {phi}/h = ",f(e0,1)," {x} 1.6 {x} 10{^-19} {div} 6.63 {x} 10{^-34} = ",sci(((e0*1.6E-19)/6.63E-34),3)," Hz"));
}

function genexit(s) {
  let mg = 0, xc = 0, k = 0, pr = 0, tc = 0, vg = 0, l0 = 0, l1 = 0;
  mg = rs(30,200,5);
  xc = rs(3,15,0.5);
  k = (((mg/1000)*g)/((xc/100)));
  sett(s,"Q1",cat("A ",n(mg)," g mass stretches a spring by ",f(xc,1)," cm. Find the frequency of vertical oscillations."));
  sett(s,"Ans1",cat("k = ",sig(k,3)," N m{^-1};  f = 1/(2{pi}{sqrt}(m/k)) = ",f((1/(((2*3.14159265358979)*sqr(((mg/1000)/k))))),2)," Hz"));
  pr = rs(0.5,5,0.05);
  tc = rs(0,40,1);
  vg = (rs(1,9,0.1)*0.001);
  sett(s,"Q2",cat("Find the number of atoms in ",sci(vg,3)," m{^3} of gas at ",f(pr,2)," Pa and ",n(tc)," {deg}C."));
  sett(s,"Ans2",cat("N = pV/kT = ",f(pr,2)," {x} ",sci(vg,3)," {div} (1.38 {x} 10{^-23} {x} ",n((tc+273)),") = ",sci(((pr*vg)/((1.38E-23*((tc+273))))),2)));
  l0 = clng(pick(656,486,434));
  l1 = clng(clng((l0*((1+rs(0.01,0.15,0.005))))));
  sett(s,"Q3",cat("A ",l0," nm line is observed at ",l1," nm. Find the speed of the source."));
  sett(s,"Ans3",cat("v = ({D}{lam}/{lam})c = ",((l1-l0)),"/",l0," {x} 3.00 {x} 10{^8} = ",sci(((((l1-l0))/l0)*300000000),2)," m s{^-1}, moving away"));
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  const fl = RSj(2, 50, 0.25);
  const q2 = pick(["Write the formula for gravitational potential. What is its sign?", "V = {neg}GM/r: always negative, zero at infinity"], ["Write the formula for the electric potential near a point charge Q.", "V = Q/4{pi}{eps}{sub0}r: positive for +Q, negative for {neg}Q, zero at infinity"]);
  const m = RIj(20, 200), x = RSj(2, 15, 0.5), L = RSj(20, 90, 0.5), th = RSj(1, 9.9, 0.01) * Math.pow(10, RIj(3, 10));
  return DN([["A lens has f = " + sig(fl, 3) + " mm. Where is the image of a very distant object?", "At the focal point: v = f = " + sig(fl, 3) + " mm"], q2,
    ["A mass of " + m + " g stretches a spring by " + f(x, 1) + " cm. Find k.", "k = F/{D}x = " + sig(m / 1000 * 9.81, 3) + " {div} " + f(x / 100, 3) + " = " + sig(m / 1000 * 9.81 / (x / 100), 3) + " N m{^-1}"],
    ["A string " + f(L, 1) + " cm long vibrates in its fundamental mode. Find {lam}.", "{lam} = 2L = " + sig(2 * L / 100, 3) + " m"],
    ["Find {lam} for a half-life of " + sci(th, 3) + " years.", "{lam} = 0.693 {div} " + sci(th, 3) + " = " + sci(Math.LN2 / th, 3) + " year{^-1}"]]);
}

const M={CAM:gencam,MARS:genmars,REDSH:genredsh,CAN:gencan,PHOTO:genphoto,HARP:genharp,NEON:genneon,FLAM:genflam,RUB:genrub,MIX:genmix,EXIT:genexit,DONOW:gendonow};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['22p3']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  p = clng(instr(1,t,"{"));
  D1: while ((p>0)) {
    q = clng(instr(p,t,"}"));
    if ((q==0)) {
      break D1;
    }
    tok = mid(t,(p+1),((q-p)-1));
    rep = tok2(tok);
    t = cat(left(t,(p-1)),rep,mid(t,(q+1)));
    p = clng(instr((p+len(rep)),t,"{"));
  }
  __r = replace(t,"|",vbcr);
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  _sc0 = tok;
  if (false) {
  } else if ((_sc0=="x")) {
    __r = chrw(215);
  } else if ((_sc0=="div")) {
    __r = chrw(247);
  } else if ((_sc0=="deg")) {
    __r = chrw(176);
  } else if ((_sc0=="th")) {
    __r = chrw(952);
  } else if ((_sc0=="w")) {
    __r = chrw(969);
  } else if ((_sc0=="rho")) {
    __r = chrw(961);
  } else if ((_sc0=="mu")) {
    __r = chrw(956);
  } else if ((_sc0=="Ohm")) {
    __r = chrw(937);
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="D")) {
    __r = chrw(916);
  } else if ((_sc0=="sub0")) {
    __r = chrw(8320);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="23")) {
    __r = chrw(8532);
  } else if ((_sc0=="13")) {
    __r = chrw(8531);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="mdash")) {
    __r = chrw(8212);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="lam")) {
    __r = chrw(955);
  } else if ((_sc0=="eps")) {
    __r = chrw(949);
  } else if ((_sc0=="eta")) {
    __r = chrw(951);
  } else if ((_sc0=="phi")) {
    __r = chrw(966);
  } else if ((_sc0=="nu")) {
    __r = chrw(957);
  } else if ((_sc0=="alpha")) {
    __r = chrw(945);
  } else if ((_sc0=="beta")) {
    __r = chrw(946);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="frac14")) {
    __r = chrw(188);
  } else if ((_sc0=="sig")) {
    __r = chrw(963);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="lang")) {
    __r = chrw(10216);
  } else if ((_sc0=="rang")) {
    __r = chrw(10217);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else {
    __r = cat("{",tok,"}");
  }
  return __r;
}

function sup(e) {
  let i = 0, c = "", r = "", _ef1 = undefined, _sc0 = undefined, __r = "";
  F1: for (i = 1, _eF1 = len(e); i<=_eF1; i += 1) {
    c = mid(e,i,1);
    _sc0 = c;
    if (false) {
    } else if ((_sc0=="-")) {
      r = cat(r,chrw(8315));
    } else if ((_sc0=="+")) {
      r = cat(r,chrw(8314));
    } else if ((_sc0=="0")) {
      r = cat(r,chrw(8304));
    } else if ((_sc0=="1")) {
      r = cat(r,chrw(185));
    } else if ((_sc0=="2")) {
      r = cat(r,chrw(178));
    } else if ((_sc0=="3")) {
      r = cat(r,chrw(179));
    } else {
      r = cat(r,({'4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','t':'ᵗ','x':'ˣ','i':'ⁱ','k':'ᵏ','r':'ʳ','m':'ᵐ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','p':'ᵖ','s':'ˢ','y':'ʸ','(':'⁽',')':'⁾','=':'⁼'})[c]??c);
    }
  }
  __r = r;
  return __r;
}

function rd(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function f(x, dp) {
  dp = clng(dp);
  let v = 0, s = "", __r = "";
  v = rd(x,dp);
  if ((dp>0)) {
    s = format(abs(v),cat("0.",string(dp,"0")));
  } else {
    s = format(abs(v),"0");
  }
  if ((v<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function n(x) {
  let s = "", __r = "";
  s = format(abs(x),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function expo(x) {
  let __r = 0;
  __r = clng(int(((log(abs(x))/log(10))+0.000000001)));
  return __r;
}

function sci(x, sf) {
  sf = clng(sf);
  let e = 0, m = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  e = clng(expo(x));
  m = (x/Math.pow(10,e));
  if ((abs(rd(m,(sf-1)))>=10)) {
    m = (m/10);
    e = clng((e+1));
  }
  __r = cat(f(m,(sf-1))," ",chrw(215)," 10",sup(cstr(e)));
  return __r;
}

function sig(x, sf) {
  sf = clng(sf);
  let e = 0, dp = 0, k = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  if (((abs(x)<0.01)||(abs(x)>=10000))) {
    __r = sci(x,sf);
    return __r;
  }
  e = clng(expo(x));
  dp = clng(((sf-1)-e));
  if ((dp<=0)) {
    k = Math.pow(10,(((e-sf)+1)));
    __r = f(((sgn(x)*int(((abs(x)/k)+0.5)))*k),0);
  } else {
    __r = f(x,dp);
  }
  return __r;
}

function ri(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng((int(((((b-a)+1))*rnd()))+a));
  return __r;
}

function rs(a, b, st) {
  let __r = 0;
  __r = rd((a+(st*int((((int(((((b-a))/st)+0.5))+1))*rnd())))),6);
  return __r;
}

function deg2rad(d) {
  let __r = 0;
  __r = ((d*3.14159265358979)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

function genslap(s) {
  let mh = 0, v = 0, nsl = 0, ef = 0, mc = 0, c = 0, t1 = 0, t2 = 0, ek = 0, ein = 0, eneed = 0, nsn = 0, verdict = "";
  mh = rs(1,2.5,0.05);
  v = rs(4,9,0.05);
  nsl = clng((ri(40,120)*100));
  ef = clng(pick(50,60,65,70,80));
  mc = rs(0.5,2,0.025);
  c = clng(pick(1770,2000,3500));
  t1 = rs(15,25,1);
  t2 = clng(pick(75,100,165));
  ek = (((0.5*mh)*v)*v);
  ein = (((ef/100)*nsl)*ek);
  eneed = ((mc*c)*((t2-t1)));
  nsn = (eneed/(((ef/100)*ek)));
  if ((ein>=eneed)) {
    verdict = cat(sci(ein,3)," {ge} ",sci(eneed,3),": enough");
  } else {
    verdict = cat(sci(ein,3)," < ",sci(eneed,3),": not enough");
  }
  sett(s,"QText",cat("A claim says ",nsl," slaps of a hand (effective mass ",f(mh,2)," kg, speed ",f(v,2)," m s{^-1}) can heat a ",f(mc,3)," kg chicken (c = ",c," J kg{^-1} K{^-1}) from ",n(t1)," {deg}C to ",t2," {deg}C. ",ef,"% of the hand's KE heats the chicken.|","(a) Find the KE per slap.   (b) Find the energy delivered and the energy needed.   (c) Is the claim correct?"));
  setsteps(s,array(cat("(a) E(k) = {half}mv{^2} = {half} {x} ",f(mh,2)," {x} ",f(v,2),"{^2} = ",sig(ek,3)," J"),cat("(b) Delivered = ",f((ef/100),2)," {x} ",nsl," {x} ",sig(ek,3)," = ",sci(ein,3)," J"),cat("Needed = mc{D}{th} = ",f(mc,3)," {x} ",c," {x} ",n((t2-t1))," = ",sci(eneed,3)," J"),cat("(c) ",verdict," (about ",sig(nsn,2)," slaps needed)")));
}

function genblock(s) {
  let mp = 0, mb = 0, hc = 0, mt = 0, ep = 0, v = 0, u0 = 0, ek = 0;
  mp = rs(20,100,5);
  mb = rs(1,4,0.1);
  hc = rs(20,120,5);
  mt = ((mp/1000)+mb);
  ep = (((mt*g)*hc)/100);
  v = sqr(((2*ep)/mt));
  u0 = ((mt*v)/((mp/1000)));
  ek = ((((0.5*mp)/1000)*u0)*u0);
  sett(s,"QText",cat("A ",n(mp)," g projectile is fired vertically up into a stationary ",f(mb,3)," kg wooden block and sticks in it. Together they rise ",n(hc)," cm before stopping.|","(a) Find their speed just after impact.   (b) Find the projectile's initial speed.   (c) Find the energy dissipated in the collision."));
  setsteps(s,array(cat("GPE gained = mg{D}h = ",f(mt,3)," {x} 9.81 {x} ",f((hc/100),2)," = ",sig(ep,3)," J"),cat("(a) {half}Mv{^2} = ",sig(ep,3),": v = {sqrt}(2 {x} ",sig(ep,3)," {div} ",f(mt,3),") = ",sig(v,3)," m s{^-1}"),cat("(b) Momentum conserved: ",f((mp/1000),3),"u = ",f(mt,3)," {x} ",sig(v,3),", so u = ",sig(u0,3)," m s{^-1}"),cat("Projectile's KE = {half} {x} ",f((mp/1000),3)," {x} ",sq(sig(u0,3)),"{^2} = ",sig(ek,3)," J"),cat("(c) Dissipated = ",sig(ek,3)," {neg} ",sig(ep,3)," = ",sig((ek-ep),3)," J")));
}

function genlamp(s) {
  let eb = 0, r = 0, im = 0, rv = 0, vr = 0, vl = 0, rl = 0, rp = 0, v2 = 0;
  eb = clng(pick(6,9,12));
  r = clng(pick(100,220,330,470,560,680));
  rv = clng(pick(1000,1500,2200));
  im = rd(((eb/((r*rs(1.1,1.6,0.01))))*1000),1);
  vr = ((im/1000)*r);
  vl = (eb-vr);
  rl = (vl/((im/1000)));
  rp = (1/(((1/rl)+(1/rv))));
  v2 = ((eb*rp)/((rp+r)));
  sett(s,"QText",cat("A filament lamp is in series with a ",r," {Ohm} resistor across a ",eb," V battery (no internal resistance). The current is ",f(im,1)," mA. A ",rv," {Ohm} voltmeter is then connected across the lamp.|","(a) Find the p.d. across the lamp.   (b) Find the lamp's resistance.   (c) Estimate the voltmeter reading (assume the lamp's resistance stays the same)."));
  setsteps(s,array(cat("p.d. across resistor = IR = ",f((im/1000),4)," {x} ",r," = ",sig(vr,3)," V"),cat("(a) Lamp p.d. = ",eb," {neg} ",sig(vr,3)," = ",sig(vl,2)," V"),cat("(b) R(lamp) = ",sig(vl,2)," {div} ",f((im/1000),4)," = ",sig(rl,3)," {Ohm}"),cat("With the voltmeter: 1/R = 1/",sig(rl,3)," + 1/",rv,", so R = ",sig(rp,3)," {Ohm}"),cat("(c) Potential divider: V = ",eb," {x} ",sig(rp,3)," {div} (",sig(rp,3)," + ",r,") = ",sig(v2,2)," V (less than before)")));
}

function genhoney(s) {
  let rb = 0, rh = 0, r = 0, eta = 0, sd = 0, v = 0, tm = 0, t1 = 0, t2 = 0, t3 = 0, t4 = 0, hon = "";
  rb = clng(pick(7750,7800,7850));
  rh = clng(pick(1360,1400,1420));
  r = (rs(2,6,0.1)*0.001);
  eta = pick(10.6,12.5,13.6);
  sd = rs(0.15,0.4,0.05);
  v = (((((2*r)*r)*g)*((rb-rh)))/((9*eta)));
  tm = (sd/v);
  t1 = rd((tm+rs((-0.05),0.05,0.01)),2);
  t2 = rd((tm+rs((-0.05),0.05,0.01)),2);
  t3 = rd((tm+rs((-0.05),0.05,0.01)),2);
  t4 = rd((tm+rs((-0.05),0.05,0.01)),2);
  tm = (((((t1+t2)+t3)+t4))/4);
  v = (sd/tm);
  eta = (((((2*r)*r)*g)*((rb-rh)))/((9*v)));
  if ((abs((eta-10.6))<=abs((eta-12.5)))) {
    hon = "A";
  } else if ((abs((eta-12.5))<=abs((eta-13.6)))) {
    hon = "B";
  } else {
    hon = "C";
  }
  sett(s,"QText",cat("A ball bearing (radius ",sci(r,3)," m, density ",rb," kg m{^-3}) falls ",f((sd*100),1)," cm through honey (density ",rh," kg m{^-3}) in times ",f(t1,2),", ",f(t2,2),", ",f(t3,2),", ",f(t4,2)," s. {eta} = 2r{^2}g({rho}B {neg} {rho}H)/9v. Honeys: A 10.6, B 12.5, C 13.6 Pa s.|","(a) Find the mean time and terminal velocity.   (b) Find the viscosity.   (c) Which honey is it?"));
  setsteps(s,array(cat("Mean t = (",f(t1,2)," + ",f(t2,2)," + ",f(t3,2)," + ",f(t4,2),") {div} 4 = ",f(tm,3)," s"),cat("(a) v = s/t = ",f(sd,3)," {div} ",f(tm,3)," = ",sci(v,3)," m s{^-1}"),cat("(b) {eta} = 2 {x} (",sci(r,3),"){^2} {x} 9.81 {x} ",((rb-rh))," {div} (9 {x} ",sci(v,3),") = ",sig(eta,3)," Pa s"),cat("(c) Closest to honey ",hon)));
}

function gentherm(s) {
  let b = 0, v0 = 0, th1 = 0, th2 = 0, v1 = 0, v2 = 0, l1 = 0, l2 = 0, bb = 0, lv0 = 0, v0c = 0;
  b = rs(0.015,0.04,0.001);
  v0 = rs(10,25,0.5);
  th1 = rs(0,15,0.5);
  th2 = rs(60,95,0.5);
  v1 = rd((v0*exp(((-b)*th1))),1);
  v2 = rd((v0*exp(((-b)*th2))),1);
  l1 = log(v1);
  l2 = log(v2);
  bb = (((l1-l2))/((th2-th1)));
  lv0 = (l1+(bb*th1));
  v0c = exp(lv0);
  sett(s,"QText",cat("A thermistor circuit gives V = V{sub0}e^({neg}b{th}). Two points on the best-fit line: {th} = ",f(th1,1)," {deg}C, V = ",f(v1,1)," V and {th} = ",f(th2,1)," {deg}C, V = ",f(v2,1)," V.|","(a) Show why ln V against {th} is a straight line.   (b) Find b.   (c) Find V{sub0}."));
  setsteps(s,array("(a) ln V = ln V{sub0} {neg} b{th}: compare with y = mx + c, gradient {neg}b, intercept ln V{sub0}",cat("ln ",f(v1,1)," = ",f(l1,3),";  ln ",f(v2,1)," = ",f(l2,3)),cat("(b) Gradient = (",f(l2,3)," {neg} ",f(l1,3),") {div} (",f(th2,1)," {neg} ",f(th1,1),") = {neg}",sig(bb,3),", so b = ",sig(bb,3)," {deg}C{^-1}"),cat("Intercept: ln V{sub0} = ",f(l1,3)," + ",sig(bb,3)," {x} ",f(th1,1)," = ",f(lv0,3)),cat("(c) V{sub0} = e^",f(lv0,3)," = ",sig(v0c,3)," V")));
}

function gencs(s) {
  let am = 0, vw = 0, safe = 0, th = 0, lam = 0, a0 = 0, ty = 0;
  am = (rs(1,9.9,0.01)*Math.pow(10,ri(9,13)));
  vw = clng((ri(10,100)*100));
  safe = clng(pick(10,100,1000));
  th = pick(30,28.8,2.06);
  lam = (log(2)/th);
  a0 = (am*vw);
  ty = (log((a0/safe))/lam);
  sett(s,"QText",cat("Water in a reservoir (",vw," m{^3}) has an activity of ",sci(am,3)," Bq per m{^3} from an isotope of half-life ",n(th)," years. A safe total activity is ",safe," Bq.|","(a) Find the decay constant.   (b) Find the total activity.   (c) Find how long it takes to reach the safe level."));
  setsteps(s,array(cat("(a) {lam} = ln 2/t{half} = 0.693 {div} ",n(th)," = ",sig(lam,3)," year{^-1}"),cat("(b) A{sub0} = ",sci(am,3)," {x} ",vw," = ",sci(a0,3)," Bq"),"A = A{sub0}e^({neg}{lam}t), so t = ln(A{sub0}/A)/{lam}",cat("(c) t = ln(",sci(a0,3)," {div} ",safe,") {div} ",sig(lam,3)," = ",sig(ty,3)," years")));
}

function genxenon(s) {
  let n0 = 0, th = 0, td = 0, tc = 0, v = 0, pt = 0, nh = 0, nl = 0, nd = 0, tk = 0, pr = 0, verdict = "";
  n0 = (rs(1,9.9,0.01)*1E+27);
  th = 8;
  td = clng(pick(16,24,32,40));
  tc = rs(10,30,1);
  v = clng((ri(10,100)*10));
  pt = 100000;
  nh = (td/th);
  nl = (n0/Math.pow(2,nh));
  nd = (n0-nl);
  tk = (tc+273);
  pr = (((nd*1.38E-23)*tk)/v);
  if ((pr>=pt)) {
    verdict = "Yes: enough gas";
  } else {
    verdict = "No: not enough gas";
  }
  sett(s,"QText",cat(sci(n0,3)," iodine-131 nuclei (half-life ",f(th,1)," days) decay to xenon gas, which collects in ",v," m{^3} at ",n(tc)," {deg}C.|","(a) Find the number of half-lives in ",td," days.   (b) Find the number of xenon atoms.   (c) Is the pressure at least ",sci(pt,2)," Pa?"));
  setsteps(s,array(cat("(a) ",td," {div} ",f(th,1)," = ",n(nh)," half-lives"),cat("Iodine left = N{sub0}/2^",n(nh)," = ",sci(nl,3)),cat("(b) Xenon atoms = ",sci(n0,3)," {neg} ",sci(nl,3)," = ",sci(nd,3)),cat("pV = NkT: p = ",sci(nd,3)," {x} 1.38 {x} 10{^-23} {x} ",n(tk)," {div} ",v," = ",sci(pr,3)," Pa"),cat("(c) ",verdict)));
}

function genquake(s) {
  let am = 0, dt = 0, nc = 0, lim = 0, tp = 0, w = 0, a = 0, verdict = "";
  am = rs(2,12,0.5);
  nc = clng(ri(3,8));
  lim = clng(pick(10,20,30));
  dt = rd((nc*rs(0.6,2,0.05)),1);
  tp = (dt/nc);
  w = ((2*3.14159265358979)/tp);
  a = (am/Math.pow(w,2));
  if (((a*100)>lim)) {
    verdict = cat("more than ",lim," cm, so the report is correct");
  } else {
    verdict = cat("less than ",lim," cm, so the report is wrong");
  }
  sett(s,"QText",cat("During an earthquake a building floor moves with SHM. Its maximum acceleration is ",f(am,1)," m s{^-2}, and ",nc," cycles take ",f(dt,1)," s. A report says it moved more than ",lim," cm.|","(a) Find the period.   (b) Find {w}.   (c) Find the amplitude and assess the report."));
  setsteps(s,array(cat("(a) T = ",f(dt,1)," {div} ",nc," = ",sig(tp,3)," s"),cat("(b) {w} = 2{pi}/T = ",sig(w,3)," rad s{^-1}"),"a(max) = A{w}{^2}, so A = a(max)/{w}{^2}",cat("(c) A = ",f(am,1)," {div} ",sq(sig(w,3)),"{^2} = ",sig(a,2)," m: ",verdict)));
}

function gensono(s) {
  let x2 = 0, y2 = 0, mk = 0, mut = 0, gr = 0, tn = 0, mu = 0, wire = "";
  x2 = (rs(10,15,0.5)*0.000001);
  mk = rs(1,5,0.05);
  mut = ((pick(3.15,1.95,1.31)*0.001)*rs(0.92,1,0.01));
  y2 = rd((((mk*g)/((4*mut)))*x2),3);
  gr = (y2/x2);
  tn = (mk*g);
  mu = (tn/((4*gr)));
  if ((abs(((mu*1000)-3.15))<=abs(((mu*1000)-1.95)))) {
    wire = "22";
  } else if ((abs(((mu*1000)-1.95))<=abs(((mu*1000)-1.31)))) {
    wire = "24";
  } else {
    wire = "26";
  }
  sett(s,"QText",cat("A sonometer wire is under tension from a ",f(mk,2)," kg mass. The graph of L{^2} against 1/f{^2} is a straight line through the origin and (",sci(x2,3)," s{^2}, ",f(y2,3)," m{^2}). {mu} for SWG 22, 24, 26: 3.15, 1.95, 1.31 g m{^-1}.|","(a) Show the gradient is T/4{mu}.   (b) Find the gradient.   (c) Find {mu} and identify the wire."));
  setsteps(s,array("v = f{lam} with {lam} = 2L, and v = {sqrt}(T/{mu}): 4f{^2}L{^2} = T/{mu}","(a) L{^2} = (T/4{mu})(1/f{^2}): gradient = T/4{mu}",cat("(b) Gradient = ",f(y2,3)," {div} ",sci(x2,3)," = ",sci(gr,3)," m{^2} s{^-2}"),cat("(c) {mu} = T/(4 {x} gradient) = ",f(mk,2)," {x} 9.81 {div} (4 {x} ",sci(gr,3),") = ",sig((mu*1000),3)," g m{^-1}: SWG ",wire)));
}

function genmix(s) {
  let dv = 0, tb = 0, d = 0, tp = 0, nn = 0, tt = 0, ns = 0, th = 0, d1 = 0, d2 = 0, d3 = 0, d4 = 0, dbase = 0, mn = 0, hr = 0, pd = 0, pm = 0, v0 = 0, b = 0, tc = 0;
  dv = pick(2,2.5,3,4,5);
  tb = pick(0.1,0.2,0.5);
  d = rs(10,60,0.5);
  tp = ((dv*tb)/1000);
  sett(s,"Q1",cat("One cycle covers ",n(dv)," divisions at ",f(tb,2)," ms div{^-1}. The wavelength is ",f(d,1)," cm. Find the speed of sound."));
  sett(s,"Ans1",cat("T = ",sci(tp,2)," s;  f = 1/T = ",sig((1/tp),3)," Hz;  v = f{lam} = ",sig(((d/100)/tp),3)," m s{^-1}"));
  nn = clng(pick(10,20,50));
  tt = rs(5,40,0.1);
  sett(s,"Q2",cat(nn," oscillations take ",f(tt,1)," s (reaction time {pm} 0.2 s). Find T and its % uncertainty."));
  sett(s,"Ans2",cat("T = ",f(tt,1)," {div} ",nn," = ",sig((tt/nn),3)," s;  % = 0.2 {div} ",f(tt,1)," {x} 100 = ",sig((20/tt),2),"%"));
  ns = clng(ri(2,6));
  th = clng(pick(5,8,15,30));
  sett(s,"Q3",cat("How much of a radioactive sample is left after ",((ns*th))," days if its half-life is ",th," days?"));
  sett(s,"Ans3",cat(((ns*th))," {div} ",th," = ",ns," half-lives;  ({half})^",ns," = 1/",(Math.pow(2,ns))," remains"));
  dbase = rs(0.3,1.2,0.01);
  d1 = rd((dbase+rs((-0.03),0.03,0.01)),2);
  d2 = rd((dbase+rs((-0.03),0.03,0.01)),2);
  d3 = rd((dbase+rs((-0.03),0.03,0.01)),2);
  d4 = rd((dbase+rs((-0.03),0.03,0.01)),2);
  mn = (((((d1+d2)+d3)+d4))/4);
  hr = (((application_max(d1,d2,d3,d4)-application_min(d1,d2,d3,d4)))/2);
  sett(s,"Q4",cat("Diameter readings: ",f(d1,2),", ",f(d2,2),", ",f(d3,2),", ",f(d4,2)," mm. Find the mean and the % uncertainty in the cross-sectional area."));
  sett(s,"Ans4",cat("Mean = ",f(mn,2)," mm;  half range = ",f(hr,3)," mm = ",sig(((hr/mn)*100),2),"%;  area: 2 {x} ",sig(((hr/mn)*100),2)," = ",sig((((2*hr)/mn)*100),2),"%"));
  pd = rs(0.5,5,0.1);
  pm = rs(0.5,5,0.1);
  sett(s,"Q5",cat("{mu} = {rho}{pi}r{^2}. The % uncertainty in d is ",f(pd,1),"% and in {rho} is ",f(pm,1),"%. Find the % uncertainty in {mu}."));
  sett(s,"Ans5",cat("2 {x} ",f(pd,1)," + ",f(pm,1)," = ",f(((2*pd)+pm),1),"%"));
  v0 = rs(5,25,0.5);
  b = rs(0.01,0.05,0.001);
  tc = rs(5,90,5);
  sett(s,"Q6",cat("V = V{sub0}e^({neg}b{th}) with V{sub0} = ",f(v0,1)," V and b = ",f(b,3)," {deg}C{^-1}. Find V at ",n(tc)," {deg}C."));
  sett(s,"Ans6",cat("V = ",f(v0,1)," {x} e^({neg}",f(b,3)," {x} ",n(tc),") = ",sig((v0*exp(((-b)*tc))),3)," V"));
}

function application_max(...v) {
  let i = 0, mx = 0, _ef1 = undefined, __r = 0;
  mx = v[0];
  F1: for (i = 1, _eF1 = ubound(v); i<=_eF1; i += 1) {
    if ((v[i]>mx)) {
      mx = v[i];
    }
  }
  __r = mx;
  return __r;
}

function application_min(...v) {
  let i = 0, mn = 0, _ef1 = undefined, __r = 0;
  mn = v[0];
  F1: for (i = 1, _eF1 = ubound(v); i<=_eF1; i += 1) {
    if ((v[i]<mn)) {
      mn = v[i];
    }
  }
  __r = mn;
  return __r;
}

function genexit(s) {
  let mh = 0, v = 0, am = 0, tp = 0, w = 0, vw = 0, am2 = 0, th = 0, lam = 0;
  mh = rs(1,2.5,0.05);
  v = rs(4,9,0.05);
  sett(s,"Q1",cat("A ",f(mh,2)," kg hand moves at ",f(v,2)," m s{^-1}. Find its kinetic energy."));
  sett(s,"Ans1",cat("E(k) = {half} {x} ",f(mh,2)," {x} ",f(v,2),"{^2} = ",sig((((0.5*mh)*v)*v),3)," J"));
  am = rs(2,12,0.5);
  tp = rs(0.5,2.5,0.1);
  w = ((2*3.14159265358979)/tp);
  sett(s,"Q2",cat("An oscillation has period ",f(tp,1)," s and maximum acceleration ",f(am,1)," m s{^-2}. Find the amplitude."));
  sett(s,"Ans2",cat("{w} = 2{pi}/T = ",sig(w,3)," rad s{^-1};  A = a/{w}{^2} = ",sig((am/Math.pow(w,2)),2)," m"));
  vw = clng((ri(10,100)*100));
  am2 = (rs(1,9.9,0.01)*10000000000);
  th = pick(30,28.8);
  lam = (log(2)/th);
  sett(s,"Q3",cat(vw," m{^3} of water at ",sci(am2,3)," Bq m{^-3} (half-life ",n(th)," years). How long until the total activity is 100 Bq?"));
  sett(s,"Ans3",cat("t = ln(",sci((am2*vw),3),"/100) {div} ",sig(lam,3)," = ",sig((log(((am2*vw)/100))/lam),3)," years"));
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  const q1 = pick(["Define precision and accuracy.", "Precision: small spread of readings. Accuracy: close to the true value."], ["What is meant by the resolution of an instrument?", "The smallest change in the quantity that the instrument can show"]);
  const m = RSj(0.5, 3, 0.05), v = RSj(2, 9, 0.25);
  const q3 = pick(["A projectile of mass " + RIj(20, 90) + " g sticks in a block of mass " + f(RSj(1, 4, 0.1), 3) + " kg. What is conserved in the collision?", "Momentum (total energy too, but not kinetic energy)"], ["Two trolleys collide and bounce apart with no loss of kinetic energy. What type of collision is it, and what is conserved?", "Elastic: momentum and kinetic energy are both conserved"]);
  const q4 = pick(["Take natural logs of V = V{sub0}e^({neg}b{th}).", "ln V = ln V{sub0} {neg} b{th}"], ["Take natural logs of A = A{sub0}e^({neg}kt).", "ln A = ln A{sub0} {neg} kt"]);
  const pc = RSj(1, 6, 0.5), n = pick(2, 3);
  return DN([q1, ["Find the KE of a " + f(m, 2) + " kg hand moving at " + f(v, 2) + " m s{^-1}.", "{half} {x} " + f(m, 2) + " {x} " + f(v, 2) + "{^2} = " + sig(0.5 * m * v * v, 3) + " J"], q3, q4,
    ["d has a " + f(pc, 1) + "% uncertainty. Find the % uncertainty in d{^" + n + "}.", n + " {x} " + f(pc, 1) + " = " + f(n * pc, 1) + "%"]]);
}

const M={SLAP:genslap,BLOCK:genblock,LAMP:genlamp,HONEY:genhoney,THERM:gentherm,CS:gencs,XENON:genxenon,QUAKE:genquake,SONO:gensono,MIX:genmix,EXIT:genexit,DONOW:gendonow};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['23p1']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  p = clng(instr(1,t,"{"));
  D1: while ((p>0)) {
    q = clng(instr(p,t,"}"));
    if ((q==0)) {
      break D1;
    }
    tok = mid(t,(p+1),((q-p)-1));
    rep = tok2(tok);
    t = cat(left(t,(p-1)),rep,mid(t,(q+1)));
    p = clng(instr((p+len(rep)),t,"{"));
  }
  __r = replace(t,"|",vbcr);
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  _sc0 = tok;
  if (false) {
  } else if ((_sc0=="x")) {
    __r = chrw(215);
  } else if ((_sc0=="div")) {
    __r = chrw(247);
  } else if ((_sc0=="deg")) {
    __r = chrw(176);
  } else if ((_sc0=="th")) {
    __r = chrw(952);
  } else if ((_sc0=="w")) {
    __r = chrw(969);
  } else if ((_sc0=="rho")) {
    __r = chrw(961);
  } else if ((_sc0=="mu")) {
    __r = chrw(956);
  } else if ((_sc0=="Ohm")) {
    __r = chrw(937);
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="D")) {
    __r = chrw(916);
  } else if ((_sc0=="sub0")) {
    __r = chrw(8320);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="23")) {
    __r = chrw(8532);
  } else if ((_sc0=="13")) {
    __r = chrw(8531);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="mdash")) {
    __r = chrw(8212);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="lam")) {
    __r = chrw(955);
  } else if ((_sc0=="eps")) {
    __r = chrw(949);
  } else if ((_sc0=="eta")) {
    __r = chrw(951);
  } else if ((_sc0=="phi")) {
    __r = chrw(966);
  } else if ((_sc0=="nu")) {
    __r = chrw(957);
  } else if ((_sc0=="alpha")) {
    __r = chrw(945);
  } else if ((_sc0=="beta")) {
    __r = chrw(946);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="frac14")) {
    __r = chrw(188);
  } else if ((_sc0=="sig")) {
    __r = chrw(963);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="lang")) {
    __r = chrw(10216);
  } else if ((_sc0=="rang")) {
    __r = chrw(10217);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else {
    __r = cat("{",tok,"}");
  }
  return __r;
}

function sup(e) {
  let i = 0, c = "", r = "", _ef1 = undefined, _sc0 = undefined, __r = "";
  F1: for (i = 1, _eF1 = len(e); i<=_eF1; i += 1) {
    c = mid(e,i,1);
    _sc0 = c;
    if (false) {
    } else if ((_sc0=="-")) {
      r = cat(r,chrw(8315));
    } else if ((_sc0=="+")) {
      r = cat(r,chrw(8314));
    } else if ((_sc0=="0")) {
      r = cat(r,chrw(8304));
    } else if ((_sc0=="1")) {
      r = cat(r,chrw(185));
    } else if ((_sc0=="2")) {
      r = cat(r,chrw(178));
    } else if ((_sc0=="3")) {
      r = cat(r,chrw(179));
    } else {
      r = cat(r,({'4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','t':'ᵗ','x':'ˣ','i':'ⁱ','k':'ᵏ','r':'ʳ','m':'ᵐ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','p':'ᵖ','s':'ˢ','y':'ʸ','(':'⁽',')':'⁾','=':'⁼'})[c]??c);
    }
  }
  __r = r;
  return __r;
}

function rd(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function f(x, dp) {
  dp = clng(dp);
  let v = 0, s = "", __r = "";
  v = rd(x,dp);
  if ((dp>0)) {
    s = format(abs(v),cat("0.",string(dp,"0")));
  } else {
    s = format(abs(v),"0");
  }
  if ((v<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function n(x) {
  let s = "", __r = "";
  s = format(abs(x),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function expo(x) {
  let __r = 0;
  __r = clng(int(((log(abs(x))/log(10))+0.000000001)));
  return __r;
}

function sci(x, sf) {
  sf = clng(sf);
  let e = 0, m = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  e = clng(expo(x));
  m = (x/Math.pow(10,e));
  if ((abs(rd(m,(sf-1)))>=10)) {
    m = (m/10);
    e = clng((e+1));
  }
  __r = cat(f(m,(sf-1))," ",chrw(215)," 10",sup(cstr(e)));
  return __r;
}

function sig(x, sf) {
  sf = clng(sf);
  let e = 0, dp = 0, k = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  if (((abs(x)<0.01)||(abs(x)>=10000))) {
    __r = sci(x,sf);
    return __r;
  }
  e = clng(expo(x));
  dp = clng(((sf-1)-e));
  if ((dp<=0)) {
    k = Math.pow(10,(((e-sf)+1)));
    __r = f(((sgn(x)*int(((abs(x)/k)+0.5)))*k),0);
  } else {
    __r = f(x,dp);
  }
  return __r;
}

function ri(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng((int(((((b-a)+1))*rnd()))+a));
  return __r;
}

function rs(a, b, st) {
  let __r = 0;
  __r = rd((a+(st*int((((int(((((b-a))/st)+0.5))+1))*rnd())))),6);
  return __r;
}

function deg2rad(d) {
  let __r = 0;
  __r = ((d*3.14159265358979)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

function round2sf(x) {
  let ex = 0, __r = 0;
  ex = clng((int((log(abs(x))/log(10)))-1));
  __r = (rd((x/Math.pow(10,ex)),0)*Math.pow(10,ex));
  return __r;
}

function genldr(s) {
  let vs = 0, r = 0, rl = 0, vt = 0, v = 0, verdict = "";
  vs = pick(5,6,7,9,12);
  r = clng(pick(220,333,470,560,1000));
  rl = pick(1000,2000,3000,5000,8000);
  vt = pick(0.6,0.7,1);
  if ((rnd()<0.5)) {
    rl = round2sf((r*(((vs/vt)-1))));
  }
  v = ((vs*r)/((r+rl)));
  if (((abs((v-vt))/vt)<0.05)) {
    verdict = cat("{approx} ",f(vt,1)," V: yes, it switches at the right level");
  } else {
    verdict = cat("Not ",f(vt,1)," V: it does not switch at the right level");
  }
  sett(s,"QText",cat("A ",f(vs,1)," V supply drives an LDR in series with a fixed ",r," {Ohm} resistor; the transistor input is across the fixed resistor. At the light level required, the LDR's resistance is ",n(rl)," {Ohm}. The transistor switches on above ",f(vt,1)," V.|","(a) Find the p.d. across the fixed resistor at this light level.   (b) Does the circuit switch at the right light level?   (c) What happens as it gets brighter?"));
  setsteps(s,array("Potential divider: V = V(supply) {x} R/(R + R(LDR))",cat("(a) V = ",f(vs,1)," {x} ",r," {div} (",r," + ",n(rl),") = ",f(v,2)," V"),cat("(b) ",verdict),"(c) Brighter {arr} LDR resistance falls {arr} p.d. across the fixed resistor rises"));
}

function gencable(s) {
  let ms = 0, d = 0, l = 0, th = 0, w = 0, mo = 0, tf = 0;
  ms = rs(20,80,1);
  d = rs(1,2.5,0.1);
  th = clng(ri(25,60));
  l = rd((d*rs(0.6,0.95,0.05)),2);
  w = (ms*g);
  mo = (w*d);
  tf = (mo/((l*sin(deg2rad(th)))));
  sett(s,"QText",cat("A ",n(ms)," kg cable hangs from a light horizontal rod X, ",f(d,2)," m from the column. A strut Y meets X ",f(l,2)," m from the column at ",th,"{deg} to X.|","(a) Find the weight of the cable.   (b) Find its moment about the column end of X.   (c) Find the force from Y."));
  setsteps(s,array(cat("(a) W = mg = ",n(ms)," {x} 9.81 = ",sig(w,3)," N"),cat("(b) Moment = Wd = ",sig(w,3)," {x} ",f(d,2)," = ",sig(mo,3)," N m"),cat("Moment of Y's force = T {x} ",f(l,2)," sin ",th,"{deg} (perpendicular component)"),cat("(c) T = ",sig(mo,3)," {div} (",f(l,2)," {x} sin ",th,"{deg}) = ",sig(tf,3)," N")));
}

function genfield(s) {
  let e1 = 0, r1 = 0, e2 = 0, r2 = 0, k1 = 0, k2 = 0, verdict = "";
  r1 = clng(pick(2,3,4,5));
  r2 = clng(pick(10,15,20,25,30));
  e1 = pick(500,800,1200,2000);
  e2 = rd((e1*Math.pow(((r1/r2)),pick(2,2,1))),0);
  k1 = (e1*Math.pow(r1,2));
  k2 = (e2*Math.pow(r2,2));
  if (((abs((k1-k2))/k1)<0.05)) {
    verdict = "The same: inverse square";
  } else {
    verdict = "Different: not inverse square";
  }
  sett(s,"QText",cat("Near a cable the electric field strength is ",n(e1)," N C{^-1} at ",r1," m and ",n(e2)," N C{^-1} at ",r2," m.|","(a) What is constant if E obeys an inverse square law?   (b) Test the data.   (c) Conclusion?"));
  setsteps(s,array("(a) E {prop} 1/r{^2}, so Er{^2} is constant",cat("(b) ",n(e1)," {x} ",r1,"{^2} = ",n(k1),";  ",n(e2)," {x} ",r2,"{^2} = ",n(k2)),cat("(c) ",verdict)));
}

function gendelta(s) {
  let k = 0, nm = "", mv = 0, a1 = "", m1 = 0, a2 = "", m2 = 0, kg = 0, dm = 0;
  k = clng(ri(1,4));
  nm = choose(k,"delta","sigma-plus","lambda","neutral kaon");
  mv = clng(choose(k,1232,1189,1116,498));
  a1 = choose(k,"a proton","a proton","a proton","a positive pion");
  m1 = clng(choose(k,939,938,938,140));
  a2 = choose(k,"a pion","a neutral pion","a pion","a negative pion");
  m2 = clng(choose(k,139,135,140,140));
  kg = ((mv*0.00000000000016)/9E+16);
  dm = clng(((mv-m1)-m2));
  sett(s,"QText",cat("A stationary ",nm," particle (rest mass ",mv," MeV/c{^2}) decays into ",a1," (",m1," MeV/c{^2}) and ",a2," (",m2," MeV/c{^2}).|","(a) Find the mass of the particle in kg.   (b) Find the mass difference.   (c) Where does it go?"));
  setsteps(s,array(cat("E = ",mv," {x} 1.6 {x} 10{^-13} = ",sci((mv*0.00000000000016),3)," J"),cat("(a) m = E/c{^2} = ",sci((mv*0.00000000000016),3)," {div} (3.00 {x} 10{^8}){^2} = ",sci(kg,3)," kg"),cat("(b) ",m1," + ",m2," = ",((m1+m2))," MeV/c{^2}, so the difference is ",mv," {neg} ",((m1+m2))," = ",dm," MeV/c{^2}"),cat("(c) {D}E = c{^2}{D}m: ",dm," MeV becomes kinetic energy of the products")));
}

function gencar(s) {
  let pk = 0, tt = 0, v = 0, ms = 0, w = 0, ek = 0, wr = 0;
  pk = rs(100,400,10);
  tt = rs(3,8,0.5);
  v = rs(15,35,1);
  ms = rs(1000,2500,50);
  w = ((pk*1000)*tt);
  ek = (((0.5*ms)*v)*v);
  wr = (w-ek);
  sett(s,"QText",cat("An electric car (mass ",n(ms)," kg) accelerates from rest to ",n(v)," m s{^-1} in ",f(tt,1)," s, with its motor at a constant ",n(pk)," kW.|","(a) Find the work done by the motor.   (b) Find the kinetic energy gained.   (c) Find the work done against resistive forces."));
  setsteps(s,array(cat("(a) W = Pt = ",n(pk)," {x} 10{^3} {x} ",f(tt,1)," = ",sci(w,3)," J"),cat("(b) E(k) = {half}mv{^2} = {half} {x} ",n(ms)," {x} ",n(v),"{^2} = ",sci(ek,3)," J"),cat("(c) Work against resistance = ",sci(w,3)," {neg} ",sci(ek,3)," = ",sci(wr,2)," J")));
}

function gencricket(s) {
  let u0 = 0, th = 0, d = 0, lim = 0, ux = 0, uy = 0, tl = 0, tt = 0, h = 0, verdict = "";
  u0 = rs(18,30,0.1);
  th = rs(35,55,0.5);
  lim = 3;
  ux = (u0*cos(deg2rad(th)));
  uy = (u0*sin(deg2rad(th)));
  tl = ((2*uy)/g);
  d = rd(((ux*tl)*rs(0.85,0.99,0.01)),1);
  tt = (d/ux);
  h = ((uy*tt)-(((0.5*g)*tt)*tt));
  if ((h<lim)) {
    verdict = cat("less than ",f(lim,1)," m, so the fielder can catch it");
  } else {
    verdict = cat("more than ",f(lim,1)," m, so the fielder cannot");
  }
  sett(s,"QText",cat("A cricket ball is hit at ",f(u0,1)," m s{^-1} at ",f(th,1),"{deg} to the horizontal. A fielder ",f(d,1)," m away can catch it if it is less than ",f(lim,1)," m above the height it was hit from.|","(a) Find the components of velocity.   (b) Find the time to reach the fielder.   (c) Find the height there. Can the fielder catch it?"));
  setsteps(s,array(cat("(a) u(x) = ",f(u0,1)," cos ",f(th,1),"{deg} = ",f(ux,2)," m s{^-1};  u(y) = ",f(u0,1)," sin ",f(th,1),"{deg} = ",f(uy,2)," m s{^-1}"),cat("(b) Horizontal speed is constant: t = ",f(d,1)," {div} ",f(ux,2)," = ",f(tt,3)," s"),cat("s = ut + {half}at{^2} (up positive): s = ",f(uy,2)," {x} ",f(tt,3)," {neg} 4.905 {x} ",f(tt,3),"{^2}"),cat("(c) s = ",f(h,1)," m: ",verdict)));
}

function genaccap(s) {
  let v0 = 0, fr = 0, cm = 0, vr = 0, tp = 0, q = 0, w = 0;
  v0 = clng(pick(3,4,5,6,10,12));
  fr = clng(pick(25,50,60,100));
  cm = pick(0.5,1,2,4.7);
  vr = (v0/sqr(2));
  tp = (1/fr);
  q = ((cm/1000)*v0);
  w = ((((0.5*cm)/1000)*v0)*v0);
  sett(s,"QText",cat("An a.c. supply V = ",v0," sin(",((2*fr)),"{pi}t) is connected across a ",n(cm)," mF capacitor.|","(a) Find the peak and r.m.s. p.d.   (b) Find the frequency and period.   (c) Find the maximum charge and the maximum energy stored."));
  setsteps(s,array(cat("(a) V{sub0} = ",v0," V;  V(rms) = ",v0," {div} {sqrt}2 = ",sig(vr,3)," V"),cat("(b) {w} = 2{pi}f = ",((2*fr)),"{pi}, so f = ",fr," Hz and T = 1/f = ",sig(tp,3)," s"),cat("Q = CV: Q(max) = ",n(cm)," {x} 10{^-3} {x} ",v0," = ",sig(q,3)," C"),cat("(c) W = {half}CV{^2} = {half} {x} ",n(cm)," {x} 10{^-3} {x} ",v0,"{^2} = ",sig(w,3)," J")));
}

function genmix(s) {
  let k = 0, a = 0, z = 0, tc = 0, pu = 0, pl = 0, ms = 0, v = 0, mv = 0, i = 0, a2 = 0;
  k = clng(ri(1,6));
  a = clng(choose(k,14,17,23,56,238,40));
  z = clng(choose(k,6,8,11,26,92,19));
  sett(s,"Q1",cat("How many protons and neutrons are in a nucleus with nucleon number ",a," and proton number ",z,"?"));
  sett(s,"Ans1",cat(z," protons;  ",a," {neg} ",z," = ",((a-z))," neutrons"));
  tc = rs(0.5,20,0.5);
  sett(s,"Q2",cat("A capacitor discharges with time constant ",f(tc,1)," s. How long for the p.d. to halve?"));
  sett(s,"Ans2",cat("V = V{sub0}e^({neg}t/T): t = T ln 2 = ",f(tc,1)," {x} 0.693 = ",sig((tc*log(2)),3)," s"));
  pu = rs(5,100,1);
  pl = rd((pu*rs(0.05,0.4,0.01)),1);
  sett(s,"Q3",cat("A boiler transfers ",n(pu)," kW to water and loses ",f(pl,1)," kW to the surroundings. Find its efficiency."));
  sett(s,"Ans3",cat("Efficiency = ",n(pu)," {div} (",n(pu)," + ",f(pl,1),") = ",f((pu/((pu+pl))),2)));
  ms = rs(0.05,0.5,0.005);
  v = rs(5,40,0.1);
  sett(s,"Q4",cat("Find the momentum of a ",f(ms,3)," kg ball moving at ",f(v,1)," m s{^-1}."));
  sett(s,"Ans4",cat("p = mv = ",f(ms,3)," {x} ",f(v,1)," = ",sig((ms*v),3)," N s"));
  mv = clng(ri(100,2000));
  sett(s,"Q5",cat("Convert ",mv," MeV/c{^2} into kg."));
  sett(s,"Ans5",cat(mv," {x} 1.6 {x} 10{^-13} {div} (3.00 {x} 10{^8}){^2} = ",sci(((mv*0.00000000000016)/9E+16),3)," kg"));
  i = rs(0.5,10,0.5);
  a2 = (rs(0.2,5,0.1)*0.000001);
  sett(s,"Q6",cat("A current of ",f(i,1)," A flows through a wire of cross-sectional area ",sci(a2,2)," m{^2}. Find the current density j = I/A."));
  sett(s,"Ans6",cat("j = ",f(i,1)," {div} ",sci(a2,2)," = ",sci((i/a2),2)," A m{^-2}"));
}

function genexit(s) {
  let vs = 0, r = 0, rl = 0, ms = 0, d = 0, l = 0, th = 0, p = 0, tt = 0, v = 0, mc = 0;
  vs = pick(5,6,9,12);
  r = clng(pick(220,470,1000));
  rl = clng(pick(1000,2000,5000));
  sett(s,"Q1",cat("A ",f(vs,1)," V supply drives a ",rl," {Ohm} LDR in series with ",r," {Ohm}. Find the p.d. across the ",r," {Ohm} resistor."));
  sett(s,"Ans1",cat("V = ",f(vs,1)," {x} ",r,"/(",r," + ",rl,") = ",f(((vs*r)/((r+rl))),2)," V"));
  ms = rs(20,80,1);
  d = rs(1,2.5,0.1);
  th = clng(ri(25,60));
  l = rd((d*0.8),2);
  sett(s,"Q2",cat("A ",n(ms)," kg cable hangs ",f(d,2)," m from a pivot. A strut acts ",f(l,2)," m from the pivot at ",th,"{deg}. Find the strut force."));
  sett(s,"Ans2",cat("T = mgd/(L sin {th}) = ",n(ms)," {x} 9.81 {x} ",f(d,2)," {div} (",f(l,2)," {x} sin ",th,"{deg}) = ",sig((((ms*g)*d)/((l*sin(deg2rad(th))))),3)," N"));
  p = rs(100,400,10);
  tt = rs(3,8,0.5);
  v = rs(15,35,1);
  mc = rs(1000,2500,50);
  sett(s,"Q3",cat("A ",n(p)," kW car of mass ",n(mc)," kg reaches ",n(v)," m s{^-1} from rest in ",f(tt,1)," s. Find the work done against resistance."));
  sett(s,"Ans3",cat("Pt {neg} {half}mv{^2} = ",sci(((p*1000)*tt),3)," {neg} ",sci((((0.5*mc)*v)*v),3)," = ",sci((((p*1000)*tt)-(((0.5*mc)*v)*v)),2)," J"));
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  const V = RSj(3, 12, 0.5), R1 = pick(100, 220, 333, 470, 680), R2 = pick(1000, 2200, 3000, 4700);
  const q2 = pick(["Write the principle of moments.", "For equilibrium, sum of clockwise moments = sum of anticlockwise moments"], ["Define the moment of a force.", "Force {x} perpendicular distance from the pivot to the line of action of the force"]);
  const v = RSj(10, 30, 0.1), a = RIj(20, 70), m = RIj(8, 25) * 100, sp = RIj(10, 35), Vp = RSj(2, 12, 0.5);
  return DN([[f(V, 1) + " V is shared between " + R1 + " {Ohm} and " + R2 + " {Ohm} in series. Find the p.d. across " + R1 + " {Ohm}.", f(V, 1) + " {x} " + R1 + " {div} " + (R1 + R2) + " = " + sig(V * R1 / (R1 + R2), 2) + " V"], q2,
    ["Resolve " + f(v, 1) + " m s{^-1} at " + a + "{deg} to the horizontal into components.", "Horizontal " + f(v, 1) + " cos " + a + "{deg} = " + f(v * Math.cos(a * PIc / 180), 1) + ";  vertical " + f(v, 1) + " sin " + a + "{deg} = " + f(v * Math.sin(a * PIc / 180), 1) + " m s{^-1}"],
    ["Find the KE of a car of mass " + m + " kg moving at " + sp + " m s{^-1}.", "{half} {x} " + m + " {x} " + sp + "{^2} = " + sci(0.5 * m * sp * sp, 3) + " J"],
    ["An a.c. p.d. has a peak of " + f(Vp, 1) + " V. Find the r.m.s. value.", f(Vp, 1) + " {div} {sqrt}2 = " + f(Vp / Math.SQRT2, 2) + " V"]]);
}
function genh8(s) {
  const P = RIj(20, 60), L = RSj(2, 9, 0.5), e = P / (P + L);
  const [o, c] = NUMOPTS(e, [L / P, 1 - L / P, (P - L) / (P + L), L / (P + L)].filter(x => x > 0 && x < 1), x => f(x, 2));
  return [HQ("A capacitor's p.d. halves in time t. Its time constant is T. Then t =", ["ln 2 / T", "ln(1/2T)", "T ln(1/2)", "T ln 2"], 3, "V{sub0}/2 = V{sub0}e^({neg}t/T), so t = T ln 2"),
    HQ("A boiler gives " + P + " kW to water and wastes " + f(L, 1) + " kW. Its efficiency is", o, c, "useful {div} total input = " + P + " {div} " + f(P + L, 1))];
}

const M={LDR:genldr,CABLE:gencable,FIELD:genfield,DELTA:gendelta,CAR:gencar,CRICKET:gencricket,ACCAP:genaccap,MIX:genmix,EXIT:genexit,DONOW:gendonow,H8:genh8};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['23p2']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  p = clng(instr(1,t,"{"));
  D1: while ((p>0)) {
    q = clng(instr(p,t,"}"));
    if ((q==0)) {
      break D1;
    }
    tok = mid(t,(p+1),((q-p)-1));
    rep = tok2(tok);
    t = cat(left(t,(p-1)),rep,mid(t,(q+1)));
    p = clng(instr((p+len(rep)),t,"{"));
  }
  __r = replace(t,"|",vbcr);
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  _sc0 = tok;
  if (false) {
  } else if ((_sc0=="x")) {
    __r = chrw(215);
  } else if ((_sc0=="div")) {
    __r = chrw(247);
  } else if ((_sc0=="deg")) {
    __r = chrw(176);
  } else if ((_sc0=="th")) {
    __r = chrw(952);
  } else if ((_sc0=="w")) {
    __r = chrw(969);
  } else if ((_sc0=="rho")) {
    __r = chrw(961);
  } else if ((_sc0=="mu")) {
    __r = chrw(956);
  } else if ((_sc0=="Ohm")) {
    __r = chrw(937);
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="D")) {
    __r = chrw(916);
  } else if ((_sc0=="sub0")) {
    __r = chrw(8320);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="23")) {
    __r = chrw(8532);
  } else if ((_sc0=="13")) {
    __r = chrw(8531);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="mdash")) {
    __r = chrw(8212);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="lam")) {
    __r = chrw(955);
  } else if ((_sc0=="eps")) {
    __r = chrw(949);
  } else if ((_sc0=="eta")) {
    __r = chrw(951);
  } else if ((_sc0=="phi")) {
    __r = chrw(966);
  } else if ((_sc0=="nu")) {
    __r = chrw(957);
  } else if ((_sc0=="alpha")) {
    __r = chrw(945);
  } else if ((_sc0=="beta")) {
    __r = chrw(946);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="frac14")) {
    __r = chrw(188);
  } else if ((_sc0=="sig")) {
    __r = chrw(963);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="lang")) {
    __r = chrw(10216);
  } else if ((_sc0=="rang")) {
    __r = chrw(10217);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else {
    __r = cat("{",tok,"}");
  }
  return __r;
}

function sup(e) {
  let i = 0, c = "", r = "", _ef1 = undefined, _sc0 = undefined, __r = "";
  F1: for (i = 1, _eF1 = len(e); i<=_eF1; i += 1) {
    c = mid(e,i,1);
    _sc0 = c;
    if (false) {
    } else if ((_sc0=="-")) {
      r = cat(r,chrw(8315));
    } else if ((_sc0=="+")) {
      r = cat(r,chrw(8314));
    } else if ((_sc0=="0")) {
      r = cat(r,chrw(8304));
    } else if ((_sc0=="1")) {
      r = cat(r,chrw(185));
    } else if ((_sc0=="2")) {
      r = cat(r,chrw(178));
    } else if ((_sc0=="3")) {
      r = cat(r,chrw(179));
    } else {
      r = cat(r,({'4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','t':'ᵗ','x':'ˣ','i':'ⁱ','k':'ᵏ','r':'ʳ','m':'ᵐ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','p':'ᵖ','s':'ˢ','y':'ʸ','(':'⁽',')':'⁾','=':'⁼'})[c]??c);
    }
  }
  __r = r;
  return __r;
}

function rd(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function f(x, dp) {
  dp = clng(dp);
  let v = 0, s = "", __r = "";
  v = rd(x,dp);
  if ((dp>0)) {
    s = format(abs(v),cat("0.",string(dp,"0")));
  } else {
    s = format(abs(v),"0");
  }
  if ((v<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function n(x) {
  let s = "", __r = "";
  s = format(abs(x),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function expo(x) {
  let __r = 0;
  __r = clng(int(((log(abs(x))/log(10))+0.000000001)));
  return __r;
}

function sci(x, sf) {
  sf = clng(sf);
  let e = 0, m = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  e = clng(expo(x));
  m = (x/Math.pow(10,e));
  if ((abs(rd(m,(sf-1)))>=10)) {
    m = (m/10);
    e = clng((e+1));
  }
  __r = cat(f(m,(sf-1))," ",chrw(215)," 10",sup(cstr(e)));
  return __r;
}

function sig(x, sf) {
  sf = clng(sf);
  let e = 0, dp = 0, k = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  if (((abs(x)<0.01)||(abs(x)>=10000))) {
    __r = sci(x,sf);
    return __r;
  }
  e = clng(expo(x));
  dp = clng(((sf-1)-e));
  if ((dp<=0)) {
    k = Math.pow(10,(((e-sf)+1)));
    __r = f(((sgn(x)*int(((abs(x)/k)+0.5)))*k),0);
  } else {
    __r = f(x,dp);
  }
  return __r;
}

function ri(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng((int(((((b-a)+1))*rnd()))+a));
  return __r;
}

function rs(a, b, st) {
  let __r = 0;
  __r = rd((a+(st*int((((int(((((b-a))/st)+0.5))+1))*rnd())))),6);
  return __r;
}

function deg2rad(d) {
  let __r = 0;
  __r = ((d*3.14159265358979)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

function genmetal(s) {
  let cb = 0, mb = 0, mw = 0, mg = 0, tw = 0, tf = 0, eg = 0, c = 0, metal = "";
  cb = pick(230,390,450,900);
  mb = rs(100,400,10);
  mw = rs(150,500,10);
  mg = rs(30,100,5);
  tw = rs(15,22,1);
  tf = rd(((((((0.9*mb)*cb)*100)+((((mw*4200)+(mg*840)))*tw)))/(((((0.9*mb)*cb)+(mw*4200))+(mg*840)))),1);
  eg = (((((mw/1000)*4200)+((mg/1000)*840)))*((tf-tw)));
  c = (eg/(((mb/1000)*((100-tf)))));
  if ((c<=230)) {
    metal = "tin (230)";
  } else if ((c<=390)) {
    metal = "copper (390)";
  } else if ((c<=450)) {
    metal = "iron (450)";
  } else {
    metal = "aluminium (900)";
  }
  sett(s,"QText",cat("A ",n(mb)," g metal block at 100 {deg}C is put into ",n(mw)," g of water at ",n(tw)," {deg}C in a ",n(mg)," g glass container. The final temperature is ",f(tf,1)," {deg}C. c(water) = 4200, c(glass) = 840 J kg{^-1} K{^-1}.|","Possible metals: tin 230, copper 390, iron 450, aluminium 900 J kg{^-1} K{^-1}.   (a) Find the energy gained by the water and glass.   (b) Find c for the metal.   (c) Identify it."));
  setsteps(s,array(cat("Water: ",f((mw/1000),3)," {x} 4200 {x} ",f((tf-tw),1)," = ",n(rd((((mw/1000)*4200)*((tf-tw))),0))," J;  glass: ",f((mg/1000),3)," {x} 840 {x} ",f((tf-tw),1)," = ",n(rd((((mg/1000)*840)*((tf-tw))),0))," J"),cat("(a) Energy gained = ",n(rd(eg,0))," J = energy lost by the block"),cat("(b) ",f((mb/1000),3)," {x} c {x} (100 {neg} ",f(tf,1),") = ",n(rd(eg,0)),", so c = ",sig(c,3)," J kg{^-1} K{^-1}"),cat("(c) Heat lost to the surroundings makes c come out low, so take the next value up: ",metal)));
}

function genbutane(s) {
  let pk = 0, tc = 0, l = 0, r = 0, ms = 0, vc = 0, tk = 0, nn = 0, c = 0;
  pk = rs(100,400,10);
  tc = rs(5,30,1);
  l = rs(0.1,0.3,0.01);
  r = rs(0.03,0.12,0.005);
  ms = pick(9.6E-26,7.3E-26,4.8E-26);
  vc = (((3.14159265358979*r)*r)*l);
  tk = (tc+273);
  nn = (((pk*1000)*vc)/((1.38E-23*tk)));
  c = sqr((((3*1.38E-23)*tk)/ms));
  sett(s,"QText",cat("A cylindrical gas canister (length ",f(l,2)," m, radius ",f(r,3)," m) holds gas at ",n(pk)," kPa and ",n(tc)," {deg}C. Mass of one molecule = ",sci(ms,2)," kg.|","(a) Find the volume.   (b) Find the number of molecules.   (c) Find the r.m.s. speed."));
  setsteps(s,array(cat("(a) V = {pi}r{^2}l = {pi} {x} ",f(r,3),"{^2} {x} ",f(l,2)," = ",sci(vc,3)," m{^3}"),cat("T = ",n(tc)," + 273 = ",n(tk)," K;  pV = NkT"),cat("(b) N = ",n(pk)," {x} 10{^3} {x} ",sci(vc,3)," {div} (1.38 {x} 10{^-23} {x} ",n(tk),") = ",sci(nn,2)),cat("(c) {half}m{lang}c{^2}{rang} = (3/2)kT:  c(rms) = {sqrt}(3 {x} 1.38 {x} 10{^-23} {x} ",n(tk)," {div} ",sci(ms,2),") = ",sig(c,2)," m s{^-1}")));
}

function genhubble(s) {
  let ag = 0, tt = 0, h = 0, hk = 0, verdict = "";
  ag = rs(10,16,0.5);
  tt = ((ag*1000000000)*31600000);
  h = (1/tt);
  hk = ((h*3.1E+22)/1000);
  if (((hk>=60)&&(hk<=80))) {
    verdict = "inside the range";
  } else {
    verdict = "outside the range";
  }
  sett(s,"QText",cat("Assume the universe has expanded at a constant rate for ",f(ag,1)," {x} 10{^9} years. 1 year = 3.16 {x} 10{^7} s; 1 Mpc = 3.1 {x} 10{^22} m.|","(a) Show that T = 1/H{sub0}.   (b) Find H{sub0} in s{^-1}.   (c) Convert to km s{^-1} Mpc{^-1}. Is it in the range 60{ndash}80?"));
  setsteps(s,array("(a) v = H{sub0}d and v = d/T, so d/T = H{sub0}d and T = 1/H{sub0}",cat("T = ",f(ag,1)," {x} 10{^9} {x} 3.16 {x} 10{^7} = ",sci(tt,3)," s"),cat("(b) H{sub0} = 1/T = ",sci(h,3)," s{^-1}"),cat("(c) ",sci(h,3)," {x} 3.1 {x} 10{^22} m {div} 1000 = ",sig(hk,3)," km s{^-1} Mpc{^-1}: ",verdict)));
}

function genmaisie(s) {
  let z = 0, lo = 0, wf = 0, le = 0, fr = 0, ep = 0, verdict = "";
  z = clng(pick(2,4,6,8,10,12,14));
  lo = (rs(1,6,0.1)*0.000001);
  wf = pick(0.2,0.25,0.3,0.4);
  le = (lo/((1+z)));
  fr = (300000000/lo);
  ep = (6.63E-34*fr);
  if ((ep>(wf*1.6E-19))) {
    verdict = cat(f((ep/1.6E-19),3)," eV > ",f(wf,2)," eV: yes, it is detected");
  } else {
    verdict = cat(f((ep/1.6E-19),3)," eV < ",f(wf,2)," eV: no, not detected");
  }
  sett(s,"QText",cat("Light from a galaxy with red shift z = ",z," arrives with wavelength ",sci(lo,2)," m. A detector has work function ",f(wf,2)," eV.|","(a) Find the wavelength emitted.   (b) Find the photon energy at the detector.   (c) Can the detector see it?"));
  setsteps(s,array("z = {D}{lam}/{lam}, with {lam} the emitted wavelength: {lam}(obs) = (1 + z){lam}",cat("(a) {lam} = ",sci(lo,2)," {div} ",((1+z))," = ",sci(le,2)," m"),cat("f = c/{lam} = 3.00 {x} 10{^8} {div} ",sci(lo,2)," = ",sci(fr,2)," Hz;  E = hf = ",sci(ep,3)," J"),cat("(b) E = ",sci(ep,3)," {div} 1.6 {x} 10{^-19} = ",f((ep/1.6E-19),3)," eV"),cat("(c) ",verdict)));
}

function gensusp(s) {
  let mc = 0, xm = 0, w = 0, k = 0, tp = 0;
  mc = rs(800,2000,50);
  xm = rs(80,200,2);
  w = ((mc/4)*g);
  k = (w/((xm/1000)));
  tp = ((2*3.14159265358979)*sqr((mc/((4*k)))));
  sett(s,"QText",cat("A car of mass ",n(mc)," kg rests on four identical springs. Each is compressed by ",n(xm)," mm by a quarter of the car's weight.|","(a) Find the stiffness of each spring.   (b) Find the period of vertical oscillations.   (c) Find the frequency."));
  setsteps(s,array(cat("Quarter of the weight: ",n((mc/4))," {x} 9.81 = ",sig(w,3)," N"),cat("(a) k = F/x = ",sig(w,3)," {div} ",f((xm/1000),3)," = ",sig(k,3)," N m{^-1}"),cat("(b) Whole car on 4 springs: T = 2{pi}{sqrt}(m/4k) = 2{pi}{sqrt}(",n(mc)," {div} (4 {x} ",sig(k,3),")) = ",f(tp,3)," s"),cat("(c) f = 1/T = ",sig((1/tp),2)," Hz")));
}

function gengalileo(s) {
  let mg = 0, d = 0, fd = 0, fc = 0;
  mg = clng(pick(3,4,5,6,8,10,12,15,20));
  d = rs(30,150,5);
  fd = (d/((mg-1)));
  fc = (mg*fd);
  sett(s,"QText",cat("A Galilean telescope (converging objective, diverging eyepiece) has magnification ",mg," = f(c)/f(d). The lenses are ",n(d)," cm apart, and f(c) = D + f(d).|","(a) Write two equations.   (b) Solve for f(d).   (c) Find f(c)."));
  setsteps(s,array(cat("(a) f(c) = ",mg,"f(d)  and  f(c) = ",n(d)," + f(d)"),cat("So ",mg,"f(d) = ",n(d)," + f(d), giving ",((mg-1)),"f(d) = ",n(d)),cat("(b) f(d) = ",n(d)," {div} ",((mg-1))," = ",sig(fd,3)," cm"),cat("(c) f(c) = ",mg," {x} ",sig(fd,3)," = ",sig(fc,3)," cm")));
}

function genjupiter(s) {
  let k = 0, moon = "", planet = "", rk = 0, th = 0, ts = 0, r = 0, mp = 0;
  k = clng(ri(1,4));
  moon = choose(k,"Ganymede","Io","Titan","The Moon");
  planet = choose(k,"Jupiter","Jupiter","Saturn","the Earth");
  rk = choose(k,1070000,422000,1220000,384000);
  th = choose(k,171,42.5,383,655.7);
  ts = (th*3600);
  r = (rk*1000);
  mp = (((4*Math.pow(3.14159265358979,2))*Math.pow(r,3))/(((0.0000000000667*ts)*ts)));
  sett(s,"QText",cat(moon," orbits ",planet," at a radius of ",sci(rk,3)," km, taking ",n(th)," hours per orbit.|","(a) Convert to SI units.   (b) Derive GM = 4{pi}{^2}r{^3}/T{^2}.   (c) Find the mass of ",planet,"."));
  setsteps(s,array(cat("(a) T = ",n(th)," {x} 3600 = ",sci(ts,3)," s;  r = ",sci(r,3)," m"),"GMm/r{^2} = mv{^2}/r with v = 2{pi}r/T","(b) So GM = 4{pi}{^2}r{^3}/T{^2}",cat("(c) M = 4{pi}{^2} {x} (",sci(r,3),"){^3} {div} (6.67 {x} 10{^-11} {x} (",sci(ts,3),"){^2}) = ",sci(mp,2)," kg")));
}

function gencarbon(s) {
  let lam = 0, pc = 0, ty = 0, th = 0;
  lam = pick(0.00012,0.000121);
  pc = clng(ri(5,90));
  ty = (log((100/pc))/lam);
  th = (log(2)/lam);
  sett(s,"QText",cat("Carbon-14 has a decay constant of ",sci(lam,3)," year{^-1}. A fossil has ",pc,"% of the carbon-14 it had when alive.|","(a) Find the half-life.   (b) Write N/N{sub0}.   (c) Find the age of the fossil."));
  setsteps(s,array(cat("(a) t{half} = ln 2/{lam} = 0.693 {div} ",sci(lam,3)," = ",sig(th,3)," years"),cat("(b) N/N{sub0} = ",f((pc/100),2)," = e^({neg}{lam}t)"),cat("t = (1/{lam}) ln(N{sub0}/N) = ln(1/",f((pc/100),2),") {div} ",sci(lam,3)),cat("(c) t = ",sig(ty,3)," years")));
}

function genmix(s) {
  let r = 0, rho = 0, u0 = 0, ts = 0, l = 0, tn = 0, mu = 0, v = 0, z = 0, lo = 0, ms = 0, k = 0, pc = 0;
  r = rs(0.005,0.1,0.001);
  rho = clng(pick(800,1000,1260,13600));
  u0 = (((((4/3)*3.14159265358979)*Math.pow(r,3))*rho)*g);
  sett(s,"Q1",cat("Find the upthrust on a sphere of radius ",f(r,3)," m fully immersed in liquid of density ",rho," kg m{^-3}."));
  sett(s,"Ans1",cat("U = (4/3){pi}r{^3}{rho}g = ",sci(u0,3)," N"));
  ts = rs(3000,30000,100);
  sett(s,"Q2",cat("A star has surface temperature ",n(ts)," K. Find its peak wavelength."));
  sett(s,"Ans2",cat("{lam}(max) = 2.898 {x} 10{^-3} {div} ",n(ts)," = ",sci((0.002898/ts),3)," m"));
  l = rs(0.3,1.2,0.01);
  tn = rs(20,200,5);
  mu = (rs(0.5,5,0.1)*0.001);
  v = sqr((tn/mu));
  sett(s,"Q3",cat("A string ",f(l,2)," m long has tension ",n(tn)," N and {mu} = ",sci(mu,2)," kg m{^-1}. Find its fundamental frequency."));
  sett(s,"Ans3",cat("v = {sqrt}(T/{mu}) = ",sig(v,3)," m s{^-1};  {lam} = 2L = ",f((2*l),2)," m;  f = v/{lam} = ",sig((v/((2*l))),3)," Hz"));
  z = clng(ri(1,12));
  lo = (rs(0.5,8,0.1)*0.000001);
  sett(s,"Q4",cat("Light with red shift z = ",z," is observed at ",sci(lo,2)," m. Find the emitted wavelength."));
  sett(s,"Ans4",cat("{lam} = {lam}(obs)/(1 + z) = ",sci(lo,2)," {div} ",((z+1))," = ",sci((lo/((z+1))),2)," m"));
  ms = rs(0.1,2000,0.1);
  k = rs(10,80000,10);
  sett(s,"Q5",cat("A mass of ",n(ms)," kg oscillates on a spring system of stiffness ",n(k)," N m{^-1}. Find the frequency."));
  sett(s,"Ans5",cat("T = 2{pi}{sqrt}(m/k) = ",sig(((2*3.14159265358979)*sqr((ms/k))),3)," s;  f = ",sig((1/(((2*3.14159265358979)*sqr((ms/k))))),3)," Hz"));
  pc = clng(ri(5,95));
  sett(s,"Q6",cat("A sample keeps ",pc,"% of its carbon-14 ({lam} = 1.2 {x} 10{^-4} year{^-1}). Find its age."));
  sett(s,"Ans6",cat("t = ln(100/",pc,") {div} 1.2 {x} 10{^-4} = ",sig((log((100/pc))/0.00012),3)," years"));
}

function genexit(s) {
  let mc = 0, xm = 0, k = 0, ag = 0, h = 0, rk = 0, th = 0, mp = 0;
  mc = rs(800,2000,50);
  xm = rs(80,200,2);
  k = (((mc/4)*g)/((xm/1000)));
  sett(s,"Q1",cat("A ",n(mc)," kg car sits on 4 springs, each compressed ",n(xm)," mm. Find the stiffness of each spring."));
  sett(s,"Ans1",cat("k = (",n(mc),"/4 {x} 9.81) {div} ",f((xm/1000),3)," = ",sig(k,3)," N m{^-1}"));
  ag = rs(10,16,0.5);
  h = (1/(((ag*1000000000)*31600000)));
  sett(s,"Q2",cat("The universe is ",f(ag,1)," {x} 10{^9} years old. Find H{sub0} in s{^-1} (1 year = 3.16 {x} 10{^7} s)."));
  sett(s,"Ans2",cat("H{sub0} = 1/T = 1 {div} (",f(ag,1)," {x} 10{^9} {x} 3.16 {x} 10{^7}) = ",sci(h,3)," s{^-1}"));
  rk = (rs(2,20,0.1)*100000);
  th = rs(20,400,1);
  mp = (((4*Math.pow(3.14159265358979,2))*Math.pow(((rk*1000)),3))/((0.0000000000667*Math.pow(((th*3600)),2))));
  sett(s,"Q3",cat("A moon orbits at ",sci(rk,3)," km with period ",n(th)," hours. Find the planet's mass."));
  sett(s,"Ans3",cat("M = 4{pi}{^2}r{^3}/(GT{^2}) = ",sci(mp,2)," kg"));
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  const m = RSj(0.1, 2, 0.05), dT = RIj(2, 30), C = RSj(-20, 99, 0.5), F = RIj(5, 50) * 100, x = RSj(0.05, 0.4, 0.002);
  const q4 = pick(["Define red shift z.", "z = {D}{lam}/{lam} {approx} v/c: the fractional increase in wavelength"], ["State Hubble's law.", "v = H{sub0}d: a galaxy's recession speed is proportional to its distance"]);
  const q5 = pick(["What provides the centripetal force on an orbiting moon?", "Gravity: GMm/r{^2} = mv{^2}/r"], ["What provides the centripetal force on an electron moving in a circle in a magnetic field?", "The magnetic force Bqv (perpendicular to its velocity)"]);
  return DN([["How much energy heats " + f(m, 2) + " kg of water by " + dT + " K? (c = 4200 J kg{^-1} K{^-1})", f(m, 2) + " {x} 4200 {x} " + dT + " = " + sig(m * 4200 * dT, 3) + " J"],
    ["Convert " + f(C, 1) + " {deg}C to kelvin.", f(C, 1) + " + 273 = " + f(C + 273, 1) + " K"],
    ["A load of " + F + " N compresses a spring by " + f(x, 3) + " m. Find k.", "k = F/x = " + F + " {div} " + f(x, 3) + " = " + sci(F / x, 2) + " N m{^-1}"], q4, q5]);
}
function genh8(s) {
  const a = pick(1, 2, 3, 4), l = pick(1, 2, 3), fc = pick(1, 2);
  const right = l * fc / a;
  const fr = (n, d) => { const gg = (p, q) => q ? gg(q, p % q) : p; const k = gg(n, d); n /= k; d /= k; return d === 1 ? (n === 1 ? "x" : n + "x") : (n === 1 ? "x/" + d : n + "x/" + d); };
  const cands = [[l * fc, a], [l * fc * a, 1], [a, l * fc], [l * fc, a * a], [l * fc * 2, a], [l * fc, 2 * a]];
  const seen = {}, list = [];
  for (const [n, d] of cands) { const t = fr(n, d); if (!seen[t] && list.length < 4) { seen[t] = 1; list.push([n / d, t]); } }
  list.sort((p, q) => p[0] - q[0]);
  const ci = list.findIndex(z => Math.abs(z[0] - right) < 1e-12);
  const desc = (k, w) => k === 1 ? "the same " + w : k + " {x} the " + w;
  if (a === 1 && l === 1 && fc === 1) return genh8(s);
  return [HQ("Wire Y (area A, length l) extends by x under force F. Wire Z, of the same material, has " + desc(a, "area") + ", " + desc(l, "length") + " and carries " + desc(fc, "force") + ". Its extension is", list.map(z => z[1]), ci, "x = Fl/EA: {x} " + fc + " {x} " + l + " {div} " + a + " = " + fr(l * fc, a)),
    HQ("Star P is dimmer than Q but has a bigger parallax angle. So P is", ["closer, more luminous", "closer, less luminous", "further, more luminous", "further, less luminous"], 1, "bigger parallax = closer; closer but dimmer = less luminous")];
}
function genh11(s) {
  const pc = RIj(5, 60), lam = pick(1.2, 1.21), fr = pc / 100;
  const L = "1.2 {x} 10{^-4}";
  const opts = [L + " {x} ln(1/" + f(fr, 2) + ")", L + " {x} ln(" + f(1 - fr, 2) + "/" + f(fr, 2) + ")", "(1/" + L + ") {x} ln(1/" + f(fr, 2) + ")", "(1/" + L + ") {x} ln(" + f(1 - fr, 2) + "/" + f(fr, 2) + ")"];
  return [HQ("A light source viewed through a polarising filter is bright, then dark after the filter is turned. The light is", ["polarised, turned {pi}/2", "polarised, turned {pi}", "unpolarised, turned {pi}/2", "unpolarised, turned {pi}"], 0, "only polarised light can be blocked; a quarter turn does it"),
    HQ("Carbon-14 ({lam} = 1.2 {x} 10{^-4} year{^-1}): a fossil has " + pc + "% of its carbon-14 left. Its age in years is", opts, 2, "t = (1/{lam}) ln(N{sub0}/N) = " + sig(Math.log(1 / fr) / 1.2e-4, 2) + " years")];
}

const M={METAL:genmetal,BUTANE:genbutane,HUBBLE:genhubble,MAISIE:genmaisie,SUSP:gensusp,GALILEO:gengalileo,JUPITER:genjupiter,CARBON:gencarbon,MIX:genmix,EXIT:genexit,DONOW:gendonow,H8:genh8,H11:genh11};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['23p3']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  p = clng(instr(1,t,"{"));
  D1: while ((p>0)) {
    q = clng(instr(p,t,"}"));
    if ((q==0)) {
      break D1;
    }
    tok = mid(t,(p+1),((q-p)-1));
    rep = tok2(tok);
    t = cat(left(t,(p-1)),rep,mid(t,(q+1)));
    p = clng(instr((p+len(rep)),t,"{"));
  }
  __r = replace(t,"|",vbcr);
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  _sc0 = tok;
  if (false) {
  } else if ((_sc0=="x")) {
    __r = chrw(215);
  } else if ((_sc0=="div")) {
    __r = chrw(247);
  } else if ((_sc0=="deg")) {
    __r = chrw(176);
  } else if ((_sc0=="th")) {
    __r = chrw(952);
  } else if ((_sc0=="w")) {
    __r = chrw(969);
  } else if ((_sc0=="rho")) {
    __r = chrw(961);
  } else if ((_sc0=="mu")) {
    __r = chrw(956);
  } else if ((_sc0=="Ohm")) {
    __r = chrw(937);
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="D")) {
    __r = chrw(916);
  } else if ((_sc0=="sub0")) {
    __r = chrw(8320);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="23")) {
    __r = chrw(8532);
  } else if ((_sc0=="13")) {
    __r = chrw(8531);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="mdash")) {
    __r = chrw(8212);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="lam")) {
    __r = chrw(955);
  } else if ((_sc0=="eps")) {
    __r = chrw(949);
  } else if ((_sc0=="eta")) {
    __r = chrw(951);
  } else if ((_sc0=="phi")) {
    __r = chrw(966);
  } else if ((_sc0=="nu")) {
    __r = chrw(957);
  } else if ((_sc0=="alpha")) {
    __r = chrw(945);
  } else if ((_sc0=="beta")) {
    __r = chrw(946);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="frac14")) {
    __r = chrw(188);
  } else if ((_sc0=="sig")) {
    __r = chrw(963);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="lang")) {
    __r = chrw(10216);
  } else if ((_sc0=="rang")) {
    __r = chrw(10217);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else {
    __r = cat("{",tok,"}");
  }
  return __r;
}

function sup(e) {
  let i = 0, c = "", r = "", _ef1 = undefined, _sc0 = undefined, __r = "";
  F1: for (i = 1, _eF1 = len(e); i<=_eF1; i += 1) {
    c = mid(e,i,1);
    _sc0 = c;
    if (false) {
    } else if ((_sc0=="-")) {
      r = cat(r,chrw(8315));
    } else if ((_sc0=="+")) {
      r = cat(r,chrw(8314));
    } else if ((_sc0=="0")) {
      r = cat(r,chrw(8304));
    } else if ((_sc0=="1")) {
      r = cat(r,chrw(185));
    } else if ((_sc0=="2")) {
      r = cat(r,chrw(178));
    } else if ((_sc0=="3")) {
      r = cat(r,chrw(179));
    } else {
      r = cat(r,({'4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','t':'ᵗ','x':'ˣ','i':'ⁱ','k':'ᵏ','r':'ʳ','m':'ᵐ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','p':'ᵖ','s':'ˢ','y':'ʸ','(':'⁽',')':'⁾','=':'⁼'})[c]??c);
    }
  }
  __r = r;
  return __r;
}

function rd(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function f(x, dp) {
  dp = clng(dp);
  let v = 0, s = "", __r = "";
  v = rd(x,dp);
  if ((dp>0)) {
    s = format(abs(v),cat("0.",string(dp,"0")));
  } else {
    s = format(abs(v),"0");
  }
  if ((v<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function n(x) {
  let s = "", __r = "";
  s = format(abs(x),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function expo(x) {
  let __r = 0;
  __r = clng(int(((log(abs(x))/log(10))+0.000000001)));
  return __r;
}

function sci(x, sf) {
  sf = clng(sf);
  let e = 0, m = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  e = clng(expo(x));
  m = (x/Math.pow(10,e));
  if ((abs(rd(m,(sf-1)))>=10)) {
    m = (m/10);
    e = clng((e+1));
  }
  __r = cat(f(m,(sf-1))," ",chrw(215)," 10",sup(cstr(e)));
  return __r;
}

function sig(x, sf) {
  sf = clng(sf);
  let e = 0, dp = 0, k = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  if (((abs(x)<0.01)||(abs(x)>=10000))) {
    __r = sci(x,sf);
    return __r;
  }
  e = clng(expo(x));
  dp = clng(((sf-1)-e));
  if ((dp<=0)) {
    k = Math.pow(10,(((e-sf)+1)));
    __r = f(((sgn(x)*int(((abs(x)/k)+0.5)))*k),0);
  } else {
    __r = f(x,dp);
  }
  return __r;
}

function ri(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng((int(((((b-a)+1))*rnd()))+a));
  return __r;
}

function rs(a, b, st) {
  let __r = 0;
  __r = rd((a+(st*int((((int(((((b-a))/st)+0.5))+1))*rnd())))),6);
  return __r;
}

function deg2rad(d) {
  let __r = 0;
  __r = ((d*3.14159265358979)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

function gengrat(s) {
  let nl = 0, lam = 0, dg = 0, x = 0, dsp = 0, th0 = 0, th = 0, l2 = 0, verdict = "";
  nl = clng(pick(100,300,500,600));
  lam = clng(pick(405,520,532,633,650));
  dg = rs(1,3,0.05);
  dsp = (0.001/nl);
  th0 = asin(((lam*0.000000001)/dsp));
  x = (rd((((dg*tan(th0))*pick(1,1,1.08,0.92))*1000),0)/1000);
  th = ((atn((x/dg))*180)/3.14159265358979);
  l2 = (dsp*sin(deg2rad(th)));
  if (((abs(((l2*1000000000)-lam))/lam)<0.02)) {
    verdict = "consistent with the label";
  } else {
    verdict = "not consistent with the label";
  }
  sett(s,"QText",cat("A laser marked {lam} = ",lam," nm shines on a grating with ",nl," lines per mm. The first-order maximum is ",f((x*100),1)," cm from the central maximum on a screen ",f(dg,2)," m away.|","(a) Find {th}.   (b) Find the grating spacing d.   (c) Find {lam} and check it against the label."));
  setsteps(s,array(cat("(a) tan {th} = x/D = ",f(x,3)," {div} ",f(dg,2)," = ",f((x/dg),3),", {th} = ",f(th,2),"{deg}"),cat("(b) d = 1/(lines per metre) = 1 {div} ",nl," {x} 10{^3} = ",sci(dsp,3)," m"),"d sin {th} = n{lam} with n = 1",cat("(c) {lam} = ",sci(dsp,3)," {x} sin ",f(th,2),"{deg} = ",sci(l2,3)," m: ",verdict)));
}

function genbulb(s) {
  let e = 0, rin = 0, p = 0, vr = 0, rb = 0, i = 0, v = 0;
  e = clng(pick(6,9,12,24));
  rin = rs(0.2,2,0.1);
  p = clng(pick(5,10,21,36,40,60));
  vr = clng(e);
  rb = ((vr*vr)/p);
  i = (e/((rb+rin)));
  v = (i*rb);
  sett(s,"QText",cat("A battery (e.m.f. ",e," V, internal resistance ",f(rin,2)," {Ohm}) lights a bulb rated ",p," W at ",vr," V. Assume the bulb keeps its normal resistance.|","(a) Find the bulb's resistance.   (b) Find the current.   (c) Find the terminal p.d."));
  setsteps(s,array(cat("(a) P = V{^2}/R:  R = ",vr,"{^2} {div} ",p," = ",sig(rb,3)," {Ohm}"),"{eps} = I(R + r)",cat("(b) I = ",e," {div} (",sig(rb,3)," + ",f(rin,2),") = ",sig(i,3)," A"),cat("(c) V = IR = ",sig(i,3)," {x} ",sig(rb,3)," = ",sig(v,3)," V  (lost volts ",sig((e-v),2)," V)")));
}

function genlatent(s) {
  let v = 0, i = 0, tm = 0, dm = 0, w = 0, l = 0;
  v = clng(pick(6,12,24));
  i = rs(1,6,0.1);
  tm = rs(3,10,0.5);
  dm = rd(((((((v*i)*tm)*60)/2260000)*1000)*rs(1,1.1,0.01)),1);
  w = (((v*i)*tm)*60);
  l = (w/((dm/1000)));
  sett(s,"QText",cat("A ",v," V heater carrying ",f(i,1)," A keeps water boiling for ",f(tm,1)," minutes. The balance reading falls by ",f(dm,1)," g.|","(a) Find the energy supplied.   (b) Find L.   (c) Is the true value higher or lower?"));
  setsteps(s,array(cat("(a) W = VIt = ",v," {x} ",f(i,1)," {x} ",n((tm*60))," = ",sci(w,3)," J"),"{D}E = L{D}m",cat("(b) L = ",sci(w,3)," {div} ",f((dm/1000),4)," = ",sci(l,2)," J kg{^-1}"),"(c) Energy is lost to the surroundings, so the calculated L is too high: the true value is lower"));
}

function genyoung(s) {
  let ey = 0, l = 0, d = 0, a = 0, f1 = 0, f2 = 0, c = 0, x1 = 0, x2 = 0, gr = 0, e = 0;
  ey = (rs(0.8,2.2,0.05)*100000000000);
  l = rs(1.5,3,0.05);
  d = (rs(3,8,0.1)*0.0001);
  a = (((3.14159265358979*d)*d)/4);
  f1 = rs(3,10,1);
  f2 = rs(25,40,1);
  c = rs(0,0.3,0.05);
  x1 = rd(((((f1*l)/((ey*a)))*1000)+c),2);
  x2 = rd(((((f2*l)/((ey*a)))*1000)+c),2);
  gr = ((((x2-x1))/1000)/((f2-f1)));
  e = (l/((gr*a)));
  sett(s,"QText",cat("A wire ",f(l,2)," m long with diameter ",sci(d,3)," m is loaded. The best-fit line of extension {D}x against load F passes through (",n(f1)," N, ",f(x1,2)," mm) and (",n(f2)," N, ",f(x2,2)," mm).|","(a) Find the cross-sectional area.   (b) Find the gradient.   (c) Find the Young modulus."));
  setsteps(s,array(cat("(a) A = {pi}d{^2}/4 = {pi} {x} (",sci(d,3),"){^2} {div} 4 = ",sci(a,3)," m{^2}"),cat("(b) Gradient = (",f(x2,2)," {neg} ",f(x1,2),") {x} 10{^-3} {div} (",n(f2)," {neg} ",n(f1),") = ",sci(gr,3)," m N{^-1}"),"E = (F/A)/({D}x/l) = l/(A {x} gradient)",cat("(c) E = ",f(l,2)," {div} (",sci(a,3)," {x} ",sci(gr,3),") = ",sci(e,2)," Pa")));
}

function gentrolley(s) {
  let dv = 0, tb = 0, a = 0, ms = 0, tp = 0, w = 0, v = 0, k = 0;
  dv = pick(2,2.5,3,4);
  tb = clng(pick(100,200,250,500));
  a = rs(2,10,0.5);
  ms = rs(0.3,1.5,0.01);
  tp = ((dv*tb)/1000);
  w = ((2*3.14159265358979)/tp);
  v = ((a/100)*w);
  k = (((4*Math.pow(3.14159265358979,2))*ms)/((tp*tp)));
  sett(s,"QText",cat("A ",f(ms,2)," kg trolley oscillates between springs with amplitude ",f(a,1)," cm. On the data-logger trace one period covers ",n(dv)," divisions at ",tb," ms div{^-1}.|","(a) Find the period.   (b) Find the maximum velocity.   (c) Find the effective spring constant."));
  setsteps(s,array(cat("(a) T = ",n(dv)," {x} ",tb," ms = ",sig(tp,3)," s"),cat("{w} = 2{pi}/T = ",sig(w,3)," rad s{^-1}"),cat("(b) v(max) = A{w} = ",f((a/100),3)," {x} ",sig(w,3)," = ",sig(v,2)," m s{^-1}"),cat("(c) T = 2{pi}{sqrt}(m/k): k = 4{pi}{^2}m/T{^2} = 4{pi}{^2} {x} ",f(ms,2)," {div} ",sq(sig(tp,3)),"{^2} = ",sig(k,2)," N m{^-1}")));
}

function genneon(s) {
  let fr = 0, phi0 = 0, ek0 = 0, v = 0, eph = 0, ek = 0, phi = 0, metal = "";
  fr = (rs(5,7,0.01)*100000000000000);
  phi0 = (pick(3.36,3.68,3.84)*1E-19);
  ek0 = ((6.63E-34*fr)-phi0);
  if ((ek0<=0)) {
    fr = (((phi0+3E-20))/6.63E-34);
    ek0 = 3E-20;
  }
  v = (rd((sqr(((2*ek0)/9.11E-31))/100000),2)*100000);
  eph = (6.63E-34*fr);
  ek = (((0.5*9.11E-31)*v)*v);
  phi = (eph-ek);
  if ((abs(((phi*1E+19)-3.36))<=abs(((phi*1E+19)-3.68)))) {
    metal = "caesium";
  } else if ((abs(((phi*1E+19)-3.68))<=abs(((phi*1E+19)-3.84)))) {
    metal = "potassium";
  } else {
    metal = "sodium";
  }
  sett(s,"QText",cat("Light of frequency ",sci(fr,3)," Hz ejects electrons with maximum speed ",sci(v,3)," m s{^-1}. Work functions: caesium 3.36, potassium 3.68, sodium 3.84 {x} 10{^-19} J.|","(a) Find the photon energy.   (b) Find the maximum kinetic energy.   (c) Find the work function and identify the metal."));
  setsteps(s,array(cat("(a) E = hf = 6.63 {x} 10{^-34} {x} ",sci(fr,3)," = ",sci(eph,3)," J"),cat("(b) E(k) = {half}mv{^2} = {half} {x} 9.11 {x} 10{^-31} {x} (",sci(v,3),"){^2} = ",sci(ek,3)," J"),"hf = {phi} + E(k)max",cat("(c) {phi} = ",sci(eph,3)," {neg} ",sci(ek,3)," = ",sci(phi,3)," J: ",metal)));
}

function gencapd(s) {
  let v0 = 0, v = 0, tt = 0, rk = 0, cn = 0, tol = 0, ct = 0, c = 0, lo = 0, hi = 0, verdict = "";
  v0 = pick(6,9,12);
  tt = rs(10,60,1);
  rk = clng(pick(47,68,82,100));
  cn = clng(pick(100,220,330,470));
  tol = clng(pick(10,20));
  ct = ((cn*rs(0.75,1.3,0.01))*0.000001);
  v = rd((v0*exp(((-tt)/(((rk*1000)*ct))))),1);
  if ((v<=0)) {
    v = 0.1;
  }
  c = (tt/(((rk*1000)*log((v0/v)))));
  lo = (cn*((1-(tol/100))));
  hi = (cn*((1+(tol/100))));
  if ((((c*1000000)>=lo)&&((c*1000000)<=hi))) {
    verdict = "Yes: within the range";
  } else {
    verdict = "No: outside the range";
  }
  sett(s,"QText",cat("A capacitor marked ",cn," {mu}F {pm} ",tol,"% discharges through ",rk," k{Ohm}. A graph shows the p.d. falling from ",f(v0,1)," V to ",f(v,1)," V in ",n(tt)," s.|","(a) Find C.   (b) Find the stated range.   (c) Is the value within the range?"));
  setsteps(s,array("V = V{sub0}e^({neg}t/RC), so C = t/(R ln(V{sub0}/V))",cat("(a) C = ",n(tt)," {div} (",rk," {x} 10{^3} {x} ln(",f(v0,1),"/",f(v,1),")) = ",sig((c*1000000),3)," {mu}F"),cat("(b) ",cn," {pm} ",tol,"%: ",n(lo)," to ",n(hi)," {mu}F"),cat("(c) ",verdict)));
}

function genoil(s) {
  let vp = 0, dcm = 0, rho = 0, r = 0, vol = 0, ms = 0, nq = 0, e = 0, qc = 0;
  dcm = rs(1,2,0.05);
  rho = clng(pick(880,920,960));
  r = (rs(0.4,1,0.01)*0.000001);
  vol = (((4/3)*3.14159265358979)*Math.pow(r,3));
  ms = (rho*vol);
  nq = clng(ri(1,6));
  vp = rd((((((ms*g)*dcm)/100)/((nq*1.6E-19)))*rs(0.95,1.05,0.01)),(-1));
  e = (vp/((dcm/100)));
  qc = ((ms*g)/e);
  sett(s,"QText",cat("An oil drop (radius ",sci(r,3)," m, density ",rho," kg m{^-3}) is held at rest between plates ",f(dcm,2)," cm apart by a p.d. of ",n(vp)," V.|","(a) Find the mass of the drop.   (b) Find the field strength and the charge.   (c) How many electron charges is that?"));
  setsteps(s,array(cat("V = (4/3){pi}r{^3} = ",sci(vol,3)," m{^3}"),cat("(a) m = {rho}V = ",sci(ms,3)," kg"),cat("E = V/d = ",n(vp)," {div} ",f((dcm/100),4)," = ",sci(e,3)," V m{^-1}"),cat("(b) At rest: Eq = mg, so q = ",sci(ms,3)," {x} 9.81 {div} ",sci(e,3)," = ",sci(qc,3)," C"),cat("(c) N = q/e = ",sci(qc,3)," {div} 1.60 {x} 10{^-19} = ",f((qc/1.6E-19),2))));
}

function genwasher(s) {
  let d1 = 0, d2 = 0, uu = 0, tb = 0, t1 = 0, t2 = 0, t3 = 0, t4 = 0, t5 = 0, rho0 = 0, mg = 0, sm = 0, dd = 0, ps = 0, pd = 0, pa = 0, tm = 0, tmax = 0, tmin = 0, pt = 0, vw = 0, rho = 0, prho = 0, lo = 0, hi = 0, metal = "";
  d1 = rs(3,6,0.01);
  d2 = rd((d1*rs(0.4,0.7,0.01)),2);
  uu = 0.02;
  tb = rs(2,5,0.1);
  t1 = rd((tb+rs((-0.2),0.2,0.1)),1);
  t2 = rd((tb+rs((-0.2),0.2,0.1)),1);
  t3 = rd((tb+rs((-0.2),0.2,0.1)),1);
  t4 = rd((tb+rs((-0.2),0.2,0.1)),1);
  t5 = rd((tb+rs((-0.2),0.2,0.1)),1);
  rho0 = (pick(6.9,7.9)*rs(0.99,1.01,0.01));
  mg = rd(((((((rho0*3.14159265358979)/4)*((d1+d2)))*((d1-d2)))*tb)/10),1);
  sm = (d1+d2);
  dd = (d1-d2);
  ps = (((2*uu)/sm)*100);
  pd = (((2*uu)/dd)*100);
  pa = (ps+pd);
  tm = ((((((t1+t2)+t3)+t4)+t5))/5);
  tmax = t1;
  if ((t2>tmax)) {
    tmax = t2;
  }
  if ((t3>tmax)) {
    tmax = t3;
  }
  if ((t4>tmax)) {
    tmax = t4;
  }
  if ((t5>tmax)) {
    tmax = t5;
  }
  tmin = t1;
  if ((t2<tmin)) {
    tmin = t2;
  }
  if ((t3<tmin)) {
    tmin = t3;
  }
  if ((t4<tmin)) {
    tmin = t4;
  }
  if ((t5<tmin)) {
    tmin = t5;
  }
  pt = (((((tmax-tmin))/2)/tm)*100);
  vw = (((((3.14159265358979/4)*sm)*dd)*tm)/10);
  rho = (mg/vw);
  prho = (pa+pt);
  lo = (rho*((1-(prho/100))));
  hi = (rho*((1+(prho/100))));
  if ((((lo<=6.9)&&(6.9<=hi))&&(!(((lo<=7.9)&&(7.9<=hi)))))) {
    metal = "iron";
  } else if ((((lo<=7.9)&&(7.9<=hi))&&(!(((lo<=6.9)&&(6.9<=hi)))))) {
    metal = "steel";
  } else if (((lo<=6.9)&&(6.9<=hi))) {
    metal = "cannot tell";
  } else {
    metal = "neither";
  }
  sett(s,"QText",cat("A washer has d{sub1} = ",f(d1,2)," {pm} ",f(uu,2)," cm and d{sub2} = ",f(d2,2)," {pm} ",f(uu,2)," cm, thickness readings ",f(t1,1),", ",f(t2,1),", ",f(t3,1),", ",f(t4,1),", ",f(t5,1)," mm, and mass ",f(mg,1)," g. A = ({pi}/4)(d{sub1} + d{sub2})(d{sub1} {neg} d{sub2}). Iron 6.9, steel 7.9 g cm{^-3}.|","(a) Find the % uncertainty in A.   (b) Find the density.   (c) Iron or steel?"));
  setsteps(s,array(cat("(d{sub1} + d{sub2}) = ",f(sm,2)," {pm} ",f((2*uu),2),": ",sig(ps,2),"%;  (d{sub1} {neg} d{sub2}) = ",f(dd,2)," {pm} ",f((2*uu),2),": ",sig(pd,2),"%"),cat("(a) Product: % in A = ",sig(ps,2)," + ",sig(pd,2)," = ",sig(pa,2),"%"),cat("Mean t = ",f(tm,2)," mm;  half range = ",f((((tmax-tmin))/2),2)," mm = ",sig(pt,2),"%"),cat("(b) V = ({pi}/4) {x} ",f(sm,2)," {x} ",f(dd,2)," {x} ",f((tm/10),3)," = ",sig(vw,3)," cm{^3};  {rho} = ",f(mg,1)," {div} ",sig(vw,3)," = ",sig(rho,3)," g cm{^-3}"),cat("(c) % in {rho} = ",sig(prho,2),"%: range ",f(lo,2)," to ",f(hi,2)," g cm{^-3}, so ",metal)));
}

function genmix(s) {
  let tp = 0, a0 = 0, k = 0, t2 = 0, tt = 0, res = 0, vl = 0, ms = 0, e = 0, pa = 0, pb = 0, tc = 0, rk = 0;
  tp = rs(0.8,4,0.05);
  sett(s,"Q1",cat("A simple pendulum has period ",f(tp,2)," s. Find its length."));
  sett(s,"Ans1",cat("l = gT{^2}/4{pi}{^2} = 9.81 {x} ",f(tp,2),"{^2} {div} 4{pi}{^2} = ",sig((((g*tp)*tp)/((4*Math.pow(3.14159265358979,2)))),3)," m"));
  a0 = rs(10,30,0.5);
  k = rs(0.1,0.4,0.01);
  t2 = rs(1,3,0.1);
  tt = rs(2,20,0.5);
  sett(s,"Q2",cat("A = A{sub0}e^({neg}kt/T) with A{sub0} = ",f(a0,1)," cm, k = ",f(k,2),", T = ",f(t2,1)," s. Find A at t = ",f(tt,1)," s."));
  sett(s,"Ans2",cat("A = ",f(a0,1)," {x} e^({neg}",f(k,2)," {x} ",f(tt,1),"/",f(t2,1),") = ",sig((a0*exp((((-k)*tt)/t2))),3)," cm"));
  res = pick(1,0.1,0.01);
  vl = rs(2,50,0.1);
  sett(s,"Q3",cat("A thickness of about ",f(vl,1)," mm is measured with an instrument of resolution ",n(res)," mm. Find the % uncertainty."));
  sett(s,"Ans3",cat("{pm} ",n((res/2))," mm {div} ",f(vl,1)," {x} 100 = ",sig((((res/2)/vl)*100),2),"%"));
  ms = (rs(1,9,0.01)*Math.pow(10,ri((-15),(-13))));
  e = (rs(1,5,0.01)*100000);
  sett(s,"Q4",cat("A charged drop of mass ",sci(ms,3)," kg is held at rest in a field of ",sci(e,3)," V m{^-1}. Find its charge."));
  sett(s,"Ans4",cat("q = mg/E = ",sci(ms,3)," {x} 9.81 {div} ",sci(e,3)," = ",sci(((ms*g)/e),3)," C"));
  pa = rs(0.5,5,0.1);
  pb = rs(0.5,5,0.1);
  sett(s,"Q5",cat("{rho} = m/(At). % uncertainty in A is ",f(pa,1),"% and in t is ",f(pb,1),"%; m is exact. Find the % uncertainty in {rho}."));
  sett(s,"Ans5",cat(f(pa,1)," + ",f(pb,1)," = ",f((pa+pb),1),"%"));
  tc = rs(2,60,0.5);
  rk = clng(pick(10,47,82,100));
  sett(s,"Q6",cat("A capacitor discharging through ",rk," k{Ohm} has time constant ",f(tc,1)," s. Find C."));
  sett(s,"Ans6",cat("C = RC/R = ",f(tc,1)," {div} (",rk," {x} 10{^3}) = ",sig(((tc/((rk*1000)))*1000000),3)," {mu}F"));
}

function genexit(s) {
  let e = 0, rin = 0, rl = 0, fr = 0, v = 0, a = 0, tp = 0;
  e = clng(pick(6,9,12));
  rin = rs(0.2,2,0.1);
  rl = rs(1,20,0.1);
  sett(s,"Q1",cat("A ",e," V cell with internal resistance ",f(rin,2)," {Ohm} drives a ",f(rl,1)," {Ohm} load. Find the terminal p.d."));
  sett(s,"Ans1",cat("I = ",e," {div} (",f(rl,1)," + ",f(rin,2),") = ",sig((e/((rl+rin))),3)," A;  V = IR = ",sig(((e*rl)/((rl+rin))),3)," V"));
  fr = (rs(6,9,0.01)*100000000000000);
  v = (rs(2,6,0.01)*100000);
  sett(s,"Q2",cat("Light of ",sci(fr,3)," Hz ejects electrons at up to ",sci(v,3)," m s{^-1}. Find the work function."));
  sett(s,"Ans2",cat("{phi} = hf {neg} {half}mv{^2} = ",sci((6.63E-34*fr),3)," {neg} ",sci((((0.5*9.11E-31)*v)*v),3)," = ",sci(((6.63E-34*fr)-(((0.5*9.11E-31)*v)*v)),3)," J"));
  a = rs(2,10,0.5);
  tp = rs(0.3,2,0.05);
  sett(s,"Q3",cat("A trolley oscillates with amplitude ",f(a,1)," cm and period ",f(tp,2)," s. Find its maximum speed."));
  sett(s,"Ans3",cat("v = 2{pi}A/T = 2{pi} {x} ",f((a/100),3)," {div} ",f(tp,2)," = ",sig(((((2*3.14159265358979)*a)/100)/tp),2)," m s{^-1}"));
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  const n = pick(100, 200, 300, 500, 600), V = pick(6, 12, 24), P = pick(5, 12, 24, 36, 40, 48, 60), T = RSj(0.3, 2, 0.05);
  const q4 = pick(["What is the resolution of a metre rule?", "1 mm (so uncertainty {pm} 0.5 mm per reading)"], ["What is the resolution of a micrometer?", "0.01 mm (so uncertainty {pm} 0.005 mm per reading)"], ["What is the resolution of vernier calipers?", "0.1 mm (some read to 0.02 mm)"]);
  const R = pick(10, 22, 47, 82, 100, 220), C = pick(47, 100, 220, 470, 1000);
  return DN([["A grating has " + n + " lines per mm. Find the slit spacing d in metres.", "d = 1 {div} " + n * 1000 + " = " + sci(1 / (n * 1000), 3) + " m"],
    ["A " + V + " V, " + P + " W bulb: find its resistance.", "R = V{^2}/P = " + V * V + " {div} " + P + " = " + sig(V * V / P, 3) + " {Ohm}"],
    ["A trolley oscillates with period " + f(T, 2) + " s. Find {w}.", "{w} = 2{pi}/T = " + sig(2 * PIc / T, 3) + " rad s{^-1}"], q4,
    ["Find the time constant for " + R + " k{Ohm} and " + C + " {mu}F.", "RC = " + R * 1000 + " {x} " + C + " {x} 10{^-6} = " + sig(R * C / 1000, 3) + " s"]]);
}

const M={GRAT:gengrat,BULB:genbulb,LATENT:genlatent,YOUNG:genyoung,TROLLEY:gentrolley,NEON:genneon,CAPD:gencapd,OIL:genoil,WASHER:genwasher,MIX:genmix,EXIT:genexit,DONOW:gendonow};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['24p1']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  p = clng(instr(1,t,"{"));
  D1: while ((p>0)) {
    q = clng(instr(p,t,"}"));
    if ((q==0)) {
      break D1;
    }
    tok = mid(t,(p+1),((q-p)-1));
    rep = tok2(tok);
    t = cat(left(t,(p-1)),rep,mid(t,(q+1)));
    p = clng(instr((p+len(rep)),t,"{"));
  }
  __r = replace(t,"|",vbcr);
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  _sc0 = tok;
  if (false) {
  } else if ((_sc0=="x")) {
    __r = chrw(215);
  } else if ((_sc0=="div")) {
    __r = chrw(247);
  } else if ((_sc0=="deg")) {
    __r = chrw(176);
  } else if ((_sc0=="th")) {
    __r = chrw(952);
  } else if ((_sc0=="w")) {
    __r = chrw(969);
  } else if ((_sc0=="rho")) {
    __r = chrw(961);
  } else if ((_sc0=="mu")) {
    __r = chrw(956);
  } else if ((_sc0=="Ohm")) {
    __r = chrw(937);
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="D")) {
    __r = chrw(916);
  } else if ((_sc0=="sub0")) {
    __r = chrw(8320);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="23")) {
    __r = chrw(8532);
  } else if ((_sc0=="13")) {
    __r = chrw(8531);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="mdash")) {
    __r = chrw(8212);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="lam")) {
    __r = chrw(955);
  } else if ((_sc0=="eps")) {
    __r = chrw(949);
  } else if ((_sc0=="eta")) {
    __r = chrw(951);
  } else if ((_sc0=="phi")) {
    __r = chrw(966);
  } else if ((_sc0=="nu")) {
    __r = chrw(957);
  } else if ((_sc0=="alpha")) {
    __r = chrw(945);
  } else if ((_sc0=="beta")) {
    __r = chrw(946);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="frac14")) {
    __r = chrw(188);
  } else if ((_sc0=="sig")) {
    __r = chrw(963);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="lang")) {
    __r = chrw(10216);
  } else if ((_sc0=="rang")) {
    __r = chrw(10217);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else {
    __r = cat("{",tok,"}");
  }
  return __r;
}

function sup(e) {
  let i = 0, c = "", r = "", _ef1 = undefined, _sc0 = undefined, __r = "";
  F1: for (i = 1, _eF1 = len(e); i<=_eF1; i += 1) {
    c = mid(e,i,1);
    _sc0 = c;
    if (false) {
    } else if ((_sc0=="-")) {
      r = cat(r,chrw(8315));
    } else if ((_sc0=="+")) {
      r = cat(r,chrw(8314));
    } else if ((_sc0=="0")) {
      r = cat(r,chrw(8304));
    } else if ((_sc0=="1")) {
      r = cat(r,chrw(185));
    } else if ((_sc0=="2")) {
      r = cat(r,chrw(178));
    } else if ((_sc0=="3")) {
      r = cat(r,chrw(179));
    } else {
      r = cat(r,({'4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','t':'ᵗ','x':'ˣ','i':'ⁱ','k':'ᵏ','r':'ʳ','m':'ᵐ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','p':'ᵖ','s':'ˢ','y':'ʸ','(':'⁽',')':'⁾','=':'⁼'})[c]??c);
    }
  }
  __r = r;
  return __r;
}

function rd(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function f(x, dp) {
  dp = clng(dp);
  let v = 0, s = "", __r = "";
  v = rd(x,dp);
  if ((dp>0)) {
    s = format(abs(v),cat("0.",string(dp,"0")));
  } else {
    s = format(abs(v),"0");
  }
  if ((v<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function n(x) {
  let s = "", __r = "";
  s = format(abs(x),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function expo(x) {
  let __r = 0;
  __r = clng(int(((log(abs(x))/log(10))+0.000000001)));
  return __r;
}

function sci(x, sf) {
  sf = clng(sf);
  let e = 0, m = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  e = clng(expo(x));
  m = (x/Math.pow(10,e));
  if ((abs(rd(m,(sf-1)))>=10)) {
    m = (m/10);
    e = clng((e+1));
  }
  __r = cat(f(m,(sf-1))," ",chrw(215)," 10",sup(cstr(e)));
  return __r;
}

function sig(x, sf) {
  sf = clng(sf);
  let e = 0, dp = 0, k = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  if (((abs(x)<0.01)||(abs(x)>=10000))) {
    __r = sci(x,sf);
    return __r;
  }
  e = clng(expo(x));
  dp = clng(((sf-1)-e));
  if ((dp<=0)) {
    k = Math.pow(10,(((e-sf)+1)));
    __r = f(((sgn(x)*int(((abs(x)/k)+0.5)))*k),0);
  } else {
    __r = f(x,dp);
  }
  return __r;
}

function ri(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng((int(((((b-a)+1))*rnd()))+a));
  return __r;
}

function rs(a, b, st) {
  let __r = 0;
  __r = rd((a+(st*int((((int(((((b-a))/st)+0.5))+1))*rnd())))),6);
  return __r;
}

function deg2rad(d) {
  let __r = 0;
  __r = ((d*3.14159265358979)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

function genlift(s) {
  let ms = 0, ac = 0, dn = false, rr = 0, w = 0, dw = "", law = "", sg = "", feel = "";
  ms = rs(40,95,1);
  ac = rs(0.5,3,0.1);
  dn = ((rnd()<0.5));
  w = (ms*g);
  if (dn) {
    rr = (ms*((g-ac)));
    dw = "downwards";
    law = "(b) Taking down as positive: mg {neg} R = ma";
    sg = "{neg}";
    feel = "R < W: the person feels lighter";
  } else {
    rr = (ms*((g+ac)));
    dw = "upwards";
    law = "(b) Taking up as positive: R {neg} mg = ma";
    sg = "+";
    feel = "R > W: the person feels heavier";
  }
  sett(s,"QText",cat("A person of mass ",n(ms)," kg stands in a lift that is accelerating ",dw," at ",f(ac,1)," m s{^-2}.|","(a) Find the person's weight.   (b) Write Newton's second law for the person.   (c) Find the normal reaction R."));
  setsteps(s,array(cat("(a) W = mg = ",n(ms)," {x} 9.81 = ",sig(w,3)," N"),law,cat("(c) R = ",n(ms)," {x} (9.81 ",sg," ",f(ac,1),") = ",sig(rr,3)," N"),feel));
}

function genbus(s) {
  let l = 0, wb = 0, wg = 0, dg = 0, wr = 0, dr = 0, ag = 0, br = 0, wt = 0, y = 0;
  D1: do {
    l = rs(8,12,0.5);
    wb = rs(20000,40000,1000);
    wg = rs(15000,35000,1000);
    dg = rs(1,2,0.5);
    wr = rs(4000,12000,100);
    dr = rs(0.5,1.5,0.5);
    ag = ((l/2)-dg);
    br = ((l/2)-dr);
  } while (!((((wg*ag)-(wr*br))>(0.1*(((wb+wg)+wr))))));
  wt = ((wb+wg)+wr);
  y = ((((wg*ag)-(wr*br)))/wt);
  sett(s,"QText",cat("A uniform bus (",f(l,1)," m long, weight ",n(wb)," N) balances on a pivot y from its centre. Gold of weight ",n(wg)," N acts ",f(dg,1)," m from the front end; robbers of weight ",n(wr)," N act ",f(dr,1)," m from the back end. The pivot is between the centre and the gold.|","(a) Find the distances of the gold and robbers from the centre.   (b) Take moments about the pivot.   (c) Find y."));
  setsteps(s,array(cat("(a) Centre is ",f((l/2),2)," m from each end: gold ",f(ag,2)," m, robbers ",f(br,2)," m from the centre"),cat("(b) Clockwise = anticlockwise: ",n(wb),"y + ",n(wr),"(",f(br,2)," + y) = ",n(wg),"(",f(ag,2)," {neg} y)"),cat(n(wt),"y = ",n((wg*ag))," {neg} ",n((wr*br))," = ",n(((wg*ag)-(wr*br)))),cat("(c) y = ",n(((wg*ag)-(wr*br)))," {div} ",n(wt)," = ",f(y,2)," m")));
}

function gennscable(s) {
  let dcm = 0, lkm = 0, rho = 0, pmw = 0, vkv = 0, i = 0, a = 0, rc = 0, pl = 0, eff = 0;
  dcm = rs(5,20,1);
  lkm = rs(100,800,10);
  rho = pick(0.000000017,0.000000028);
  pmw = rs(200,2000,100);
  vkv = clng(pick(132,275,400,500,800,1100));
  i = ((pmw*1000000)/((vkv*1000)));
  a = (3.14159265358979*Math.pow(((dcm/200)),2));
  rc = (((rho*lkm)*1000)/a);
  pl = ((i*i)*rc);
  eff = (((((pmw*1000000)-pl))/((pmw*1000000)))*100);
  sett(s,"QText",cat("A cable ",n(dcm)," cm in diameter and ",n(lkm)," km long (resistivity ",sci(rho,2)," {Ohm} m) carries ",n(pmw)," MW at ",vkv," kV.|","(a) Find the current.   (b) Find the cable's resistance.   (c) Find the power lost and the efficiency."));
  setsteps(s,array(cat("(a) P = VI: I = ",n(pmw)," {x} 10{^6} {div} ",vkv," {x} 10{^3} = ",sig(i,3)," A"),cat("A = {pi}r{^2} = {pi} {x} ",f((dcm/200),4),"{^2} = ",sig(a,3)," m{^2}"),cat("(b) R = {rho}l/A = ",sci(rho,2)," {x} ",n((lkm*1000))," {div} ",sig(a,3)," = ",sig(rc,3)," {Ohm}"),cat("P(lost) = I{^2}R = ",sq(sig(i,3)),"{^2} {x} ",sig(rc,3)," = ",sci(pl,3)," W"),cat("(c) Efficiency = (",n(pmw)," {x} 10{^6} {neg} ",sci(pl,3),") {div} ",n(pmw)," {x} 10{^6} = ",f(eff,2),"%")));
}

function genanti(s) {
  let k = 0, nm = "", tw = "", ms = 0, e = 0, mev = 0;
  k = clng(ri(0,3));
  nm = choose((k+1),"An antiproton","A positron","An antineutron","An antimuon");
  tw = choose((k+1),"a proton","an electron","a neutron","a muon");
  ms = choose((k+1),1.67E-27,9.11E-31,1.675E-27,1.88E-28);
  e = (ms*9E+16);
  mev = (e/0.00000000000016);
  sett(s,"QText",cat(nm," has the same mass as ",tw,", ",sci(ms,3)," kg. A particle{ndash}antiparticle pair is to be created in a head-on collision of two identical beams.|","(a) Find the rest energy in J.   (b) Convert it to MeV.   (c) Find the minimum energy each beam must supply."));
  setsteps(s,array(cat("(a) E = mc{^2} = ",sci(ms,3)," {x} (3.00 {x} 10{^8}){^2} = ",sci(e,3)," J"),cat("(b) ",sci(e,3)," {div} 1.60 {x} 10{^-13} = ",sig(mev,3)," MeV, so m = ",sig(mev,3)," MeV/c{^2}"),cat("The pair needs 2 {x} ",sig(mev,3)," = ",sig((2*mev),3)," MeV"),cat("(c) Each beam supplies half: at least ",sig(mev,3)," MeV")));
}

function genbulb(s) {
  let v = 0, p = 0, c = 0, rb = 0, tau = 0;
  v = pick(1.5,3,6,12);
  p = pick(0.25,0.5,1,2,3,6);
  c = pick(0.47,1,1.2,2.2,4.7);
  rb = ((v*v)/p);
  tau = (rb*c);
  sett(s,"QText",cat("A filament bulb is labelled '",f(v,1)," V, ",f(p,2)," W'. It is connected in series with an uncharged ",f(c,2)," F capacitor across a ",f(v,1)," V supply.|","(a) Find the bulb's resistance.   (b) Find the initial current.   (c) Find the time constant. How long until the bulb is effectively out?"));
  setsteps(s,array(cat("(a) P = V{^2}/R: R = ",f(v,1),"{^2} {div} ",f(p,2)," = ",sig(rb,3)," {Ohm}"),cat("(b) At first V(C) = 0, so the bulb has ",f(v,1)," V: I = ",f(v,1)," {div} ",sig(rb,3)," = ",sig((v/rb),3)," A"),cat("(c) RC = ",sig(rb,3)," {x} ",f(c,2)," = ",sig(tau,3)," s"),cat("Exponential decay: about 5RC = ",sig((5*tau),2)," s")));
}

function genalpha(s) {
  let ek = 0, z = 0, r = 0, pm = 0;
  ek = (rs(3,9,0.1)*0.0000000000001);
  z = clng(pick(47,50,79,82));
  r = (((((8990000000*z)*1.6E-19)*2)*1.6E-19)/ek);
  pm = sqr((((2*4)*1.66E-27)*ek));
  sett(s,"QText",cat("An alpha particle with kinetic energy ",sci(ek,2)," J travels directly towards a nucleus with ",z," protons.|","(a) Find the distance of closest approach.   (b) Find the alpha particle's mass.   (c) Find its initial momentum."));
  setsteps(s,array(cat("At closest approach E(k) = kQq/r, with Q = ",z,"e and q = 2e"),cat("(a) r = 8.99 {x} 10{^9} {x} ",z," {x} 1.6 {x} 10{^-19} {x} 2 {x} 1.6 {x} 10{^-19} {div} ",sci(ek,2)," = ",sci(r,3)," m"),"(b) m = 4u = 4 {x} 1.66 {x} 10{^-27} = 6.64 {x} 10{^-27} kg",cat("(c) E(k) = p{^2}/2m: p = {sqrt}(2 {x} 6.64 {x} 10{^-27} {x} ",sci(ek,2),") = ",sci(pm,3)," kg m s{^-1}")));
}

function gentrain(s) {
  let vk = 0, tt = 0, spec = 0, v = 0, ac = 0, dist = 0, verdict = "";
  vk = clng(pick(180,200,250,300,320,360));
  tt = rs(200,700,10);
  spec = clng(pick(20,30,40,50));
  v = (vk/3.6);
  ac = (v/tt);
  dist = (((0.5*v)*tt)/1000);
  if ((dist<=spec)) {
    verdict = cat("less than ",spec," km, so it meets the specification");
  } else {
    verdict = cat("more than ",spec," km, so it fails");
  }
  sett(s,"QText",cat("A train accelerates uniformly from rest to ",vk," km h{^-1} in ",n(tt)," s. The specification says this must take less than ",spec," km of track.|","(a) Convert the speed to m s{^-1}.   (b) Find the acceleration.   (c) Find the distance. Does it meet the specification?"));
  setsteps(s,array(cat("(a) ",vk," {x} 1000 {div} 3600 = ",sig(v,3)," m s{^-1}"),cat("(b) a = v/t = ",sig(v,3)," {div} ",n(tt)," = ",sig(ac,2)," m s{^-2}"),cat("s = area under v{ndash}t graph = {half} {x} ",sig(v,3)," {x} ",n(tt)),cat("(c) s = ",sig(dist,3)," km: ",verdict)));
}

function gencurve(s) {
  let v1 = 0, r1 = 0, v2 = 0, r2 = 0, ac = 0;
  v1 = clng(pick(100,120,150,200));
  r1 = rs(500,2500,100);
  v2 = clng(pick(250,300,320,360));
  r2 = (r1*Math.pow(((v2/v1)),2));
  ac = (Math.pow(((v2/3.6)),2)/r2);
  sett(s,"QText",cat("At ",v1," km h{^-1} the minimum safe radius of a curve is ",n(r1)," m. The maximum sideways force from the rails is the same at any speed.|","(a) What stays constant?   (b) Find the minimum safe radius at ",v2," km h{^-1}.   (c) Find the centripetal acceleration at that radius."));
  setsteps(s,array("(a) F = mv{^2}/r is fixed, so v{^2}/r is constant",cat("(b) r = ",n(r1)," {x} (",v2,"/",v1,"){^2} = ",sig(r2,3)," m"),cat(v2," km h{^-1} = ",sig((v2/3.6),3)," m s{^-1}"),cat("(c) a = v{^2}/r = ",sq(sig((v2/3.6),3)),"{^2} {div} ",sig(r2,3)," = ",sig(ac,2)," m s{^-2}")));
}

function genmix(s) {
  let nr = 0, tt = 0, p = 0, t2 = 0, ep = 0, d = 0, fa = 0, fb = 0, vb = 0, pb = 0, ms = 0, ac = 0;
  nr = rs(2,20,0.5);
  tt = rs(10,60,1);
  sett(s,"Q1",cat("A roundabout completes ",f(nr,1)," revolutions in ",n(tt)," s. Find its angular velocity."));
  sett(s,"Ans1",cat("{w} = ",f(nr,1)," {x} 2{pi} {div} ",n(tt)," = ",sig((((nr*2)*3.14159265358979)/tt),3)," rad s{^-1}"));
  p = rs(2,10,0.1);
  t2 = rs(0.5,3,0.1);
  ep = rd(((p*t2)*rs(0.3,0.8,0.01)),2);
  sett(s,"Q2",cat("A ",f(p,1)," W motor drives a toy car up a slope for ",f(t2,1)," s; it gains ",f(ep,2)," J of g.p.e. at constant speed. Find the work done against resistance."));
  sett(s,"Ans2",cat("Pt {neg} {D}E(p) = ",f(p,1)," {x} ",f(t2,1)," {neg} ",f(ep,2)," = ",f(((p*t2)-ep),2)," J"));
  d = rs(0.5,10,0.5);
  sett(s,"Q3",cat("Air breaks down at 3.0 {x} 10{^6} V m{^-1}. Find the p.d. needed for a spark across a ",f(d,1)," mm gap."));
  sett(s,"Ans3",cat("V = Ed = 3.0 {x} 10{^6} {x} ",f((d/1000),4)," = ",n(((3000000*d)/1000))," V"));
  fa = pick(2,3,4,0.5);
  fb = pick(2,3,0.5);
  sett(s,"Q4",cat("The charge on one sphere is multiplied by ",n(fa)," and their separation by ",n(fb),". By what factor does the force change?"));
  sett(s,"Ans4",cat("F {prop} Q{sub1}Q{sub2}/r{^2}: ",n(fa)," {div} ",n(fb),"{^2} = ",n(rd((fa/Math.pow(fb,2)),6))));
  vb = pick(3,6,12,230);
  pb = pick(1,5,24,60);
  sett(s,"Q5",cat("Find the resistance of a bulb rated ",f(vb,1)," V, ",f(pb,2)," W."));
  sett(s,"Ans5",cat("R = V{^2}/P = ",f(vb,1),"{^2} {div} ",f(pb,2)," = ",sig(((vb*vb)/pb),3)," {Ohm}"));
  ms = rs(40,95,1);
  ac = rs(0.5,3,0.1);
  sett(s,"Q6",cat("A ",n(ms)," kg person is in a lift accelerating upwards at ",f(ac,1)," m s{^-2}. Find the normal reaction."));
  sett(s,"Ans6",cat("R = m(g + a) = ",n(ms)," {x} ",f((9.81+ac),2)," = ",sig((ms*((g+ac))),3)," N"));
}

function genexit(s) {
  let ms = 0, ac = 0, vk = 0, tt = 0, pm = 0, vk2 = 0, rc = 0, i = 0;
  ms = rs(40,95,1);
  ac = rs(0.5,3,0.1);
  sett(s,"Q1",cat("A ",n(ms)," kg person is in a lift accelerating downwards at ",f(ac,1)," m s{^-2}. Find the normal reaction."));
  sett(s,"Ans1",cat("R = m(g {neg} a) = ",n(ms)," {x} ",f((9.81-ac),2)," = ",sig((ms*((g-ac))),3)," N"));
  vk = clng(pick(180,200,250,300));
  tt = rs(200,700,10);
  sett(s,"Q2",cat("A train reaches ",vk," km h{^-1} from rest in ",n(tt)," s. Find its acceleration and the distance travelled."));
  sett(s,"Ans2",cat("a = ",sig((vk/3.6),3)," {div} ",n(tt)," = ",sig(((vk/3.6)/tt),2)," m s{^-2};  s = {half}vt = ",sig(((((0.5*vk)/3.6)*tt)/1000),3)," km"));
  pm = rs(200,2000,100);
  vk2 = clng(pick(275,400,800));
  rc = rs(0.2,2,0.01);
  i = ((pm*1000000)/((vk2*1000)));
  sett(s,"Q3",cat(n(pm)," MW is transmitted at ",vk2," kV through a cable of resistance ",f(rc,3)," {Ohm}. Find the power lost."));
  sett(s,"Ans3",cat("I = P/V = ",sig(i,3)," A;  I{^2}R = ",sq(sig(i,3)),"{^2} {x} ",f(rc,3)," = ",sci(((i*i)*rc),3)," W"));
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  const m = RIj(45, 110), F = RIj(5, 60) * 1000, d = RSj(1, 6, 0.5), P = RIj(5, 30) * 100, V = pick(132, 275, 400), kmh = RIj(20, 80) * 5;
  const bv = pick(1.5, 3, 6, 12), bp = pick(0.3, 0.5, 1.2, 2.4, 6);
  return DN([["Find the weight of a person of mass " + m + " kg.", "W = mg = " + m + " {x} 9.81 = " + sig(m * 9.81, 3) + " N"],
    ["A load of " + F + " N acts " + f(d, 1) + " m from a pivot. Find its moment.", F + " {x} " + f(d, 1) + " = " + sig(F * d, 3) + " N m"],
    [P + " MW is transmitted at " + V + " kV. Find the current.", "I = P/V = " + P + " {x} 10{^6} {div} " + V + " {x} 10{^3} = " + sig(P * 1000 / V, 3) + " A"],
    ["Convert " + kmh + " km h{^-1} to m s{^-1}.", kmh + " {div} 3.6 = " + sig(kmh / 3.6, 3) + " m s{^-1}"],
    ["Find the resistance of a " + bv + " V, " + bp + " W bulb.", "R = V{^2}/P = " + sig(bv * bv, 3) + " {div} " + bp + " = " + sig(bv * bv / bp, 3) + " {Ohm}"]]);
}
function genh5(s) {
  const m = RIj(50, 95), a = RSj(0.5, 3, 0.5), up = pick(true, false);
  const W = m + " {x} 9.81", A = m + " {x} " + f(a, 1);
  return [HQ("A " + m + " kg person is in a lift accelerating " + (up ? "upwards" : "downwards") + " at " + f(a, 1) + " m s{^-2}. The normal reaction (in N) is", [W, A, "(" + W + ") + (" + A + ")", "(" + W + ") {neg} (" + A + ")"], up ? 2 : 3, up ? "R {neg} mg = ma" : "mg {neg} R = ma"),
    HQ("An object is thrown upwards at u and takes time t to reach its highest point. Which could NOT give the maximum height s?", ["s = ut {neg} {half}gt{^2}", "s = ut", "s = ut/2", "s = u{^2}/2g"], 1, "it ignores the deceleration")];
}
function genh11(s) {
  const q = pick(1, 2, 3, 4), r = pick(1, 2, 3), qd = pick(["doubled", 2], ["tripled", 3], ["halved", 0.5]), rd = pick(["doubled", 2], ["tripled", 3], ["halved", 0.5]);
  const right = qd[1] / (rd[1] * rd[1]);
  if (Math.abs(right - 1) < 1e-9 && qd[1] === 1) return genh11(s);
  const fm = x => { const fr = [[1, 1], [1, 2], [1, 3], [1, 4], [1, 9], [2, 1], [3, 1], [4, 1], [9, 1], [2, 9], [3, 4], [1, 18], [1, 12], [4, 3], [8, 1], [12, 1], [1, 6], [1, 8], [2, 3], [3, 2], [9, 4], [1, 27], [27, 1], [9, 2], [2, 27], [1, 36], [36, 1], [6, 1], [18, 1], [4, 9], [1, 16], [16, 1]].find(([n, d]) => Math.abs(n / d - x) < 1e-9); return fr ? (fr[1] === 1 ? (fr[0] === 1 ? "F" : fr[0] + "F") : (fr[0] === 1 ? "F/" + fr[1] : fr[0] + "F/" + fr[1])) : sig(x, 2) + "F"; };
  const [o, c] = NUMOPTS(right, [qd[1] / rd[1], qd[1] * rd[1] * rd[1], qd[1] * rd[1], 1 / (rd[1] * rd[1]), qd[1]], fm);
  return [HQ("Which could NOT be accelerated in a LINAC?", ["electron", "helium atom", "proton", "uranium ion"], 1, "it is neutral"),
    HQ("Two charges exert force F on each other. One charge is " + qd[0] + " and the separation is " + rd[0] + ". The new force is", o, c, "F = kQq/r{^2}: {x} " + qd[1] + " {div} " + rd[1] + "{^2} = " + fm(right))];
}

const M={LIFT:genlift,BUS:genbus,NSCABLE:gennscable,ANTI:genanti,BULB:genbulb,ALPHA:genalpha,TRAIN:gentrain,CURVE:gencurve,MIX:genmix,EXIT:genexit,DONOW:gendonow,H5:genh5,H11:genh11};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['24p2']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  p = clng(instr(1,t,"{"));
  D1: while ((p>0)) {
    q = clng(instr(p,t,"}"));
    if ((q==0)) {
      break D1;
    }
    tok = mid(t,(p+1),((q-p)-1));
    rep = tok2(tok);
    t = cat(left(t,(p-1)),rep,mid(t,(q+1)));
    p = clng(instr((p+len(rep)),t,"{"));
  }
  __r = replace(t,"|",vbcr);
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  _sc0 = tok;
  if (false) {
  } else if ((_sc0=="x")) {
    __r = chrw(215);
  } else if ((_sc0=="div")) {
    __r = chrw(247);
  } else if ((_sc0=="deg")) {
    __r = chrw(176);
  } else if ((_sc0=="th")) {
    __r = chrw(952);
  } else if ((_sc0=="w")) {
    __r = chrw(969);
  } else if ((_sc0=="rho")) {
    __r = chrw(961);
  } else if ((_sc0=="mu")) {
    __r = chrw(956);
  } else if ((_sc0=="Ohm")) {
    __r = chrw(937);
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="D")) {
    __r = chrw(916);
  } else if ((_sc0=="sub0")) {
    __r = chrw(8320);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="23")) {
    __r = chrw(8532);
  } else if ((_sc0=="13")) {
    __r = chrw(8531);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="mdash")) {
    __r = chrw(8212);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="lam")) {
    __r = chrw(955);
  } else if ((_sc0=="eps")) {
    __r = chrw(949);
  } else if ((_sc0=="eta")) {
    __r = chrw(951);
  } else if ((_sc0=="phi")) {
    __r = chrw(966);
  } else if ((_sc0=="nu")) {
    __r = chrw(957);
  } else if ((_sc0=="alpha")) {
    __r = chrw(945);
  } else if ((_sc0=="beta")) {
    __r = chrw(946);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="frac14")) {
    __r = chrw(188);
  } else if ((_sc0=="sig")) {
    __r = chrw(963);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="lang")) {
    __r = chrw(10216);
  } else if ((_sc0=="rang")) {
    __r = chrw(10217);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else {
    __r = cat("{",tok,"}");
  }
  return __r;
}

function sup(e) {
  let i = 0, c = "", r = "", _ef1 = undefined, _sc0 = undefined, __r = "";
  F1: for (i = 1, _eF1 = len(e); i<=_eF1; i += 1) {
    c = mid(e,i,1);
    _sc0 = c;
    if (false) {
    } else if ((_sc0=="-")) {
      r = cat(r,chrw(8315));
    } else if ((_sc0=="+")) {
      r = cat(r,chrw(8314));
    } else if ((_sc0=="0")) {
      r = cat(r,chrw(8304));
    } else if ((_sc0=="1")) {
      r = cat(r,chrw(185));
    } else if ((_sc0=="2")) {
      r = cat(r,chrw(178));
    } else if ((_sc0=="3")) {
      r = cat(r,chrw(179));
    } else {
      r = cat(r,({'4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','t':'ᵗ','x':'ˣ','i':'ⁱ','k':'ᵏ','r':'ʳ','m':'ᵐ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','p':'ᵖ','s':'ˢ','y':'ʸ','(':'⁽',')':'⁾','=':'⁼'})[c]??c);
    }
  }
  __r = r;
  return __r;
}

function rd(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function f(x, dp) {
  dp = clng(dp);
  let v = 0, s = "", __r = "";
  v = rd(x,dp);
  if ((dp>0)) {
    s = format(abs(v),cat("0.",string(dp,"0")));
  } else {
    s = format(abs(v),"0");
  }
  if ((v<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function n(x) {
  let s = "", __r = "";
  s = format(abs(x),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function expo(x) {
  let __r = 0;
  __r = clng(int(((log(abs(x))/log(10))+0.000000001)));
  return __r;
}

function sci(x, sf) {
  sf = clng(sf);
  let e = 0, m = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  e = clng(expo(x));
  m = (x/Math.pow(10,e));
  if ((abs(rd(m,(sf-1)))>=10)) {
    m = (m/10);
    e = clng((e+1));
  }
  __r = cat(f(m,(sf-1))," ",chrw(215)," 10",sup(cstr(e)));
  return __r;
}

function sig(x, sf) {
  sf = clng(sf);
  let e = 0, dp = 0, k = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  if (((abs(x)<0.01)||(abs(x)>=10000))) {
    __r = sci(x,sf);
    return __r;
  }
  e = clng(expo(x));
  dp = clng(((sf-1)-e));
  if ((dp<=0)) {
    k = Math.pow(10,(((e-sf)+1)));
    __r = f(((sgn(x)*int(((abs(x)/k)+0.5)))*k),0);
  } else {
    __r = f(x,dp);
  }
  return __r;
}

function ri(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng((int(((((b-a)+1))*rnd()))+a));
  return __r;
}

function rs(a, b, st) {
  let __r = 0;
  __r = rd((a+(st*int((((int(((((b-a))/st)+0.5))+1))*rnd())))),6);
  return __r;
}

function deg2rad(d) {
  let __r = 0;
  __r = ((d*3.14159265358979)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

function genstar(s) {
  let lm = 0, r = 0, tk = 0, a = 0, l = 0;
  lm = (rs(2,10,0.01)*0.0000001);
  r = (rs(1,9.9,0.01)*Math.pow(10,ri(8,10)));
  tk = (0.002898/lm);
  a = (((4*3.14159265358979)*r)*r);
  l = ((0.0000000567*a)*Math.pow(tk,4));
  sett(s,"QText",cat("A star's spectrum peaks at ",sci(lm,3)," m. Its radius is ",sci(r,3)," m.|","(a) Find the surface temperature.   (b) Find the surface area.   (c) Find the luminosity."));
  setsteps(s,array(cat("(a) Wien: T = 2.898 {x} 10{^-3} {div} ",sci(lm,3)," = ",sig(tk,3)," K"),cat("(b) A = 4{pi}r{^2} = 4{pi} {x} (",sci(r,3),"){^2} = ",sci(a,3)," m{^2}"),cat("L = {sig}AT{^4} = 5.67 {x} 10{^-8} {x} ",sci(a,3)," {x} ",sq(sig(tk,3)),"{^4}"),cat("(c) L = ",sci(l,3)," W")));
}

function genlens(s) {
  let f1 = 0, f2 = 0, ud = 0, h = 0, p = 0, iv = 0, v = 0, m = 0, kind = "", vs = "";
  D1: do {
    f1 = clng(pick(5,10,15,20,25));
    f2 = clng(pick(10,15,20,30,50));
    ud = rs(2,30,1);
    h = rs(0.5,3,0.1);
    p = ((100/f1)+(100/f2));
  } while (!((abs((p-(100/ud)))>2)));
  iv = (p-(100/ud));
  v = (100/iv);
  m = (abs(v)/ud);
  if ((v<0)) {
    kind = "virtual, upright";
    vs = " (negative: a virtual image)";
  } else {
    kind = "real, inverted";
    vs = " (positive: a real image)";
  }
  sett(s,"QText",cat("Two thin converging lenses (f = ",f1," cm and ",f2," cm) are used together. An object ",f(h,1)," cm tall is ",n(ud)," cm in front of them.|","(a) Find the power of the combination.   (b) Find the image distance.   (c) Find the image height and describe the image."));
  setsteps(s,array(cat("(a) P = 1/f (f in m): P = ",sig((100/f1),3)," + ",sig((100/f2),3)," = ",sig(p,3)," D"),cat("(b) 1/u + 1/v = P: 1/v = ",sig(p,3)," {neg} 1/",f((ud/100),2)," = ",sig(iv,3)," D"),cat("v = ",sig(v,3)," cm",vs),cat("m = v/u (size) = ",sig(abs(v),3)," {div} ",n(ud)," = ",sig(m,3)),cat("(c) Image height = ",sig(m,3)," {x} ",f(h,1)," = ",sig((m*h),3)," cm; ",kind)));
}

function genstring(s) {
  let l = 0, nl = 0, m = 0, mu = 0, tn = 0, v = 0, lam = 0, fr = 0;
  l = rs(0.3,1.5,0.01);
  nl = clng(ri(2,6));
  m = rs(0.005,0.05,0.001);
  mu = (rs(2,15,0.1)*0.0001);
  tn = (m*g);
  v = sqr((tn/mu));
  lam = ((2*l)/nl);
  fr = (v/lam);
  sett(s,"QText",cat("A string (mass per unit length ",sci(mu,2)," kg m{^-1}) is kept taut by a ",f(m,3)," kg mass. A standing wave with ",nl," loops forms on ",f(l,2)," m of string.|","(a) Find the tension.   (b) Find the wave speed and the wavelength.   (c) Find the frequency."));
  setsteps(s,array(cat("(a) T = mg = ",f(m,3)," {x} 9.81 = ",sig(tn,3)," N"),cat("(b) v = {sqrt}(T/{mu}) = {sqrt}(",sig(tn,3)," {div} ",sci(mu,2),") = ",sig(v,3)," m s{^-1}"),cat("Each loop is {lam}/2: {lam} = 2 {x} ",f(l,2)," {div} ",nl," = ",sig(lam,3)," m"),cat("(c) f = v/{lam} = ",sig(v,3)," {div} ",sig(lam,3)," = ",sig(fr,2)," Hz")));
}

function genbmmd(s) {
  let fr = 0, k = 0, mp = 0, d = 0, tt = 0, tp = 0, mt = 0, a = 0, w = 0, ac = 0, v = 0;
  fr = rs(0.25,0.5,0.01);
  k = rs(200,600,10);
  mp = rs(3,8,0.1);
  d = rs(0.15,0.4,0.01);
  tt = rs(1,6,0.5);
  tp = (1/fr);
  mt = (((k*tp)*tp)/((4*Math.pow(3.14159265358979,2))));
  a = (d/2);
  w = ((2*3.14159265358979)*fr);
  ac = ((w*w)*a);
  v = abs(((a*w)*sin((w*tt))));
  sett(s,"QText",cat("An astronaut on a platform (mass ",f(mp,1)," kg) oscillates on a spring of k = ",n(k)," N m{^-1} at ",f(fr,2)," Hz. Top to bottom of the motion is ",f(d,2)," m; timing starts at the top.|","(a) Find the astronaut's mass.   (b) Find the maximum acceleration.   (c) Find the speed ",f(tt,1)," s after the start."));
  setsteps(s,array(cat("T = 1/f = ",sig(tp,3)," s;  m = kT{^2}/4{pi}{^2} = ",n(k)," {x} ",sq(sig(tp,3)),"{^2} {div} 4{pi}{^2} = ",sig(mt,3)," kg"),cat("(a) Astronaut = ",sig(mt,3)," {neg} ",f(mp,1)," = ",sig((mt-mp),3)," kg"),cat("A = ",f(d,2)," {div} 2 = ",f(a,3)," m;  {w} = 2{pi}f = ",sig(w,3)," rad s{^-1}"),cat("(b) a(max) = {w}{^2}A = ",sq(sig(w,3)),"{^2} {x} ",f(a,3)," = ",sig(ac,2)," m s{^-2}"),cat("(c) v = A{w} sin {w}t = ",f(a,3)," {x} ",sig(w,3)," {x} sin(",sig((w*tt),3)," rad) = ",sig(v,2)," m s{^-1}")));
}

function genballoon(s) {
  let v2 = 0, tc1 = 0, tc2 = 0, rho = 0, mb = 0, mp = 0, up = 0, tk1 = 0, tk2 = 0, v1 = 0, ma = 0, w = 0, verdict = "";
  v2 = rs(1500,4000,100);
  tc1 = rs(5,25,1);
  tc2 = rs(90,130,5);
  rho = pick(1.2,1.25);
  mb = rs(200,500,10);
  mp = rs(150,500,10);
  up = rd(((rho*v2)*g),(-3));
  tk1 = (tc1+273);
  tk2 = (tc2+273);
  v1 = ((v2*tk1)/tk2);
  ma = (rho*v1);
  w = ((((ma+mb)+mp))*g);
  if ((w<up)) {
    verdict = cat(n(rd(w,(-2)))," N < ",n(up)," N: it can take off");
  } else {
    verdict = cat(n(rd(w,(-2)))," N > ",n(up)," N: it cannot take off");
  }
  sett(s,"QText",cat("A balloon envelope holds ",n(v2)," m{^3} of air at ",n(tc2)," {deg}C. The air was put in at ",n(tc1)," {deg}C, density ",f(rho,2)," kg m{^-3}, at the same pressure. Balloon ",n(mb)," kg, passengers ",n(mp)," kg, upthrust ",n(up)," N.|","(a) Find the volume the air had at ",n(tc1)," {deg}C.   (b) Find the mass of air.   (c) Can the balloon take off?"));
  setsteps(s,array(cat("Constant p, so V/T is constant: T = ",tk1," K and ",tk2," K"),cat("(a) V{sub1} = ",n(v2)," {x} ",tk1," {div} ",tk2," = ",sig(v1,3)," m{^3}"),cat("(b) m = {rho}V = ",f(rho,2)," {x} ",sig(v1,3)," = ",sig(ma,3)," kg"),cat("W = (",sig(ma,3)," + ",n(mb)," + ",n(mp),") {x} 9.81 = ",n(rd(w,(-2)))," N"),cat("(c) ",verdict)));
}

function genrms(s) {
  let k = 0, nm = "", mu = 0, tc = 0, m = 0, tk = 0, ek = 0, c = 0;
  k = clng(ri(0,4));
  tc = rs((-20),300,5);
  nm = choose((k+1),"nitrogen","oxygen","helium","carbon dioxide","argon");
  mu = clng(choose((k+1),28,32,4,44,40));
  m = (mu*1.66E-27);
  tk = (tc+273);
  ek = ((1.5*1.38E-23)*tk);
  c = sqr(((2*ek)/m));
  sett(s,"QText",cat("Find the r.m.s. speed of ",nm," molecules (mass ",mu," u) at ",n(tc)," {deg}C.|","(a) Find the mass of one molecule.   (b) Find the mean kinetic energy.   (c) Find the r.m.s. speed."));
  setsteps(s,array(cat("(a) m = ",mu," {x} 1.66 {x} 10{^-27} = ",sci(m,3)," kg"),cat("(b) {half}m{lang}c{^2}{rang} = (3/2)kT = 1.5 {x} 1.38 {x} 10{^-23} {x} ",n(tk)," = ",sci(ek,3)," J"),cat("{lang}c{^2}{rang} = 2 {x} ",sci(ek,3)," {div} ",sci(m,3)," = ",sci((c*c),3)," m{^2} s{^-2}"),cat("(c) c(rms) = ",sig(c,3)," m s{^-1}")));
}

function genhalpha(s) {
  let nl = 0, nu = 0, el = 0, eu = 0, lam = 0, vk = 0, away = false, de = 0, fr = 0, e = 0, dl = 0, lo = 0, dirn = "", dsh = "";
  nl = clng(ri(1,3));
  nu = clng(ri((nl+1),5));
  el = choose(nl,(-13.6),(-3.4),(-1.51),(-0.85),(-0.54));
  eu = choose(nu,(-13.6),(-3.4),(-1.51),(-0.85),(-0.54));
  lam = rd((((6.63E-34*300000000)/((((eu-el))*1.6E-19)))*1000000000),2);
  vk = rs(2,60,0.5);
  away = ((rnd()<0.5));
  de = (((6.63E-34*300000000)/((lam*0.000000001)))/1.6E-19);
  fr = (300000000/((lam*0.000000001)));
  e = (6.63E-34*fr);
  dl = (((lam*vk)*1000)/300000000);
  if (away) {
    lo = (lam+dl);
    dirn = "away from";
    dsh = "Moving away: longer";
  } else {
    lo = (lam-dl);
    dirn = "towards";
    dsh = "Moving towards: shorter";
  }
  sett(s,"QText",cat("A hydrogen absorption line at ",f(lam,2)," nm comes from a transition involving the n = ",nl," level (",f(el,2)," eV). A star moves at ",f(vk,1)," km s{^-1} ",dirn," the Earth. Levels: {neg}13.6, {neg}3.40, {neg}1.51, {neg}0.85, {neg}0.54 eV.|","(a) Find the photon energy in eV.   (b) Which transition is it?   (c) Find the wavelength seen from the star."));
  setsteps(s,array(cat("f = c/{lam} = ",sci(fr,3)," Hz;  E = hf = ",sci(e,3)," J"),cat("(a) ",sci(e,3)," {div} 1.60 {x} 10{^-19} = ",f(de,2)," eV"),cat("(b) ",f(el,2)," + ",f(de,2)," = ",f((el+de),2)," eV: n = ",nl," to n = ",nu),cat("{D}{lam} = {lam}v/c = ",f(lam,2)," {x} ",f(vk,1)," {x} 10{^3} {div} 3.00 {x} 10{^8} = ",sig(dl,2)," nm"),cat("(c) ",dsh,": {lam} = ",f(lo,3)," nm")));
}

function gendecay(s) {
  let k = 0, nm = "", th = 0, tt = 0, mx = 0, lam = 0, r = 0;
  k = clng(ri(0,4));
  nm = choose((k+1),"americium-241","caesium-137","strontium-90","cobalt-60","radium-226");
  th = choose((k+1),432,30.2,28.8,5.27,1600);
  if ((th>10)) {
    mx = (th*1.5);
    if ((mx<2)) {
      mx = 2;
    }
    tt = rs(1,mx,1);
  } else {
    tt = rs(1,15,0.5);
  }
  lam = (log(2)/th);
  r = exp(((-lam)*tt));
  sett(s,"QText",cat("A school bought a pure ",nm," source (half-life ",n(th)," years) ",n(tt)," years ago.|","(a) Find the decay constant.   (b) Find A/A{sub0} today.   (c) What percentage of the original activity remains?"));
  setsteps(s,array(cat("(a) {lam} = ln 2/t{half} = 0.693 {div} ",n(th)," = ",sci(lam,3)," year{^-1}"),"A = A{sub0}e^({neg}{lam}t)",cat("(b) A/A{sub0} = e^({neg}",sci(lam,3)," {x} ",n(tt),") = ",f(r,3)),cat("(c) ",f((r*100),1),"%")));
}

function genmix(s) {
  let no = 0, th = 0, d = 0, fw = 0, k = 0, j = 0, a1 = 0, z1 = 0, a2 = 0, z2 = 0, na = 0, nb = 0, v = 0, pe = 0, a = 0, b = 0, c = 0, th2 = 0;
  no = clng(ri(1,4));
  th = rs(10,75,0.1);
  d = (rs(1,4,0.01)*0.000001);
  sett(s,"Q1",cat("The order-",no," maximum from a grating of spacing ",sci(d,3)," m is at ",f(th,1),"{deg}. Find {lam}."));
  sett(s,"Ans1",cat("{lam} = d sin {th}/n = ",sci(d,3)," {x} sin ",f(th,1),"{deg} {div} ",no," = ",sci(((d*sin(deg2rad(th)))/no),3)," m"));
  fw = rs(1,20,1);
  k = rs(20,500,10);
  sett(s,"Q2",cat("A ",n(fw)," N weight hangs on a spring of k = ",n(k)," N m{^-1}. Find the elastic strain energy."));
  sett(s,"Ans2",cat("x = F/k = ",sig((fw/k),3)," m;  E = {half}Fx = ",sig((((0.5*fw)*fw)/k),3)," J"));
  j = clng(ri(1,5));
  a1 = clng(choose(j,238,232,226,238,227));
  z1 = clng(choose(j,92,90,88,92,89));
  a2 = clng(choose(j,226,220,214,206,211));
  z2 = clng(choose(j,88,86,82,82,83));
  na = clng(idiv(((a1-a2)),4));
  nb = clng((z2-((z1-(2*na)))));
  sett(s,"Q3",cat("A nucleus with A = ",a1,", Z = ",z1," decays to A = ",a2,", Z = ",z2," by alpha and beta{^-} decays. How many of each?"));
  sett(s,"Ans3",cat(a1," {neg} ",a2," = ",((a1-a2)),", so ",na," alphas (Z falls to ",((z1-(2*na))),"); ",z2," {neg} ",((z1-(2*na)))," = ",nb," betas"));
  v = rs(500,10000,500);
  pe = sqr((((2*9.11E-31)*1.6E-19)*v));
  sett(s,"Q4",cat("Electrons are accelerated through ",n(v)," V. Find their de Broglie wavelength."));
  sett(s,"Ans4",cat("p = {sqrt}(2meV) = ",sci(pe,3)," kg m s{^-1};  {lam} = h/p = ",sci((6.63E-34/pe),3)," m"));
  a = pick(2,3,0.5);
  b = pick(2,0.5,3);
  c = pick(2,3,0.5);
  sett(s,"Q5",cat("A wire's length is multiplied by ",n(a),", its diameter by ",n(b)," and the force by ",n(c),". By what factor does the extension change?"));
  sett(s,"Ans5",cat("x = FL/AE with A {prop} d{^2}: ",n(c)," {x} ",n(a)," {div} ",n(b),"{^2} = ",n(rd(((c*a)/Math.pow(b,2)),6))));
  th2 = rs(2,100,1);
  sett(s,"Q6",cat("Find the decay constant for a half-life of ",n(th2)," years."));
  sett(s,"Ans6",cat("{lam} = ln 2/t{half} = ",sci((log(2)/th2),3)," year{^-1}"));
}

function genexit(s) {
  let fr = 0, k = 0, mp = 0, mt = 0, tn = 0, mu = 0, lam = 0, v = 0, l0 = 0, vk = 0, dl = 0;
  fr = rs(0.25,0.5,0.01);
  k = rs(200,600,10);
  mp = rs(3,8,0.1);
  mt = (k/((((4*Math.pow(3.14159265358979,2))*fr)*fr)));
  sett(s,"Q1",cat("An astronaut on a ",f(mp,1)," kg platform oscillates at ",f(fr,2)," Hz on a spring with k = ",n(k)," N m{^-1}. Find the astronaut's mass."));
  sett(s,"Ans1",cat("m = kT{^2}/4{pi}{^2} = ",sig(mt,3)," kg; minus ",f(mp,1)," kg = ",sig((mt-mp),3)," kg"));
  tn = rs(0.05,0.5,0.001);
  mu = (rs(2,9.9,0.1)*0.0001);
  lam = rs(0.1,0.8,0.005);
  v = sqr((tn/mu));
  sett(s,"Q2",cat("A string under tension ",sig(tn,3)," N has {mu} = ",sci(mu,2)," kg m{^-1}. Find the frequency for a ",sig(lam,3)," m wavelength."));
  sett(s,"Ans2",cat("v = {sqrt}(T/{mu}) = ",sig(v,3)," m s{^-1};  f = v/{lam} = ",sig((v/lam),3)," Hz"));
  l0 = rs(400,700,0.01);
  vk = rs(2,60,0.5);
  dl = (((l0*vk)*1000)/300000000);
  sett(s,"Q3",cat("A line at ",f(l0,2)," nm comes from a star moving away at ",f(vk,1)," km s{^-1}. Find the observed wavelength."));
  sett(s,"Ans3",cat("{D}{lam} = {lam}v/c = ",sig(dl,2)," nm;  {lam} = ",f((l0+dl),3)," nm"));
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  const fc = pick(5, 10, 20, 25, 40, 50), fq = RSj(0.1, 2, 0.01), C = RIj(-50, 400), m = pick(0.01, 0.02, 0.05, 0.1, 0.2, 0.5), th = RIj(5, 6000);
  return DN([["Find the power of a lens with focal length " + fc + " cm.", "P = 1/f = 1 {div} " + f(fc / 100, 2) + " = " + sig(100 / fc, 3) + " D"],
    ["An oscillation has frequency " + f(fq, 2) + " Hz. Find its period.", "T = 1/f = " + sig(1 / fq, 3) + " s"],
    ["Convert " + C + " {deg}C to kelvin.", C + " + 273 = " + (C + 273) + " K"],
    ["Find the tension in a string holding a " + m + " kg mass at rest.", "T = mg = " + sig(m * 9.81, 3) + " N"],
    ["Find {lam} for a half-life of " + th + " years.", "{lam} = ln 2 {div} " + th + " = " + sci(Math.LN2 / th, 2) + " year{^-1}"]]);
}
function genh5(s) {
  const l = pick(1, 2, 3), d = pick([2, "half", 0.5, "1/2"], [2, "twice", 2, "2"], [3, "a third of", 1 / 3, "1/3"]), F = pick(1, 2, 3);
  const right = F * l / (d[2] * d[2]);
  if (Math.abs(right - 1) < 1e-9) return genh5(s);
  const fm = x => { const r = Math.round(x * 9) / 9; if (Math.abs(r - Math.round(r)) < 1e-9) return (Math.round(r) === 1 ? "" : Math.round(r)) + "e"; for (const dd of [2, 3, 4, 9]) { const n = x * dd; if (Math.abs(n - Math.round(n)) < 1e-9) return (Math.round(n) === 1 ? "" : Math.round(n)) + "e/" + dd; } return sig(x, 2) + "e"; };
  const [o, c] = NUMOPTS(right, [F * l / d[2], F * l * d[2] * d[2], F * l * d[2], F / (d[2] * d[2]), F * l], fm);
  const w = (k, nm) => k === 1 ? "the same " + nm : (k === 2 ? "twice the " : "three times the ") + nm;
  return [HQ("A satellite of mass m orbits at speed v. A satellite of mass " + pick(2, 3, 4) + "m at the same radius orbits at", ["v/2", "v", "v{sqrt}2", "2v"], 1, "GMm/r{^2} = mv{^2}/r, so m cancels"),
    HQ("Wire 1 extends by e. Wire 2 is the same material, with " + w(l, "length") + ", " + d[1] + " the diameter and " + w(F, "force") + ". Its extension is", o, c, "e = Fl/EA and A {prop} d{^2}: " + F + " {x} " + l + " {div} (" + d[3] + "){^2} = " + fm(right))];
}

const M={STAR:genstar,LENS:genlens,STRING:genstring,BMMD:genbmmd,BALLOON:genballoon,RMS:genrms,HALPHA:genhalpha,DECAY:gendecay,MIX:genmix,EXIT:genexit,DONOW:gendonow,H5:genh5};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['24p3']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  p = clng(instr(1,t,"{"));
  D1: while ((p>0)) {
    q = clng(instr(p,t,"}"));
    if ((q==0)) {
      break D1;
    }
    tok = mid(t,(p+1),((q-p)-1));
    rep = tok2(tok);
    t = cat(left(t,(p-1)),rep,mid(t,(q+1)));
    p = clng(instr((p+len(rep)),t,"{"));
  }
  __r = replace(t,"|",vbcr);
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  _sc0 = tok;
  if (false) {
  } else if ((_sc0=="x")) {
    __r = chrw(215);
  } else if ((_sc0=="div")) {
    __r = chrw(247);
  } else if ((_sc0=="deg")) {
    __r = chrw(176);
  } else if ((_sc0=="th")) {
    __r = chrw(952);
  } else if ((_sc0=="w")) {
    __r = chrw(969);
  } else if ((_sc0=="rho")) {
    __r = chrw(961);
  } else if ((_sc0=="mu")) {
    __r = chrw(956);
  } else if ((_sc0=="Ohm")) {
    __r = chrw(937);
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="D")) {
    __r = chrw(916);
  } else if ((_sc0=="sub0")) {
    __r = chrw(8320);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="23")) {
    __r = chrw(8532);
  } else if ((_sc0=="13")) {
    __r = chrw(8531);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="mdash")) {
    __r = chrw(8212);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="lam")) {
    __r = chrw(955);
  } else if ((_sc0=="eps")) {
    __r = chrw(949);
  } else if ((_sc0=="eta")) {
    __r = chrw(951);
  } else if ((_sc0=="phi")) {
    __r = chrw(966);
  } else if ((_sc0=="nu")) {
    __r = chrw(957);
  } else if ((_sc0=="alpha")) {
    __r = chrw(945);
  } else if ((_sc0=="beta")) {
    __r = chrw(946);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="frac14")) {
    __r = chrw(188);
  } else if ((_sc0=="sig")) {
    __r = chrw(963);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="lang")) {
    __r = chrw(10216);
  } else if ((_sc0=="rang")) {
    __r = chrw(10217);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else {
    __r = cat("{",tok,"}");
  }
  return __r;
}

function sup(e) {
  let i = 0, c = "", r = "", _ef1 = undefined, _sc0 = undefined, __r = "";
  F1: for (i = 1, _eF1 = len(e); i<=_eF1; i += 1) {
    c = mid(e,i,1);
    _sc0 = c;
    if (false) {
    } else if ((_sc0=="-")) {
      r = cat(r,chrw(8315));
    } else if ((_sc0=="+")) {
      r = cat(r,chrw(8314));
    } else if ((_sc0=="0")) {
      r = cat(r,chrw(8304));
    } else if ((_sc0=="1")) {
      r = cat(r,chrw(185));
    } else if ((_sc0=="2")) {
      r = cat(r,chrw(178));
    } else if ((_sc0=="3")) {
      r = cat(r,chrw(179));
    } else {
      r = cat(r,({'4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','n':'ⁿ','t':'ᵗ','x':'ˣ','i':'ⁱ','k':'ᵏ','r':'ʳ','m':'ᵐ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','p':'ᵖ','s':'ˢ','y':'ʸ','(':'⁽',')':'⁾','=':'⁼'})[c]??c);
    }
  }
  __r = r;
  return __r;
}

function rd(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int(((abs(x)*Math.pow(10,dp))+0.5)))/Math.pow(10,dp));
  return __r;
}

function f(x, dp) {
  dp = clng(dp);
  let v = 0, s = "", __r = "";
  v = rd(x,dp);
  if ((dp>0)) {
    s = format(abs(v),cat("0.",string(dp,"0")));
  } else {
    s = format(abs(v),"0");
  }
  if ((v<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function n(x) {
  let s = "", __r = "";
  s = format(abs(x),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function expo(x) {
  let __r = 0;
  __r = clng(int(((log(abs(x))/log(10))+0.000000001)));
  return __r;
}

function sci(x, sf) {
  sf = clng(sf);
  let e = 0, m = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  e = clng(expo(x));
  m = (x/Math.pow(10,e));
  if ((abs(rd(m,(sf-1)))>=10)) {
    m = (m/10);
    e = clng((e+1));
  }
  __r = cat(f(m,(sf-1))," ",chrw(215)," 10",sup(cstr(e)));
  return __r;
}

function sig(x, sf) {
  sf = clng(sf);
  let e = 0, dp = 0, k = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  if (((abs(x)<0.01)||(abs(x)>=10000))) {
    __r = sci(x,sf);
    return __r;
  }
  e = clng(expo(x));
  dp = clng(((sf-1)-e));
  if ((dp<=0)) {
    k = Math.pow(10,(((e-sf)+1)));
    __r = f(((sgn(x)*int(((abs(x)/k)+0.5)))*k),0);
  } else {
    __r = f(x,dp);
  }
  return __r;
}

function ri(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng((int(((((b-a)+1))*rnd()))+a));
  return __r;
}

function rs(a, b, st) {
  let __r = 0;
  __r = rd((a+(st*int((((int(((((b-a))/st)+0.5))+1))*rnd())))),6);
  return __r;
}

function deg2rad(d) {
  let __r = 0;
  __r = ((d*3.14159265358979)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

function genyld(s) {
  let ey = 0, l = 0, em = 0, xy = 0, e2 = 0, verdict = "";
  ey = rs(0.02,0.06,0.005);
  l = rs(1,3,0.05);
  em = rd((((ey*l)*100)*rs(0.8,1.2,0.01)),1);
  xy = (ey*l);
  e2 = ((em/100)/l);
  if (((em/100)<xy)) {
    verdict = cat(f(em,1)," cm < ",f((xy*100),1)," cm: it did not yield");
  } else {
    verdict = cat(f(em,1)," cm > ",f((xy*100),1)," cm: it went beyond the yield point");
  }
  sett(s,"QText",cat("Fishing line ",f(l,2)," m long reaches its yield point at a strain of ",n(ey),". The largest extension recorded was ",f(em,1)," cm.|","(a) Define strain.   (b) Find the extension at the yield point.   (c) Was the line stretched beyond its yield point?"));
  setsteps(s,array("(a) Strain {eps} = extension {div} original length ({D}x/x)",cat("(b) {D}x = {eps}x = ",n(ey)," {x} ",f(l,2)," = ",f(xy,3)," m = ",f((xy*100),1)," cm"),cat("Strain at ",f(em,1)," cm = ",f((em/100),3)," {div} ",f(l,2)," = ",f(e2,4)),cat("(c) ",verdict)));
}

function gencoin(s) {
  let t = 0, d = 0, m = 0, rho0 = 0, v = 0, pd = 0, pt = 0, pv = 0, rho = 0, pm = 0, pr = 0, hi = 0, lo = 0, verdict = "";
  t = rs(1,3,0.01);
  d = rs(15,30,0.01);
  if ((rnd()<0.5)) {
    rho0 = (19300*rs(0.997,1.003,0.001));
  } else {
    rho0 = rs(17000,18800,100);
  }
  m = rd((((((rho0*3.14159265358979)*Math.pow(((d/2000)),2))*t)/1000)*1000),1);
  v = ((3.14159265358979*Math.pow(((d/2000)),2))*((t/1000)));
  pd = ((0.005/d)*100);
  pt = ((0.005/t)*100);
  pv = ((2*pd)+pt);
  rho = ((m/1000)/v);
  pm = ((0.05/m)*100);
  pr = (pv+pm);
  hi = (rho*((1+(pr/100))));
  lo = (rho*((1-(pr/100))));
  if (((lo<=19300)&&(19300<=hi))) {
    verdict = "includes 1.93 {x} 10{^4}, so it could be pure gold";
  } else {
    verdict = "excludes 1.93 {x} 10{^4}, so it is not pure gold";
  }
  sett(s,"QText",cat("Digital calipers (resolution 0.01 mm) give a coin's thickness t = ",f(t,2)," mm and diameter d = ",f(d,2)," mm. A balance (resolution 0.1 g) gives its mass as ",f(m,1)," g. Pure gold: 1.93 {x} 10{^4} kg m{^-3}.|","(a) Find V and its % uncertainty.   (b) Find the density and its % uncertainty.   (c) Could the coin be pure gold?"));
  setsteps(s,array(cat("V = {pi}(d/2){^2}t = {pi} {x} (",f((d/2),3)," {x} 10{^-3}){^2} {x} ",f(t,2)," {x} 10{^-3} = ",sci(v,3)," m{^3}"),cat("{pm} 0.005 mm: % in d = ",sig(pd,2),"%, so % in d{^2} = ",sig((2*pd),2),"%;  % in t = ",sig(pt,2),"%"),cat("(a) % in V = ",sig((2*pd),2)," + ",sig(pt,2)," = ",sig(pv,2),"%"),cat("(b) {rho} = m/V = ",f((m/1000),4)," {div} ",sci(v,3)," = ",sci(rho,3)," kg m{^-3};  % = ",sig(pv,2)," + ",sig(pm,2)," = ",sig(pr,2),"%"),cat("(c) Range ",sci(lo,3)," to ",sci(hi,3)," kg m{^-3}: ",verdict)));
}

function genhelium(s) {
  let tc = 0, pr = 0, r = 0, v = 0, tk = 0, nn = 0, m = 0;
  tc = rs(10,30,0.5);
  pr = (rs(1,2.5,0.01)*10000000);
  r = (rs(3,8,0.01)*0.01);
  v = (((4/3)*3.14159265358979)*Math.pow(r,3));
  tk = (tc+273);
  nn = ((pr*v)/((1.38E-23*tk)));
  m = ((nn/6.02E+23)*0.004);
  sett(s,"QText",cat("A spherical canister of radius ",sci(r,3)," m holds helium at ",sci(pr,3)," Pa and ",f(tc,1)," {deg}C. 6.02 {x} 10{^23} helium atoms have a mass of 4.00 {x} 10{^-3} kg.|","(a) Find the volume.   (b) Find the number of atoms.   (c) Find the mass of helium."));
  setsteps(s,array(cat("(a) V = (4/3){pi}r{^3} = ",sci(v,3)," m{^3}"),cat("T = ",f(tc,1)," + 273 = ",f(tk,1)," K"),cat("(b) N = pV/kT = ",sci(pr,3)," {x} ",sci(v,3)," {div} (1.38 {x} 10{^-23} {x} ",f(tk,1),") = ",sci(nn,3)),cat("(c) m = (",sci(nn,3)," {div} 6.02 {x} 10{^23}) {x} 4.00 {x} 10{^-3} = ",sci(m,3)," kg")));
}

function genchladni(s) {
  let dv = 0, tb = 0, lam = 0, tp = 0, fr = 0, v = 0, verdict = "";
  dv = rs(2,8,0.1);
  tb = pick(0.1,0.2,0.5,1,2);
  lam = rs(0.1,0.6,0.01);
  tp = ((dv*tb)/1000);
  fr = (1/tp);
  v = (fr*lam);
  if ((v<200)) {
    verdict = "much less than 340 m s{^-1}";
  } else if ((v<340)) {
    verdict = "less than 340 m s{^-1}, but not much less";
  } else {
    verdict = "more than 340 m s{^-1}";
  }
  sett(s,"QText",cat("One cycle of the signal driving a vibrating plate covers ",f(dv,1)," divisions at ",n(tb)," ms div{^-1}. The wavelength in the plate is ",f(lam,2)," m. Speed of sound in air: 340 m s{^-1}.|","(a) Find the period.   (b) Find the frequency.   (c) Find the wave speed in the plate and compare it with sound in air."));
  setsteps(s,array(cat("(a) T = ",f(dv,1)," {x} ",n(tb)," ms = ",sig((tp*1000),3)," ms"),cat("(b) f = 1/T = ",sig(fr,3)," Hz"),cat("v = f{lam} = ",sig(fr,3)," {x} ",f(lam,2)),cat("(c) v = ",sig(v,3)," m s{^-1}: ",verdict)));
}

function genradon(s) {
  let k = 0, nm = "", th = 0, tt = 0, thr = 0, lam = 0, pc = 0, tf = 0, verdict = "";
  k = clng(ri(0,2));
  thr = clng(pick(1,5,10));
  nm = choose((k+1),"Radon-220","Protactinium-234m","Barium-137m");
  th = choose((k+1),55.6,70,153);
  tt = (rs(2,10,1)*rd(th,(-1)));
  lam = (log(2)/th);
  pc = (100*exp(((-lam)*tt)));
  tf = (log((100/thr))/lam);
  if ((pc<thr)) {
    verdict = cat(sig(pc,2),"% < ",thr,"%: the claim is correct");
  } else {
    verdict = cat(sig(pc,2),"% > ",thr,"%: the claim is wrong");
  }
  sett(s,"QText",cat(nm," has a half-life of ",n(th)," s. A teacher claims that ",n(tt)," s after a sample is collected its activity will be below ",thr,"% of the initial value.|","(a) Find the decay constant.   (b) Find the percentage left after ",n(tt)," s.   (c) Is the claim correct?"));
  setsteps(s,array(cat("(a) {lam} = ln 2/t{half} = 0.693 {div} ",n(th)," = ",sci(lam,3)," s{^-1}"),cat("(b) A/A{sub0} = e^({neg}{lam}t) = e^({neg}",sci(lam,3)," {x} ",n(tt),") = ",sig(pc,2),"%"),cat("Time to fall to ",thr,"%: t = ln(",(idiv(100,thr)),")/{lam} = ",sig(tf,3)," s"),cat("(c) ",verdict)));
}

function genpend(s) {
  let l = 0, k = 0, tp = 0, m = 0;
  l = rs(0.3,2.5,0.05);
  k = rs(0.05,0.5,0.01);
  tp = ((2*3.14159265358979)*sqr((l/g)));
  m = (k*Math.pow(((tp/((2*3.14159265358979)))),2));
  sett(s,"QText",cat("A pendulum of length ",f(l,2)," m swings. Its bob is then hung on a spring of stiffness ",f(k,2)," N m{^-1} and oscillates with the same period.|","(a) Find the period.   (b) How long from the lowest point to the highest?   (c) Find the mass of the bob."));
  setsteps(s,array(cat("(a) T = 2{pi}{sqrt}(l/g) = 2{pi}{sqrt}(",f(l,2)," {div} 9.81) = ",sig(tp,3)," s"),cat("(b) A quarter of a cycle: ",sig(tp,3)," {div} 4 = ",sig((tp/4),2)," s"),"T = 2{pi}{sqrt}(m/k), so m = k(T/2{pi}){^2}",cat("(c) m = ",f(k,2)," {x} (",sig(tp,3)," {div} 2{pi}){^2} = ",sig(m,2)," kg")));
}

function genjump(s) {
  let ac = 0, x = 0, am = 0, lim = 0, w = 0, v = 0, verdict = "";
  x = rs(2,5,1);
  am = rs(10,30,1);
  lim = 0.5;
  ac = rd((Math.pow(rs(1,3.5,0.1),2)*x),0);
  w = sqr((ac/x));
  v = ((w*am)/100);
  if ((v<lim)) {
    verdict = cat(sig(v,2)," < ",f(lim,1)," m s{^-1}: safe");
  } else {
    verdict = cat(sig(v,2)," > ",f(lim,1)," m s{^-1}: not safe");
  }
  sett(s,"QText",cat("The a{ndash}x graph for a baby in a jumperoo passes through x = ",f(x,1)," cm, a = ",n(ac)," cm s{^-2}. The amplitude is ",n(am)," cm; the safe limit is ",f(lim,1)," m s{^-1}.|","(a) Find {w}.   (b) Find the maximum speed.   (c) Is it safe?"));
  setsteps(s,array(cat("a = {neg}{w}{^2}x, so {w}{^2} = ",n(ac)," {div} ",f(x,1)," = ",sig((ac/x),3)," s{^-2}"),cat("(a) {w} = ",sig(w,3)," rad s{^-1}"),cat("(b) v(max) = {w}A = ",sig(w,3)," {x} ",f((am/100),2)," = ",sig(v,2)," m s{^-1}"),cat("(c) ",verdict)));
}

function genchoc(s) {
  let sd = 0, r = 0, rb = 0, rc = 0, e0 = 0, v0 = 0, tm = 0, t1 = 0, t2 = 0, t3 = 0, et = 0, v = 0, eta = 0, verdict = "";
  sd = rs(0.15,0.3,0.005);
  r = (rs(2,6,0.05)*0.001);
  rb = clng(pick(7750,7850,8900));
  rc = rs(1250,1350,10);
  e0 = rs(2,15,0.1);
  v0 = (((((2*r)*r)*g)*((rb-rc)))/((9*e0)));
  tm = (sd/v0);
  t1 = rd((tm+rs((-0.3),0.3,0.1)),1);
  t2 = rd((tm+rs((-0.3),0.3,0.1)),1);
  t3 = rd((tm+rs((-0.3),0.3,0.1)),1);
  et = rd((e0*pick(1,1,0.5,2)),1);
  tm = ((((t1+t2)+t3))/3);
  v = (sd/tm);
  eta = (((((2*r)*r)*g)*((rb-rc)))/((9*v)));
  if (((abs((eta-et))/et)<0.15)) {
    verdict = cat("Close to ",f(et,1)," Pa s: consistent with the label");
  } else {
    verdict = cat("Not close to ",f(et,1)," Pa s: not consistent with the label");
  }
  sett(s,"QText",cat("A ball (r = ",sci(r,3)," m, {rho} = ",rb," kg m{^-3}) falls ",f(sd,3)," m at terminal velocity through melted chocolate ({rho} = ",n(rc)," kg m{^-3}) in ",f(t1,1),", ",f(t2,1),", ",f(t3,1)," s. The labelled chocolate should have {eta} {approx} ",f(et,1)," Pa s.|","(a) Find the terminal velocity.   (b) Find the viscosity using v = 2r{^2}g({rho}B {neg} {rho}C)/9{eta}.   (c) Does it match the label?"));
  setsteps(s,array(cat("Mean t = ",f(tm,2)," s"),cat("(a) v = s/t = ",f(sd,3)," {div} ",f(tm,2)," = ",sig(v,3)," m s{^-1}"),cat("(b) {eta} = 2r{^2}g({rho}B {neg} {rho}C)/9v = 2 {x} (",sci(r,3),"){^2} {x} 9.81 {x} ",n((rb-rc))," {div} (9 {x} ",sig(v,3),") = ",sig(eta,3)," Pa s"),cat("(c) ",verdict)));
}

function genmelt(s) {
  let m = 0, t0 = 0, tm = 0, c = 0, l = 0, kc = 0, cl = 0, e1 = 0, e2 = 0, et = 0, ef = 0, pc = 0, verdict = "";
  m = rs(20,100,5);
  t0 = rs(10,20,1);
  tm = rs(28,36,1);
  c = (rs(2,4,0.1)*1000);
  l = (rs(1,2,0.05)*100000);
  cl = clng(pick(1,5,15));
  kc = rd(((m*5.3)*rs(0.8,1.2,0.01)),0);
  e1 = (((m/1000)*c)*((tm-t0)));
  e2 = ((m/1000)*l);
  et = (e1+e2);
  ef = (kc*4200);
  pc = ((et/ef)*100);
  if ((pc>=cl)) {
    verdict = cat("at least ",cl,"%, so the claim is right");
  } else {
    verdict = cat("less than ",cl,"%, so the claim is wrong");
  }
  sett(s,"QText",cat(n(m)," g of chocolate (c = ",sci(c,2)," J kg{^-1} K{^-1}, L = ",sci(l,3)," J kg{^-1}) is warmed from ",n(t0)," {deg}C and melts at ",n(tm)," {deg}C. Digesting it releases ",n(kc)," kcal (1 kcal = 4200 J). Claim: melting takes at least ",cl,"% of that energy.|","(a) Find the energy to warm it.   (b) Find the energy to melt it.   (c) Test the claim."));
  setsteps(s,array(cat("(a) mc{D}{th} = ",f((m/1000),3)," {x} ",n(c)," {x} ",n((tm-t0))," = ",sci(e1,3)," J"),cat("(b) mL = ",f((m/1000),3)," {x} ",sci(l,3)," = ",sci(e2,3)," J;  total ",sci(et,3)," J"),cat("Food energy = ",n(kc)," {x} 4200 = ",sci(ef,3)," J"),cat("(c) ",sci(et,3)," {div} ",sci(ef,3)," = ",sig(pc,2),"%: ",verdict)));
}

function genmix(s) {
  let b0 = 0, a0 = 0, v1 = 0, v2 = 0, t1 = 0, t2 = 0, bb = 0, res = 0, vl = 0, gr = 0, ic = 0, fr = 0, l = 0, tp = 0, k = 0, th = 0, tt = 0;
  b0 = rs(0.3,0.6,0.01);
  a0 = rs(400,900,10);
  v1 = rs(2,6,0.01);
  v2 = rs(10,20,0.01);
  t1 = rd((a0*Math.pow(v1,b0)),(-1));
  t2 = rd((a0*Math.pow(v2,b0)),(-1));
  bb = (((log(t2)-log(t1)))/((log(v2)-log(v1))));
  sett(s,"Q1",cat("T = aV^b. Two points: (",f(v1,2)," V, ",n(t1)," K) and (",f(v2,2)," V, ",n(t2)," K). Find b from the log{ndash}log gradient."));
  sett(s,"Ans1",cat("b = (log ",n(t2)," {neg} log ",n(t1),") {div} (log ",f(v2,2)," {neg} log ",f(v1,2),") = ",f(bb,2)));
  res = pick(0.01,0.1,1);
  vl = rs(2,50,0.1);
  sett(s,"Q2",cat("A ",f(vl,2)," mm reading is taken with an instrument of resolution ",n(res)," mm. Find the % uncertainty (half the resolution)."));
  sett(s,"Ans2",cat(n((res/2))," {div} ",f(vl,2)," {x} 100 = ",sig((((res/2)/vl)*100),2),"%"));
  gr = rs(20,60,0.5);
  ic = rs(5,20,0.5);
  sett(s,"Q3",cat("A graph of T{^2} against added mass m is a straight line with gradient ",f(gr,1)," s{^2} kg{^-1} and intercept ",f(ic,1)," s{^2}. Find the trolley's mass M."));
  sett(s,"Ans3",cat("T{^2} = (4{pi}{^2}/k)m + 4{pi}{^2}M/k: M = intercept {div} gradient = ",f(ic,1)," {div} ",f(gr,1)," = ",sig((ic/gr),3)," kg"));
  fr = clng(pick(256,288,320,384,426,480,512));
  l = rs(0.15,0.35,0.001);
  sett(s,"Q4",cat("A ",fr," Hz tuning fork gives its first resonance with a ",f(l,3)," m air column (node at the water, antinode at the top). Find the speed of sound."));
  sett(s,"Ans4",cat("L = {lam}/4, so v = 4fL = 4 {x} ",fr," {x} ",f(l,3)," = ",sig(((4*fr)*l),3)," m s{^-1}"));
  tp = rs(0.5,3,0.01);
  k = rs(0.1,50,0.1);
  sett(s,"Q5",cat("A mass on a spring (k = ",n(k)," N m{^-1}) has period ",f(tp,2)," s. Find the mass."));
  sett(s,"Ans5",cat("m = k(T/2{pi}){^2} = ",n(k)," {x} (",f(tp,2)," {div} 2{pi}){^2} = ",sig((k*Math.pow((((tp/2)/3.14159265358979)),2)),3)," kg"));
  th = rs(10,200,0.1);
  tt = rd((th*rs(2,10,0.5)),0);
  sett(s,"Q6",cat("Half-life ",f(th,1)," s. Roughly how many half-lives in ",n(tt)," s, and what fraction is left?"));
  sett(s,"Ans6",cat(n(tt)," {div} ",f(th,1)," = ",f((tt/th),1)," half-lives;  ({half})^",f((tt/th),1)," = ",sig((Math.pow(0.5,((tt/th)))*100),2),"%"));
}

function genexit(s) {
  let l = 0, tp = 0, ac = 0, x = 0, am = 0, w = 0, m = 0, d = 0, t = 0, v = 0;
  l = rs(0.3,2.5,0.05);
  tp = ((2*3.14159265358979)*sqr((l/g)));
  sett(s,"Q1",cat("A pendulum is ",f(l,2)," m long. How long does it take to swing from its lowest point to its highest?"));
  sett(s,"Ans1",cat("T = 2{pi}{sqrt}(l/g) = ",sig(tp,3)," s;  T/4 = ",sig((tp/4),2)," s"));
  ac = rd((Math.pow(rs(1,3.5,0.1),2)*4),0);
  x = 4;
  am = rs(10,30,1);
  w = sqr((ac/x));
  sett(s,"Q2",cat("An oscillator has a = ",n(ac)," cm s{^-2} at x = ",f(x,1)," cm and amplitude ",n(am)," cm. Find v(max)."));
  sett(s,"Ans2",cat("{w} = {sqrt}(",n(ac),"/",f(x,1),") = ",sig(w,3)," rad s{^-1};  v = {w}A = ",sig(((w*am)/100),2)," m s{^-1}"));
  d = rs(15,30,0.01);
  t = rs(1,3,0.01);
  v = (((3.14159265358979*Math.pow(((d/2)),2))*t)/1000);
  m = rd(v*rs(7,19.3,0.1),1);
  sett(s,"Q3",cat("A coin has mass ",f(m,1)," g, diameter ",f(d,2)," mm and thickness ",f(t,2)," mm. Find its density in g cm{^-3}."));
  sett(s,"Ans3",cat("V = {pi}(d/2){^2}t = ",sig(v,3)," cm{^3};  {rho} = ",f(m,1)," {div} ",sig(v,3)," = ",sig((m/v),3)," g cm{^-3}"));
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  const ins = pick(["Calipers read to 0.01 mm", "{pm} 0.005 mm (half the resolution)"], ["A stopwatch reads to 0.01 s", "{pm} 0.005 s in principle, but reaction time ({approx} 0.1{ndash}0.2 s) is much bigger"], ["A ruler reads to 1 mm", "{pm} 0.5 mm per reading (half the resolution)"]);
  const C = RSj(-20, 99, 0.5), T = RSj(0.5, 20, 0.1), L = RSj(0.2, 2, 0.05), k = RIj(50, 900);
  return DN([[ins[0] + ". What uncertainty do you quote?", ins[1]],
    ["Convert " + f(C, 1) + " {deg}C to kelvin.", f(C, 1) + " + 273 = " + f(C + 273, 1) + " K"],
    ["A signal has a period of " + f(T, 1) + " ms. Find its frequency.", "f = 1/T = 1 {div} " + f(T / 1000, 4) + " = " + sig(1000 / T, 3) + " Hz"],
    ["Find the period of a " + f(L, 2) + " m pendulum.", "T = 2{pi}{sqrt}(" + f(L, 2) + " {div} 9.81) = " + f(2 * PIc * Math.sqrt(L / 9.81), 2) + " s"],
    ["Convert " + k + " kcal to joules (1 kcal = 4200 J).", k + " {x} 4200 = " + sci(k * 4200, 3) + " J"]]);
}

const M={YLD:genyld,COIN:gencoin,HELIUM:genhelium,CHLADNI:genchladni,RADON:genradon,PEND:genpend,JUMP:genjump,CHOC:genchoc,MELT:genmelt,MIX:genmix,EXIT:genexit,DONOW:gendonow};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
return P})();
// June 2018-2020 exam pages: turn a generator's text boxes into question lines + revealable parts
function epq(o,kind,cue){
  const L=s=>String(s||'').split(/\r\n|\r|\n/).filter(x=>x.trim()!=='');
  if(kind==='mix'){const q=cue?[cue]:[],p=[];
    for(let i=1;i<=8;i++){if(!o['Q'+i])continue;const t=o['Q'+i].trim();q.push(/^\d+\. /.test(t)?t:i+'. '+t);p.push([String.fromCharCode(64+i),'Question '+i,L(o['Ans'+i])])}
    return{q,p}}
  const q=L(o.QText).flatMap(x=>x.split(/\s{2,}(?=\([a-h]\)|\((?:i|ii|iii)\)\s)/)),steps=[];for(let i=1;i<=15;i++)if(o['Step'+i])steps.push(...L(o['Step'+i]));
  const qs=q.join(' '),heads={};let m;const re=/\(([a-h])\)\s*(.*?)(?=\s+\([a-h]\)\s|$)/g;while((m=re.exec(qs)))heads[m[1]]=m[2].trim();
  const p=[];let cur=[];
  for(const s of steps){cur.push(s);const k=s.match(/^\(([a-h])\)/);if(k){p.push([k[1].toUpperCase(),heads[k[1]]||'',cur]);cur=[]}}
  if(cur.length){if(p.length)p[p.length-1][2].push(...cur);else p.push(['A','Worked answer',cur])}
  // two labels can share one step ("(a) ... (b) ...") or repeat: keep letters unique and in order
  const seen=new Set();for(const x of p){while(seen.has(x[0]))x[0]=String.fromCharCode(x[0].charCodeAt(0)+1);seen.add(x[0])}
  return{q,p}}
function ephinge(head,qs){
  const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const q=[head],p=[];
  qs.forEach(([stem,opts,ci,why],n)=>{
    // numeric or ordered options (numbers, "both ..." pairs) keep their order; word options are shuffled
    const num=opts.every(o=>/^[−\-+]?\d/.test(o.trim()));
    const o=num?opts.map((t,i)=>[t,i===ci]):sh(opts.map((t,i)=>[t,i===ci]));
    const k=o.findIndex(x=>x[1]);
    q.push((n+1)+'. '+stem,...o.map((x,i)=>'ABCD'[i]+'   '+x[0]));
    p.push([String.fromCharCode(65+n),'Question '+(n+1),['Answer '+'ABCD'[k]+': '+o[k][0]+'. '+(/^(?!(sin|cos|tan|sec|cosec|cot|ln|log|lim|max|min|dy|dx|e)\s)([a-z]{2,}|a)\s(?!=)/.test(why)?why.charAt(0).toUpperCase()+why.slice(1):why)]])});
  return{q,p}}
