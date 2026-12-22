const MPV=(()=>{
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
P['m18p1']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setq(s,nm,k,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
const pi_=Math.PI;
function kt(k) {
  k = clng(k);
  let __r = "";
  if ((k==1)) {
    __r = "{th}";
  } else {
    __r = cat(k,"{th}");
  }
  return __r;
}

function ck(k) {
  k = clng(k);
  let __r = "";
  if ((k==1)) {
    __r = "k";
  } else {
    __r = cat(k,"k");
  }
  return __r;
}

function invk(k) {
  k = clng(k);
  let __r = "";
  if ((k==1)) {
    __r = "1/k";
  } else {
    __r = cat("1/(",k,"k)");
  }
  return __r;
}

function overk(nu, de) {
  nu = clng(nu);
  de = clng(de);
  let g0 = 0, __r = "";
  g0 = clng(gcd(nu,de));
  nu = clng(idiv(nu,g0));
  de = clng(idiv(de,g0));
  if ((de==1)) {
    __r = cat(nu,"/k");
  } else {
    __r = cat(nu,"/(",de,"k)");
  }
  return __r;
}

function lns(nu, de) {
  nu = clng(nu);
  de = clng(de);
  let t = "", __r = "";
  t = fr(nu,de);
  if ((instr(t,"/")>0)) {
    __r = cat("ln(",t,")");
  } else {
    __r = cat("ln ",t);
  }
  return __r;
}

function gensmall(s) {
  let a = 0, b = 0, c = 0, fn = "";
  if ((rnd()<0.6)) {
    a = clng(ri(2,6));
    b = clng(ri(1,3));
    c = clng(ri(1,4));
    fn = pick("sin","tan");
    sett(s,"QText",cat("Given that {th} is small and measured in radians, use the small angle approximations to find an approximate value of|","(1 {neg} cos ",kt(a),") {div} (",kt(b)," ",fn," ",kt(c),")"));
    setsteps(s,array(cat(fn," ",kt(c)," {approx} ",kt(c),";   cos ",kt(a)," {approx} 1 {neg} (",kt(a),"){^2}/2"),cat("Numerator: 1 {neg} (1 {neg} ",(a*a),"{th}{^2}/2) = ",termf((a*a),2,"{th}{^2}",true)),cat("Denominator: ",kt(b)," {x} ",kt(c)," = ",terms((b*c),"{th}{^2}",true)),cat("Answer: ",termf((a*a),2,"{th}{^2}",true)," {div} ",terms((b*c),"{th}{^2}",true)," = ",fr((a*a),((2*b)*c)))));
  } else {
    D1: do {
      a = clng(ri(1,4));
      b = clng(ri(1,4));
      c = clng(ri(2,6));
    } while (!((a!=b)));
    sett(s,"QText",cat("Given that {th} is small and measured in radians, use the small angle approximations to find an approximate value of|","(sin ",kt(a)," sin ",kt(b),") {div} (1 {neg} cos ",kt(c),")"));
    setsteps(s,array(cat("sin ",kt(a)," {approx} ",kt(a),",  sin ",kt(b)," {approx} ",kt(b),";   cos ",kt(c)," {approx} 1 {neg} (",kt(c),"){^2}/2"),cat("Numerator: ",kt(a)," {x} ",kt(b)," = ",terms((a*b),"{th}{^2}",true)),cat("Denominator: 1 {neg} (1 {neg} ",(c*c),"{th}{^2}/2) = ",termf((c*c),2,"{th}{^2}",true)),cat("Answer: ",terms((a*b),"{th}{^2}",true)," {div} ",termf((c*c),2,"{th}{^2}",true)," = ",fr(((2*a)*b),(c*c)))));
  }
}

function genstat(s) {
  let m = 0, k = 0, c = 0, b = 0, x0 = 0, nat = "";
  D1: do {
    m = clng(ri(2,3));
    k = clng(ri((-12),(((4*m)*m)+6)));
  } while (!(((k!=0)&&(k!=((4*m)*m)))));
  c = clng(((2*m)*k));
  b = clng(((((-2)*m)*m)-k));
  x0 = clng((m*m));
  if (((((4*m)*m)-k)>0)) {
    nat = "> 0, so a minimum";
  } else {
    nat = "< 0, so a maximum";
  }
  sett(s,"QText",cat("A curve C has equation y = x{^2}",terms(b,"x",false),terms(c,"{sqrt}x",false),",  x > 0|","(a) Find (i) dy/dx  (ii) d{^2}y/dx{^2}.   (b) Verify that C has a stationary point when x = ",x0,".   (c) Determine the nature of this stationary point, giving a reason."));
  setsteps(s,array(cat("(a)(i) dy/dx = 2x",terms(b,"",false),terms((m*k),"x^({neg}{half})",false)),cat("(a)(ii) d{^2}y/dx{^2} = 2",termf(((-m)*k),2,"x^({neg}3/2)",false)),cat("(b) At x = ",x0,": dy/dx = ",(2*x0),terms(b,"",false),terms(k,"",false)," = 0, so C is stationary"),cat("(c) d{^2}y/dx{^2} = 2",termf((-k),((2*m)*m),"",false)," = ",fr((((4*m)*m)-k),((2*m)*m))," ",nat)));
}

function gencircle(s) {
  let m = 0, p = 0, q = 0, t = 0, ax = 0, ay = 0, c = 0, k1 = 0, r2 = 0, ox = 0, oy = 0, kk = 0, pa = "", ls = "";
  D1: do {
    m = clng(pick(2,3,(-2),(-3),2,3));
    p = clng(ri(1,6));
    q = clng(ri(1,9));
    t = clng(pick(1,2,(-1),(-2)));
    ax = clng((p-(t*m)));
    ay = clng((q+t));
    c = clng((q-(m*p)));
  } while (!((((((ax>=1)&&(ax<=12))&&(ay>=1))&&(ay<=12))&&(c!=0))));
  r2 = clng(((((p-ax))*((p-ax)))+(((q-ay))*((q-ay)))));
  ox = clng(((2*ax)-p));
  oy = clng(((2*ay)-q));
  kk = clng((oy-(m*ox)));
  k1 = clng(((m*ay)+ax));
  if ((m>0)) {
    pa = cat(m,"y + x = ",f(k1,0));
  } else {
    pa = cat(abs(m),"y {neg} x = ",f((-k1),0));
  }
  ls = cat("y = ",terms(m,"x",true),terms(c,"",false));
  sett(s,"QText",cat("The circle C has centre A(",ax,", ",ay,"). The line l, with equation ",ls,", is the tangent to C at the point P.|","(a) Show that an equation of the line PA is ",pa,".   (b) Find an equation for C.   (c) The line y = ",terms(m,"x",true)," + k, k {ne} ",f(c,0),", is also a tangent to C. Find k."));
  setsteps(s,array(cat("(a) Radius {perp} tangent: gradient of PA = ",fr((-1),m)),cat("y {neg} ",ay," = ",fr((-1),m),"(x {neg} ",ax,")  {arr}  ",pa),cat("(b) Solve with ",ls,": P = (",p,", ",q,")"),cat("r{^2} = (",p," {neg} ",ax,"){^2} + (",q," {neg} ",ay,"){^2} = ",r2),cat("C: (x {neg} ",ax,"){^2} + (y {neg} ",ay,"){^2} = ",r2),cat("(c) The other tangent touches at the opposite end of the diameter: (",f(ox,0),", ",f(oy,0),")"),cat("k = y",terms((-m),"x",false)," = ",f(oy,0)," {neg} (",f(m,0),")(",f(ox,0),") = ",f(kk,0))));
}

function genlogint(s) {
  let a = 0, b1 = 0, b2 = 0, nn = 0, c = 0, l1 = "", l2 = "";
  a = clng(ri(1,6));
  b1 = clng(ri(2,5));
  b2 = clng(ri(2,4));
  nn = clng(ri(2,4));
  c = clng(ri(1,6));
  l1 = cat(b1,"x {neg} k");
  l2 = cat(b2,"x {neg} k");
  sett(s,"QText",cat("Given that k is a positive constant,|","(a) show that {int} from k to ",ck(nn)," of ",a,"/(",l1,") dx is independent of k,   (b) show that {int} from k to 2k of ",c,"/(",l2,"){^2} dx is inversely proportional to k."));
  setsteps(s,array(cat("(a) {int} ",a,"/(",l1,") dx = ",coefs(a,b1)," ln(",l1,")"),cat("= ",coefs(a,b1),"[ln ",ck(((b1*nn)-1))," {neg} ln ",ck((b1-1)),"]"),cat("= ",coefs(a,b1)," ",lns(((b1*nn)-1),(b1-1)),": no k, so independent of k"),cat("(b) {int} ",c,"(",l2,"){^-2} dx = {neg}",coefs(c,b2),"(",l2,"){^-1}"),cat("= ",coefs(c,b2),"(",invk((b2-1))," {neg} ",invk(((2*b2)-1)),") = ",overk(c,(((b2-1))*(((2*b2)-1)))),":  {prop} 1/k")));
}

function genharbour(s) {
  let a0 = 0, b0 = 0, te = 0, l = 0, dmin = 0, tr = 0, dtr = 0, de = 0, sv = 0, al = 0, tu = 0, ok = false;
  D1: do {
    a0 = rs(4,7,0.5);
    b0 = pick(1.5,2,2.5,3);
    te = rs(4.5,8,0.5);
    l = pick(1.5,2,2.5,3);
    dmin = rd((((a0-b0)+0.3)+(0.1*ri(0,30))),1);
    tr = (te+l);
    dtr = (a0+(b0*sin(deg2rad((30*tr)))));
    sv = (((dmin-a0))/b0);
    ok = false;
    if ((((b0<(a0-0.5))&&(dmin<(a0-0.2)))&&(dtr<(dmin-0.05)))) {
      al = ((asin(sv)*180)/pi_);
      tu = (((360+al))/30);
      D2: while (((tu-12)>=tr)) {
        tu = (tu-12);
      }
      D3: while ((tu<tr)) {
        tu = (tu+12);
      }
      if ((tu<23.9)) {
        ok = true;
      }
    }
  } while (!(ok));
  de = (a0+(b0*sin(deg2rad((30*te)))));
  sett(s,"QText",cat("The depth of water, D metres, in a harbour is modelled by D = ",n(a0)," + ",n(b0)," sin(30t){deg}, 0 {le} t < 24, where t is the number of hours after midnight. ","A boat enters the harbour at ",times(te)," and takes ",n(l)," hours to load. It needs a depth of at least ",n(dmin)," m to leave.|","(a) Find the depth when the boat enters.   (b) Find, to the nearest minute, the earliest time the boat can leave."));
  setsteps(s,array(cat("(a) D = ",n(a0)," + ",n(b0)," sin(30 {x} ",n(te),"){deg} = ",f(de,2)," m"),cat("Loaded at ",times(tr)," (t = ",n(tr),"): D = ",f(dtr,2)," m < ",n(dmin)," m, so it must wait"),cat("(b) ",n(a0)," + ",n(b0)," sin(30t){deg} = ",n(dmin),"  {arr}  sin(30t){deg} = ",n(rd(sv,4))),cat("D next rises through ",n(dmin)," m when 30t = ",f((30*tu),2),"{deg}  (sin{^-1} gives ",f(al,2),"{deg})"),cat("t = ",f(tu,2)," hours = ",times(tu))));
}

function genimplicit(s) {
  let a = 0, k = 0, nn = 0;
  a = clng(ri(2,5));
  k = clng(pick(2,3,5,6,7,10));
  nn = clng(((a*((a-1)))*k));
  sett(s,"QText",cat("A cycle track is modelled by the curve x{^2} {neg} 2xy + ",a,"y{^2} = ",nn," (x east, y north, in km).|","(a) Show that dy/dx = (y {neg} x)/(",a,"y {neg} x).   (b) Find the exact coordinates of P, the point furthest west.   (c) Explain how to find the point furthest north."));
  setsteps(s,array(cat("(a) 2x {neg} (2y + 2x dy/dx) + ",(2*a),"y dy/dx = 0"),cat("dy/dx(",(2*a),"y {neg} 2x) = 2y {neg} 2x  {arr}  dy/dx = (y {neg} x)/(",a,"y {neg} x)"),cat("(b) Furthest west/east: the tangent is vertical, so ",a,"y {neg} x = 0, x = ",a,"y"),cat("Substitute: ",(a*a),"y{^2} {neg} ",(2*a),"y{^2} + ",a,"y{^2} = ",nn,"  {arr}  ",(a*((a-1))),"y{^2} = ",nn,", y{^2} = ",k),cat("West: y = {neg}",surdq(k),", x = {neg}",surdq(((a*a)*k)),":  P({neg}",surdq(((a*a)*k)),", {neg}",surdq(k),")"),cat("(c) Furthest north: dy/dx = 0, so y = x. Solve with the curve: ",terms((a-1),"x{^2}",true)," = ",nn,"; take the positive root")));
}

function genbinom(s) {
  let a = 0, q = 0, vs = "", nu = 0, de = 0, tv = 0;
  a = clng(ri(2,6));
  q = clng(ri((a+3),12));
  if ((a>=3)) {
    vs = "1/2";
  } else {
    vs = "3/4";
  }
  nu = clng(((((8*q)*q)+((4*((a+1)))*q))+(((3+(2*a))-(a*a)))));
  de = clng(((8*q)*q));
  tv = sqr((((q+a))/((q-1))));
  sett(s,"QText",cat("(a) Use binomial expansions to show that {sqrt}((1 + ",a,"x)/(1 {neg} x)) {approx} 1",termf((a+1),2,"x",false),termf(((3+(2*a))-(a*a)),8,"x{^2}",false),"|","(b) A student substitutes x = ",vs,". Give a reason why this should not be used.   (c) Substitute x = 1/",q," into both sides to approximate {sqrt}(",fr((q+a),(q-1)),"). Give your answer as a fraction."));
  setsteps(s,array(cat("(1 + ",a,"x)^({half}) {approx} 1",termf(a,2,"x",false),termf(((-a)*a),8,"x{^2}",false)),"(1 {neg} x)^({neg}{half}) {approx} 1 + (1/2)x + (3/8)x{^2}",cat("Multiply:  x: ",fr(a,2)," + 1/2 = ",fr((a+1),2),";   x{^2}: 3/8 + ",fr(a,4)," {neg} ",fr((a*a),8)," = ",fr(((3+(2*a))-(a*a)),8)),cat("So {sqrt}((1 + ",a,"x)/(1 {neg} x)) {approx} 1",termf((a+1),2,"x",false),termf(((3+(2*a))-(a*a)),8,"x{^2}",false)),cat("(b) Valid only for {bar}x{bar} < ",fr(1,a),"; x = ",vs," is outside this, so the expansion is not valid"),cat("(c) x = 1/",q,":  {sqrt}(",fr((q+a),(q-1)),") {approx} ",fr(nu,de)," = ",f((nu/de),5),"  (true value ",f(tv,5),")")));
}

function gencar(s) {
  let up = false, y1 = 0, y2 = 0, t1 = 0, t2 = 0, v1 = 0, v2 = 0, p0 = 0, p4 = 0, a0 = 0, vt = 0, tt = 0, itm = "", wd = "";
  up = ((rnd()<0.65));
  y1 = clng(ri(2003,2007));
  y2 = clng((y1+ri(5,9)));
  t1 = clng((y1-2001));
  t2 = clng((y2-2001));
  if (up) {
    itm = pick("vintage car","painting","rare stamp collection");
    v1 = rs(15000,40000,1000);
    p0 = rs(1.03,1.09,0.005);
    v2 = rd((v1*Math.pow(p0,((t2-t1)))),(-3));
    vt = rd((v2*rs(1.6,2.6,0.1)),(-4));
    wd = "exceeds";
  } else {
    itm = pick("van","tractor","motorbike");
    v1 = rs(12000,30000,500);
    p0 = rs(0.82,0.92,0.01);
    v2 = rd((v1*Math.pow(p0,((t2-t1)))),(-2));
    vt = rd((v2*rs(0.3,0.5,0.05)),(-2));
    wd = "falls below";
  }
  p4 = rd(Math.pow(((v2/v1)),((1/((t2-t1))))),4);
  a0 = (v1/Math.pow(p4,t1));
  tt = (log((vt/a0))/log(p4));
  sett(s,"QText",cat("The value, {gbp}V, of a ",itm," t years after 1 January 2001 is modelled by V = Ap^t, where A and p are constants. It was worth ",gbp(v1)," on 1 January ",y1," and ",gbp(v2)," on 1 January ",y2,".|","(a) (i) Find p to 4 decimal places.  (ii) Find A to the nearest {gbp}100.   (b) Interpret A and p.   (c) Find the year during which the value first ",wd," ",gbp(vt),"."));
  setsteps(s,array(cat("(a)(i) Ap{^",t1,"} = ",n(v1)," and Ap{^",t2,"} = ",n(v2),"  {arr}  p{^",((t2-t1)),"} = ",n(v2)," {div} ",n(v1)),cat("p = (",n(v2)," {div} ",n(v1),")^(1/",((t2-t1)),") = ",f(p4,4)),cat("(ii) A = ",n(v1)," {div} ",f(p4,4),"{^",t1,"} = ",gbp(a0)," {approx} ",gbp(rd(a0,(-2)))),cat("(b) A: the value on 1 January 2001.   p: the yearly multiplier (value ",iif(up,"rises","falls")," by ",f((abs((p4-1))*100),2),"% a year)"),cat("(c) Ap^t = ",n(vt),"  {arr}  t = ln(",n(vt)," {div} ",f(a0,0),") {div} ln ",f(p4,4)," = ",f(tt,2)),cat("t = ",f(tt,2)," is during year 2001 + ",int(tt),", so in ",((2001+int(tt))))));
}

function genmix(s) {
  let ar = 0, k = 0, b = 0, c = 0, h0 = 0, aa = 0, n1 = 0, v1 = 0, v2 = 0, p = 0, q = 0, r = 0, w = 0, a = 0, sel = 0, c1 = 0, m1 = 0, m2 = 0, cc = 0, bb = 0, nu = 0, _sc0 = undefined;
  ar = clng(ri(5,30));
  k = clng(ri(3,6));
  setq(s,"Q1",1,cat("A sector has area ",ar," cm{^2}. Its perimeter is ",k," times its arc length. Find the exact value of the radius r."));
  sett(s,"Ans1",cat("2r + r{th} = ",k,"r{th}: {th} = ",fr(2,(k-1)),";  {half}r{^2}{th} = ",ar,": r = ",surdq((ar*((k-1))))));
  b = pick(0.25,0.2,0.5);
  c = clng(pick(20,40,50));
  h0 = clng(ri(3,9));
  setq(s,"Q2",2,cat("dH/dt = H cos(",n(b),"t)/",c,", with H = ",h0," when t = 0. Find H in terms of t and the maximum value of H."));
  sett(s,"Ans2",cat("ln H = sin(",n(b),"t)/",n((b*c))," + ln ",h0,":  H = ",h0,"e^(sin(",n(b),"t)/",n((b*c)),"); max ",f((h0*exp((1/((b*c))))),2)));
  aa = clng(ri(6,10));
  n1 = clng(0);
  D1: while ((!(((((2*log((aa-n1)))-n1)>0)&&((((2*log(((aa-n1)-1)))-n1)-1)<0))))) {
    n1 = clng((n1+1));
  }
  v1 = ((2*log((aa-n1)))-n1);
  v2 = (((2*log(((aa-n1)-1)))-n1)-1);
  setq(s,"Q3",3,cat("Show that the equation 2ln(",aa," {neg} x) = x has a root between ",n1," and ",(n1+1),"."));
  sett(s,"Ans3",cat("f(x) = 2ln(",aa," {neg} x) {neg} x:  f(",n1,") = ",f(v1,3)," > 0,  f(",(n1+1),") = ",f(v2,3)," < 0; sign change and f continuous, so a root"));
  p = clng(ri(1,5));
  q = clng(pick(1,2));
  r = clng(ri(1,6));
  w = clng(ri(1,4));
  setq(s,"Q4",4,cat("A curve has parametric equations x = ",p," + ",iif((q==1),"",q),"sin t,  y = ",r," + ",iif((w==1),"",w),"cos 2t. Find a Cartesian equation and the possible values of x."));
  sett(s,"Ans4",cat("cos 2t = 1 {neg} 2sin{^2}t, sin t = ",iif((q==1),cat("x {neg} ",p),cat("(x {neg} ",p,")/",q)),":  y = ",(r+w)," {neg} ",coefs((2*w),(q*q)),"(x {neg} ",p,"){^2},  ",(p-q)," {le} x {le} ",(p+q)));
  a = clng(ri(2,5));
  c1 = clng((a*pick(1,(-1))));
  sel = clng(ri(1,3));
  _sc0 = sel;
  if (false) {
  } else if ((_sc0==1)) {
    setq(s,"Q5",5,cat("Find the first three terms of the expansion of (1",terms(c1,"x",false),"){^-1} and state when it is valid."));
    sett(s,"Ans5",cat("1",terms((-c1),"x",false),terms((c1*c1),"x{^2}",false),",  valid for {bar}x{bar} < 1/",a));
  } else if ((_sc0==2)) {
    setq(s,"Q5",5,cat("Find the first three terms of the expansion of (1",terms(c1,"x",false),"){^-2} and state when it is valid."));
    sett(s,"Ans5",cat("1",terms(((-2)*c1),"x",false),terms(((3*c1)*c1),"x{^2}",false),",  valid for {bar}x{bar} < 1/",a));
  } else {
    setq(s,"Q5",5,cat("Find the first three terms of the expansion of (1",terms(c1,"x",false),")^({half}) and state when it is valid."));
    sett(s,"Ans5",cat("1",termf(c1,2,"x",false),termf(((-c1)*c1),8,"x{^2}",false),",  valid for {bar}x{bar} < 1/",a));
  }
  m1 = clng(ri(1,2));
  m2 = clng((m1+ri(1,2)));
  cc = clng((m1*m1));
  bb = clng(((m2*m2)-cc));
  nu = clng(((6*((Math.pow(m2,5)-Math.pow(m1,5))))-((10*cc)*((Math.pow(m2,3)-Math.pow(m1,3))))));
  setq(s,"Q6",6,cat("Use the substitution u = x + ",cc," to find the exact value of {int} from 0 to ",bb," of x{sqrt}(x + ",cc,") dx."));
  sett(s,"Ans6",cat("{int}(u {neg} ",cc,")u^({half}) du = [(2/5)u^(5/2) {neg} ",coefs((2*cc),3),"u^(3/2)] from ",cc," to ",(m2*m2)," = ",fr(nu,15)));
}

function genexit(s) {
  let m = 0, k = 0, b = 0, c = 0, x0 = 0, nat = "", a = 0, bb = 0, p = 0, q = 0, r2 = 0, a0 = 0, p4 = 0, vt = 0, tt = 0;
  D1: do {
    m = clng(ri(2,3));
    k = clng(ri((-12),(((4*m)*m)+6)));
  } while (!(((k!=0)&&(k!=((4*m)*m)))));
  c = clng(((2*m)*k));
  b = clng(((((-2)*m)*m)-k));
  x0 = clng((m*m));
  if (((((4*m)*m)-k)>0)) {
    nat = "> 0: minimum";
  } else {
    nat = "< 0: maximum";
  }
  setq(s,"Q1",1,cat("y = x{^2}",terms(b,"x",false),terms(c,"{sqrt}x",false),". Show that x = ",x0," gives a stationary point and find its nature."));
  sett(s,"Ans1",cat("dy/dx = 2x",terms(b,"",false),terms((m*k),"x^({neg}{half})",false)," = ",(2*x0),terms(b,"",false),terms(k,"",false)," = 0;  d{^2}y/dx{^2} = ",fr((((4*m)*m)-k),((2*m)*m))," ",nat));
  a = clng(ri((-5),8));
  bb = clng(ri((-5),8));
  D2: do {
    p = clng((a+ri((-5),5)));
    q = clng((bb+ri((-5),5)));
  } while (!(((p!=a)||(q!=bb))));
  r2 = clng((Math.pow(((p-a)),2)+Math.pow(((q-bb)),2)));
  setq(s,"Q2",2,cat("A circle has centre (",f(a,0),", ",f(bb,0),") and passes through (",f(p,0),", ",f(q,0),"). Find its equation."));
  sett(s,"Ans2",cat("r{^2} = (",f(p,0)," {neg} ",iif((a<0),cat("(",f(a,0),")"),f(a,0)),"){^2} + (",f(q,0)," {neg} ",iif((bb<0),cat("(",f(bb,0),")"),f(bb,0)),"){^2} = ",r2,":  ",brx("x",a),"{^2} + ",brx("y",bb),"{^2} = ",r2));
  a0 = rs(5000,40000,100);
  p4 = rs(1.03,1.12,0.001);
  vt = rd((a0*Math.pow(p4,rs(8,25,1))),(-4));
  tt = (log((vt/a0))/log(p4));
  setq(s,"Q3",3,cat("V = ",n(a0)," {x} ",n(p4),"^t, t years after 1 January 2001. In which year does V first exceed ",gbp(vt),"?"));
  sett(s,"Ans3",cat("t = ln(",n(vt)," {div} ",n(a0),") {div} ln ",n(p4)," = ",f(tt,2),"  {arr}  during ",((2001+int(tt)))));
}

function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  t = replace(t,"|",vbcr);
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
  __r = t;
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
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="ne")) {
    __r = chrw(8800);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="alpha")) {
    __r = chrw(945);
  } else if ((_sc0=="beta")) {
    __r = chrw(946);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else if ((_sc0=="int")) {
    __r = chrw(8747);
  } else if ((_sc0=="inf")) {
    __r = chrw(8734);
  } else if ((_sc0=="Sig")) {
    __r = chrw(931);
  } else if ((_sc0=="equiv")) {
    __r = chrw(8801);
  } else if ((_sc0=="perp")) {
    __r = chrw(8869);
  } else if ((_sc0=="gbp")) {
    __r = chrw(163);
  } else if ((_sc0=="prime")) {
    __r = chrw(8242);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="sub3")) {
    __r = chrw(8323);
  } else if ((_sc0=="subn")) {
    __r = chrw(8345);
  } else if ((_sc0=="subp")) {
    __r = chrw(8330);
  } else if ((_sc0=="subr")) {
    __r = chrw(7523);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="bar")) {
    __r = "|";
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
  if (((right(s,1)==".")||(right(s,1)==","))) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function gbp(x) {
  let __r = "";
  __r = cat(chrw(163),format(x,"#,##0"));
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
  __r = ((d*pi_)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

function gcd(a, b) {
  a = clng(a);
  b = clng(b);
  let t = 0, __r = 0;
  a = clng(abs(a));
  b = clng(abs(b));
  D1: while ((b!=0)) {
    t = clng(vmod(a,b));
    a = clng(b);
    b = clng(t);
  }
  if ((a==0)) {
    a = clng(1);
  }
  __r = clng(a);
  return __r;
}

function fr(nu, de) {
  nu = clng(nu);
  de = clng(de);
  let g0 = 0, sg = "", __r = "";
  if ((de<0)) {
    nu = clng((-nu));
    de = clng((-de));
  }
  g0 = clng(gcd(nu,de));
  nu = clng(idiv(nu,g0));
  de = clng(idiv(de,g0));
  sg = "";
  if ((nu<0)) {
    sg = chrw(8722);
  }
  if ((de==1)) {
    __r = cat(sg,cstr(abs(nu)));
  } else {
    __r = cat(sg,cstr(abs(nu)),"/",cstr(de));
  }
  return __r;
}

function coefs(nu, de) {
  nu = clng(nu);
  de = clng(de);
  let t = "", __r = "";
  t = fr(nu,de);
  if ((t=="1")) {
    __r = "";
  } else if ((instr(t,"/")>0)) {
    __r = cat("(",t,")");
  } else {
    __r = t;
  }
  return __r;
}

function termf(nu, de, v, first) {
  nu = clng(nu);
  de = clng(de);
  let t = "", mag = "", __r = "";
  if ((nu==0)) {
    __r = "";
    return __r;
  }
  if ((de<0)) {
    nu = clng((-nu));
    de = clng((-de));
  }
  t = fr(abs(nu),de);
  if ((v=="")) {
    mag = t;
  } else if ((t=="1")) {
    mag = v;
  } else if ((instr(t,"/")>0)) {
    mag = cat("(",t,")",v);
  } else {
    mag = cat(t,v);
  }
  if (first) {
    if ((nu<0)) {
      __r = cat(chrw(8722),mag);
    } else {
      __r = mag;
    }
  } else {
    if ((nu<0)) {
      __r = cat(" ",chrw(8722)," ",mag);
    } else {
      __r = cat(" + ",mag);
    }
  }
  return __r;
}

function terms(c, v, first) {
  c = clng(c);
  let __r = "";
  __r = termf(c,1,v,first);
  return __r;
}

function surdq(n0) {
  n0 = clng(n0);
  let k = 0, best = 0, _ef1 = undefined, __r = "";
  best = clng(1);
  F1: for (k = 2, _eF1 = 200; k<=_eF1; k += 1) {
    if (((k*k)>n0)) {
      break F1;
    }
    if ((vmod(n0,((k*k)))==0)) {
      best = clng(k);
    }
  }
  n0 = clng(idiv(n0,((best*best))));
  if ((n0==1)) {
    __r = cstr(best);
  } else if ((best==1)) {
    __r = cat(chrw(8730),cstr(n0));
  } else {
    __r = cat(cstr(best),chrw(8730),cstr(n0));
  }
  return __r;
}

function brx(v, a) {
  a = clng(a);
  let __r = "";
  if ((a==0)) {
    __r = v;
  } else {
    __r = cat("(",v,terms((-a),"",false),")");
  }
  return __r;
}

function polyd(c3, c2, c1, c0) {
  c3 = clng(c3);
  c2 = clng(c2);
  c1 = clng(c1);
  c0 = clng(c0);
  let t = "", __r = "";
  t = terms(c3,"x{^3}",true);
  t = cat(t,terms(c2,"x{^2}",(t=="")));
  t = cat(t,terms(c1,"x",(t=="")));
  t = cat(t,terms(c0,"",(t=="")));
  if ((t=="")) {
    t = "0";
  }
  __r = t;
  return __r;
}

function times(t) {
  let mins = 0, __r = "";
  mins = clng(int(((t*60)+0.5)));
  __r = cat(format(idiv(mins,60),"00"),":",format(vmod(mins,60),"00"));
  return __r;
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  // 1. differentiate a√x − bx²
  const a = RIj(2, 9), b = RIj(2, 6);
  const half = a % 2 === 0 ? (a / 2 === 1 ? "" : String(a / 2)) : a + "/2";
  const q1 = ["Differentiate y = " + a + "{sqrt}x {neg} " + b + "x{^2}.", "dy/dx = " + (a % 2 === 0 ? half : "(" + half + ")") + "x^({neg}{half}) {neg} " + 2 * b + "x"];
  // 2. sector
  const r = RIj(3, 12), th = pick(0.2, 0.4, 0.5, 0.6, 0.8, 1.2, 1.5);
  const q2 = ["A sector has radius " + r + " cm and angle " + th + " radians. Find its arc length and area.", "s = r{th} = " + n(r * th) + " cm;  A = {half}r{^2}{th} = " + n(rd(0.5 * r * r * th, 2)) + " cm{^2}"];
  // 3. perpendicular line through (p, q) to y = mx + c (m = 2, 3, 4, 1/2)
  const m = pick(2, 3, 4), px = RIj(1, 9), py = RIj(1, 9), c = RIj(1, 5);
  const q3 = ["Find the equation of the line through (" + px + ", " + py + ") perpendicular to y = " + m + "x + " + c + ".", "gradient {neg}1/" + m + ":  y {neg} " + py + " = {neg}(1/" + m + ")(x {neg} " + px + "), i.e. " + m + "y + x = " + (m * py + px)];
  // 4. ∫ 1/(kx + d) dx
  const k = RIj(2, 7), d = RIj(1, 9);
  const q4 = pick(["Find {int} 1/(" + k + "x + " + d + ") dx.", "(1/" + k + ") ln{bar}" + k + "x + " + d + "{bar} + c"], ["Find {int} " + k + "/(" + k + "x + " + d + ") dx.", "ln{bar}" + k + "x + " + d + "{bar} + c"]);
  // 5. solve g^t = n
  const g = pick(1.02, 1.03, 1.04, 1.05, 1.06, 1.08, 1.1, 1.2), nn = RIj(2, 5);
  const q5 = ["Solve " + g + "ᵗ = " + nn + ".", "t = ln " + nn + " {div} ln " + g + " = " + f(Math.log(nn) / Math.log(g), 1)];
  return DN([q1, q2, q3, q4, q5]);
}
function genh5(s) {
  const k = RIj(2, 6), right = k * k / 2;
  const fr = x => Number.isInteger(x) ? String(x) : Number.isInteger(2 * x) ? (2 * x) + "/2" : (4 * x) + "/4";
  const fm = x => Number.isInteger(x) ? "1 {neg} " + (x === 1 ? "" : x) + "{th}{^2}" : "1 {neg} (" + fr(x) + "){th}{^2}";
  const cand = [right, k * k, k, k * k / 4, 2 * k].filter((v, i, A) => A.indexOf(v) === i).slice(0, 4);
  const sh = cand.slice().sort((p, q) => p - q);
  const opts = sh.map(fm), ci = sh.indexOf(right);
  const v = pick(1, -1) * RSj(0.25, 5, 0.25);
  return [HQ("For small {th} (in radians), cos " + k + "{th} {approx}", opts, ci, "1 {neg} (" + k + "{th}){^2}/2 = " + fm(right)),
    HQ("At a stationary point, d{^2}y/dx{^2} = " + n(v).replace("-", "{neg}") + ". The point is", ["a maximum", "a minimum", "a point of inflection", "impossible to tell"], v > 0 ? 1 : 0, v > 0 ? "d{^2}y/dx{^2} > 0 means a minimum" : "d{^2}y/dx{^2} < 0 means a maximum")];
}
function genh11(s) {
  const k = RIj(2, 9), pw = pick("{half}", "{neg}1", "{neg}2", "3/2");
  const kf = "1/" + k;
  const q1 = HQ("The binomial expansion of (1 + " + k + "x)^(" + pw + ") is valid for", ["{bar}x{bar} < " + k, "{bar}x{bar} < " + kf, "{bar}x{bar} < 1", "all x"], 1, "{bar}" + k + "x{bar} < 1, so {bar}x{bar} < " + kf);
  const a = RIj(1, 6), b = RIj(2, 4), fn = pick("sin", "cos");
  const q2 = HQ("x = " + a + " + " + b + " " + fn + " t. The possible values of x are", [a + " {le} x {le} " + (a + b), n(a - b) + " {le} x {le} " + (a + b), "all real x", "0 {le} x {le} 2{pi}"], 1, "{neg}1 {le} " + fn + " t {le} 1");
  return [q1, q2];
}

const M={SMALL:gensmall,STAT:genstat,CIRCLE:gencircle,LOGINT:genlogint,HARBOUR:genharbour,IMPLICIT:genimplicit,BINOM:genbinom,CAR:gencar,MIX:genmix,EXIT:genexit,DONOW:gendonow,H5:genh5,H11:genh11};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['m18p2']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setq(s,nm,k,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
const pi_=Math.PI;
function vecs(x, y, z) {
  x = clng(x);
  y = clng(y);
  z = clng(z);
  let t = "", __r = "";
  t = terms(x,"i",true);
  t = cat(t,terms(y,"j",(t=="")));
  t = cat(t,terms(z,"k",(t=="")));
  if ((t=="")) {
    t = "0";
  }
  __r = t;
  return __r;
}

function minsec(t) {
  let ts = 0, __r = "";
  ts = clng(int(((t*60)+0.5)));
  __r = cat((idiv(ts,60))," minutes ",(vmod(ts,60))," seconds");
  return __r;
}

function genfunc(s) {
  let p = 0, q = 0, c = 0, d = 0, a1 = 0, b1 = 0, gs = "";
  D1: do {
    p = clng(ri(1,3));
    c = clng(ri(1,4));
    q = clng(ri(1,8));
    d = clng((c+ri(1,3)));
    a1 = clng(((p*d)+q));
    b1 = clng((d-c));
  } while (!((a1>=(d*b1))));
  gs = cat("(",terms(p,"x",true)," + ",q,")/(x {neg} ",c,")");
  sett(s,"QText",cat("g(x) = ",gs,",  x {ge} ",d,"|","(a) Find gg(",d,").   (b) State the range of g.   (c) Find g{^-1}(x), stating its domain."));
  setsteps(s,array(cat("(a) g(",d,") = (",(p*d)," + ",q,")/(",d," {neg} ",c,") = ",fr(a1,b1)),cat("gg(",d,") = g(",fr(a1,b1),") = ",fr(((p*a1)+(q*b1)),(a1-(c*b1)))),cat("(b) g is decreasing and g(x) {arr} ",p," as x {arr} {inf}:  range ",p," < g(x) {le} ",fr(a1,b1)),cat("(c) y(x {neg} ",c,") = ",terms(p,"x",true)," + ",q,"  {arr}  x(y {neg} ",p,") = ",terms(c,"y",true)," + ",q),cat("g{^-1}(x) = (",terms(c,"x",true)," + ",q,")/(x {neg} ",p,"),   ",p," < x {le} ",fr(a1,b1))));
}

function genvect(s) {
  let a1 = 0, a2 = 0, a3 = 0, b1 = 0, b2 = 0, b3 = 0, dy = 0, dz = 0, l = 0, rm = 0, okv = false;
  D1: do {
    a1 = clng(ri((-3),3));
    a2 = clng(ri((-5),5));
    a3 = clng(ri((-5),5));
    b1 = clng(ri((-5),5));
    b2 = clng(ri((-5),5));
    b3 = clng(ri((-5),5));
    dy = clng(ri((-3),3));
    dz = clng(ri((-3),3));
    l = clng(ri(3,6));
    rm = clng((((l*l)-(dy*dy))-(dz*dz)));
    okv = false;
    if ((rm>1)) {
      if (((sqr(rm)!=int(sqr(rm)))&&(abs(a1)<sqr(rm)))) {
        okv = true;
      }
    }
    if ((((b1==a1)&&(b2==a2))&&(b3==a3))) {
      okv = false;
    }
    if (((((a2==0)||(a3==0))||((a2+dy)==0))||((a3+dz)==0))) {
      okv = false;
    }
  } while (!(okv));
  sett(s,"QText",cat("Relative to O, A has position vector (",vecs(a1,a2,a3),"), B has position vector (",vecs(b1,b2,b3),") and C has position vector (ai",terms((a2+dy),"j",false),terms((a3+dz),"k",false),"), where a < 0. D is the point such that AB = BD.|","(a) Find the position vector of D.   (b) Given {bar}AC{bar} = ",l,", find the exact value of a."));
  setsteps(s,array("(a) AB = BD, so OD = OB + AB = 2OB {neg} OA",cat("OD = 2(",vecs(b1,b2,b3),") {neg} (",vecs(a1,a2,a3),") = ",vecs(((2*b1)-a1),((2*b2)-a2),((2*b3)-a3))),cat("(b) {bar}AC{bar}{^2} = ",brx("a",a1),"{^2} + ",iif((dy<0),cat("(",f(dy,0),")"),f(dy,0)),"{^2} + ",iif((dz<0),cat("(",f(dz,0),")"),f(dz,0)),"{^2} = ",(l*l)),cat(brx("a",a1),"{^2} = ",rm,"  {arr}  a = ",iif((a1==0),"",cat(f(a1,0)," ")),"{pm} ",surdq(rm)),cat("a < 0, so a = ",iif((a1==0),cat("{neg}",surdq(rm)),cat(f(a1,0)," {neg} ",surdq(rm))))));
}

function genseries(s) {
  let a = 0, b = 0, c = 0, nt = 0, gp = 0, tot = 0, k = 0, p = 0, q = 0, m = 0, u1 = "", u2 = "";
  a = clng(ri(1,6));
  b = clng(ri(2,7));
  c = clng(pick(2,3));
  if ((c==2)) {
    nt = clng(pick(8,10,12,16));
  } else {
    nt = clng(pick(6,8,10));
  }
  gp = ((c*((Math.pow(c,nt)-1)))/((c-1)));
  tot = (((a*nt)+(((b*nt)*((nt+1)))/2))+gp);
  D1: do {
    k = clng(ri(1,3));
    p = clng(ri(1,5));
    q = clng(ri(1,5));
  } while (!(((gcd(p,q)==1)&&((p*p)!=((k*q)*q)))));
  m = clng(pick(25,50,100));
  u1 = fr(p,q);
  u2 = fr((k*q),p);
  sett(s,"QText",cat("(i) Find the value of {Sig} (r = 1 to ",nt,") of (",a," + ",b,"r + ",c,"^r).|","(ii) A sequence is defined by u{sub1} = ",u1,",  u{subn}{subp}{sub1} = ",k,"/u{subn}. Find the exact value of {Sig} (r = 1 to ",(2*m),") of u{subr}."));
  setsteps(s,array(cat("(i) = ",a," {x} ",nt," + ",b," {x} ",nt,"(",(nt+1),")/2 + ",c,"(",c,"^",nt," {neg} 1)/(",c," {neg} 1)"),cat("= ",(a*nt)," + ",(((b*nt)*((nt+1)))/2)," + ",n(gp)," = ",n(tot)),cat("(ii) u{sub2} = ",k," {div} ",u1," = ",u2,",  u{sub3} = ",k," {div} ",u2," = ",u1),cat("The sequence repeats with period 2: ",u1,", ",u2,", ",u1,", ",u2,", ..."),cat("Sum of ",(2*m)," terms = ",m,"(",u1," + ",u2,")"),cat("= ",fr((m*(((p*p)+((k*q)*q)))),(p*q)))));
}

function gennr(s) {
  let a = 0, b = 0, c = 0, x1 = 0, nu = 0, de = 0, x2 = 0, x3 = 0;
  a = clng(ri(1,3));
  b = clng(ri(1,3));
  c = clng(ri(1,5));
  x1 = clng(pick(1,2));
  nu = clng(((((2*a)*Math.pow(x1,3))+(b*Math.pow(x1,2)))+c));
  de = clng((((3*a)*Math.pow(x1,2))+((2*b)*x1)));
  x2 = (nu/de);
  x3 = ((((((2*a)*Math.pow(x2,3))+(b*Math.pow(x2,2)))+c))/((((3*a)*Math.pow(x2,2))+((2*b)*x2))));
  sett(s,"QText",cat("The equation ",polyd(a,b,0,(-c))," = 0 has exactly one real root.|","(a) Show that the Newton{ndash}Raphson formula can be written x{subn}{subp}{sub1} = (",polyd((2*a),b,0,c),")/(",polyd(0,(3*a),(2*b),0),") (x = x{subn}).   (b) Using x{sub1} = ",x1,", find x{sub2} and x{sub3}.   (c) Explain why the method cannot be used with x{sub1} = 0."));
  setsteps(s,array(cat("(a) f{prime}(x) = ",polyd(0,(3*a),(2*b),0)),cat("x {neg} (",polyd(a,b,0,(-c)),")/(",polyd(0,(3*a),(2*b),0),") = (",polyd((3*a),(2*b),0,0)," {neg} ",polyd(a,b,0,(-c)),")/(...) = (",polyd((2*a),b,0,c),")/(",polyd(0,(3*a),(2*b),0),")"),cat("(b) x{sub2} = ",fr(nu,de)," = ",f(x2,4),",   x{sub3} = ",f(x3,4)),"(c) f{prime}(0) = 0: a stationary point, so the tangent at x = 0 is horizontal and never meets the x-axis"));
}

function gentrig(s) {
  let a = 0, b = 0, c = 0, sb = 0, r = 0, al = 0, be = 0, s1 = 0, s2 = 0, tmp = 0, ex = "", pm = "";
  D1: do {
    a = clng(ri(1,6));
    b = clng(ri(1,6));
    c = clng(ri((-5),5));
    r = sqr(((a*a)+(b*b)));
  } while (!(((c!=0)&&(abs(c)<(r-0.3)))));
  sb = clng(pick(1,(-1)));
  al = ((atn((b/a))*180)/pi_);
  be = ((asin((c/r))*180)/pi_);
  s1 = (be-(sb*al));
  s2 = ((180-be)-(sb*al));
  D2: while ((s1<0)) {
    s1 = (s1+360);
  }
  D3: while ((s1>=360)) {
    s1 = (s1-360);
  }
  D4: while ((s2<0)) {
    s2 = (s2+360);
  }
  D5: while ((s2>=360)) {
    s2 = (s2-360);
  }
  if ((s1>s2)) {
    tmp = s1;
    s1 = s2;
    s2 = tmp;
  }
  if ((sb>0)) {
    pm = "+";
  } else {
    pm = "{neg}";
  }
  ex = cat(iif((a==1),"",cstr(a)),"sin {th} ",pm," ",iif((b==1),"",cstr(b)),"cos {th}");
  sett(s,"QText",cat("Solve, for 0 {le} {th} < 360{deg}, the equation ",ex," = ",f(c,0),", giving your answers to one decimal place.|","(Solutions based entirely on graphical or numerical methods are not acceptable.)"));
  setsteps(s,array(cat("R = {sqrt}(",a,"{^2} + ",b,"{^2}) = ",surdq(((a*a)+(b*b))),",   tan {alpha} = ",b,"/",a,", {alpha} = ",f(al,2),"{deg}"),cat("So ",ex," = ",surdq(((a*a)+(b*b)))," sin({th} ",pm," ",f(al,2),"{deg}) = ",f(c,0)),cat("sin({th} ",pm," ",f(al,2),"{deg}) = ",f(c,0),"/",brs(surdq(((a*a)+(b*b))))," = ",f((c/r),4)),cat("{th} ",pm," ",f(al,2),"{deg} = ",f(be,2),"{deg} or ",f((180-be),2),"{deg} (add or subtract 360{deg} if needed)"),cat("{th} = ",f(s1,1),"{deg}, ",f(s2,1),"{deg}")));
}

function genrugby(s) {
  let h = 0, w = 0, bar = 0, kc = 0, x1 = 0, x2 = 0, hw = 0;
  h = clng(ri(8,15));
  w = clng(pick(30,36,40,44,50,60));
  bar = pick(2.5,3,3.5);
  hw = clng(idiv(w,2));
  kc = (((bar*w)*w)/((4*h)));
  x1 = (hw-(hw*sqr((1-(bar/h)))));
  x2 = (hw+(hw*sqr((1-(bar/h)))));
  sett(s,"QText",cat("The height H m of a rugby ball above the ground, at a horizontal distance x m from where it was kicked (O), is modelled by a quadratic. The ball reaches a maximum height of ",h," m and hits the ground ",w," m from O.|","(a) Find an equation linking H with x.   (b) The ball passes over a bar ",n(bar)," m high. Find the greatest horizontal distance of the bar from O.   (c) Give one limitation of the model."));
  setsteps(s,array(cat("(a) H = 0 at x = 0 and x = ",w,":  H = Ax(",w," {neg} x)"),cat("Max ",h," m at x = ",hw,":  ",h," = A {x} ",hw," {x} ",hw,",  A = ",fr(h,(hw*hw))),cat("H = ",coefs(h,(hw*hw)),"x(",w," {neg} x)"),cat("(b) H = ",n(bar),":  x{^2} {neg} ",w,"x + ",n(rd(kc,3))," = 0,  x = ",f(x1,2)," or ",f(x2,2)),cat("Greatest distance = ",f(x2,1)," m.   (c) e.g. the ball is modelled as a particle; no air resistance or wind")));
}

function genmint(s) {
  let r0 = 0, r1 = 0, t = 0, c0 = 0, c1 = 0, tf = 0;
  r0 = clng(ri(4,8));
  r1 = clng(ri(2,(r0-1)));
  t = clng(ri(2,6));
  c0 = clng(Math.pow(r0,3));
  c1 = clng(Math.pow(r1,3));
  tf = ((c0*t)/((c0-c1)));
  sett(s,"QText",cat("A spherical mint of radius ",r0," mm is placed in the mouth and sucked. ",t," minutes later its radius is ",r1," mm. In a simple model, the rate of decrease of the radius is inversely proportional to the square of the radius.|","(a) Find an equation linking the radius and the time, defining your variables.   (b) Find the total time for the mint to dissolve, in minutes and seconds.   (c) Suggest a limitation of the model."));
  setsteps(s,array("(a) dr/dt = {neg}k/r{^2}  (r mm is the radius, t minutes after it is placed in the mouth)","{int} r{^2} dr = {int} {neg}k dt  {arr}  r{^3}/3 = {neg}kt + c",cat("t = 0, r = ",r0,": c = ",fr(c0,3),";   t = ",t,", r = ",r1,": k = ",fr((c0-c1),(3*t))),cat("So r{^3} = ",c0," {neg} ",coefs((c0-c1),t),"t"),cat("(b) r = 0: t = ",fr((c0*t),(c0-c1))," = ",f(tf,3)," min = ",minsec(tf),".   (c) e.g. the mint may not stay spherical")));
}

function genpartial(s) {
  let p = 0, q = 0, a = 0, b = 0, c = 0, k2 = 0, k1 = 0, k0 = 0, nm = "", t = "";
  p = clng(ri(2,4));
  q = clng(pick(2,3));
  a = clng(ri(1,4));
  b = clng(ri(1,5));
  c = clng((-ri(1,5)));
  k2 = clng(((-a)*q));
  k1 = clng((((a*((1+(p*q))))-(b*q))+c));
  k0 = clng(((((-a)*p)+b)-(c*p)));
  t = terms(k0,"",true);
  t = cat(t,terms(k1,"x",(t=="")));
  t = cat(t,terms(k2,"x{^2}",(t=="")));
  nm = t;
  sett(s,"QText",cat("(",nm,")/((x {neg} ",p,")(1 {neg} ",q,"x)) {equiv} A + B/(x {neg} ",p,") + C/(1 {neg} ",q,"x)|","(a) Find the values of the constants A, B and C.   (b) f(x) is the expression above, for x > ",p,". Prove that f(x) is a decreasing function."));
  setsteps(s,array(cat("(a) ",nm," {equiv} A(x {neg} ",p,")(1 {neg} ",q,"x) + B(1 {neg} ",q,"x) + C(x {neg} ",p,")"),cat("Compare x{^2}: ",f(k2,0)," = ",f((-q),0),"A, so A = ",a),cat("x = ",p,": ",f((b*((1-(q*p)))),0)," = B(1 {neg} ",(q*p),"), so B = ",b),cat("x = 1/",q,": ",fr((c*((1-(p*q)))),q)," = C(",fr((1-(p*q)),q),"), so C = ",f(c,0)),cat("(b) f{prime}(x) = {neg}",b,"/(x {neg} ",p,"){^2} {neg} ",((-c)*q),"/(1 {neg} ",q,"x){^2}"),cat("Both terms are negative for x > ",p," (squares are positive), so f{prime}(x) < 0: f is decreasing")));
}

function genmix(s) {
  let r = 0, al = 0, be = 0, ga = 0, a1 = 0, a2 = 0, a3 = 0, d1 = 0, d2 = 0, d3 = 0, k = 0, m = 0, nt = 0, a = 0, b = 0, p = 0, kk = 0, ee = "", mm = 0, ss = 0;
  D1: do {
    r = clng(ri(1,3));
    al = clng(pick((-3),(-2),2,3));
    be = clng(ri((-3),3));
    ga = clng((sgn(al)*ri(3,6)));
  } while (!((((be*be)-((4*al)*ga))<0)));
  setq(s,"Q1",1,cat("f(x) = ",polyd(al,(be-(al*r)),(ga-(be*r)),((-ga)*r)),". Show that f(",r,") = 0, write f(x) as a product of two factors and explain why f(x) = 0 has only one real root."));
  sett(s,"Ans1",cat("f(",r,") = 0;  f(x) = (x {neg} ",r,")(",polyd(0,al,be,ga),"); discriminant ",f(((be*be)-((4*al)*ga)),0)," < 0, so only x = ",r));
  D2: do {
    a1 = clng(ri((-5),5));
    a2 = clng(ri((-5),5));
    a3 = clng(ri((-5),5));
    d1 = clng(ri((-6),6));
    d2 = clng(ri((-6),6));
    d3 = clng(ri((-6),6));
  } while (!((((d1!=0)&&(d2!=0))&&(d3!=0))));
  setq(s,"Q2",2,cat("A(",f(a1,0),", ",f(a2,0),", ",f(a3,0),") and B(",f((a1+d1),0),", ",f((a2+d2),0),", ",f((a3+d3),0),"). Find the exact distance AB."));
  sett(s,"Ans2",cat("AB = ",vecs(d1,d2,d3),":  {bar}AB{bar} = {sqrt}(",(d1*d1)," + ",(d2*d2)," + ",(d3*d3),") = ",surdq((((d1*d1)+(d2*d2))+(d3*d3)))));
  k = clng(ri(1,5));
  m = clng(pick(2,3));
  nt = clng(ri(5,10));
  setq(s,"Q3",3,cat("Find {Sig} (r = 1 to ",nt,") of ",iif((k==1),"",cat(k," {x} ")),m,"^r."));
  sett(s,"Ans3",cat("Geometric, first term ",(k*m),", ratio ",m,":  ",(k*m),"(",m,"^",nt," {neg} 1)/(",m," {neg} 1) = ",n((((k*m)*((Math.pow(m,nt)-1)))/((m-1))))));
  a = clng(ri(2,4));
  b = clng(ri(3,9));
  p = clng(((a*((a+b)))*ri(10,40)));
  kk = pick(0.1,0.2,0.25,0.5);
  setq(s,"Q4",4,cat("N = ",p,"/(",a," + ",b,"e^({neg}",n(kk),"t)). Find N when t = 0 and the long-term value of N."));
  sett(s,"Ans4",cat("t = 0: ",p,"/",(a+b)," = ",(p/((a+b))),";   e^({neg}",n(kk),"t) {arr} 0, so N {arr} ",p,"/",a," = ",(p/a)));
  mm = clng(ri(1,3));
  if ((mm==1)) {
    ee = "e";
  } else {
    ee = cat("e{^",mm,"}");
  }
  setq(s,"Q5",5,cat("y = x ln x. Find where the normal at P(",ee,", ",iif((mm==1),"",cstr(mm)),ee,") meets the x-axis."));
  sett(s,"Ans5",cat("dy/dx = ln x + 1 = ",(mm+1),"; normal gradient {neg}1/",(mm+1),";  y = 0 at x = ",((1+mm)+(mm*mm)),ee));
  a = clng(ri(1,7));
  b = clng(ri(1,7));
  setq(s,"Q6",6,cat("Write ",iif((a==1),"",cstr(a)),"cos x + ",iif((b==1),"",cstr(b)),"sin x in the form R cos(x {neg} {alpha}), 0 < {alpha} < 90{deg}."));
  sett(s,"Ans6",cat("R = {sqrt}(",a,"{^2} + ",b,"{^2}) = ",surdq(((a*a)+(b*b))),", tan {alpha} = ",b,"/",a,", {alpha} = ",f(((atn((b/a))*180)/pi_),2),"{deg}"));
}

function genexit(s) {
  let p = 0, q = 0, c = 0, d = 0, a1 = 0, b1 = 0, a = 0, b = 0, c2 = 0, x1 = 0, fv = 0, dv = 0, r0 = 0, r1 = 0, t = 0, c0 = 0, c3 = 0, tf = 0;
  D1: do {
    p = clng(ri(1,3));
    c = clng(ri(1,4));
    q = clng(ri(1,8));
    d = clng((c+ri(1,3)));
    a1 = clng(((p*d)+q));
    b1 = clng((d-c));
  } while (!((a1>=(d*b1))));
  setq(s,"Q1",1,cat("g(x) = (",terms(p,"x",true)," + ",q,")/(x {neg} ",c,"), x {ge} ",d,". Find g{^-1}(x) and state its domain."));
  sett(s,"Ans1",cat("x(y {neg} ",p,") = ",terms(c,"y",true)," + ",q,":  g{^-1}(x) = (",terms(c,"x",true)," + ",q,")/(x {neg} ",p,"),  ",p," < x {le} ",fr(a1,b1)));
  D2: do {
    a = clng(ri(1,3));
    b = clng(ri((-3),3));
    c2 = clng(ri(1,6));
    x1 = clng(ri(1,2));
    fv = clng((((a*Math.pow(x1,3))+(b*Math.pow(x1,2)))-c2));
    dv = clng((((3*a)*Math.pow(x1,2))+((2*b)*x1)));
  } while (!(((dv!=0)&&(fv!=0))));
  setq(s,"Q2",2,cat("Use one iteration of the Newton{ndash}Raphson method on f(x) = ",polyd(a,b,0,(-c2))," with x{sub1} = ",x1,"."));
  sett(s,"Ans2",cat("f(",x1,") = ",f(fv,0),", f{prime}(",x1,") = ",f(dv,0),":  x{sub2} = ",x1," {neg} (",fr(fv,dv),") = ",f((x1-(fv/dv)),4)));
  r0 = clng(ri(4,8));
  r1 = clng(ri(2,(r0-1)));
  t = clng(ri(2,6));
  c0 = clng(Math.pow(r0,3));
  c3 = clng(Math.pow(r1,3));
  tf = ((c0*t)/((c0-c3)));
  setq(s,"Q3",3,cat("A mint's radius falls from ",r0," mm to ",r1," mm in ",t," minutes, with dr/dt = {neg}k/r{^2}. How long does it take to dissolve completely?"));
  sett(s,"Ans3",cat("r{^3} = ",c0," {neg} ",coefs((c0-c3),t),"t;  r = 0: t = ",fr((c0*t),(c0-c3))," = ",f(tf,3)," min = ",minsec(tf)));
}

function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  t = replace(t,"|",vbcr);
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
  __r = t;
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
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="ne")) {
    __r = chrw(8800);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="alpha")) {
    __r = chrw(945);
  } else if ((_sc0=="beta")) {
    __r = chrw(946);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else if ((_sc0=="int")) {
    __r = chrw(8747);
  } else if ((_sc0=="inf")) {
    __r = chrw(8734);
  } else if ((_sc0=="Sig")) {
    __r = chrw(931);
  } else if ((_sc0=="equiv")) {
    __r = chrw(8801);
  } else if ((_sc0=="perp")) {
    __r = chrw(8869);
  } else if ((_sc0=="gbp")) {
    __r = chrw(163);
  } else if ((_sc0=="prime")) {
    __r = chrw(8242);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="sub3")) {
    __r = chrw(8323);
  } else if ((_sc0=="subn")) {
    __r = chrw(8345);
  } else if ((_sc0=="subp")) {
    __r = chrw(8330);
  } else if ((_sc0=="subr")) {
    __r = chrw(7523);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="bar")) {
    __r = "|";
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
  if (((right(s,1)==".")||(right(s,1)==","))) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function gbp(x) {
  let __r = "";
  __r = cat(chrw(163),format(x,"#,##0"));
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
  __r = ((d*pi_)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

function brs(t) {
  let __r = "";
  if ((instr(t,chrw(8730))>1)) {
    __r = cat("(",t,")");
  } else {
    __r = t;
  }
  return __r;
}

function gcd(a, b) {
  a = clng(a);
  b = clng(b);
  let t = 0, __r = 0;
  a = clng(abs(a));
  b = clng(abs(b));
  D1: while ((b!=0)) {
    t = clng(vmod(a,b));
    a = clng(b);
    b = clng(t);
  }
  if ((a==0)) {
    a = clng(1);
  }
  __r = clng(a);
  return __r;
}

function fr(nu, de) {
  nu = clng(nu);
  de = clng(de);
  let g0 = 0, sg = "", __r = "";
  if ((de<0)) {
    nu = clng((-nu));
    de = clng((-de));
  }
  g0 = clng(gcd(nu,de));
  nu = clng(idiv(nu,g0));
  de = clng(idiv(de,g0));
  sg = "";
  if ((nu<0)) {
    sg = chrw(8722);
  }
  if ((de==1)) {
    __r = cat(sg,cstr(abs(nu)));
  } else {
    __r = cat(sg,cstr(abs(nu)),"/",cstr(de));
  }
  return __r;
}

function coefs(nu, de) {
  nu = clng(nu);
  de = clng(de);
  let t = "", __r = "";
  t = fr(nu,de);
  if ((t=="1")) {
    __r = "";
  } else if ((instr(t,"/")>0)) {
    __r = cat("(",t,")");
  } else {
    __r = t;
  }
  return __r;
}

function termf(nu, de, v, first) {
  nu = clng(nu);
  de = clng(de);
  let t = "", mag = "", __r = "";
  if ((nu==0)) {
    __r = "";
    return __r;
  }
  if ((de<0)) {
    nu = clng((-nu));
    de = clng((-de));
  }
  t = fr(abs(nu),de);
  if ((v=="")) {
    mag = t;
  } else if ((t=="1")) {
    mag = v;
  } else if ((instr(t,"/")>0)) {
    mag = cat("(",t,")",v);
  } else {
    mag = cat(t,v);
  }
  if (first) {
    if ((nu<0)) {
      __r = cat(chrw(8722),mag);
    } else {
      __r = mag;
    }
  } else {
    if ((nu<0)) {
      __r = cat(" ",chrw(8722)," ",mag);
    } else {
      __r = cat(" + ",mag);
    }
  }
  return __r;
}

function terms(c, v, first) {
  c = clng(c);
  let __r = "";
  __r = termf(c,1,v,first);
  return __r;
}

function surdq(n0) {
  n0 = clng(n0);
  let k = 0, best = 0, _ef1 = undefined, __r = "";
  best = clng(1);
  F1: for (k = 2, _eF1 = 200; k<=_eF1; k += 1) {
    if (((k*k)>n0)) {
      break F1;
    }
    if ((vmod(n0,((k*k)))==0)) {
      best = clng(k);
    }
  }
  n0 = clng(idiv(n0,((best*best))));
  if ((n0==1)) {
    __r = cstr(best);
  } else if ((best==1)) {
    __r = cat(chrw(8730),cstr(n0));
  } else {
    __r = cat(cstr(best),chrw(8730),cstr(n0));
  }
  return __r;
}

function brx(v, a) {
  a = clng(a);
  let __r = "";
  if ((a==0)) {
    __r = v;
  } else {
    __r = cat("(",v,terms((-a),"",false),")");
  }
  return __r;
}

function polyd(c3, c2, c1, c0) {
  c3 = clng(c3);
  c2 = clng(c2);
  c1 = clng(c1);
  c0 = clng(c0);
  let t = "", __r = "";
  t = terms(c3,"x{^3}",true);
  t = cat(t,terms(c2,"x{^2}",(t=="")));
  t = cat(t,terms(c1,"x",(t=="")));
  t = cat(t,terms(c0,"",(t=="")));
  if ((t=="")) {
    t = "0";
  }
  __r = t;
  return __r;
}

function times(t) {
  let mins = 0, __r = "";
  mins = clng(int(((t*60)+0.5)));
  __r = cat(format(idiv(mins,60),"00"),":",format(vmod(mins,60),"00"));
  return __r;
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  // 1. inverse of a linear function
  const a = RIj(2, 7), b = RIj(1, 9), sg = pick(1, -1);
  const q1 = ["f(x) = " + a + "x " + (sg > 0 ? "+ " : "{neg} ") + b + ". Find f{^-1}(x).", "f{^-1}(x) = (x " + (sg > 0 ? "{neg} " : "+ ") + b + ")/" + a];
  // 2. magnitude of a vector (Pythagorean quadruples)
  const v = pick([1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [3, 4, 12, 13], [2, 10, 11, 15], [6, 6, 7, 11]);
  const sgn = () => pick("", "{neg}"), ord = pick([0, 1, 2], [1, 0, 2], [2, 1, 0], [0, 2, 1]);
  const c = ord.map(i => v[i]);
  const c1 = x => x === 1 ? "" : x, q2 = ["Find {bar}" + c1(c[0]) + "i " + (Math.random() < 0.5 ? "+ " : "{neg} ") + c1(c[1]) + "j " + (Math.random() < 0.5 ? "+ " : "{neg} ") + c1(c[2]) + "k{bar}.", "{sqrt}(" + c[0] * c[0] + " + " + c[1] * c[1] + " + " + c[2] * c[2] + ") = {sqrt}" + v[3] * v[3] + " = " + v[3]];
  // 3. arithmetic sum
  const n = RIj(10, 60);
  const q3 = pick(["Find the sum of the integers from 1 to " + n + ".", "{half} {x} " + n + " {x} " + (n + 1) + " = " + n * (n + 1) / 2],
    ["Find the sum of the first " + n + " odd numbers.", n + "{^2} = " + n * n]);
  // 4. product rule with ln
  const k = RIj(2, 5);
  const q4 = pick(["Differentiate x ln x.", "ln x + x {x} 1/x = ln x + 1"], ["Differentiate x{^2} ln x.", "2x ln x + x{^2} {x} 1/x = 2x ln x + x"], ["Differentiate x ln " + k + "x.", "ln " + k + "x + x {x} 1/x = ln " + k + "x + 1"]);
  // 5. R-form with a Pythagorean triple
  const t = pick([3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [12, 5, 13], [4, 3, 5]);
  const al = Math.atan2(t[1], t[0]) * 180 / Math.PI;
  const q5 = pick(["Write " + t[0] + " sin x + " + t[1] + " cos x as R sin(x + {alpha}).", "R = " + t[2] + ", tan {alpha} = " + t[1] + "/" + t[0] + ", {alpha} = " + f(al, 1) + "{deg}: " + t[2] + " sin(x + " + f(al, 1) + "{deg})"],
    ["Write " + t[0] + " cos x + " + t[1] + " sin x as R cos(x {neg} {alpha}).", "R = " + t[2] + ", tan {alpha} = " + t[1] + "/" + t[0] + ", {alpha} = " + f(al, 1) + "{deg}: " + t[2] + " cos(x {neg} " + f(al, 1) + "{deg})"]);
  return DN([q1, q2, q3, q4, q5]);
}
function genh8(s) {
  const q1 = HQ("Newton{ndash}Raphson fails with x{sub1} = 0 for f(x) = 2x{^3} + x{^2} {neg} 1 because", ["the root is negative", "f{prime}(0) = 0, so the tangent is horizontal", "f(0) = 0", "x must be positive"], 1, "the tangent never meets the x-axis");
  const c = pick(2, 3, 4, 5, "{neg}1", "{neg}2", "{neg}3", "1/2", "{sqrt}3"), st = RIj(1, 9), len = RIj(2, 5);
  const [o, ci] = NUMOPTS(len, [len + 1, 2 * len, len - 1, 2 * len + 2].filter(x => x > 0), x => String(x));
  return [q1, HQ("tan {th} = " + c + " has how many solutions for " + st + "{pi} {le} {th} < " + (st + len) + "{pi}?", o, ci, "tan repeats every {pi}, and the interval is " + len + "{pi} long")];
}
function genh11(s) {
  const q1 = pick(HQ("1 {neg} cos 2{th} {equiv}", ["2sin{^2}{th}", "2cos{^2}{th}", "sin{^2}{th}", "1 {neg} 2sin{^2}{th}"], 0, "cos 2{th} = 1 {neg} 2sin{^2}{th}"),
    HQ("1 + cos 2{th} {equiv}", ["2sin{^2}{th}", "2cos{^2}{th}", "cos{^2}{th}", "2cos{^2}{th} {neg} 1"], 1, "cos 2{th} = 2cos{^2}{th} {neg} 1"));
  const B = RIj(2, 6), Cc = RIj(2, 9), lim = RIj(50, 400), A = B * lim, kk = pick(0.1, 0.2, 0.25, 0.5);
  const [o, ci] = NUMOPTS(lim, [A, Math.round(A / (B + Cc)), A / Cc], x => Number.isInteger(x) ? String(x) : f(x, 1));
  return [q1, HQ("N = " + A + "/(" + B + " + " + Cc + "e^({neg}" + kk + "t)). As t {arr} {inf}, N {arr}", o, ci, "e^({neg}" + kk + "t) {arr} 0, so N {arr} " + A + "/" + B + " = " + lim)];
}

const M={FUNC:genfunc,VECT:genvect,SERIES:genseries,NR:gennr,TRIG:gentrig,RUGBY:genrugby,MINT:genmint,PARTIAL:genpartial,MIX:genmix,EXIT:genexit,DONOW:gendonow,H8:genh8,H11:genh11};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['m19p1']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setq(s,nm,k,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
const pi_=Math.PI;
function pb(v) {
  v = clng(v);
  let __r = "";
  if ((v<0)) {
    __r = cat("(",f(v,0),")");
  } else {
    __r = cstr(v);
  }
  return __r;
}

function minsec(t) {
  let secs = 0, __r = "";
  secs = clng(int(((t*60)+0.5)));
  __r = cat((idiv(secs,60))," minutes ",(vmod(secs,60))," seconds");
  return __r;
}

function acosd(c) {
  let __r = 0;
  if ((c>=1)) {
    __r = 0;
  } else if ((c<=(-1))) {
    __r = 180;
  } else if ((c==0)) {
    __r = 90;
  } else if ((c>0)) {
    __r = ((atn((sqr((1-(c*c)))/c))*180)/pi_);
  } else {
    __r = (180+((atn((sqr((1-(c*c)))/c))*180)/pi_));
  }
  return __r;
}

function minpos(best, v) {
  let __r = 0;
  if (((v>0.0000001)&&(((best==0)||(v<best))))) {
    __r = v;
  } else {
    __r = best;
  }
  return __r;
}

function genfactor(s) {
  let p = 0, q = 0, r = 0, c = 0, h = 0, nu = 0, de = 0, a = 0;
  D1: do {
    p = clng(ri(1,4));
    q = clng(ri(1,3));
    r = clng(ri((-6),6));
    c = clng(ri(1,6));
    h = clng(pick((-3),(-2),(-1),1,2,3));
    nu = clng((-(((((p*h)*h)*h)+(r*h)))));
    de = clng((((q*h)*h)+c));
  } while (!(((((r!=0)&&(nu!=0))&&(vmod(nu,de)==0))&&(abs(idiv(nu,de))<=12))));
  a = clng(idiv(nu,de));
  sett(s,"QText",cat("f(x) = ",terms(p,"x{^3}",true),terms(q,"ax{^2}",false),terms(r,"x",false),terms(c,"a",false),"|","Given that ",brx("x",h)," is a factor of f(x), find the value of the constant a."));
  setsteps(s,array(cat(brx("x",h)," is a factor, so f(",f(h,0),") = 0  (factor theorem)"),cat("f(",f(h,0),") = ",iif((p==1),"",cstr(p)),"(",f(h,0),"){^3} + ",iif((q==1),"",cstr(q)),"a(",f(h,0),"){^2} + ",pb(r),"(",f(h,0),") + ",iif((c==1),"",cstr(c)),"a"),cat("= ",f(((((p*h)*h)*h)+(r*h)),0),terms((((q*h)*h)+c),"a",false)," = 0"),cat(terms(de,"a",true)," = ",f(nu,0),"  {arr}  a = ",f(a,0))));
}

function gensmall(s) {
  let m = 0, c = 0, al = 0, x = 0, i = 0, _ef2 = undefined;
  D1: do {
    m = clng(ri(1,4));
    c = pick(0.5,0.6,0.7,0.8,0.9);
    al = ((-m)+sqr((((m*m)+2)-(2*c))));
  } while (!((al<0.42)));
  x = al;
  F2: for (i = 1, _eF2 = 20; i<=_eF2; i += 1) {
    x = (x-((((cos(x)-(m*x))-c))/(((-sin(x))-m))));
  }
  sett(s,"QText",cat("x is measured in radians. Consider the equation  cos x",terms((-m),"x",false)," {neg} ",n(c)," = 0|","(a) Using a sketch of y = cos x, explain why the equation has only one real root.|(b) The root is {alpha}, and {alpha} is small. Use the small angle approximation for cos x to estimate {alpha} to 3 decimal places."));
  setsteps(s,array(cat("(a) Rearrange: cos x = ",terms(m,"x",true)," + ",n(c),". This straight line has positive gradient and meets y = cos x exactly once, so one real root"),cat("(b) cos x {approx} 1 {neg} x{^2}/2:   1 {neg} x{^2}/2",terms((-m),"x",false)," {neg} ",n(c)," = 0"),cat("Multiply by {neg}2:   x{^2}",terms((2*m),"x",false)," {neg} ",n((2-(2*c)))," = 0"),cat("x = {neg}",m," {pm} {sqrt}(",(m*m)," + ",n((2-(2*c))),") = {neg}",m," {pm} {sqrt}",n((((m*m)+2)-(2*c)))),cat("{alpha} is small, so take the + sign:  {alpha} {approx} ",f(al,3),"   (the true root is ",f(x,3),")")));
}

function genquot(s) {
  let p = 0, k = 0, r = 0, a = 0, num = "", xk = "";
  D1: do {
    p = clng(ri(2,6));
    k = clng(pick(1,2,3,(-1),(-2)));
    r = clng(ri((-5),5));
    a = clng(((((2*p)*k)*k)-(2*r)));
  } while (!((a!=0)));
  num = cat(terms(p,"x{^2}",true),terms(((2*p)*k),"x",false),terms(r,"",false));
  xk = brx("x",(-k));
  sett(s,"QText",cat("y = (",num,") / ",xk,"{^2},   x {ne} ",f((-k),0),"|","(a) Show that dy/dx = A / ",xk,"^n, where A and n are constants to be found.|(b) Hence deduce the range of values of x for which dy/dx < 0."));
  setsteps(s,array(cat("(a) u = ",num,", u{prime} = ",terms((2*p),"x",true),terms(((2*p)*k),"",false),";   v = ",xk,"{^2}, v{prime} = 2",xk),cat("dy/dx = [(",terms((2*p),"x",true),terms(((2*p)*k),"",false),")",xk,"{^2} {neg} 2",xk,"(",num,")] / ",xk,"{^4}"),cat("Cancel ",xk,":  numerator (",terms((2*p),"x",true),terms(((2*p)*k),"",false),")",xk," {neg} 2(",num,") = ",f(a,0)),cat("dy/dx = ",f(a,0)," / ",xk,"{^3}:   A = ",f(a,0),", n = 3"),cat("(b) ",iif((a>0),cat("A > 0, so dy/dx < 0 when ",xk,"{^3} < 0:   x < ",f((-k),0)),cat("A < 0, so dy/dx < 0 when ",xk,"{^3} > 0:   x > ",f((-k),0))))));
}

function genbinom(s) {
  let c = 0, c2 = 0, x1 = 0, x2 = 0, sg = 0, kd = 0, x3 = 0, l1 = "", l2 = "", l3 = "", lst = "", ap = 0, _sc0 = undefined;
  c = clng(pick(2,2,3));
  c2 = clng((c*c));
  x1 = clng((-((c2+ri(2,12)))));
  x2 = clng(ri(1,(c2-1)));
  sg = clng(pick(1,(-1)));
  kd = clng(ri(2,4));
  x3 = (sg/kd);
  l1 = cat("x = ",f(x1,0));
  l2 = cat("x = ",x2);
  l3 = cat("x = ",fr(sg,kd));
  _sc0 = ri(1,3);
  if (false) {
  } else if ((_sc0==1)) {
    lst = cat(l1,",   ",l2,",   ",l3);
  } else if ((_sc0==2)) {
    lst = cat(l2,",   ",l3,",   ",l1);
  } else {
    lst = cat(l3,",   ",l1,",   ",l2);
  }
  ap = (((1/c)+(x3/((2*Math.pow(c,3)))))+(((3*x3)*x3)/((8*Math.pow(c,5)))));
  sett(s,"QText",cat("(a) Find the first three terms, in ascending powers of x, of the binomial expansion of 1/{sqrt}(",c2," {neg} x), giving each coefficient in its simplest form.|","(b) Without evaluating the expansion, and giving reasons, state which of  ",lst,"  (i) must not be substituted  (ii) gives the most accurate approximation."));
  setsteps(s,array(cat("(a) (",c2," {neg} x)^({neg}{half}) = ",c2,"^({neg}{half})(1 {neg} x/",c2,")^({neg}{half}) = (1/",c,")(1 {neg} x/",c2,")^({neg}{half})"),cat("(1 + y)^({neg}{half}) {approx} 1 {neg} {half}y + (3/8)y{^2}, with y = {neg}x/",c2),cat("= (1/",c,")[1 + x/",(2*c2)," + 3x{^2}/",((8*c2)*c2),"]"),cat("= ",fr(1,c),termf(1,(2*Math.pow(c,3)),"x",false),termf(3,(8*Math.pow(c,5)),"x{^2}",false)),cat("(b)(i) Valid only for {bar}x{bar} < ",c2,";  x = ",f(x1,0)," is outside this, so must not be used"),cat("(ii) x = ",fr(sg,kd),": the smallest {bar}x{bar}, so later terms are smallest and the approximation is most accurate"),cat("Check: x = ",fr(sg,kd)," gives ",f(ap,5),";  true value 1/{sqrt}",n(rd((c2-x3),4))," = ",f((1/sqr((c2-x3))),5))));
}

function genquad(s) {
  let a = 0, p = 0, q = 0, b = 0, c = 0, t = 0, sh = 0, e = 0, k = 0, xt = "";
  a = clng(ri(1,3));
  p = clng(pick(1,2,3,(-1),(-2),(-3)));
  q = clng(ri(1,9));
  b = clng(((2*a)*p));
  c = clng((((a*p)*p)+q));
  t = clng(pick(1,2,3,(-1),(-2),(-3)));
  sh = clng(pick((-6),(-5),(-4),(-3),(-2),2,3,4,5));
  e = clng(((c-(b*t))+sh));
  k = clng((q*ri(2,5)));
  xt = brx("x",t);
  sett(s,"QText",cat("f(x) = ",terms(a,"x{^2}",true),terms(b,"x",false),terms(c,"",false),"|","(a) Write f(x) in the form a(x + b){^2} + c.|(b) Sketch y = f(x), showing where it meets the axes and its turning point.|(c)(i) Describe fully the transformation that maps y = f(x) onto y = g(x), where g(x) = ",iif((a==1),"",cstr(a)),xt,"{^2}",terms(b,"x",false),terms(e,"",false),".   (ii) Find the range of h(x) = ",k,"/(",terms(a,"x{^2}",true),terms(b,"x",false),terms(c,"",false),")."));
  setsteps(s,array(cat("(a) f(x) = ",iif((a==1),"",cat(a,"[")),"x{^2}",terms((2*p),"x",false),iif((a==1),"","]")," + ",c," = ",iif((a==1),"",cstr(a)),brx("x",(-p)),"{^2} {neg} ",((a*p)*p)," + ",c),cat("= ",iif((a==1),"",cstr(a)),brx("x",(-p)),"{^2} + ",q,":   a = ",a,", b = ",f(p,0),", c = ",q),cat("(b) U-shaped; crosses the y-axis at (0, ",c,"); minimum point (",f((-p),0),", ",q,"); no x-intercepts since the minimum is above the x-axis"),cat("(c)(i) g(x) = ",iif((a==1),"",cstr(a)),xt,"{^2}",terms(b,"x",false),terms(((-b)*t),"",false),terms(c,"",false),terms(sh,"",false)," = f(x",terms((-t),"",false),")",terms(sh,"",false)),cat("A translation by ",f(t,0)," in the x-direction and ",f(sh,0)," in the y-direction  (vector (",f(t,0),", ",f(sh,0),"))"),cat("(ii) f(x) {ge} ",q," for all x, so 0 < h(x) {le} ",k,"/",q,":   0 < h(x) {le} ",fr(k,q))));
}

function gentrig(s) {
  let a = 0, b = 0, c = 0, cs = 0, al = 0, best = 0;
  D1: do {
    a = clng(ri(2,9));
    b = clng(ri(1,((2*a)-1)));
  } while (!((gcd(b,(2*a))==1)));
  c = clng(pick(10,15,20,25,30,35,40));
  cs = sqr((b/((2*a))));
  al = acosd(cs);
  best = 0;
  best = minpos(best,(c-180));
  best = minpos(best,((c-180)+al));
  best = minpos(best,(c-al));
  best = minpos(best,c);
  best = minpos(best,(c+al));
  best = minpos(best,((c+180)-al));
  best = minpos(best,(c+180));
  sett(s,"QText",cat("(a) Solve, for {neg}180{deg} {le} {th} {le} 180{deg}, the equation  ",a," sin 2{th} = ",iif((b==1),"",cstr(b))," tan {th},  giving answers to one decimal place where necessary.|","(b) Deduce the smallest positive solution of  ",a," sin(2x {neg} ",(2*c),"{deg}) = ",iif((b==1),"",cstr(b))," tan(x {neg} ",c,"{deg})."));
  setsteps(s,array(cat("(a) sin 2{th} = 2 sin {th} cos {th},  tan {th} = sin {th}/cos {th}:   ",(2*a)," sin {th} cos {th} = ",iif((b==1),"",cstr(b))," sin {th}/cos {th}"),cat("sin {th}(",(2*a)," cos{^2}{th} {neg} ",b,") = 0   (do not divide by sin {th})"),"sin {th} = 0:   {th} = {neg}180{deg}, 0{deg}, 180{deg}",cat("cos{^2}{th} = ",fr(b,(2*a)),":   cos {th} = {pm}",f(cs,4)),cat("{th} = {pm}",f(al,1),"{deg},  {pm}",f((180-al),1),"{deg}"),cat("(b) Put {th} = x {neg} ",c,"{deg}, so x = {th} + ",c,"{deg}"),cat("Smallest positive x = ",f(best,1),"{deg}")));
}

function genarea(s) {
  let p = 0, q = 0, b1 = 0, c1 = 0, k = 0, d = 0, b0 = 0, b2 = 0;
  p = clng(ri(1,3));
  q = clng((p+ri(1,4)));
  b1 = clng((((-2)*p)-(4*q)));
  c1 = clng(((p*p)+((2*p)*q)));
  k = clng((Math.pow(p,3)*((p+(2*q)))));
  d = ((b1*b1)-(12*c1));
  b0 = ((((-b1)-sqr(d)))/6);
  b2 = ((((-b1)+sqr(d)))/6);
  sett(s,"QText",cat("The curve y = x(x + ",p,")(x {neg} ",q,") crosses the x-axis at ",f((-p),0),", 0 and ",q,". R{sub1} is bounded by the curve and the negative x-axis. R{sub2} is bounded by the curve, the positive x-axis and the line x = b, where 0 < b < ",q,".|","(a) Show that the area of R{sub1} is ",fr(k,12),".|(b) Given that R{sub1} and R{sub2} have equal areas, show that (b + ",p,"){^2}(3b{^2}",terms(b1,"b",false),terms(c1,"",false),") = 0 and find b.|(c) Explain the significance of the other root, ",f(b2,3),"."));
  setsteps(s,array(cat("(a) y = x{^3}",terms((p-q),"x{^2}",false),terms(((-p)*q),"x",false),":   {int} y dx = x{^4}/4",termf((p-q),3,"x{^3}",false),termf(((-p)*q),2,"x{^2}",false)),cat("R{sub1} = [ ] from ",f((-p),0)," to 0 = 0 {neg} (",fr((-k),12),") = ",fr(k,12)),cat("(b) R{sub2} is below the axis, so equal areas means {int} from ",f((-p),0)," to b of y dx = 0"),cat("Multiply by 12:   3b{^4}",terms((4*((p-q))),"b{^3}",false),terms((((-6)*p)*q),"b{^2}",false)," + ",k," = 0"),cat("b = ",f((-p),0)," is a double root:   (b + ",p,"){^2}(3b{^2}",terms(b1,"b",false),terms(c1,"",false),") = 0"),cat("3b{^2}",terms(b1,"b",false),terms(c1,"",false)," = 0:   b = ",f(b0,3)," (since 0 < b < ",q,")"),cat("(c) b = ",f(b2,3)," > ",q,": there the area above the axis from ",q," to b, added to R{sub1}, equals the area below the axis from 0 to ",q)));
}

function genrace(s) {
  let nk = 0, m = 0, t = 0, pc = 0, r = 0, a6 = 0, sr = 0, tot = 0;
  nk = clng(pick(15,20,21,25));
  m = clng(ri(3,6));
  t = pick(4,4.5,5,5.5,6,6.5);
  pc = clng(ri(2,5));
  r = (1+(pc/100));
  a6 = (((m*t)+(t*r))+((t*r)*r));
  sr = (((t*r)*((Math.pow(r,((nk-m)))-1)))/((r-1)));
  tot = ((m*t)+sr);
  sett(s,"QText",cat("A runner enters a ",nk," km race. Each of the first ",m," km takes ",n(t)," minutes. After that, each kilometre is modelled to take ",pc,"% longer than the one before.|","(a) Show that the first ",(m+2)," km take ",minsec(a6),".|(b) Show that kilometre k, for ",(m+1)," {le} k {le} ",nk,", takes ",n(t)," {x} ",n(r),"^(k {neg} ",m,") minutes.|(c) Estimate the total time for the race, in minutes and seconds."));
  setsteps(s,array(cat("(a) First ",m," km: ",m," {x} ",n(t)," = ",n((m*t))," min"),cat("Next two: ",n(t)," {x} ",n(r)," + ",n(t)," {x} ",n(r),"{^2} = ",f(((t*r)+((t*r)*r)),4),";  total ",f(a6,4)," min = ",minsec(a6)),cat("(b) Kilometre ",(m+1)," takes ",n(t)," {x} ",n(r),", and each later one is {x} ",n(r),": kilometre k takes ",n(t)," {x} ",n(r),"^(k {neg} ",m,")"),cat("(c) The last ",(nk-m)," km form a geometric series:  a = ",f((t*r),3),",  r = ",n(r),",  n = ",(nk-m)),cat("S = ",f((t*r),3),"(",n(r),"^",(nk-m)," {neg} 1)/(",n(r)," {neg} 1) = ",f(sr,3)," min"),cat("Total = ",n((m*t))," + ",f(sr,3)," = ",f(tot,3)," min = ",minsec(tot))));
}

function genmix(s) {
  let k = 0, v0 = 0, v1 = 0, ny = 0, p = 0, q = 0, h = 0, rem0 = 0, kk = 0, xt = 0, a = 0, b = 0, ra = 0, rb = 0, pp = 0, qq = 0, ka = 0, mb = 0;
  k = clng(ri(3,9));
  setq(s,"Q1",1,cat("a and b satisfy log a {neg} log b = log(a {neg} b). Show that a = b{^2}/(b {neg} 1) and find a when b = ",k,"."));
  sett(s,"Ans1",cat("log(a/b) = log(a {neg} b):  a = ab {neg} b{^2},  a(b {neg} 1) = b{^2};  b = ",k,":  a = ",fr((k*k),(k-1))));
  v0 = clng(rs(12000,30000,1000));
  v1 = clng(rd((v0*rs(0.75,0.9,0.01)),(-2)));
  ny = clng(ri(4,10));
  setq(s,"Q2",2,cat("A car is worth ",gbp(v0)," new and ",gbp(v1)," after one year. Using V = Ap^t, estimate its value after ",ny," years."));
  sett(s,"Ans2",cat("A = ",v0,", p = ",v1,"/",v0," = ",n(rd((v1/v0),4)),":  V = ",gbp((v0*Math.pow(((v1/v0)),ny)))));
  p = clng(ri(1,4));
  q = clng(ri((-6),6));
  h = clng(pick((-3),(-2),(-1),1,2,3));
  rem0 = clng(((((2*Math.pow(h,3))+((p*h)*h))+(q*h))-5));
  setq(s,"Q3",3,cat("Find the remainder when f(x) = 2x{^3}",terms(p,"x{^2}",false),terms(q,"x",false)," {neg} 5 is divided by ",brx("x",h),"."));
  sett(s,"Ans3",cat("Remainder = f(",f(h,0),") = ",f(rem0,0)));
  kk = pick(0.2,0.25,0.4,0.5);
  xt = atn((1/kk));
  setq(s,"Q4",4,cat("y = 10e^({neg}",n(kk),"x) sin x. Show that turning points satisfy tan x = ",n(rd((1/kk),3))," and find the smallest positive x at a turning point."));
  sett(s,"Ans4",cat("dy/dx = 10e^({neg}",n(kk),"x)(cos x {neg} ",n(kk)," sin x) = 0:  tan x = ",n(rd((1/kk),3)),",  x = ",f(xt,3)));
  D1: do {
    a = clng(ri((-5),5));
    b = clng(ri((-5),5));
    ra = clng(ri(1,5));
    rb = clng(ri(1,5));
  } while (!((((a!=0)&&(b!=0))&&((a+b)!=0))));
  pp = clng((a+b));
  qq = clng(((a*rb)-(b*ra)));
  setq(s,"Q5",5,cat("Express (",terms(pp,"x",true),terms(qq,"",false),")/((x {neg} ",ra,")(x + ",rb,")) in partial fractions."));
  sett(s,"Ans5",cat(f(a,0),"/(x {neg} ",ra,")",iif((b>0)," + "," {neg} "),abs(b),"/(x + ",rb,")"));
  ka = clng(pick(2,3,4,5,6));
  mb = clng(pick(2,3));
  setq(s,"Q6",6,cat("A curve has equation x = ",ka," sin ",mb,"y,  {neg}{pi}/",(2*mb)," < y < {pi}/",(2*mb),". Show that dy/dx = 1/(",mb,"{sqrt}(",(ka*ka)," {neg} x{^2}))."));
  sett(s,"Ans6",cat("dx/dy = ",(ka*mb)," cos ",mb,"y = ",(ka*mb),"{sqrt}(1 {neg} x{^2}/",(ka*ka),") = ",mb,"{sqrt}(",(ka*ka)," {neg} x{^2}), then invert"));
}

function genexit(s) {
  let p = 0, r = 0, c = 0, h = 0, nu = 0, de = 0, a = 0, b = 0, al = 0, t = 0, pc = 0, nn = 0;
  D1: do {
    p = clng(ri(1,4));
    r = ri((-6),6);
    c = clng(ri(1,6));
    h = clng(pick((-3),(-2),(-1),1,2,3));
    nu = clng((-(((((p*h)*h)*h)+(r*h)))));
    de = clng(((h*h)+c));
  } while (!(((((r!=0)&&(nu!=0))&&(vmod(nu,de)==0))&&(abs(idiv(nu,de))<=12))));
  setq(s,"Q1",1,cat(brx("x",h)," is a factor of ",terms(p,"x{^3}",true)," + ax{^2}",terms(r,"x",false),terms(c,"a",false),". Find a."));
  sett(s,"Ans1",cat("f(",f(h,0),") = 0:  ",f(((((p*h)*h)*h)+(r*h)),0),terms(de,"a",false)," = 0,  a = ",f(idiv(nu,de),0)));
  D2: do {
    a = clng(ri(2,9));
    b = clng(ri(1,((2*a)-1)));
  } while (!((gcd(b,(2*a))==1)));
  al = acosd(sqr((b/((2*a)))));
  setq(s,"Q2",2,cat("Solve ",a," sin 2{th} = ",iif((b==1),"",cstr(b))," tan {th} for 0{deg} {le} {th} {le} 180{deg}."));
  sett(s,"Ans2",cat("sin {th}(",(2*a)," cos{^2}{th} {neg} ",b,") = 0:  {th} = 0{deg}, ",f(al,1),"{deg}, ",f((180-al),1),"{deg}, 180{deg}"));
  t = pick(4,5,6,7,8);
  pc = clng(ri(2,6));
  nn = clng(ri(10,20));
  r = (1+(pc/100));
  setq(s,"Q3",3,cat("The first kilometre of a run takes ",t," minutes and each kilometre after that takes ",pc,"% longer than the one before. Find the total time for ",nn," km."));
  sett(s,"Ans3",cat("S = ",t,"(",n(r),"^",nn," {neg} 1)/(",n(r)," {neg} 1) = ",f(((t*((Math.pow(r,nn)-1)))/((r-1))),2)," min = ",minsec(((t*((Math.pow(r,nn)-1)))/((r-1))))));
}

function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  t = replace(t,"|",vbcr);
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
  __r = t;
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  if ((((left(tok,3)=="sub")&&(len(tok)==4))&&(instr("0123456789",mid(tok,4,1))>0))) {
    __r = chrw((8320+val(mid(tok,4))));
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
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="ne")) {
    __r = chrw(8800);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="alpha")) {
    __r = chrw(945);
  } else if ((_sc0=="beta")) {
    __r = chrw(946);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="delta")) {
    __r = chrw(948);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else if ((_sc0=="int")) {
    __r = chrw(8747);
  } else if ((_sc0=="inf")) {
    __r = chrw(8734);
  } else if ((_sc0=="Sig")) {
    __r = chrw(931);
  } else if ((_sc0=="equiv")) {
    __r = chrw(8801);
  } else if ((_sc0=="perp")) {
    __r = chrw(8869);
  } else if ((_sc0=="gbp")) {
    __r = chrw(163);
  } else if ((_sc0=="prime")) {
    __r = chrw(8242);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="sub3")) {
    __r = chrw(8323);
  } else if ((_sc0=="subn")) {
    __r = chrw(8345);
  } else if ((_sc0=="subp")) {
    __r = chrw(8330);
  } else if ((_sc0=="subr")) {
    __r = chrw(7523);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="bar")) {
    __r = "|";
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
  if (((right(s,1)==".")||(right(s,1)==","))) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function gbp(x) {
  let __r = "";
  __r = cat(chrw(163),format(x,"#,##0"));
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
  __r = ((d*pi_)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

function gcd(a, b) {
  a = clng(a);
  b = clng(b);
  let t = 0, __r = 0;
  a = clng(abs(a));
  b = clng(abs(b));
  D1: while ((b!=0)) {
    t = clng(vmod(a,b));
    a = clng(b);
    b = clng(t);
  }
  if ((a==0)) {
    a = clng(1);
  }
  __r = clng(a);
  return __r;
}

function fr(nu, de) {
  nu = clng(nu);
  de = clng(de);
  let g0 = 0, sg = "", __r = "";
  if ((de<0)) {
    nu = clng((-nu));
    de = clng((-de));
  }
  g0 = clng(gcd(nu,de));
  nu = clng(idiv(nu,g0));
  de = clng(idiv(de,g0));
  sg = "";
  if ((nu<0)) {
    sg = chrw(8722);
  }
  if ((de==1)) {
    __r = cat(sg,cstr(abs(nu)));
  } else {
    __r = cat(sg,cstr(abs(nu)),"/",cstr(de));
  }
  return __r;
}

function coefs(nu, de) {
  nu = clng(nu);
  de = clng(de);
  let t = "", __r = "";
  t = fr(nu,de);
  if ((t=="1")) {
    __r = "";
  } else if ((instr(t,"/")>0)) {
    __r = cat("(",t,")");
  } else {
    __r = t;
  }
  return __r;
}

function termf(nu, de, v, first) {
  nu = clng(nu);
  de = clng(de);
  let t = "", mag = "", __r = "";
  if ((nu==0)) {
    __r = "";
    return __r;
  }
  if ((de<0)) {
    nu = clng((-nu));
    de = clng((-de));
  }
  t = fr(abs(nu),de);
  if ((v=="")) {
    mag = t;
  } else if ((t=="1")) {
    mag = v;
  } else if ((instr(t,"/")>0)) {
    mag = cat("(",t,")",v);
  } else {
    mag = cat(t,v);
  }
  if (first) {
    if ((nu<0)) {
      __r = cat(chrw(8722),mag);
    } else {
      __r = mag;
    }
  } else {
    if ((nu<0)) {
      __r = cat(" ",chrw(8722)," ",mag);
    } else {
      __r = cat(" + ",mag);
    }
  }
  return __r;
}

function terms(c, v, first) {
  c = clng(c);
  let __r = "";
  __r = termf(c,1,v,first);
  return __r;
}

function surdq(n0) {
  n0 = clng(n0);
  let k = 0, best = 0, _ef1 = undefined, __r = "";
  best = clng(1);
  F1: for (k = 2, _eF1 = 200; k<=_eF1; k += 1) {
    if (((k*k)>n0)) {
      break F1;
    }
    if ((vmod(n0,((k*k)))==0)) {
      best = clng(k);
    }
  }
  n0 = clng(idiv(n0,((best*best))));
  if ((n0==1)) {
    __r = cstr(best);
  } else if ((best==1)) {
    __r = cat(chrw(8730),cstr(n0));
  } else {
    __r = cat(cstr(best),chrw(8730),cstr(n0));
  }
  return __r;
}

function brx(v, a) {
  a = clng(a);
  let __r = "";
  if ((a==0)) {
    __r = v;
  } else {
    __r = cat("(",v,terms((-a),"",false),")");
  }
  return __r;
}

function polyd(c3, c2, c1, c0) {
  c3 = clng(c3);
  c2 = clng(c2);
  c1 = clng(c1);
  c0 = clng(c0);
  let t = "", __r = "";
  t = terms(c3,"x{^3}",true);
  t = cat(t,terms(c2,"x{^2}",(t=="")));
  t = cat(t,terms(c1,"x",(t=="")));
  t = cat(t,terms(c0,"",(t=="")));
  if ((t=="")) {
    t = "0";
  }
  __r = t;
  return __r;
}

function times(t) {
  let mins = 0, __r = "";
  mins = clng(int(((t*60)+0.5)));
  __r = cat(format(idiv(mins,60),"00"),":",format(vmod(mins,60),"00"));
  return __r;
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  // 1. remainder theorem
  const b = RIj(-6, 6), c = RIj(-9, 9), d = RIj(-9, 9), k = pick(-3, -2, -1, 1, 2, 3);
  const fx = "x{^3}" + terms(b, "x{^2}", false) + terms(c, "x", false) + terms(d, "", false);
  const rem = k * k * k + b * k * k + c * k + d;
  const q1 = ["Find the remainder when " + fx + " is divided by " + brx("x", k) + ".", "f(" + f(k, 0) + ") = " + f(rem, 0)];
  // 2. small angle cos
  const t = pick(0.1, 0.2, 0.3, 0.15, 0.05), ap = 1 - t * t / 2;
  const q2 = ["Use cos {th} {approx} 1 {neg} {th}{^2}/2 to estimate cos " + t + ".", "cos " + t + " {approx} 1 {neg} " + n(rd(t * t / 2, 6)) + " = " + n(rd(ap, 6)) + "  (true value " + f(Math.cos(t), 5) + ")"];
  // 3. completing the square
  const p = pick(1, 2, 3, 4, 5, -1, -2, -3, -4), qv = RIj(-9, 12);
  const q3 = ["Write x{^2}" + terms(2 * p, "x", false) + terms(p * p + qv, "", false) + " in the form (x + a){^2} + b.", brx("x", -p) + "{^2}" + terms(qv, "", false)];
  // 4. geometric sum
  const a = RIj(2, 5), r = pick(2, 3), nn = RIj(6, 10);
  const q4 = ["Find the sum of the first " + nn + " terms of " + a + " + " + a * r + " + " + a * r * r + " + ...", "S = " + a + "(" + r + "{^" + nn + "} {neg} 1)/(" + r + " {neg} 1) = " + a * (Math.pow(r, nn) - 1) / (r - 1)];
  // 5. product rule with e^kx
  const kk = RIj(2, 5), fn = pick("sin", "cos");
  const q5 = ["Differentiate y = e^(" + kk + "x) " + fn + " x.", "dy/dx = e^(" + kk + "x)(" + (fn === "sin" ? kk + " sin x + cos x" : kk + " cos x {neg} sin x") + ")"];
  return DN([q1, q2, q3, q4, q5]);
}
function genh5(s) {
  const k = pick(1, 2, 3, 4, 5) * pick(1, -1);
  const fac = brx("x", -k);
  const q1 = HQ(fac + " is a factor of f(x). Which of these must be true?", ["f(" + f(k, 0) + ") = 0", "f(" + f(-k, 0) + ") = 0", "f(0) = " + f(k, 0), "f(" + f(-k, 0) + ") = " + f(k, 0)], 1,
    "(x {neg} a) is a factor exactly when f(a) = 0; here a = " + f(-k, 0));
  const m = RIj(2, 6), m2 = m * m;
  const fr = m2 % 2 === 0 ? (m2 / 2) + "x{^2}" : m2 + "x{^2}/2";
  const q2 = HQ("For small x (in radians), cos " + m + "x {approx}", ["1 {neg} " + m + "x{^2}", "1 {neg} " + fr, "1 {neg} " + m + "x{^2}/2", "1 {neg} " + m2 + "x{^2}"], 1, "1 {neg} (" + m + "x){^2}/2 = 1 {neg} " + fr);
  return [q1, q2];
}
function genh8(s) {
  const c = pick(2, 3, 4), c2 = c * c;
  const q1 = HQ("The binomial expansion of (" + c2 + " {neg} x)^({neg}{half}) is valid for", ["{bar}x{bar} < 1", "{bar}x{bar} < " + c2, "{bar}x{bar} < " + c, "{bar}x{bar} < 1/" + c2], 1,
    "(" + c2 + " {neg} x)^({neg}{half}) = (1/" + c + ")(1 {neg} x/" + c2 + ")^({neg}{half}), valid for {bar}x/" + c2 + "{bar} < 1");
  const a = RIj(2, 4), p = RIj(1, 5) * pick(1, -1), qv = RIj(1, 9) * pick(1, -1);
  const q2 = HQ("f(x) = " + a + brx("x", -p) + "{^2}" + terms(qv, "", false) + ". The turning point of y = f(x) is",
    ["(" + f(p, 0) + ", " + f(qv, 0) + ")", "(" + f(-p, 0) + ", " + f(qv, 0) + ")", "(" + f(-p, 0) + ", " + f(-qv, 0) + ")", "(" + f(-p, 0) + ", " + f(a * qv, 0) + ")"], 1,
    "the turning point is where " + brx("x", -p).slice(1, -1) + " = 0, and then f = " + f(qv, 0));
  return [q1, q2];
}
function genh11(s) {
  const pc = pick(5, 10, 15, 20, 25, 30, 35), up = Math.random() < 0.3;
  const right = up ? 1 + pc / 100 : 1 - pc / 100;
  const opts = up ? [pc / 100, right, 1 - pc / 100, -pc / 100] : [pc / 100, right, 1 + pc / 100, -pc / 100];
  const q1 = HQ("A painting's value " + (up ? "rises by " : "falls by ") + pc + "% each year. In the model V = Ap{^t}, p =", opts.map(v => n(rd(v, 2))), 1,
    "each year the value is multiplied by " + n(rd(right, 2)));
  const law = pick(0, 1);
  const q2 = law === 0
    ? HQ("log a {neg} log b is equal to", ["log(a {neg} b)", "log a {div} log b", "log(a/b)", "log(ab)"], 2, "the subtraction law of logarithms")
    : HQ("log a + log b is equal to", ["log(a + b)", "log a {x} log b", "log(ab)", "log(a/b)"], 2, "the addition law of logarithms");
  return [q1, q2];
}

const M={FACTOR:genfactor,SMALL:gensmall,QUOT:genquot,BINOM:genbinom,QUAD:genquad,TRIG:gentrig,AREA:genarea,RACE:genrace,MIX:genmix,EXIT:genexit,DONOW:gendonow,H5:genh5,H8:genh8,H11:genh11};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
P['m19p2']=(()=>{let OUT={};function sett(s,nm,txt){OUT[nm]=u(vstr(txt))}function setq(s,nm,k,txt){OUT[nm]=u(vstr(txt))}function setsteps(s,a){a.forEach((x,i)=>sett(s,'Step'+(i+1),vstr(x)))}
const pi_=Math.PI;
function pows(a, rn) {
  a = clng(a);
  rn = clng(rn);
  let k = 0, ip = "", __r = "";
  k = clng(idiv(abs(rn),2));
  if ((vmod(rn,2)==0)) {
    if ((rn>0)) {
      __r = cstr(Math.pow(a,k));
    } else {
      __r = cat("1/",(Math.pow(a,k)));
    }
    return __r;
  }
  if ((k==0)) {
    ip = cat("{sqrt}",a);
  } else {
    ip = cat((Math.pow(a,k)),"{sqrt}",a);
  }
  if ((rn>0)) {
    __r = ip;
  } else if ((k==0)) {
    __r = cat("1/",ip);
  } else {
    __r = cat("1/(",ip,")");
  }
  return __r;
}

function pis(nu, de) {
  nu = clng(nu);
  de = clng(de);
  let t = "", __r = "";
  t = fr(nu,de);
  if ((t=="1")) {
    __r = "{pi}";
  } else if ((instr(t,"/")>0)) {
    __r = cat("(",t,"){pi}");
  } else {
    __r = cat(t,"{pi}");
  }
  return __r;
}

function tand(x) {
  let __r = 0;
  __r = ((atn(x)*180)/pi_);
  return __r;
}

function mon(x) {
  let __r = "";
  if ((abs((x-int(x)))<0.001)) {
    __r = cat(chrw(163),format(x,"#,##0"));
  } else {
    __r = cat(chrw(163),format(x,"#,##0.00"));
  }
  return __r;
}

function genindex(s) {
  let a = 0, m = 0, rn = 0, bb = 0;
  a = clng(pick(2,2,3,5));
  m = clng(pick(2,3));
  if ((a==5)) {
    m = clng(2);
  }
  if (((a==3)&&(m==3))) {
    m = clng(2);
  }
  bb = clng(Math.pow(a,m));
  D1: do {
    rn = clng(ri((-5),5));
  } while (!(((rn!=0)&&(abs(rn)!=4))));
  sett(s,"QText",cat("Given that  ",a,"^x {x} ",bb,"^y = ",pows(a,rn),",  express y as a function of x."));
  setsteps(s,array(cat(bb," = ",a,"{^",m,"}, so ",bb,"^y = ",a,"^(",m,"y)"),cat(pows(a,rn)," = ",a,"^(",fr(rn,2),")"),cat(a,"^(x + ",m,"y) = ",a,"^(",fr(rn,2),"):   x + ",m,"y = ",fr(rn,2)),cat("y = ",termf((-1),m,"x",true),termf(rn,(2*m),"",false))));
}

function gentrap(s) {
  let h = 0, v0 = 0, v1 = 0, v2 = 0, v3 = 0, v4 = 0, v5 = 0, b1 = 0, c1 = 0, ok = false, a = 0, tt = "";
  D1: do {
    h = clng(pick(4,5,6));
    v0 = clng(ri(0,4));
    b1 = rs(0.2,1,0.1);
    c1 = rs(0.05,0.25,0.01);
    v1 = clng(rd(((v0+(b1*h))+((c1*h)*h)),0));
    v2 = clng(rd(((v0+((2*b1)*h))+(((4*c1)*h)*h)),0));
    v3 = clng(rd(((v0+((3*b1)*h))+(((9*c1)*h)*h)),0));
    v4 = clng(rd(((v0+((4*b1)*h))+(((16*c1)*h)*h)),0));
    v5 = clng(rd(((v0+((5*b1)*h))+(((25*c1)*h)*h)),0));
    ok = (((((((v2-(2*v1))+v0)>0))&&((((v3-(2*v2))+v1)>0)))&&((((v4-(2*v3))+v2)>0)))&&((((v5-(2*v4))+v3)>0)));
  } while (!((ok&&(v5<=90))));
  a = ((h/2)*(((v0+v5)+(2*((((v1+v2)+v3)+v4))))));
  tt = cat("Time (s): 0, ",h,", ",(2*h),", ",(3*h),", ",(4*h),", ",(5*h),"    Speed (m s{^-1}): ",v0,", ",v1,", ",v2,", ",v3,", ",v4,", ",v5);
  sett(s,"QText",cat("A light aircraft's speed was recorded every ",h," seconds from when it turned onto the runway until it left the ground.|",tt,"|","(a) Use the trapezium rule with all of these values to estimate the length of runway used.|(b) The aircraft accelerated smoothly, with the speed-time graph curving upwards. Is your answer an underestimate or an overestimate? Explain."));
  setsteps(s,array(cat("(a) Distance = area under the speed-time graph;  h = ",h,", six ordinates"),cat("Area {approx} ",h,"/2 [",v0," + ",v5," + 2(",v1," + ",v2," + ",v3," + ",v4,")]"),cat("= ",n((h/2))," {x} ",((v0+v5)+(2*((((v1+v2)+v3)+v4))))," = ",n(a)," m"),"(b) The graph is convex (curves upwards), so each trapezium's top lies above the curve: an overestimate"));
}

function genparam(s) {
  let a = 0, b2 = 0, sn = 0, sd = 0, r2 = 0, ts = "", x2 = 0, y2 = 0, _sc0 = undefined;
  D1: do {
    a = clng(pick(4,6,8,10,12));
    b2 = clng(pick(8,12,16,20,24,32,36));
    _sc0 = ri(1,3);
    if (false) {
    } else if ((_sc0==1)) {
      sn = clng(1);
      sd = clng(4);
      ts = "11{pi}/6";
    } else if ((_sc0==2)) {
      sn = clng(1);
      sd = clng(2);
      ts = "7{pi}/4";
    } else {
      sn = clng(3);
      sd = clng(4);
      ts = "5{pi}/3";
    }
  } while (!((b2<(a*a))));
  r2 = ((a*a)-(((((a*a)-b2))*sn)/sd));
  x2 = clng((((a*a)*((sd-sn)))/sd));
  y2 = clng(((b2*sn)/sd));
  sett(s,"QText",cat("The curve C{sub1} has parametric equations  x = ",a," cos t,  y = ",surdq(b2)," sin t,  0 {le} t < 2{pi}.  It meets the circle C{sub2}: x{^2} + y{^2} = ",n(r2)," at four points.|","One of these points, S, is in the fourth quadrant. Find the exact coordinates of S."));
  setsteps(s,array(cat("Substitute into the circle:  ",(a*a)," cos{^2}t + ",b2," sin{^2}t = ",n(r2)),cat("cos{^2}t = 1 {neg} sin{^2}t:   ",(a*a)," {neg} ",((a*a)-b2)," sin{^2}t = ",n(r2)),cat("sin{^2}t = ",n(((a*a)-r2)),"/",((a*a)-b2)," = ",fr(sn,sd)),cat("Fourth quadrant: x > 0, y < 0, so cos t > 0 and sin t = {neg}",iif(((sn==1)&&(sd==4)),"1/2",iif((sd==2),"1/{sqrt}2","{sqrt}3/2")),":  t = ",ts),cat("x = ",a," cos t = ",surdq(x2),",   y = ",surdq(b2)," sin t = {neg}",surdq(y2)),cat("S = (",surdq(x2),", {neg}",surdq(y2),")")));
}

function genfunc(s) {
  let p = 0, q = 0, m = 0, c = 0, d = 0, k = 0, g0 = 0, gg = 0, wn = 0, xr = "";
  D1: do {
    p = clng(ri(1,3));
    q = clng(ri((-2),4));
    m = clng(ri(2,5));
    d = clng(ri(2,6));
    c = clng(((m*p)-q));
  } while (!((c!=0)));
  k = clng((q+(d*d)));
  g0 = clng(((p*p)+q));
  if ((g0<=p)) {
    gg = clng((Math.pow(((g0-p)),2)+q));
  } else {
    gg = clng(((m*g0)-c));
  }
  wn = clng(pick(1,3,5));
  sett(s,"QText",cat("g(x) = (x {neg} ",p,"){^2}",terms(q,"",false)," for x {le} ",p,",   g(x) = ",m,"x",terms((-c),"",false)," for x > ",p,"|","(a) Find gg(0).|(b) Find all values of x for which g(x) = ",k,".|(c) h(x) = (x {neg} ",p,"){^2}",terms(q,"",false),", x {le} ",p,". Explain why h has an inverse but g does not.|(d) Solve h{^-1}(x) = ",fr(((2*p)-wn),2),"."));
  setsteps(s,array(cat("(a) g(0) = (0 {neg} ",p,"){^2}",terms(q,"",false)," = ",g0),cat("gg(0) = g(",g0,") = ",iif((g0<=p),cat("(",g0," {neg} ",p,"){^2}",terms(q,"",false)),cat(m," {x} ",g0,terms((-c),"",false)))," = ",gg),cat("(b) x {le} ",p,":  (x {neg} ",p,"){^2} = ",(d*d),",  x = ",p," {neg} ",d," = ",f((p-d),0),"  (x = ",(p+d)," is not in this part)"),cat("x > ",p,":  ",m,"x = ",(k+c),",  x = ",fr((k+c),m)),cat("(c) h is one-to-one on x {le} ",p,". g is many-to-one (two x values give g(x) = ",k,"), so g has no inverse"),cat("(d) h{^-1}(x) = ",fr(((2*p)-wn),2),"  {arr}  x = h(",fr(((2*p)-wn),2),") = (",fr((-wn),2),"){^2}",terms(q,"",false)," = ",fr(((wn*wn)+(4*q)),4))));
}

function gensoap(s) {
  let pr = 0, kc = 0, fc = 0, be = 0, n1 = 0, n2 = 0, p1 = 0, l2 = 0, least = 0;
  D1: do {
    pr = pick(1.5,2,2.5,3);
    kc = rs(0.4,1.6,0.02); if (kc == 1) kc = 1.02;
    fc = clng(rs(200,900,4));
  } while (!((kc<(pr-0.3))));
  be = (fc/((pr-kc)));
  n2 = clng(((50*int((be/50)))-(50*ri(0,2))));
  if ((n2<50)) {
    n2 = clng(50);
  }
  n1 = clng((50*((int((be/50))+ri(3,9)))));
  p1 = ((pr*n1)-((fc+(kc*n1))));
  l2 = ((fc+(kc*n2))-(pr*n2));
  least = clng((int(be)+1));
  sett(s,"QText",cat("A workshop makes candles. The daily cost, {gbp}y, of making x candles is a fixed cost plus a cost proportional to x. Each candle sells for ",mon(pr),".|","(a) Write down a general equation for y.|(b) Making and selling ",n1," candles gives a profit of ",mon(p1),";  ",n2," candles gives a loss of ",mon(l2),". Show that y = ",n(kc),"x + ",fc,".|(c) Interpret ",n(kc),".|(d) Find the least number of candles for a profit."));
  setsteps(s,array("(a) y = a + bx  (a = fixed cost, b = cost of each candle)",cat("(b) Profit = ",n(pr),"x {neg} y:   ",n((pr*n1))," {neg} (a + ",n1,"b) = ",n(p1),",   ",n((pr*n2))," {neg} (a + ",n2,"b) = {neg}",n(l2)),cat("a + ",n1,"b = ",n(((pr*n1)-p1)),",   a + ",n2,"b = ",n(((pr*n2)+l2))),cat("Subtract: ",(n1-n2),"b = ",n(((((pr*n1)-p1)-(pr*n2))-l2)),",  b = ",n(kc),",  a = ",fc),cat("(c) Each extra candle costs ",mon(kc),iif((kc<1),cat(" (",n((kc*100)),"p)"),"")," to make"),cat("(d) ",n(pr),"x > ",n(kc),"x + ",fc,":   x > ",fc,"/",n((pr-kc))," = ",f(be,2),",  so at least ",least," candles")));
}

function genseries(s) {
  let a = 0, m = 0, st = 0, bs = 0, kp = 0, nn = 0;
  D1: do {
    a = clng(pick(12,16,18,20,24,27,36,40,48,54,64,81));
    m = clng(pick(2,3,4));
    st = clng(ri(2,5));
  } while (!(((vmod(a,(Math.pow(m,((st-1)))))==0)||(ri(1,4)==1))));
  D2: do {
    bs = clng(pick(2,3,4,5,6,7));
    kp = clng(pick(2,3,4));
    nn = clng(((2*Math.pow(bs,kp))-2));
  } while (!(((nn<=300)&&(nn>=10))));
  sett(s,"QText",cat("(i) Find the value of  {Sig} from r = ",st," to {inf} of ",a," {x} (1/",m,")^r.|","(ii) Show that  {Sig} from n = 1 to ",nn," of log{sub",bs,"}((n + 2)/(n + 1)) = ",kp,"."));
  setsteps(s,array(cat("(i) Geometric: first term (r = ",st,") = ",a," {x} (1/",m,"){^",st,"} = ",fr(a,Math.pow(m,st)),",  common ratio 1/",m),cat("S{inf} = a/(1 {neg} r) = (",fr(a,Math.pow(m,st)),") {div} (",fr((m-1),m),") = ",fr(a,(Math.pow(m,((st-1)))*((m-1))))),"(ii) Each term is log(n + 2) {neg} log(n + 1): the terms telescope",cat("Sum = [log 3 {neg} log 2] + [log 4 {neg} log 3] + ... + [log ",(nn+2)," {neg} log ",(nn+1),"] = log ",(nn+2)," {neg} log 2"),cat("= log(",(nn+2),"/2) = log ",(((nn+2))/2)," = log(",bs,"{^",kp,"}) = ",kp,"   (logs base ",bs,")")));
}

function genbrake(s) {
  let ci = 0, kk = 0, nt = 0, v0 = 0, d0 = 0, nf = 0, vd = 0, rt = 0, dr = 0, db = 0, dp = 0;
  ci = rs((-1.95),(-1.55),0.01);
  kk = rd(Math.pow(10,ci),3);
  nt = rs(1.9,2.2,0.01);
  v0 = clng(pick(20,25,30,35,40));
  d0 = clng(rd((kk*Math.pow(v0,nt)),0));
  nf = rd((log((d0/kk))/log(v0)),2);
  vd = clng(pick(50,60,70,80));
  rt = rs(0.6,1.2,0.1);
  dr = ((vd/3.6)*rt);
  db = (kk*Math.pow(vd,nf));
  dp = clng(rd(((dr+db)+ri((-8),8)),0));
  if ((abs((dp-((dr+db))))<1)) {
    dp = clng((dp+3));
  }
  sett(s,"QText",cat("The braking distance, d m, of a car in wet conditions from a speed of V km/h is studied. A graph of log{sub1}{sub0}d against log{sub1}{sub0}V is a straight line with intercept (0, ",f(ci,2),"), and the point (",v0,", ",d0,") lies on the curve of d against V.|","(a) Explain why d = kV^n, with k {approx} ",n(kk),".|(b) Find n to 3 s.f.|(c) A driver at ",vd," km/h sees an obstacle ",dp," m ahead and reacts after ",n(rt)," s. Can the car stop in time?"));
  setsteps(s,array("(a) Straight line: log d = log k + n log V, so d = kV^n (gradient n, intercept log k)",cat("log k = ",f(ci,2),":   k = 10^(",f(ci,2),") = ",f(Math.pow(10,ci),4)," {approx} ",n(kk)),cat("(b) ",d0," = ",n(kk)," {x} ",v0,"^n:   n = log(",d0,"/",n(kk),") / log ",v0," = ",n(nf),",  so d = ",n(kk),"V^",n(nf)),cat("(c) Reaction distance: ",vd," km/h = ",f((vd/3.6),2)," m/s;  ",f((vd/3.6),2)," {x} ",n(rt)," = ",f(dr,1)," m"),cat("Braking distance: ",n(kk)," {x} ",vd,"^",n(nf)," = ",f(db,1)," m"),cat("Total ",f((dr+db),1)," m ",iif(((dr+db)<dp),cat("< ",dp," m: the car stops in time"),cat("> ",dp," m: the car does not stop in time")))));
}

function gentank(s) {
  let v = 0, r = 0, sm = 0;
  v = clng(ri(3,20));
  r = Math.pow((((3*v)/((5*pi_)))),((1/3)));
  sm = (((2*v)/r)+((((5/3)*pi_)*r)*r));
  sett(s,"QText",cat("A storage tank is a hollow cylinder (radius r m, height h m) closed at one end, with a hemisphere of radius r m on the other end. The walls have negligible thickness and the volume is ",v," m{^3}.|","(a) Show that the surface area is S = ",fr((2*v),1),"/r + (5/3){pi}r{^2}.|(b) Use calculus to find the radius that minimises S.|(c) Find the minimum surface area to the nearest m{^2}.   [Sphere: V = (4/3){pi}r{^3}, A = 4{pi}r{^2}]"));
  setsteps(s,array(cat("(a) Volume: {pi}r{^2}h + (2/3){pi}r{^3} = ",v,"  {arr}  {pi}r{^2}h = ",v," {neg} (2/3){pi}r{^3}"),"S = {pi}r{^2} (base) + 2{pi}rh (side) + 2{pi}r{^2} (hemisphere) = 3{pi}r{^2} + 2{pi}rh",cat("2{pi}rh = (2/r)({pi}r{^2}h) = ",(2*v),"/r {neg} (4/3){pi}r{^2},  so S = ",(2*v),"/r + (5/3){pi}r{^2}"),cat("(b) dS/dr = {neg}",(2*v),"/r{^2} + (10/3){pi}r = 0  {arr}  r{^3} = ",iif((vmod((3*v),5)==0),cat(idiv(((3*v)),5),"/{pi}"),cat((3*v),"/(5{pi})"))),cat("r = ",f(r,3)," m;   d{^2}S/dr{^2} = ",(4*v),"/r{^3} + 10{pi}/3 > 0, so a minimum"),cat("(c) S = ",(2*v),"/",f(r,3)," + (5/3){pi}(",f(r,3),"){^2} = ",f(sm,2)," {approx} ",f(sm,0)," m{^2}")));
}

function genmix(s) {
  let rr = 0, th = 0, mq = 0, nq = 0, kq = 0, al = 0, a1 = 0, a2 = 0, cc = 0, x1 = 0, x2 = 0, x3 = 0, kv = 0, cv = 0;
  rr = clng(ri(3,12));
  th = clng(pick(20,30,40,45,50,60,72,80,100,120,135,150));
  setq(s,"Q1",1,cat("A sector has radius ",rr," cm and angle ",th,"{deg}. Find its exact area."));
  sett(s,"Ans1",cat("Angle in radians: ",pis(th,180),";  A = {half}r{^2}{th} = {half} {x} ",(rr*rr)," {x} ",pis(th,180)," = ",pis(((rr*rr)*th),360)," cm{^2}"));
  mq = clng(ri(1,4));
  nq = clng((mq+ri(1,4)));
  setq(s,"Q2",2,cat("Find  lim (as {delta}x {arr} 0) of {Sig} from x = ",(mq*mq)," to ",(nq*nq)," of {sqrt}x {delta}x."));
  sett(s,"Ans2",cat("= {int} from ",(mq*mq)," to ",(nq*nq)," of x^({half}) dx = (2/3)[x^(3/2)] = (2/3)(",Math.pow(nq,3)," {neg} ",Math.pow(mq,3),") = ",fr((2*((Math.pow(nq,3)-Math.pow(mq,3)))),3)));
  kq = clng(pick(1,3,4,5,6,8));
  al = tand((2/kq));
  setq(s,"Q3",3,cat("Given cos 3{th}/sin {th} + sin 3{th}/cos {th} {equiv} 2 cot 2{th}, solve cos 3{th}/sin {th} + sin 3{th}/cos {th} = ",kq," for 0{deg} < {th} < 180{deg}."));
  sett(s,"Ans3",cat("tan 2{th} = ",fr(2,kq),":  2{th} = ",f(al,2),"{deg}, ",f((al+180),2),"{deg};  {th} = ",f((al/2),1),"{deg}, ",f(((al/2)+90),1),"{deg}"));
  cc = pick(2,3);
  x1 = pick(1.5,1.6,1.7);
  if ((cc==3)) {
    x1 = pick(1.8,1.9);
  }
  x2 = (cc*Math.pow(x1,((1-x1))));
  x3 = (cc*Math.pow(x2,((1-x2))));
  setq(s,"Q4",4,cat("Using x{subn}{subp}{sub1} = ",cc,"x{subn}^(1 {neg} x{subn}) with x{sub1} = ",n(x1),", find x{sub2} and x{sub3} to 3 decimal places."));
  sett(s,"Ans4",cat("x{sub2} = ",cc," {x} ",n(x1),"^(",n((1-x1)),") = ",f(x2,3),",   x{sub3} = ",f(x3,3)));
  kv = clng(ri(2,4));
  setq(s,"Q5",5,cat("OA = a, OB = b, M is the midpoint of AB and OC = ",kv,"a. Find CM in terms of a and b."));
  sett(s,"Ans5",cat("CM = OM {neg} OC = {half}(a + b) {neg} ",kv,"a = ",termf((1-(2*kv)),2,"a",true)," + {half}b"));
  cv = pick(0.5,1.5,2,2.5,3);
  setq(s,"Q6",6,cat("y = x^x, x > 0. Find dy/dx by first taking logarithms, and find the gradient at x = ",n(cv),"."));
  sett(s,"Ans6",cat("ln y = x ln x:  (1/y) dy/dx = ln x + 1,  dy/dx = x^x(ln x + 1) = ",f((Math.pow(cv,cv)*((log(cv)+1))),3)));
}

function genexit(s) {
  let a = 0, m = 0, rn = 0, a1 = 0, mm = 0, st = 0, pr = 0, kc = 0, fc = 0;
  a = clng(pick(2,3));
  m = clng(2);
  D1: do {
    rn = clng(ri((-5),5));
  } while (!(((rn!=0)&&(abs(rn)!=4))));
  setq(s,"Q1",1,cat(a,"^x {x} ",(a*a),"^y = ",pows(a,rn),". Express y as a function of x."));
  sett(s,"Ans1",cat("x + 2y = ",fr(rn,2),":   y = ",termf((-1),2,"x",true),termf(rn,4,"",false)));
  a1 = clng(pick(12,18,24,36,48,54));
  mm = clng(pick(2,3));
  st = clng(ri(1,3));
  setq(s,"Q2",2,cat("Find {Sig} from r = ",st," to {inf} of ",a1," {x} (1/",mm,")^r."));
  sett(s,"Ans2",cat("a = ",fr(a1,Math.pow(mm,st)),", ratio 1/",mm,":  S{inf} = ",fr(a1,(Math.pow(mm,((st-1)))*((mm-1))))));
  pr = pick(1.5,2,2.5,3);
  kc = rs(0.4,1.2,0.02); if (kc == 1) kc = 1.02;
  fc = clng(rs(200,900,4));
  setq(s,"Q3",3,cat("Daily cost y = ",n(kc),"x + ",fc," for x items, each sold for ",mon(pr),". Find the least x that gives a profit."));
  sett(s,"Ans3",cat(n(pr),"x > ",n(kc),"x + ",fc,":  x > ",f((fc/((pr-kc))),2),",  so ",(int((fc/((pr-kc))))+1)));
}

function u(t) {
  let p = 0, q = 0, tok = "", rep = "", __r = "";
  t = replace(t,"|",vbcr);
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
  __r = t;
  return __r;
}

function tok2(tok) {
  let _sc0 = undefined, __r = "";
  if ((left(tok,1)=="^")) {
    __r = sup(mid(tok,2));
    return __r;
  }
  if ((((left(tok,3)=="sub")&&(len(tok)==4))&&(instr("0123456789",mid(tok,4,1))>0))) {
    __r = chrw((8320+val(mid(tok,4))));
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
  } else if ((_sc0=="neg")) {
    __r = chrw(8722);
  } else if ((_sc0=="half")) {
    __r = chrw(189);
  } else if ((_sc0=="arr")) {
    __r = chrw(8594);
  } else if ((_sc0=="ge")) {
    __r = chrw(8805);
  } else if ((_sc0=="le")) {
    __r = chrw(8804);
  } else if ((_sc0=="ne")) {
    __r = chrw(8800);
  } else if ((_sc0=="prop")) {
    __r = chrw(8733);
  } else if ((_sc0=="pm")) {
    __r = chrw(177);
  } else if ((_sc0=="alpha")) {
    __r = chrw(945);
  } else if ((_sc0=="beta")) {
    __r = chrw(946);
  } else if ((_sc0=="pi")) {
    __r = chrw(960);
  } else if ((_sc0=="delta")) {
    __r = chrw(948);
  } else if ((_sc0=="approx")) {
    __r = chrw(8776);
  } else if ((_sc0=="sqrt")) {
    __r = chrw(8730);
  } else if ((_sc0=="int")) {
    __r = chrw(8747);
  } else if ((_sc0=="inf")) {
    __r = chrw(8734);
  } else if ((_sc0=="Sig")) {
    __r = chrw(931);
  } else if ((_sc0=="equiv")) {
    __r = chrw(8801);
  } else if ((_sc0=="perp")) {
    __r = chrw(8869);
  } else if ((_sc0=="gbp")) {
    __r = chrw(163);
  } else if ((_sc0=="prime")) {
    __r = chrw(8242);
  } else if ((_sc0=="sub1")) {
    __r = chrw(8321);
  } else if ((_sc0=="sub2")) {
    __r = chrw(8322);
  } else if ((_sc0=="sub3")) {
    __r = chrw(8323);
  } else if ((_sc0=="subn")) {
    __r = chrw(8345);
  } else if ((_sc0=="subp")) {
    __r = chrw(8330);
  } else if ((_sc0=="subr")) {
    __r = chrw(7523);
  } else if ((_sc0=="ndash")) {
    __r = chrw(8211);
  } else if ((_sc0=="bar")) {
    __r = "|";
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
  if (((right(s,1)==".")||(right(s,1)==","))) {
    s = left(s,(len(s)-1));
  }
  if ((x<0)) {
    s = cat(chrw(8722),s);
  }
  __r = s;
  return __r;
}

function gbp(x) {
  let __r = "";
  __r = cat(chrw(163),format(x,"#,##0"));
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
  __r = ((d*pi_)/180);
  return __r;
}

function asin(x) {
  let __r = 0;
  __r = atn((x/sqr((1-(x*x)))));
  return __r;
}

function gcd(a, b) {
  a = clng(a);
  b = clng(b);
  let t = 0, __r = 0;
  a = clng(abs(a));
  b = clng(abs(b));
  D1: while ((b!=0)) {
    t = clng(vmod(a,b));
    a = clng(b);
    b = clng(t);
  }
  if ((a==0)) {
    a = clng(1);
  }
  __r = clng(a);
  return __r;
}

function fr(nu, de) {
  nu = clng(nu);
  de = clng(de);
  let g0 = 0, sg = "", __r = "";
  if ((de<0)) {
    nu = clng((-nu));
    de = clng((-de));
  }
  g0 = clng(gcd(nu,de));
  nu = clng(idiv(nu,g0));
  de = clng(idiv(de,g0));
  sg = "";
  if ((nu<0)) {
    sg = chrw(8722);
  }
  if ((de==1)) {
    __r = cat(sg,cstr(abs(nu)));
  } else {
    __r = cat(sg,cstr(abs(nu)),"/",cstr(de));
  }
  return __r;
}

function coefs(nu, de) {
  nu = clng(nu);
  de = clng(de);
  let t = "", __r = "";
  t = fr(nu,de);
  if ((t=="1")) {
    __r = "";
  } else if ((instr(t,"/")>0)) {
    __r = cat("(",t,")");
  } else {
    __r = t;
  }
  return __r;
}

function termf(nu, de, v, first) {
  nu = clng(nu);
  de = clng(de);
  let t = "", mag = "", __r = "";
  if ((nu==0)) {
    __r = "";
    return __r;
  }
  if ((de<0)) {
    nu = clng((-nu));
    de = clng((-de));
  }
  t = fr(abs(nu),de);
  if ((v=="")) {
    mag = t;
  } else if ((t=="1")) {
    mag = v;
  } else if ((instr(t,"/")>0)) {
    mag = cat("(",t,")",v);
  } else {
    mag = cat(t,v);
  }
  if (first) {
    if ((nu<0)) {
      __r = cat(chrw(8722),mag);
    } else {
      __r = mag;
    }
  } else {
    if ((nu<0)) {
      __r = cat(" ",chrw(8722)," ",mag);
    } else {
      __r = cat(" + ",mag);
    }
  }
  return __r;
}

function terms(c, v, first) {
  c = clng(c);
  let __r = "";
  __r = termf(c,1,v,first);
  return __r;
}

function surdq(n0) {
  n0 = clng(n0);
  let k = 0, best = 0, _ef1 = undefined, __r = "";
  best = clng(1);
  F1: for (k = 2, _eF1 = 200; k<=_eF1; k += 1) {
    if (((k*k)>n0)) {
      break F1;
    }
    if ((vmod(n0,((k*k)))==0)) {
      best = clng(k);
    }
  }
  n0 = clng(idiv(n0,((best*best))));
  if ((n0==1)) {
    __r = cstr(best);
  } else if ((best==1)) {
    __r = cat(chrw(8730),cstr(n0));
  } else {
    __r = cat(cstr(best),chrw(8730),cstr(n0));
  }
  return __r;
}

function brx(v, a) {
  a = clng(a);
  let __r = "";
  if ((a==0)) {
    __r = v;
  } else {
    __r = cat("(",v,terms((-a),"",false),")");
  }
  return __r;
}

function polyd(c3, c2, c1, c0) {
  c3 = clng(c3);
  c2 = clng(c2);
  c1 = clng(c1);
  c0 = clng(c0);
  let t = "", __r = "";
  t = terms(c3,"x{^3}",true);
  t = cat(t,terms(c2,"x{^2}",(t=="")));
  t = cat(t,terms(c1,"x",(t=="")));
  t = cat(t,terms(c0,"",(t=="")));
  if ((t=="")) {
    t = "0";
  }
  __r = t;
  return __r;
}

function times(t) {
  let mins = 0, __r = "";
  mins = clng(int(((t*60)+0.5)));
  __r = cat(format(idiv(mins,60),"00"),":",format(vmod(mins,60),"00"));
  return __r;
}

// hand-written randomised Do Now and numeric hinge questions (Mike: randomise as much as possible)
const DN = (items) => ({ q: ["Answer in silence in your book. 5 minutes.", ...items.map((x, i) => (i + 1) + ". " + u(x[0]))], p: items.map((x, i) => [String.fromCharCode(65 + i), "Question " + (i + 1), [u(x[1])]]) });
const HQ = (stem, opts, ci, why) => [u(stem), opts.map(o => u(String(o))), ci, u(why)];
const RSj = (a, b, st) => rs(a, b, st), RIj = (a, b) => ri(a, b), PIc = Math.PI;
// distinct numeric distractors in ascending order; returns [options, index of the right one]
function NUMOPTS(right, wrongs, fmt) { const all = [right, ...wrongs].filter((v, i, a) => a.findIndex(w => fmt(w) === fmt(v)) === i).slice(0, 4); all.sort((a, b) => a - b); return [all.map(fmt), all.findIndex(v => fmt(v) === fmt(right))]; }

function gendonow(s) {
  // 1. fractional index
  const [b, root, base] = pick([8, 3, 2], [27, 3, 3], [64, 3, 4], [125, 3, 5], [16, 4, 2], [81, 4, 3], [32, 5, 2]);
  const pwr = base === 2 ? pick(2, 3, 4, 5) : pick(2, 3);
  const q1 = ["Write " + b + "^(" + pwr + "/" + root + ") as an integer.", b + "^(" + pwr + "/" + root + ") = " + base + "{^" + pwr + "} = " + Math.pow(base, pwr)];
  // 2. degrees to radians
  const dg = pick(30, 45, 60, 72, 120, 135, 150, 210, 225, 240, 270, 300, 315);
  const g = gcd(dg, 180), nu = dg / g, de = 180 / g;
  const q2 = ["Convert " + dg + "{deg} to radians.", dg + " {x} {pi}/180 = " + (nu === 1 ? "" : nu) + "{pi}" + (de === 1 ? "" : "/" + de)];
  // 3. integral of root x between squares
  const m = RIj(0, 3), k = m + RIj(1, 3);
  const q3 = ["Find {int} from " + m * m + " to " + k * k + " of {sqrt}x dx.", "[(2/3)x^(3/2)] = (2/3)(" + k * k * k + " {neg} " + m * m * m + ") = " + fr(2 * (k * k * k - m * m * m), 3)];
  // 4. sum to infinity
  const a = pick(12, 18, 24, 30, 36, 48, 60), r = pick(2, 3, 4);
  const q4 = ["Find the sum to infinity of " + a + " + " + n(a / r) + " + " + n(rd(a / r / r, 4)) + " + ...", "a = " + a + ", r = 1/" + r + ":  S{inf} = " + a + "/(1 {neg} 1/" + r + ") = " + fr(a * r, r - 1)];
  // 5. solve a log equation
  const lb = pick(2, 3, 5, 10), ex = RIj(2, 5);
  const q5 = ["Solve log" + String(lb).split("").map(c => "{sub" + c + "}").join("") + " x = " + ex + ".", "x = " + lb + "{^" + ex + "} = " + Math.pow(lb, ex)];
  return DN([q1, q2, q3, q4, q5]);
}
function genh5(s) {
  const r = RIj(3, 9), dg = pick(20, 30, 40, 50, 60, 80, 100, 120), g = gcd(dg, 180);
  const rad = (dg / g === 1 ? "" : dg / g) + "{pi}/" + 180 / g;
  const q1 = HQ("A sector has radius " + r + " cm and angle " + dg + "{deg}. Its area is", ["{half} {x} " + r + "{^2} {x} " + dg, "{half} {x} " + r + "{^2} {x} (" + rad + ")", "{half} {x} " + r + " {x} " + dg, "(" + dg + "/360) {x} 2{pi} {x} " + r], 1,
    "{half}r{^2}{th} needs {th} in radians, and " + dg + "{deg} = " + rad);
  const a = RIj(0, 3), b = a + RIj(2, 5), fn = pick(["x{^2}", "2x"], ["x{^3}", "3x{^2}"], ["{sqrt}x", "1/(2{sqrt}x)"]);
  const q2 = HQ("As {delta}x {arr} 0, {Sig} from x = " + a + " to " + b + " of " + fn[0] + " {delta}x tends to", ["{int} from " + a + " to " + b + " of " + fn[0] + " dx", "{Sig} from x = " + a + " to " + b + " of " + fn[0], b + "{^2} {neg} " + a + "{^2}", "{int} from " + a + " to " + b + " of " + fn[1] + " dx"], 0,
    "the limit of the sum of thin strips is the integral");
  return [q1, q2];
}
function genh8(s) {
  const p = RIj(1, 4), q = RIj(-3, 5);
  const q1 = HQ("Why does g(x) = (x {neg} " + p + "){^2}" + terms(q, "", false) + ", x ∈ ℝ, have no inverse?", ["it is not continuous", "it is many-to-one", "its range is all real numbers", "it has no x-intercepts"], 1,
    "only one-to-one functions have inverses");
  const kc = n((x => x == 1 ? 1.01 : x)(rs(0.3, 1.5, 0.01))), fc = RIj(150, 900);
  const which = pick(0, 1);
  const q2 = which === 0
    ? HQ("Daily cost y = " + kc + "x + " + fc + " for x items. The " + fc + " is", ["the cost of each item", "the fixed daily cost", "the daily profit", "the selling price"], 1, "it is the cost when x = 0")
    : HQ("Daily cost y = " + kc + "x + " + fc + " for x items. The " + kc + " is", ["the fixed daily cost", "the cost of making each extra item", "the profit on each item", "the number of items made"], 1, "y rises by " + kc + " for each extra item");
  return [q1, q2];
}
function genh11(s) {
  const q1 = pick(
    HQ("A graph of log d against log V is a straight line. The model is", ["d = kV{^n}", "d = k {x} n^V", "d = k + nV", "d = ke^(nV)"], 0, "log d = log k + n log V"),
    HQ("A graph of log y against x is a straight line. The model is", ["y = kx{^n}", "y = kb^x", "y = k + bx", "y = k log x"], 1, "log y = log k + x log b"));
  const q2 = pick(
    HQ("Taking natural logs of y = x^x gives", ["ln y = x ln x", "ln y = ln x", "ln y = x + ln x", "ln y = (ln x)^x"], 0, "ln(x^x) = x ln x"),
    HQ("Taking natural logs of y = 2^x gives", ["ln y = x ln 2", "ln y = 2 ln x", "ln y = ln 2 + ln x", "ln y = 2x"], 0, "ln(2^x) = x ln 2"));
  return [q1, q2];
}

const M={INDEX:genindex,TRAP:gentrap,PARAM:genparam,FUNC:genfunc,SOAP:gensoap,SERIES:genseries,BRAKE:genbrake,TANK:gentank,MIX:genmix,EXIT:genexit,DONOW:gendonow,H5:genh5,H8:genh8,H11:genh11};return t=>{OUT={};const r=M[t](null);return r!==undefined?r:OUT}})();
return P})();
// maths past-paper pages: the part label "(a)" is on the FIRST step of each part
function mpq(o){
  const L=s=>String(s||'').split(/\r\n|\r|\n/).filter(x=>x.trim()!=='');
  const q=L(o.QText).flatMap(x=>x.split(/\s{2,}(?=\([a-h]\)|\((?:i|ii|iii)\)\s)/)),steps=[];for(let i=1;i<=15;i++)if(o['Step'+i])for(const x of L(o['Step'+i]))steps.push(...x.split(/\.?\s{2,}(?=\([a-h]\)\s)/));
  const qs=q.join(' '),heads={};let m;const re=/\(([a-h])\)\s*(.*?)(?=\s+\([a-h]\)\s|$)/g;while((m=re.exec(qs)))heads[m[1]]=m[2].trim();
  const first=Object.keys(heads)[0];
  const p=[];let cur=null;
  for(const s of steps){const k=s.match(/^\(([a-h])\)/);
    if(k&&(!cur||cur[0]!==k[1].toUpperCase())){cur=[k[1].toUpperCase(),heads[k[1]]||'',[]];p.push(cur)}
    else if(!cur){cur=first?[first.toUpperCase(),heads[first],[]]:['A','Worked answer',[]];p.push(cur)}
    cur[2].push(s)}
  const seen=new Set();for(const x of p){while(seen.has(x[0]))x[0]=String.fromCharCode(x[0].charCodeAt(0)+1);seen.add(x[0])}
  return{q,p}}
