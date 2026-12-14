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
      r = cat(r,chrw(((8308+val(c))-4)));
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
      r = cat(r,chrw(((8308+val(c))-4)));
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
  const q2 = ["Find {bar}" + c[0] + "i " + (Math.random() < 0.5 ? "+ " : "{neg} ") + c[1] + "j " + (Math.random() < 0.5 ? "+ " : "{neg} ") + c[2] + "k{bar}.", "{sqrt}(" + c[0] * c[0] + " + " + c[1] * c[1] + " + " + c[2] * c[2] + ") = {sqrt}" + v[3] * v[3] + " = " + v[3]];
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
return P})();
// maths past-paper pages: the part label "(a)" is on the FIRST step of each part
function mpq(o){
  const L=s=>String(s||'').split(/\r\n|\r|\n/).filter(x=>x.trim()!=='');
  const q=L(o.QText),steps=[];for(let i=1;i<=15;i++)if(o['Step'+i])for(const x of L(o['Step'+i]))steps.push(...x.split(/\.?\s{2,}(?=\([a-h]\)\s)/));
  const qs=q.join(' '),heads={};let m;const re=/\(([a-h])\)\s*(.*?)(?=\s+\([a-h]\)\s|$)/g;while((m=re.exec(qs)))heads[m[1]]=m[2].trim();
  const first=Object.keys(heads)[0];
  const p=[];let cur=null;
  for(const s of steps){const k=s.match(/^\(([a-h])\)/);
    if(k&&(!cur||cur[0]!==k[1].toUpperCase())){cur=[k[1].toUpperCase(),heads[k[1]]||'',[]];p.push(cur)}
    else if(!cur){cur=first?[first.toUpperCase(),heads[first],[]]:['A','Worked answer',[]];p.push(cur)}
    cur[2].push(s)}
  const seen=new Set();for(const x of p){while(seen.has(x[0]))x[0]=String.fromCharCode(x[0].charCodeAt(0)+1);seen.add(x[0])}
  return{q,p}}
