const Y10R=(()=>{
// ---- VBA runtime for the transpiled Year 11 generators
let gb = '', gmap = '', gsld = null, nhex = 15, OUT = {};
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
// output boxes, honouring gMap ("|Q1=Q3|Ans1=Ans3|")
function mapname(nm) { if (gmap === '') return nm; const i = gmap.indexOf('|' + nm + '='); if (i < 0) return ''; const j = gmap.indexOf('|', i + nm.length + 2); return gmap.slice(i + nm.length + 2, j); }
function sett(nm, txt) { nm = mapname(nm); if (nm) OUT[nm] = vstr(txt); }
function gett(nm) { return OUT[nm] || ''; }
function showgrp() { } function setpos() { } function setcell() { }
function mv(a, b) { return '|Q' + a + '=Q' + b + '|Ans' + a + '=Ans' + b + '|'; }
function surds(n) { n = clng(n); let k = 1, m = n; for (let f = Math.floor(Math.sqrt(n) + 0.5); f >= 2; f--) { if (m % (f * f) === 0) { k = f; m = Math.trunc(n / (f * f)); break; } } return m === 1 ? String(k) : k === 1 ? '√' + m : k + '√' + m; }

let VIS = {}, PICKS = '';
const vbcr = '\r', vblf = '\n', vbcrlf = '\r\n', vbnewline = '\r\n';
function setvis(n, v) { VIS[n] = !!v; }
function resetslide(p) { PICKS = vstr(p); }
const wf_pi = () => Math.PI, wf_asin = x => Math.asin(vnum(x)), wf_acos = x => Math.acos(vnum(x));
function wf_gcd(...a) { const g = (x, y) => { x = Math.abs(Math.trunc(x)); y = Math.abs(Math.trunc(y)); while (y) [x, y] = [y, x % y]; return x; }; return a.map(vnum).reduce(g); }

let m2_ans1='', m2_ans2='', m2_ans3='', m2_ans4='', m2_ans5='', m4_ans1='', m4_ans2='', m4_ans3='', m4_ans4='', m4_ans5='', m3_ans1='', m3_ans2='', m3_ans3='', m3_ans4='', m3_ans5='', m5_ans1='', m5_ans2='', m5_ans3='', m5_ans4='', m5_ans5='', m7_ans1='', m7_ans2='', m7_ans3='', m7_ans4='', m7_ans5='', m8_ans1='', m8_ans2='', m8_ans3='', m8_ans4='', m8_ans5='', m10_ans1='', m10_ans2='', m10_ans3='', m10_ans4='', m10_ans5='', m6_ans1='', m6_ans2='', m6_ans3='', m6_ans4='', m6_ans5='', m9_ans1='', m9_ans2='', m9_ans3='', m9_ans4='', m9_ans5='', m11_ans1='', m11_ans2='', m11_ans3='', m11_ans4='', m11_ans5='', m12_ans1='';

function s2_new() {
  let a2 = undefined, a3 = undefined, a1 = undefined, a4 = undefined, v1 = undefined, v2 = undefined, v3 = undefined, v4 = undefined, c1 = undefined, b1 = undefined, x1 = undefined, x2 = undefined, x3 = undefined, b2 = undefined, b3 = undefined, b4 = undefined, x4 = undefined;
  a2 = 0;
  a3 = 0;
  D1: while (!((a2!=a3))) {
    a1 = (int((rnd()*5))+4);
    a1 = (a1*1000);
    a2 = (int((rnd()*6))+3);
    a2 = (a2*0.5);
    a3 = (int((rnd()*4))+4);
  }
  a4 = ((a2/100)+1);
  v1 = cat("Max takes out a loan of £",a1);
  v2 = cat("It gains compound interest at a rate of ",a2,"% per year");
  v3 = cat("How much money will Max owe after ",a3," years?");
  v4 = "Give your answer to the nearest 1p";
  sett("Label8",cat(v1,chrw(10),v2,chrw(10),v3,chrw(10),v4));
  if ((a3==4)) {
    c1 = chrw(8308);
  }
  if ((a3==5)) {
    c1 = chrw(8309);
  }
  if ((a3==6)) {
    c1 = chrw(8310);
  }
  if ((a3==7)) {
    c1 = chrw(8311);
  }
  b1 = (a1*Math.pow(a4,a3));
  b1 = (int(((b1*100)+0.5))/100);
  x1 = cat(a1," x ",a4,c1," = ",b1);
  m2_ans1 = x1;
  a2 = 0;
  a3 = 0;
  D2: while (!((a2!=a3))) {
    a1 = (int((rnd()*5))+4);
    a1 = (a1*500);
    a2 = (int((rnd()*6))+3);
    a3 = (int((rnd()*4))+4);
  }
  a4 = ((a2/100)+1);
  b1 = (a1*Math.pow(a4,a3));
  b1 = (int(((b1*100)+0.5))/100);
  v1 = "Ryan takes out a loan";
  v2 = cat("It gains compound interest at a rate of ",a2,"% per year");
  v3 = cat("After ",a3," years, Ryan owes £",b1);
  v4 = "How much money did Ryan initially borrow";
  sett("Label1",cat(v1,chrw(10),v2,chrw(10),v3,chrw(10),v4));
  if ((a3==4)) {
    c1 = chrw(8308);
  }
  if ((a3==5)) {
    c1 = chrw(8309);
  }
  if ((a3==6)) {
    c1 = chrw(8310);
  }
  if ((a3==7)) {
    c1 = chrw(8311);
  }
  x1 = cat("initial value  x ",a4,c1," = ",b1);
  x2 = cat("initial value = ",b1," ",chrw(247)," ",a4,c1);
  x3 = cat("initial value = ",a1);
  m2_ans2 = cat(x1,chrw(10),x2,chrw(10),x3);
  a1 = 0;
  a2 = 0;
  D3: while (!((a1!=a2))) {
    a1 = (int((rnd()*8))+11);
    a1 = (a1*1000);
    a2 = (int((rnd()*5))+11);
  }
  a3 = (int((rnd()*5))+3);
  if ((a3==3)) {
    c1 = chrw(179);
  }
  if ((a3==4)) {
    c1 = chrw(8308);
  }
  if ((a3==5)) {
    c1 = chrw(8309);
  }
  if ((a3==6)) {
    c1 = chrw(8310);
  }
  if ((a3==7)) {
    c1 = chrw(8311);
  }
  a4 = (1-(a2/100));
  b1 = (a1*Math.pow(a4,a3));
  b1 = (int(((b1*100)+0.5))/100);
  v1 = cat("A car was bought for £",a1);
  v2 = cat("Its value depreciated by ",a2,"% each year for the first ",a3," years");
  v3 = cat("What was its value at the end of the first ",a3," years?");
  sett("Label3",cat(v1,chrw(10),v2,chrw(10),v3));
  x1 = cat("Multiplier = ",a4);
  x2 = cat("Value = ",a1," x ",a4,c1," = ",b1);
  m2_ans3 = cat(x1,chrw(10),x2);
  a1 = 0;
  a2 = 0;
  D4: while (!((a1!=a2))) {
    a1 = (int((rnd()*3))+4);
    a2 = (int((rnd()*7))+4);
  }
  sett("Label5",cat(a1," cm"));
  sett("Label6",cat(a2," cm"));
  v1 = "A square based pyramid has four identical triangular faces";
  v2 = "Work out the surface area of this pyramid";
  sett("Label7",cat(v1,chrw(10),v2));
  b1 = (a1*a1);
  b2 = ((0.5*a1)*a2);
  b3 = (4*b2);
  b4 = (b1+b3);
  x1 = cat("Area Square Base = ",a1," x ",a1," = ",b1," cm",chrw(178));
  x2 = cat("Area of One Triangle = ",chrw(189)," x ",a1," x ",a2," = ",b2," cm",chrw(178));
  x3 = cat("Area of 4 Triangles = 4 x ",b2," = ",b3," cm",chrw(178));
  x4 = cat("Total Surface Area = ",b1," + ",b3," = ",b4," cm",chrw(178));
  m2_ans4 = cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4);
}

function s2_ans() {
  sett("Label9",m2_ans1);
  sett("Label2",m2_ans2);
  sett("Label4",m2_ans3);
  sett("Label10",m2_ans4);
}

function s4_new() {
  let a1 = undefined, v1 = undefined, v2 = undefined, v3 = undefined, v4 = undefined, b1 = undefined, b2 = undefined, b3 = undefined, x1 = undefined, x2 = undefined, x3 = undefined, x4 = undefined;
  a1 = (int((rnd()*8))+3);
  sett("Label2",cat(a1," cm"));
  v1 = cat("Surface area of sphere = 4",chrw(960),"r",chrw(178));
  v2 = cat("A hemisphere has a radius of ",a1," cm");
  v3 = "Work out the surface area of the hemisphere";
  v4 = cat("Give your answer in terms of ",chrw(960));
  sett("Label3",cat(v1,chrw(10),v2,chrw(10),v3,chrw(10),v4));
  b1 = (2*(Math.pow(a1,2)));
  b2 = Math.pow(a1,2);
  b3 = (b1+b2);
  x1 = cat("Curved area of hemisphere = ",chrw(189)," x 4",chrw(960)," x ",a1,chrw(178)," = ",b1,chrw(960));
  x2 = cat("Area of circular top = ",chrw(960)," x ",a1,chrw(178)," = ",b2,chrw(960));
  x3 = cat("Total surface area = ",b1,chrw(960)," + ",b2,chrw(960)," = ",b3,chrw(960)," cm",chrw(178));
  m4_ans1 = cat(x1,chrw(10),x2,chrw(10),x3);
  a1 = (int((rnd()*80))+30);
  a1 = (a1/10);
  b1 = ((4*(Math.pow(a1,2)))*wf_pi());
  b1 = (int(((b1*100)+0.5))/100);
  v1 = cat("A sphere has surface area of ",b1," cm",chrw(178));
  v2 = "Calculate the radius of the sphere";
  v3 = "Give your answer to 1 decimal place";
  sett("Label5",cat(v1,chrw(10),v2,chrw(10),v3));
  b2 = (b1/((4*wf_pi())));
  b2 = (int(((b2*100)+0.5))/100);
  b3 = sqr(b2);
  b3 = (int(((b3*10)+0.5))/10);
  x1 = cat("4",chrw(960),"r",chrw(178)," = ",b1);
  x2 = cat("r",chrw(178)," = ",b1," ",chrw(247)," 4",chrw(960)," = ",b2);
  x3 = cat("r = ",chrw(8730),b2);
  x4 = cat("r = ",b3," cm");
  m4_ans2 = cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4);
}

function s4_ans() {
  sett("Label4",m4_ans1);
  sett("Label1",m4_ans2);
}

function s3_new() {
  let a2 = undefined, a1 = undefined, v1 = undefined, v2 = undefined, v3 = undefined, v4 = undefined, b1 = undefined, b2 = undefined, b3 = undefined, x1 = undefined, x2 = undefined, x3 = undefined;
  a2 = (int((rnd()*8))+11);
  a1 = (int((rnd()*5))+2);
  sett("Label1",cat(a1," cm"));
  sett("Label2",cat(a2," cm"));
  v1 = cat("Curved Surface Area of Cone = ",chrw(960),"rl",chrw(10));
  v2 = cat("A cone has radius of ",a1," cm and slant length of ",a2,"cm");
  v3 = "Work out the surface area of cone";
  v4 = cat("Give your answer in terms of ",chrw(960));
  sett("Label3",cat(v1,chrw(10),v2,chrw(10),v3,chrw(10),v4));
  b1 = Math.pow(a1,2);
  b2 = (a1*a2);
  b3 = (b1+b2);
  x1 = cat("Circular Base = ",chrw(960)," x ",a1,chrw(178)," = ",b1,chrw(960));
  x2 = cat("Curved Area = ",chrw(960)," x ",a1," x ",a2," = ",b2,chrw(960));
  x3 = cat("Surface Area = ",b1,chrw(960)," + ",b2,chrw(960)," = ",b3,chrw(960)," cm",chrw(178));
  m3_ans1 = cat(x1,chrw(10),x2,chrw(10),x3);
  a2 = (int((rnd()*8))+11);
  a1 = (int((rnd()*5))+2);
  sett("Label5",cat(a1,"y"));
  sett("Label6",cat(a2,"y"));
  v1 = cat("Curved Surface Area of Cone = ",chrw(960),"rl",chrw(10));
  v2 = cat("A cone has radius of ",a1,"y and slant length of ",a2,"y");
  v3 = "Work out the surface area of cone";
  v4 = cat("Give your answer in terms of ",chrw(960));
  sett("Label7",cat(v1,chrw(10),v2,chrw(10),v3,chrw(10),v4));
  b1 = Math.pow(a1,2);
  b2 = (a1*a2);
  b3 = (b1+b2);
  x1 = cat("Circular Base = ",chrw(960)," x (",a1,"y)",chrw(178)," = ",b1,"y",chrw(178),chrw(960));
  x2 = cat("Curved Area = ",chrw(960)," x ",a1,"y x ",a2,"y = ",b2,"y",chrw(178),chrw(960));
  x3 = cat("Surface Area = ",b1,"y",chrw(178),chrw(960)," + ",b2,"y",chrw(178),chrw(960)," = ",b3,"y",chrw(178),chrw(960));
  m3_ans2 = cat(x1,chrw(10),x2,chrw(10),x3);
}

function s3_ans() {
  sett("Label4",m3_ans1);
  sett("Label8",m3_ans2);
}

function s5_new() {
  let a1 = undefined, a2 = undefined, a3 = undefined, b1 = undefined, b2 = undefined, v1 = undefined, x1 = undefined, x2 = undefined, v2 = undefined, v3 = undefined, b3 = undefined, b4 = undefined, x3 = undefined, a4 = undefined, v4 = undefined, x4 = undefined, a5 = undefined, a6 = undefined;
  a1 = (int((rnd()*3))+3);
  a2 = (int((rnd()*2))+1);
  a2 = (a2*0.5);
  if ((a2==1)) {
    a3 = 2;
    b1 = (a1+0.5);
  } else {
    a2 = 3;
    a3 = 4;
    b1 = (a1+0.75);
  }
  b2 = ((a1*a3)+a2);
  v1 = cat("Express ",b1," as an improper fraction in its simplest form");
  sett("Label8",v1);
  x1 = cat(b1," = ",a1," and ",a2,"/",a3);
  x2 = cat(b1," = ",b2,"/",a3);
  m5_ans1 = cat(x1,chrw(10),x2);
  b1 = 0;
  D1: while (!((b1==1))) {
    a1 = (int((rnd()*7))+2);
    a2 = (int((rnd()*7))+2);
    b1 = wf_gcd(a1,a2);
  }
  v1 = cat("Write down the reciprocal of ",a1,"/",a2);
  sett("Label1",v1);
  x1 = cat(a2,"/",a1);
  m5_ans2 = x1;
  a1 = (int((rnd()*5))+3);
  a1 = (a1+0.5);
  sett("Label4",cat(a1," cm"));
  a2 = (int((rnd()*4))+6);
  if ((a2==6)) {
    b1 = chrw(8537);
  }
  if ((a2==7)) {
    b1 = chrw(8528);
  }
  if ((a2==8)) {
    b1 = chrw(8539);
  }
  if ((a2==9)) {
    b1 = chrw(8529);
  }
  v1 = cat("The shorter side of a parallelogram has a length of ",a1," cm");
  v2 = cat("The length of the shorter side is ",b1," of the perimeter");
  v3 = "Work out the length of the longer side";
  sett("Label3",cat(v1,chrw(10),v2,chrw(10),v3));
  b2 = (a1*a2);
  b3 = (b2-((2*a1)));
  b4 = (b3/2);
  b4 = (int(((b4*100)+0.5))/100);
  x1 = cat("Perimeter = ",a1," x ",a2," = ",b2);
  x2 = cat("2 long sides = ",b2," - ",a1," - ",a1," = ",b3);
  x3 = cat("1 long side = ",b3," ",chrw(247)," 2 = ",b4," cm");
  m5_ans3 = cat(x1,chrw(10),x2,chrw(10),x3);
  a1 = (int((rnd()*5))+3);
  a2 = ((a1-1)+a1);
  a3 = ((a1+a2)+1);
  a4 = (int((rnd()*5))+4);
  b1 = (a3*a4);
  v1 = "The first two terms of an arithmetic progression are:";
  v2 = cat("p,   ",a1,"p");
  v3 = cat("The sum of the first three terms is ",b1);
  v4 = "Work out the value of p";
  sett("Label6",cat(v1,chrw(10),v2,chrw(10),v3,chrw(10),v4));
  x1 = cat("Third term = ",a2,"p");
  x2 = cat("p + ",a1,"p + ",a2,"p = ",b1);
  x3 = cat(a3,"p = ",b1);
  x4 = cat("p = ",a4);
  m5_ans4 = cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4);
  b1 = 0;
  D2: while (!((((b1==1)&&(a1<a2))&&(int(b3)==b3)))) {
    a1 = (int((rnd()*3))+3);
    a2 = (int((rnd()*4))+5);
    b1 = wf_gcd(a1,a2);
    a3 = (int((rnd()*5))+3);
    a3 = (a3*100);
    a4 = (a1+a2);
    a5 = (a3*a4);
    b2 = (a3*a2);
    a6 = (int((rnd()*4))+4);
    b3 = (b2/a6);
  }
  v1 = cat("The cost of a holiday is £",a5);
  v2 = cat("Rana pays a deposit followed by monthly payments in the ratio ",a1,":",a2,chrw(10));
  v3 = cat("She makes ",a6," monthly payments");
  v4 = "Work out her monthly payment";
  sett("Label10",cat(v1,chrw(10),v2,chrw(10),v3,chrw(10),v4));
  x1 = cat("Ratios added = ",a1," + ",a2," = ",a4);
  x2 = cat("Ratio part = ",a5," ",chrw(247)," ",a4," = ",a3);
  x3 = cat("Monthly payments = ",a3," x ",a2," = £",b2);
  x4 = cat("Each payment = ",b2," ",chrw(247)," ",a6," = £",b3);
  m5_ans5 = cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4);
}

function s5_ans() {
  sett("Label9",m5_ans1);
  sett("Label2",m5_ans2);
  sett("Label11",m5_ans5);
  sett("Label5",m5_ans3);
  sett("Label7",m5_ans4);
}

function s7_new() {
  let a1 = undefined, a2 = undefined, b1 = undefined, v1 = undefined, x1 = undefined, x2 = undefined, x3 = undefined, v2 = undefined, a3 = undefined, a4 = undefined, a5 = undefined, a6 = undefined, b2 = undefined, b3 = undefined, b4 = undefined, b5 = undefined, b6 = undefined, x4 = undefined, x5 = undefined, x6 = undefined, x7 = undefined, x8 = undefined;
  a1 = (int((rnd()*5))+3);
  a2 = (int((rnd()*15))+10);
  b1 = (((a1*a1)*a2)/3);
  b1 = (int(((b1*10)+0.5))/10);
  sett("Label9",cat(a1," cm"));
  sett("Label12",cat(a2," cm"));
  v1 = "Work out the volume of this square based pyramid";
  sett("Label10",v1);
  x1 = cat("Volume = ",chrw(8531)," x base area x perp height");
  x2 = cat("Volume = ",chrw(8531)," x ",a1," x ",a1," x ",a2);
  x3 = cat("Volume = ",b1," cm",chrw(179));
  sett("Label11",cat(x1,chrw(10),x2,chrw(10),x3));
  v1 = "The cross section of the prism below is a trapezium";
  v2 = "Calculate surface area of prism";
  sett("Label3",cat(v1,chrw(10),v2));
  a1 = 0;
  a2 = 0;
  a3 = 0;
  a4 = 0;
  a5 = 0;
  a6 = 0;
  // Lengths that fit together: height a6, slanted sides a3 (left) and a4 (right) from Pythagorean triples
  D1: do {
    const sets = [[12,[5,13],[9,15]],[12,[5,13],[16,20]],[12,[9,15],[16,20]],[8,[6,10],[15,17]]];
    const st = sets[int(rnd()*sets.length)], sw = rnd() < 0.5;
    const L = sw ? st[2] : st[1], Rt = sw ? st[1] : st[2];
    a6 = st[0];
    a3 = L[1];
    a4 = Rt[1];
    a5 = (int((rnd()*5))+3);
    a1 = a5 + L[0] + Rt[0];
    a2 = (int((rnd()*4))+4);
  } while (!(((((a2!=a3)&&(a2!=a4))&&(a2!=a5))&&(a2!=a6))&&(a5!=a6)));
  sett("Label1",cat(a1," cm"));
  sett("Label5",cat(a5," cm"));
  sett("Label7",cat(a2," cm"));
  sett("Label8",cat(a6," cm"));
  sett("Label6",cat(a3," cm"));
  sett("Label2",cat(a4," cm"));
  b1 = ((((a1+a5))/2)*a6);
  b2 = (a2*a3);
  b3 = (a1*a2);
  b4 = (a2*a4);
  b5 = (a2*a5);
  b6 = (((((b1+b1)+b2)+b3)+b4)+b5);
  x1 = cat("Area of a trapezium = ",chrw(189),"(top + bottom) x height");
  x2 = cat("Area of trapezium front = ",chrw(189),"(",a5," + ",a1,") x ",a6," = ",b1," cm",chrw(178));
  x3 = cat("Area of trapezium back = ",chrw(189),"(",a5," + ",a1,") x ",a6," = ",b1," cm",chrw(178));
  x4 = cat("Area of rectangle (left) = ",a2," x ",a3," = ",b2);
  x5 = cat("Area of rectangle (base) = ",a1," x ",a2," = ",b3);
  x6 = cat("Area of rectangle (right slope) = ",a2," x ",a4," = ",b4);
  x7 = cat("Area of rectangle (top) = ",a2," x ",a5," = ",b5);
  x8 = cat("Total Surface Area = ",b1," + ",b1," + ",b2," + ",b3," + ",b4," + ",b5," = ",b6);
  sett("Label4",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6,chrw(10),x7,chrw(10),x8));
}

function s7_ans() {

}

function s8_new() {
  let b1 = undefined, a1 = undefined, a2 = undefined, b2 = undefined, b3 = undefined, v1 = undefined, v2 = undefined, x1 = undefined, x2 = undefined, x3 = undefined, x4 = undefined, x5 = undefined, x6 = undefined, a3 = undefined, a4 = undefined, a5 = undefined, a6 = undefined;
  b1 = 0.5;
  D1: while (!((b1==int(b1)))) {
    a1 = (int((rnd()*15))+10);
    a2 = (int((rnd()*8))+5);
    b1 = (((a2*a2)*a1)/3);
  }
  b2 = (b1*3);
  b3 = (b2/a1);
  sett("Label15",cat(a1," cm"));
  v1 = cat("A cone has a height of ",a1," cm and volume of ",b1,chrw(960)," cm",chrw(179));
  v2 = "Work out the radius of the cone";
  sett("Label13",cat(v1,chrw(10),v2));
  x1 = cat("V = ",chrw(8531)," x ",chrw(960)," x r",chrw(178)," x h");
  x2 = cat(b1,chrw(960)," = ",chrw(8531)," x ",chrw(960)," x r",chrw(178)," x ",a1,"     (divide by ",chrw(960),")");
  x3 = cat(b1," = ",chrw(8531)," x r",chrw(178)," x ",a1,"              (multiply by 3)");
  x4 = cat(b2," = r",chrw(178)," x ",a1,"                     (divide by ",a1,")");
  x5 = cat(b3," = r",chrw(178),"                               (square root)");
  x6 = cat("r = ",a2," cm");
  sett("Label14",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6));
  a1 = 0;
  a2 = 0;
  a3 = 0;
  a4 = 0;
  a5 = 0;
  a6 = 0;
  // FIX (web): the small pyramid must be similar to the large one (top = base scaled by a1/a2)
  D2: while (!((a1<a2)&&(a3!=a4)&&(a5!=a6)&&(a2!=a5)&&(a2!=a6)&&(a1!=a3)&&(a1!=a4)&&a2>=10&&a2<=22&&a5>=8&&a5<=22&&a6>=8&&a6<=22&&a1>=3&&a3>=2&&a4>=2)) {
    {const K=[[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5]][int(rnd()*7)],nn=K[0],dd=K[1];
    a2 = dd*(int(rnd()*6)+2); a1 = a2*nn/dd;
    a5 = dd*(int(rnd()*6)+2); a6 = dd*(int(rnd()*6)+2);
    a3 = a5*nn/dd; a4 = a6*nn/dd;}
  }
  b1 = (((a5*a6)*a2)/3);
  b1 = (int(((b1*10)+0.5))/10);
  b2 = (((a3*a4)*a1)/3);
  b2 = (int(((b2*10)+0.5))/10);
  b3 = Math.round((b1-b2)*10)/10;
  sett("Label2",cat(a1," cm"));
  sett("Label5",cat(a2," cm"));
  sett("Label8",cat(a3," cm"));
  sett("Label6",cat(a4," cm"));
  sett("Label10",cat(a5," cm"));
  sett("Label9",cat(a6," cm"));
  sett("Label11","Calculate the volume of this frustum");
  x1 = cat("Vol of Pyramid = ",chrw(8531)," x base x height");
  x2 = cat("Vol of Large Pyramid = ",chrw(8531)," x ",a5," x ",a6," x ",a2);
  x3 = cat("Vol of Large Pyramid = ",b1," cm",chrw(179),chrw(10));
  x4 = cat("Vol of Small Pyramid = ",chrw(8531)," x ",a3," x ",a4," x ",a1);
  x5 = cat("Vol of Small Pyramid = ",b2," cm",chrw(179),chrw(10));
  x6 = cat("Vol Frustum = ",b1," - ",b2," = ",b3," cm",chrw(179));
  sett("Label12",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6));
  a1 = (int((rnd()*5))+3);
  a2 = (int((rnd()*5))+10);
  b1 = ((((wf_pi()*a1)*a1)*a2)/3);
  b1 = (int(((b1*10)+0.5))/10);
  sett("Label1",cat(a1," cm"));
  sett("Label7",cat(a2," cm"));
  sett("Label3","Work out the volume of this cone");
  x1 = cat("Vol = ",chrw(8531)," x base x height");
  x2 = cat("Vol = ",chrw(8531)," x ",chrw(960)," x ",a1,chrw(178)," x ",a2);
  x3 = cat("Vol = ",b1," cm",chrw(179));
  sett("Label4",cat(x1,chrw(10),x2,chrw(10),x3));
}

function s8_ans() {

}

function s10_new() {
  let r1 = undefined, w1 = undefined, r2 = undefined, w2 = undefined, a1 = undefined, r3 = undefined, w3 = undefined, w4 = undefined, v1 = undefined, v2 = undefined, x1 = undefined, x2 = undefined, x3 = undefined, x4 = undefined, a2 = undefined, a3 = undefined, a4 = undefined, x5 = undefined, x6 = undefined, x7 = undefined, x8 = undefined, x9 = undefined;
  r1 = (int((rnd()*5))+1);
  if ((r1==1)) {
    w1 = "m";
  }
  if ((r1==2)) {
    w1 = "p";
  }
  if ((r1==3)) {
    w1 = "q";
  }
  if ((r1==4)) {
    w1 = "r";
  }
  if ((r1==5)) {
    w1 = "s";
  }
  r2 = (int((rnd()*5))+1);
  if ((r2==1)) {
    w2 = "a";
  }
  if ((r2==2)) {
    w2 = "b";
  }
  if ((r2==3)) {
    w2 = "c";
  }
  if ((r2==4)) {
    w2 = "d";
  }
  if ((r2==5)) {
    w2 = "e";
  }
  a1 = (int((rnd()*6))+4);
  r3 = (int((rnd()*2))+1);
  if ((r3==1)) {
    w3 = " + ";
    w4 = " - ";
  } else {
    w3 = " - ";
    w4 = " + ";
  }
  v1 = cat("Make ",w1," the subject of the formula");
  v2 = cat(w2," = ",chrw(8730),"(",w1,w3,a1,")");
  sett("Label3",cat(v1,chrw(10),v2));
  x1 = "Firstly square both sides of the equation";
  x2 = cat(w2,chrw(178)," = ",w1,w3,a1);
  x3 = cat("Next",w4,a1," from both sides");
  x4 = cat(w2,chrw(178),w4,a1," = ",w1);
  sett("Label4",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4));
  a1 = 0;
  a2 = 0;
  D1: while (!((((((a1>a2)&&(a1!=a3))&&(a2!=a3))&&(a4!=a3))&&(a4>1)))) {
    a1 = (int((rnd()*5))+3);
    a2 = (int((rnd()*4))+2);
    a3 = (int((rnd()*8))+2);
    a4 = (a1-a2);
  }
  r1 = (int((rnd()*5))+1);
  if ((r1==1)) {
    w1 = "m";
  }
  if ((r1==2)) {
    w1 = "p";
  }
  if ((r1==3)) {
    w1 = "q";
  }
  if ((r1==4)) {
    w1 = "r";
  }
  if ((r1==5)) {
    w1 = "s";
  }
  r2 = (int((rnd()*5))+1);
  if ((r2==1)) {
    w2 = "a";
  }
  if ((r2==2)) {
    w2 = "b";
  }
  if ((r2==3)) {
    w2 = "c";
  }
  if ((r2==4)) {
    w2 = "d";
  }
  if ((r2==5)) {
    w2 = "e";
  }
  r3 = (int((rnd()*5))+1);
  if ((r3==1)) {
    w3 = "f";
  }
  if ((r3==2)) {
    w3 = "g";
  }
  if ((r3==3)) {
    w3 = "h";
  }
  if ((r3==4)) {
    w3 = "j";
  }
  if ((r3==5)) {
    w3 = "k";
  }
  v1 = cat("Make ",w1," the subject of the equation:");
  v2 = cat(a1,w1,chrw(179)," - ",a2,w1,chrw(179)," = ",a3,w2," - ",w3);
  sett("Label2",cat(v1,chrw(10),v2));
  x1 = "First simplify";
  x2 = cat(a4,w1,chrw(179)," = ",a3,w2," - ",w3);
  x3 = cat("Next divide by ",a4);
  sett("Label1",cat(x1,chrw(10),x2,chrw(10),x3));
  sett("Label5",cat(w1,chrw(179)," = "));
  sett("Label6",cat(a3,w2," - ",w3));
  sett("Label7",a4);
  sett("Label8","Finally, find cube root");
  sett("Label9",cat(w1," =  "));
  sett("Label10",cat(a3,w2," - ",w3));
  sett("Label11",a4);
  a1 = 0;
  a2 = 0;
  D2: while (!((((((a1>a2)&&(a1!=a3))&&(a2!=a3))&&(a4!=a3))&&(a4>1)))) {
    a1 = (int((rnd()*5))+3);
    a2 = (int((rnd()*4))+2);
    a3 = (int((rnd()*8))+2);
    a4 = (a1-a2);
  }
  r1 = (int((rnd()*5))+1);
  if ((r1==1)) {
    w1 = "m";
  }
  if ((r1==2)) {
    w1 = "p";
  }
  if ((r1==3)) {
    w1 = "q";
  }
  if ((r1==4)) {
    w1 = "r";
  }
  if ((r1==5)) {
    w1 = "s";
  }
  r2 = (int((rnd()*5))+1);
  if ((r2==1)) {
    w2 = "a";
  }
  if ((r2==2)) {
    w2 = "b";
  }
  if ((r2==3)) {
    w2 = "c";
  }
  if ((r2==4)) {
    w2 = "d";
  }
  if ((r2==5)) {
    w2 = "e";
  }
  r3 = (int((rnd()*5))+1);
  if ((r3==1)) {
    w3 = "f";
  }
  if ((r3==2)) {
    w3 = "g";
  }
  if ((r3==3)) {
    w3 = "h";
  }
  if ((r3==4)) {
    w3 = "j";
  }
  if ((r3==5)) {
    w3 = "k";
  }
  v1 = cat("Make ",w1," the subject of:");
  v2 = cat(w2,w1," + ",w3,w1," = ",a1);
  sett("Label12",cat(v1,chrw(10),v2));
  x1 = "Firstly factorise";
  x2 = cat(w1,"(",w2," + ",w3,") = ",a1);
  x3 = "Then divide by the 'brackets'";
  sett("Label13",cat(x1,chrw(10),x2,chrw(10),x3));
  sett("Label14",cat(w1," = "));
  sett("Label15",a1);
  sett("Label16",cat("(",w2," + ",w3,")"));
  a1 = (int((rnd()*5))+3);
  a2 = (int((rnd()*4))+2);
  a3 = (int((rnd()*8))+2);
  r1 = (int((rnd()*5))+1);
  if ((r1==1)) {
    w1 = "m";
  }
  if ((r1==2)) {
    w1 = "p";
  }
  if ((r1==3)) {
    w1 = "q";
  }
  if ((r1==4)) {
    w1 = "r";
  }
  if ((r1==5)) {
    w1 = "s";
  }
  r2 = (int((rnd()*5))+1);
  if ((r2==1)) {
    w2 = "a";
  }
  if ((r2==2)) {
    w2 = "b";
  }
  if ((r2==3)) {
    w2 = "c";
  }
  if ((r2==4)) {
    w2 = "d";
  }
  if ((r2==5)) {
    w2 = "e";
  }
  r3 = (int((rnd()*5))+1);
  if ((r3==1)) {
    w3 = "f";
  }
  if ((r3==2)) {
    w3 = "g";
  }
  if ((r3==3)) {
    w3 = "h";
  }
  if ((r3==4)) {
    w3 = "j";
  }
  if ((r3==5)) {
    w3 = "k";
  }
  v1 = cat("Make ",w1," the subject of:");
  v2 = cat(a1,w1,chrw(8309)," = ",w1,chrw(178),w2,w3);
  sett("Label17",cat(v1,chrw(10),v2));
  x1 = cat("Firstly bring all terms with ",w1," to same side");
  x2 = cat(a1,w1,chrw(8309)," - ",w1,chrw(178),w2,w3," = 0",chrw(10));
  x3 = "Next factorise:";
  x4 = cat(w1,chrw(178),"(",a1,w1,chrw(179)," - ",w2,w3,") = 0",chrw(10));
  x5 = cat("Next divide by ",w1,chrw(178));
  x6 = cat(a1,w1,chrw(179)," - ",w2,w3," = 0",chrw(10));
  x7 = cat("Add ",w2,w3);
  x8 = cat(a1,w1,chrw(179)," = ",w2,w3);
  x9 = cat("Finally divide by ",a1," and take cube root");
  sett("Label18",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6,chrw(10),x7,chrw(10),x8,chrw(10),x9));
  sett("Label24",a1);
  sett("Label23",cat(w2,w3));
  sett("Label22",cat(w1," = "));
  setvis("Straight Connector 59",false);
  setvis("Straight Connector 27",false);
  setvis("Straight Connector 45",false);
  setvis("Straight Connector 51",false);
  setvis("Textbox 53",false);
  setvis("Textbox 58",false);
}

function s10_ans() {
  setvis("Straight Connector 45",true);
  setvis("Straight Connector 51",true);
  setvis("Straight Connector 27",true);
  setvis("Straight Connector 59",true);
  setvis("Textbox 53",true);
  setvis("Textbox 58",true);
}

function s6_new() {
  let a1 = undefined, a2 = undefined, r1 = undefined, w1 = undefined, w2 = undefined, w3 = undefined, a3 = undefined, x1 = undefined, x2 = undefined, x3 = undefined, x4 = undefined, x5 = undefined, a4 = undefined, a5 = undefined, a6 = undefined, a7 = undefined, a8 = undefined, a9 = undefined, v1 = undefined, v2 = undefined, v3 = undefined, v4 = undefined, v5 = undefined, a = undefined, y = undefined, x = undefined, b1 = undefined, b2 = undefined, b3 = undefined, b4 = undefined, b5 = undefined, b6 = undefined, b7 = undefined, b8 = undefined, b9 = undefined, x6 = undefined, x7 = undefined, x8 = undefined;
  a1 = (int((rnd()*5))+5);
  a2 = (a1*2);
  sett("Label25",cat(a2," cm"));
  r1 = (int((rnd()*2))+1);
  if ((r1==1)) {
    w1 = "sin";
    w2 = cat("sin",chrw(8315),chrw(185));
    w3 = "SOH";
    a3 = "30";
    sett("Label23",cat(a1," cm"));
    sett("Label24","");
  } else {
    w1 = "cos";
    w2 = cat("cos",chrw(8315),chrw(185));
    w3 = "CAH";
    a3 = "60";
    sett("Label24",cat(a1," cm"));
    sett("Label23","");
  }
  sett("Label9","Work out the size of angle x");
  x1 = "Label sides - opp / adj / hyp";
  x2 = "SOH / CAH / TOA = ";
  x3 = cat(w1,"(x) = ",a1,"/",a2);
  x4 = cat("x = ",w2,"(",a1,"/",a2,")");
  x5 = cat("x = ",a3,chrw(176));
  sett("Label8",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5));
  a1 = (int((rnd()*17))+15);
  a2 = (a1*4);
  a3 = (int((rnd()*7))+5);
  a3 = (a3*10);
  a4 = (int((rnd()*3))+2);
  a4 = (a4*10);
  a5 = ((a3/100)*a4);
  a6 = (a3-a5);
  a7 = (a2-a1);
  a8 = (a2+a3);
  a9 = (a1+a5);
  sett("Label1",a7);
  sett("Label2",a1);
  sett("Label3",a5);
  sett("Label4",a6);
  v1 = cat("A school year has ",a8," students");
  v2 = cat(a2," students wear glasses");
  v3 = cat(chrw(188)," of the students who wear glasses are left handed");
  v4 = cat(a4,"% of the students who do not wear glasses are left handed");
  v5 = "Complete the Venn Diagram (3 marks)";
  sett("Label5",cat(v1,chrw(10),v2,chrw(10),v3,chrw(10),v4,chrw(10),v5));
  v1 = "A left handed student is chosen at random";
  v2 = "Work out the probability that the student wears glasses";
  v3 = "(1 mark)";
  sett("Label7",cat(v1,chrw(10),v2,chrw(10),v3));
  sett("Label6",cat(a1,"/",a9));
  a = 0;
  y = 0;
  D1: while (!(((((((((((x!=y)&&(a1!=a2))&&(a1!=a3))&&(a1!=a4))&&(a2!=a3))&&(a2!=a4))&&(a3!=a4))&&(b1==1))&&(b2==1))&&(a6<0)))) {
    x = (int((rnd()*5))+1);
    y = (int((rnd()*5))+1);
    a1 = (int((rnd()*6))+2);
    a2 = (int((rnd()*6))+2);
    a3 = (int((rnd()*6))+2);
    a4 = (int((rnd()*6))+2);
    b1 = wf_gcd(a1,a3);
    b2 = wf_gcd(a2,a4);
    a5 = ((a1*x)+(a2*y));
    a6 = ((a4*y)-(a3*x));
  }
  a7 = abs(a6);
  v1 = "Solve the simultaneous equations:";
  v2 = cat(a1,"x + ",a2,"y = ",a5);
  v3 = cat(a4,"y = ",a3,"x - ",a7);
  sett("Label11",cat(v1,chrw(10),v2,chrw(10),v3));
  b1 = (a3*a1);
  b2 = (a4*a1);
  b3 = (a7*a1);
  b4 = (a1*a3);
  b5 = (a2*a3);
  b6 = (a5*a3);
  b7 = (b2+b5);
  b8 = (b6-b3);
  b9 = (a2*y);
  x1 = "Rearrange the second equation";
  x2 = cat(a1,"x + ",a2,"y = ",a5);
  x3 = cat(a3,"x - ",a4,"y = ",a7,chrw(10));
  x4 = cat(b4,"x + ",b5,"y = ",b6);
  x5 = cat(b1,"x - ",b2,"y = ",b3);
  x6 = cat(b7,"y = ",b8," therefore y = 4",chrw(10));
  x7 = cat(a1,"x + ",a2,"y = ",a5);
  x8 = cat(a1,"x + ",b9," = ",a5," therefore x = ",x);
  sett("Label10",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6,chrw(10),x7,chrw(10),x8));
}

function s6_ans() {

}

function s9_new() {
  let x = undefined, y = undefined, a5 = undefined, a6 = undefined, a1 = undefined, a2 = undefined, a3 = undefined, a4 = undefined, b1 = undefined, b2 = undefined, v1 = undefined, v2 = undefined, c1 = undefined, c2 = undefined, c3 = undefined, c4 = undefined, c5 = undefined, c6 = undefined, c7 = undefined, c8 = undefined, c9 = undefined, x1 = undefined, x2 = undefined, x3 = undefined, x4 = undefined, x5 = undefined, x6 = undefined, x7 = undefined, x8 = undefined, r1 = undefined, w1 = undefined, w2 = undefined, w3 = undefined;
  x = 0;
  y = 0;
  D1: while (!((x!=y))) {
    x = (int((rnd()*7))+2);
    y = (int((rnd()*7))+2);
  }
  D2: while (!(((((a5==1)&&(a6==1))&&(a1!=a2))&&(a3!=a4)))) {
    a1 = (int((rnd()*8))+2);
    a2 = (int((rnd()*8))+2);
    a3 = (int((rnd()*8))+2);
    a4 = (int((rnd()*8))+2);
    a5 = wf_gcd(a1,a3);
    a6 = wf_gcd(a2,a4);
  }
  b1 = ((a1*x)+(a2*y));
  b2 = ((a3*x)+(a4*y));
  v1 = cat(a1,"x + ",a2,"y = ",b1);
  v2 = cat(a3,"x + ",a4,"y = ",b2);
  sett("Label3",cat("Solve:",chrw(10),v1,chrw(10),v2,chrw(10),chrw(10),"(3 marks)"));
  c1 = (a1*a3);
  c2 = (a2*a3);
  c3 = (b1*a3);
  c4 = (a3*a1);
  c5 = (a4*a1);
  c6 = (b2*a1);
  c7 = abs((c2-c5));
  c8 = abs((c3-c6));
  c9 = (b1-((a2*y)));
  x1 = cat(a1,"x + ",a2,"y = ",b1," multiply by ",a3);
  x2 = cat(a3,"x + ",a4,"y = ",b2," multiply by ",a1,chrw(10));
  x3 = cat(c1,"x + ",c2,"y = ",c3);
  x4 = cat(c4,"x + ",c5,"y = ",c6);
  x5 = cat(c7,"y = ",c8," therefore y = ",y,chrw(10));
  x6 = cat(v1," and y = ",y);
  x7 = cat(a1,"x + ",((a2*y))," = ",b1);
  x8 = cat(a1,"x = ",c9," therefore x = ",x);
  sett("Label4",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),chrw(10),x5,chrw(10),x6,chrw(10),x7,chrw(10),x8));
  x = 0;
  y = 0;
  D3: while (!((x!=y))) {
    x = (int((rnd()*7))+2);
    y = (int((rnd()*7))+2);
  }
  a1 = 0;
  a2 = 0;
  D4: while (!(((((a5==1)&&(a6==1))&&(a1!=a2))&&(a3!=a4)))) {
    a1 = (int((rnd()*8))+2);
    a2 = (int((rnd()*8))+2);
    a3 = (int((rnd()*8))+2);
    a4 = (int((rnd()*8))+2);
    a5 = wf_gcd(a1,a3);
    a6 = wf_gcd(a2,a4);
  }
  b1 = ((a1*x)+(a2*y));
  b2 = ((a3*x)-(a4*y));
  v1 = cat(a1,"x + ",a2,"y = ",b1);
  v2 = cat(a3,"x - ",a4,"y = ",b2);
  sett("Label1",cat("Solve:",chrw(10),v1,chrw(10),v2,chrw(10),chrw(10),"(3 marks)"));
  c1 = (a1*a3);
  c2 = (a2*a3);
  c3 = (b1*a3);
  c4 = (a3*a1);
  c5 = (a4*a1);
  c6 = (b2*a1);
  c7 = ((c2+c5));
  c8 = ((c3-c6));
  c9 = (b1-((a2*y)));
  x1 = cat(a1,"x + ",a2,"y = ",b1," multiply by ",a3);
  x2 = cat(a3,"x - ",a4,"y = ",b2," multiply by ",a1,chrw(10));
  x3 = cat(c1,"x + ",c2,"y = ",c3);
  x4 = cat(c4,"x - ",c5,"y = ",c6);
  x5 = cat(c7,"y = ",c8," therefore y = ",y,chrw(10));
  x6 = cat(v1," and y = ",y);
  x7 = cat(a1,"x + ",((a2*y))," = ",b1);
  x8 = cat(a1,"x = ",c9," therefore x = ",x);
  sett("Label2",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),chrw(10),x5,chrw(10),x6,chrw(10),x7,chrw(10),x8));
  a1 = (int((rnd()*8))+3);
  a2 = (int((rnd()*7))+5);
  x = (int((rnd()*7))+1);
  r1 = (int((rnd()*2))+1);
  if ((r1==1)) {
    w1 = " + ";
    w2 = "-";
    b1 = ((a1*x)+a2);
    w3 = " from";
  } else {
    w1 = " - ";
    w2 = "+";
    b1 = ((a1*x)-a2);
    w3 = " to ";
  }
  v1 = cat("Solve: ",a1,"x",w1,a2," = ",b1);
  v2 = "(2 marks)";
  sett("Label6",cat(v1,chrw(10),v2));
  x1 = cat(a1,"x",w1,a2," = ",b1);
  x2 = cat(w2,a2,w3," both sides");
  x3 = cat(a1,"x = ",(a1*x));
  x4 = cat("x = ",x);
  sett("Label5",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4));
}

function s9_ans() {

}

function s11_new() {
  let r1 = undefined, x1 = undefined, x2 = undefined, x3 = undefined, x4 = undefined, a1 = undefined, a2 = undefined, a3 = undefined, b1 = undefined, a21 = undefined, a4 = undefined, w1 = undefined, r2 = undefined, w2 = undefined, r3 = undefined, w3 = undefined, x5 = undefined, x6 = undefined, x7 = undefined, x8 = undefined, x9 = undefined;
  r1 = (int((rnd()*3))+1);
  x1 = "Label the sides";
  x2 = "Choose SOH CAH TOA";
  x3 = "Fill in the missing numbers";
  x4 = "Solve";
  sett("Label13",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4));
  r1 = 3;
  if ((r1==1)) {
    a1 = 0;
    a2 = 0;
    D1: while (!((a1<a2))) {
      a1 = (int((rnd()*12))+2);
      a2 = (int((rnd()*12))+2);
    }
    a3 = wf_asin((a1/a2));
    b1 = ((a3*180)/wf_pi());
    b1 = (int(((b1*10)+0.5))/10);
    m11_ans1 = cat(b1,chrw(176));
    sett("Label9",cat(a1," cm"));
    sett("Label10",cat(a2," cm"));
    sett("Label12","");
    sett("Label11","x");
  } else if ((r1==2)) {
    a1 = 0;
    a2 = 0;
    D2: while (!((a1<a2))) {
      a1 = (int((rnd()*12))+2);
      a2 = (int((rnd()*12))+2);
    }
    a3 = wf_acos((a1/a2));
    b1 = ((a3*180)/wf_pi());
    b1 = (int(((b1*10)+0.5))/10);
    m11_ans1 = cat(b1,chrw(176));
    sett("Label12",cat(a1," cm"));
    sett("Label10",cat(a2," cm"));
    sett("Label9","");
    sett("Label11","x");
  } else if ((r1==3)) {
    a1 = 0;
    a2 = 0;
    D3: while (!((a1<a2))) {
      a1 = (int((rnd()*12))+2);
      a2 = (int((rnd()*12))+2);
    }
    a21 = sqr((Math.pow(a1,2)+Math.pow(a2,2)));
    a3 = wf_asin((a1/a21));
    b1 = ((a3*180)/wf_pi());
    b1 = (int(((b1*10)+0.5))/10);
    m11_ans1 = cat(b1,chrw(176));
    sett("Label9",cat(a1," cm"));
    sett("Label12",cat(a2," cm"));
    sett("Label10","");
    sett("Label11","x");
  }
  a1 = 0;
  a2 = 0;
  D4: while (!((((((a1>a2)&&(a1!=a3))&&(a2!=a3))&&(a4!=a3))&&(a4>1)))) {
    a1 = (int((rnd()*5))+3);
    a2 = (int((rnd()*4))+2);
    a3 = (int((rnd()*8))+2);
    a4 = (a1-a2);
  }
  r1 = (int((rnd()*5))+1);
  if ((r1==1)) {
    w1 = "m";
  }
  if ((r1==2)) {
    w1 = "p";
  }
  if ((r1==3)) {
    w1 = "q";
  }
  if ((r1==4)) {
    w1 = "r";
  }
  if ((r1==5)) {
    w1 = "s";
  }
  r2 = (int((rnd()*5))+1);
  if ((r2==1)) {
    w2 = "a";
  }
  if ((r2==2)) {
    w2 = "b";
  }
  if ((r2==3)) {
    w2 = "c";
  }
  if ((r2==4)) {
    w2 = "d";
  }
  if ((r2==5)) {
    w2 = "e";
  }
  r3 = (int((rnd()*5))+1);
  if ((r3==1)) {
    w3 = "f";
  }
  if ((r3==2)) {
    w3 = "g";
  }
  if ((r3==3)) {
    w3 = "h";
  }
  if ((r3==4)) {
    w3 = "j";
  }
  if ((r3==5)) {
    w3 = "k";
  }
  sett("Label2",cat("Make ",w1," the subject of:"));
  sett("Label5",cat(w2," = "));
  sett("Label6",cat(w1," + ",a1));
  sett("Label7",cat(a3,w1," - ",a2));
  x1 = cat("Multiply by (",a3,w1," - ",a2,")");
  x2 = cat(w2,"(",a3,w1," - ",a2,") = ",w1," + ",a1,chrw(10));
  x3 = "Expand the brackets";
  x4 = cat(a3,w1,w2," - ",a2,w2," = ",w1," + ",a1,chrw(10));
  x5 = cat("Collect like terms - all the ",w1," terms on one side of equation");
  x6 = cat(a3,w1,w2," - ",w1," = ",a2,w2," + ",a1,chrw(10));
  x7 = "Factorise";
  x8 = cat(w1,"(",a3,w2," - 1) = ",a2,w2," + ",a1,chrw(10));
  x9 = "Divide by the 'bracket'";
  sett("Label1",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6,chrw(10),x7,chrw(10),x8,chrw(10),x9));
  sett("Label3",cat(w1," = "));
  sett("Label4",cat(a2,w2," + ",a1));
  sett("Label8",cat("(",a3,w2," - 1)"));
  setvis("Straight Connector 36",false);
}

function s11_ans() {
  sett("Label11",m11_ans1);
  setvis("Straight Connector 36",true);
}

function s15_new() {
  let a1 = undefined, a2 = undefined, a3 = undefined, a4 = undefined, v1 = undefined, v2 = undefined, x1 = undefined, x2 = undefined, x3 = undefined, x4 = undefined, x5 = undefined, x6 = undefined, x7 = undefined, a5 = undefined, a6 = undefined, b1 = undefined, b2 = undefined, v3 = undefined, x8 = undefined, x9 = undefined, x10 = undefined, x11 = undefined;
  a1 = 0;
  a2 = 0;
  a3 = 0;
  D1: while (!((((a1!=a2)&&(a1!=a3))&&(a2!=a3)))) {
    a1 = (int((rnd()*4))+2);
    a2 = (int((rnd()*8))+2);
    a3 = (int((rnd()*7))+2);
  }
  a4 = (a3-((a1*a2)));
  v1 = cat("Work out the equation of a straight line with gradient ",a1," that passes through the point (",a2,", ",a3,")");
  v2 = "Give your answer in the form y = mx + c";
  sett("Label1",cat(v1,chrw(10),v2));
  x1 = cat("y = ",a1,"x + c will often gain you one mark");
  x2 = cat("x coordinate is ",a2);
  x3 = cat("y coordinate is ",a3);
  x4 = cat("Substitute the numbers into the equation to find c (the y intercept)",chrw(10));
  x5 = cat(a3," = ",a1," x ",a2," + c");
  x6 = cat("c = ",a4);
  x7 = cat("y = ",a1,"x - ",abs(a4));
  sett("Label2",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6,chrw(10),x7));
  a1 = 0;
  a2 = 0;
  a3 = 0;
  D2: while (!((((a1!=a2)&&(a1!=a3))&&(a2!=a3)))) {
    a1 = (int((rnd()*4))+2);
    a2 = (int((rnd()*8))+2);
    a3 = (int((rnd()*7))+2);
  }
  a4 = (a3+((a1*a2)));
  v1 = cat("Work out the equation of a straight line with gradient ",a1," that passes through the point (-",a2,", ",a3,")");
  v2 = "Give your answer in the form y = mx + c";
  sett("Label3",cat(v1,chrw(10),v2));
  x1 = cat("y = ",a1,"x + c will often gain you one mark");
  x2 = cat("x coordinate is -",a2);
  x3 = cat("y coordinate is ",a3);
  x4 = cat("Substitute the numbers into the equation to find c (the y intercept)",chrw(10));
  x5 = cat(a3," = ",a1," x (-",a2,") + c");
  x6 = cat("c = ",a4);
  x7 = cat("y = ",a1,"x + ",abs(a4));
  sett("Label4",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6,chrw(10),x7));
  a1 = 0;
  a2 = 0;
  a3 = 0;
  a4 = 0;
  a5 = 0;
  a6 = 0;
  D3: while (!(((a1!=a2)&&(a1>1)))) {
    a1 = (int((rnd()*7))+2);
    a2 = (int((rnd()*7))+2);
    b1 = wf_gcd(a1,a2);
    a1 = (a1/b1);
    a2 = (a2/b1);
  }
  a3 = (int((rnd()*5))+2);
  a4 = (int((rnd()*5))+3);
  a4 = (a4*a2);
  a5 = (int((rnd()*5))+3);
  b1 = ((a1/a2)*a4);
  b2 = (a5+b1);
  v1 = cat("The straight line L has equation ",chrw(10),a1,"y = ",a2,"x - ",a3);
  v2 = cat("Find the equation of the straight line perpendicular to L that passes through (",a4,", ",a5,")");
  v3 = "(3 marks)";
  sett("Label8",cat(v1,chrw(10),v2,chrw(10),v3));
  x1 = cat("y = ",a2,"/",a1,"x - ",a3,"/",a1);
  x2 = cat("Gradient of L = ",a2,"/",a1);
  x3 = cat("Gradient of perpendicular line = -",a1,"/",a2);
  x4 = "";
  x5 = "Use y = mx + c to find equation of line";
  x6 = cat("y = ",a5,", m = -",a1,"/",a2,", x = ",a4);
  x7 = cat(a5," = -",a1,"/",a2," x ",a4," + c");
  x8 = cat(a5," = -",b1," + c");
  x9 = cat("c = ",b2);
  x10 = "";
  x11 = cat("Equation of perpendicular: y = -",a1,"/",a2,"x + ",b2);
  sett("Label9",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6,chrw(10),x7,chrw(10),x8,chrw(10),x9,chrw(10),x10,chrw(10),x11));
}

function s15_ans() {

}

function s12_new() {
  let r1 = undefined, a1 = undefined, a2 = undefined, a3 = undefined, b1 = undefined, x1 = undefined, x2 = undefined, x3 = undefined, x4 = undefined, x5 = undefined, x6 = undefined, x7 = undefined, b2 = undefined, b3 = undefined, b4 = undefined, x8 = undefined, x9 = undefined, x10 = undefined;
  sett("Label7","Find the value of x to 1 decimal place");
  r1 = (int((rnd()*6))+1);
  if ((r1==1)) {
    a1 = (int((rnd()*40))+50);
    a1 = (a1/10);
    a2 = (int((rnd()*20))+15);
    sett("Label10",cat(a2,chrw(176)));
    sett("Label11",cat(a1," cm"));
    sett("Label12","x");
    sett("Label13","");
    a3 = ((a2*wf_pi())/180);
    b1 = (sin(a3)*a1);
    m12_ans1 = (int(((b1*10)+0.5))/10);
    x1 = "Step 1 - Label sides";
    x2 = "Step 2 - Choose SOH  CAH  TOA - SOH";
    x3 = "Step 3 - Fill in missing numbers";
    x4 = cat("sin(",a2,") = x / ",a1);
    x5 = "Step 4 - Solve";
    x6 = cat("x = ",a1,"sin(",a2,")");
    x7 = cat("x = ",m12_ans1," cm");
    sett("Label6",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6,chrw(10),x7));
  } else if ((r1==2)) {
    a1 = (int((rnd()*40))+50);
    a1 = (a1/10);
    a2 = (int((rnd()*20))+15);
    sett("Label10",cat(a2,chrw(176)));
    sett("Label11",cat(a1," cm"));
    sett("Label13","x");
    sett("Label12","");
    a3 = ((a2*wf_pi())/180);
    b1 = (cos(a3)*a1);
    m12_ans1 = (int(((b1*10)+0.5))/10);
    x1 = "Step 1 - Label sides";
    x2 = "Step 2 - Choose SOH  CAH  TOA - CAH";
    x3 = "Step 3 - Fill in missing numbers";
    x4 = cat("cos(",a2,") = x / ",a1);
    x5 = "Step 4 - Solve";
    x6 = cat("x = ",a1,"cos(",a2,")");
    x7 = cat("x = ",m12_ans1," cm");
    sett("Label6",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6,chrw(10),x7));
  } else if ((r1==3)) {
    a1 = (int((rnd()*40))+50);
    a1 = (a1/10);
    a2 = (int((rnd()*20))+15);
    sett("Label10",cat(a2,chrw(176)));
    sett("Label13",cat(a1," cm"));
    sett("Label12","x");
    sett("Label11","");
    a3 = ((a2*wf_pi())/180);
    b1 = (tan(a3)*a1);
    m12_ans1 = (int(((b1*10)+0.5))/10);
    x1 = "Step 1 - Label sides";
    x2 = "Step 2 - Choose SOH  CAH  TOA - TOA";
    x3 = "Step 3 - Fill in missing numbers";
    x4 = cat("tan(",a2,") = x / ",a1);
    x5 = "Step 4 - Solve";
    x6 = cat("x = ",a1,"tan(",a2,")");
    x7 = cat("x = ",m12_ans1," cm");
    sett("Label6",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6,chrw(10),x7));
  } else if ((r1==4)) {
    a1 = (int((rnd()*40))+50);
    a1 = (a1/10);
    a2 = (int((rnd()*20))+15);
    sett("Label10",cat(a2,chrw(176)));
    sett("Label12",cat(a1," cm"));
    sett("Label11","x");
    sett("Label13","");
    a3 = ((a2*wf_pi())/180);
    b1 = (a1/sin(a3));
    m12_ans1 = (int(((b1*10)+0.5))/10);
    x1 = "Step 1 - Label sides";
    x2 = "Step 2 - Choose SOH  CAH  TOA - SOH";
    x3 = "Step 3 - Fill in missing numbers";
    x4 = cat("sin(",a2,") = ",a1," / x");
    x5 = "Step 4 - Solve";
    x6 = cat("x = ",a1," / sin(",a2,")");
    x7 = cat("x = ",m12_ans1," cm");
    sett("Label6",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6,chrw(10),x7));
  } else if ((r1==5)) {
    a1 = (int((rnd()*40))+50);
    a1 = (a1/10);
    a2 = (int((rnd()*20))+15);
    sett("Label10",cat(a2,chrw(176)));
    sett("Label13",cat(a1," cm"));
    sett("Label11","x");
    sett("Label12","");
    a3 = ((a2*wf_pi())/180);
    b1 = (a1/cos(a3));
    m12_ans1 = (int(((b1*10)+0.5))/10);
    x1 = "Step 1 - Label sides";
    x2 = "Step 2 - Choose SOH  CAH  TOA - CAH";
    x3 = "Step 3 - Fill in missing numbers";
    x4 = cat("cos(",a2,") = ",a1," / x");
    x5 = "Step 4 - Solve";
    x6 = cat("x = ",a1," / cos(",a2,")");
    x7 = cat("x = ",m12_ans1," cm");
    sett("Label6",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6,chrw(10),x7));
  } else if ((r1==6)) {
    a1 = (int((rnd()*40))+50);
    a1 = (a1/10);
    a2 = (int((rnd()*20))+15);
    sett("Label10",cat(a2,chrw(176)));
    sett("Label12",cat(a1," cm"));
    sett("Label13","x");
    sett("Label11","");
    a3 = ((a2*wf_pi())/180);
    b1 = (a1/tan(a3));
    m12_ans1 = (int(((b1*10)+0.5))/10);
    x1 = "Step 1 - Label sides";
    x2 = "Step 2 - Choose SOH  CAH  TOA - TOA";
    x3 = "Step 3 - Fill in missing numbers";
    x4 = cat("tan(",a2,") = ",a1," / x");
    x5 = "Step 4 - Solve";
    x6 = cat("x = ",a1," / tan(",a2,")");
    x7 = cat("x = ",m12_ans1," cm");
    sett("Label6",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6,chrw(10),x7));
  }
  a1 = 0;
  a2 = 0;
  a3 = 0;
  D1: while (!(((a1>a2)&&(a3>b2)))) {
    a1 = (int((rnd()*20))+40);
    a2 = (int((rnd()*15))+20);
    a3 = (int((rnd()*20))+70);
    a1 = (a1/10);
    a2 = (a2/10);
    a3 = (a3/10);
    b1 = (Math.pow(a1,2)-Math.pow(a2,2));
    b2 = sqr(b1);
    b2 = (int(((b2*100)+0.5))/100);
    b1 = (int(((b1*10000)+0.5))/10000);
    b3 = wf_acos((b2/a3));
    b4 = ((b3*180)/wf_pi());
    b4 = (int(((b4*10)+0.5))/10);
  }
  sett("Label1",cat(a1," cm"));
  sett("Label2",cat(a2," cm"));
  sett("Label3",cat(a3," cm"));
  x1 = "Use Pythagoras to find length of vertical 'middle' side";
  x2 = cat("c",chrw(178)," = ",a1,chrw(178)," - ",a2,chrw(178));
  x3 = cat("c = ",chrw(8730),b1);
  x4 = cat("c = ",b2," cm");
  x5 = "";
  x6 = "Use trigonometry to find angle 'x'";
  x7 = cat("cos(x) = adj ",chrw(247)," hyp");
  x8 = cat("cos(x) = ",b2," ",chrw(247)," ",a3);
  x9 = cat("x = cos",chrw(8315),chrw(185),"(",b2," ",chrw(247)," ",a3,")");
  x10 = cat("x = ",b4,chrw(176));
  sett("Label4",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6,chrw(10),x7,chrw(10),x8,chrw(10),x9,chrw(10),x10));
  sett("Label5","Find the value of x to one decimal place");
}

function s12_ans() {

}

function s13_new() {
  let a1 = undefined, a2 = undefined, a3 = undefined, a4 = undefined, a5 = undefined, b1 = undefined, b2 = undefined, b3 = undefined, b4 = undefined, v1 = undefined, v2 = undefined, v3 = undefined, x1 = undefined, x2 = undefined, x3 = undefined, x4 = undefined, x5 = undefined, x6 = undefined, v4 = undefined, v5 = undefined, v6 = undefined;
  a1 = (int((rnd()*15))+45);
  a2 = (int((rnd()*15))+25);
  a3 = (int((rnd()*30))+40);
  a3 = (a3/10);
  a4 = ((a1*wf_pi())/180);
  a5 = ((a2*wf_pi())/180);
  b1 = tan(a4);
  b2 = (a3*b1);
  b2 = (int(((b2*100)+0.5))/100);
  b3 = tan(a5);
  b4 = (b2*b3);
  b4 = (int(((b4*10)+0.5))/10);
  sett("Label8",a3);
  sett("Label6",cat(a1,chrw(176)));
  sett("Label7",cat(a2,chrw(176)));
  v1 = "The diagram shows two right angled triangles";
  v2 = "Calculate the length of QR";
  v3 = "(5 marks)";
  sett("Label9",cat(v1,chrw(10),v2,chrw(10),v3));
  x1 = cat("tan(",a1,") = SQ / ",a3);
  x2 = cat("SQ = ",a3,"tan(",a1,")");
  x3 = cat("SQ = ",b2);
  x4 = cat("tan(",a2,") = QR / ",b2);
  x5 = cat("QR = ",b2,"tan(",a2,")");
  x6 = cat("QR = ",b4);
  sett("Label10",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6));
  D1: do {
    a1 = (int((rnd()*50))+80);
    a1 = (a1/10);
    a2 = (int((rnd()*20))+20);
    a2 = (a2/10);
    a3 = (int((rnd()*15))+55);
    a4 = ((a3*wf_pi())/180);
    b1 = tan(a4);
    b2 = (a2*b1);
    b2 = (int(((b2*100)+0.5))/100);
  } while (!((b2<(a1-0.5))));
  b3 = wf_acos((b2/a1));
  b4 = ((b3*180)/wf_pi());
  b4 = (int(((b4*1000)+0.5))/1000);
  sett("Label5",a1);
  sett("Label4",a2);
  sett("Label2",cat(a3,chrw(176)));
  v1 = "Two right hand triangles are shown below";
  v2 = cat("PQ is ",a1," cm");
  v3 = cat("QR is ",a2," cm");
  v4 = cat("Angle QRS is ",a3,chrw(176));
  v5 = "Calculate the size of the angle PQS";
  v6 = "(5 marks)";
  sett("Label1",cat(v1,chrw(10),v2,chrw(10),v3,chrw(10),v4,chrw(10),v5,chrw(10),v6));
  x1 = cat("tan(",a3,") = SQ / ",a2);
  x2 = cat("SQ = ",a2,"tan(",a3,")");
  x3 = cat("SQ = ",b2," cm");
  x4 = cat("cos(PQS) = ",b2,"/",a1);
  x5 = cat("PQS = cos",chrw(8315),chrw(185),"(",b2,"/",a1,")");
  x6 = cat("PQS = ",b4,chrw(176));
  sett("Label3",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6));
}

function s13_ans() {

}

function s14_new() {
  let a1 = undefined, a2 = undefined, a3 = undefined, a4 = undefined, b1 = undefined, b2 = undefined, b3 = undefined, b4 = undefined, v1 = undefined, v2 = undefined, v3 = undefined, v4 = undefined, v5 = undefined, v6 = undefined, x1 = undefined, x2 = undefined, x3 = undefined, x4 = undefined, x5 = undefined, x6 = undefined, b25 = undefined, b5 = undefined, x7 = undefined, x8 = undefined;
  a1 = (int((rnd()*50))+30);
  a2 = (int((rnd()*5))+4);
  a3 = (int((rnd()*20))+20);
  sett("Label5",cat(a1," cm"));
  sett("Label4",cat(a2,"m"));
  sett("Label2",cat(a3,chrw(176)));
  a4 = ((a3*wf_pi())/180);
  b1 = sin(a4);
  b2 = (a2*b1);
  b2 = (int(((b2*100)+0.5))/100);
  b3 = (int(((a1*100)+0.5))/10000);
  b4 = (b2+b3);
  b4 = (int(((b4*1000)+0.5))/1000);
  v1 = "A boy is flying a kite";
  v2 = cat("The string is ",a1," cm above the ground");
  v3 = cat("The kite is on a string which is ",a2," m long");
  v4 = cat("The string makes an angle of ",a3,chrw(176)," with the horizontal");
  v5 = "Calculate the height of the kite above the ground";
  v6 = "(4 marks)";
  sett("Label1",cat(v1,chrw(10),v2,chrw(10),v3,chrw(10),v4,chrw(10),v5,chrw(10),v6));
  x1 = "Height (H) of kite above horizontal level";
  x2 = cat("sin(",a3,") = H / ",a2);
  x3 = cat("H = ",a2," sin(",a3,")");
  x4 = cat("H = ",b2," m");
  x5 = cat("Total height = ",b2," + ",b3," = ",b4," m");
  x6 = "";
  sett("Label3",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6));
  a1 = 0;
  a2 = 0;
  D1: while (!((a1!=a2))) {
    a1 = (int((rnd()*50))+30);
    a1 = (a1/10);
    a2 = (int((rnd()*50))+30);
    a2 = (a2/10);
  }
  setvis("Picture 40",false);
  sett("Label7",cat(a2," km"));
  sett("Label6",cat(a1," km"));
  setvis("Label6",false);
  setvis("Label7",false);
  b1 = ((Math.pow(a1,2))+(Math.pow(a2,2)));
  b2 = sqr(b1);
  b25 = (int(((b2*100)+0.5))/100);
  b3 = wf_asin((a2/b2));
  b4 = ((b3*180)/wf_pi());
  b4 = (int(((b4*10)+0.5))/10);
  b5 = (270+b4);
  v1 = cat("A helicopter leaves Saltash and flies ",a1," km due West and then ",a2," km due North before landing");
  v2 = "a) Work out the direct distance of the helicopter from Saltash (3 marks)";
  v3 = "b) Calculate the bearing of the helicopter from Saltash (3 marks)";
  sett("Label9",cat(v1,chrw(10),v2,chrw(10),v3));
  x1 = "Using Pythagoras";
  x2 = cat("D = ",chrw(8730),"(",a1,chrw(178)," + ",a2,chrw(178),")");
  x3 = cat("D = ",b25,"km");
  x4 = "";
  x5 = "Angle by Saltash";
  x6 = cat("tan(ang) = ",a2," / ",a1);
  x7 = cat("ang = tan",chrw(8315),chrw(185),"(",a2," / ",a1,") = ",b4,chrw(176));
  x8 = cat("Bearing = 270 + ",b4," = ",b5,chrw(176));
  sett("Label10",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6,chrw(10),x7,chrw(10),x8));
}

function s14_ans() {
  setvis("Picture 40",true);
  setvis("Label6",true);
  setvis("Label7",true);
}

function s16_new() {
  let a1 = undefined, a3 = undefined, a4 = undefined, a2 = undefined, b3 = undefined, b1 = undefined, b2 = undefined, b4 = undefined, v1 = undefined, v2 = undefined, x1 = undefined, x2 = undefined, x3 = undefined, x4 = undefined, x5 = undefined, x6 = undefined, x7 = undefined, x8 = undefined, x9 = undefined, a5 = undefined;
  a1 = 0;
  a3 = 0;
  a4 = 0;
  D1: while (!(((((((((a1!=a2)&&(a1!=a3))&&(a1!=a4))&&(a2!=a3))&&(a2!=a4))&&(a3!=a4))&&(int(b3)==b3))&&(b3!=1)))) {
    a1 = (int((rnd()*5))+1);
    a2 = (int((rnd()*5))+1);
    a3 = (int((rnd()*5))+7);
    a4 = (int((rnd()*12))+7);
    b1 = (a4-a2);
    b2 = (a3-a1);
    b3 = (b1/b2);
  }
  b4 = (a2-((a1*b3)));
  v1 = cat("Work out the equation of the straight line that passes through the points (",a1,", ",a2,") and (",a3,", ",a4,")");
  v2 = "Give your answer in the form y = mx + c";
  sett("Label1",cat(v1,chrw(10),v2));
  x1 = "Gradient = change in y coordinates / change in x coordinates";
  x2 = cat("Gradient = (",a4," - ",a2,") / (",a3," - ",a1,")");
  x3 = cat("Gradient = ",b3,chrw(10));
  x4 = cat("x coordinate is ",a1);
  x5 = cat("y coordinate is ",a2);
  x6 = cat("Substitute the numbers into the equation to find c (the y intercept)",chrw(10));
  x7 = cat(a2," = ",a1," x ",b3," + c");
  x8 = cat("c = ",b4);
  x9 = cat("y = ",b3,"x - ",abs(b4));
  sett("Label2",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6,chrw(10),x7,chrw(10),x8,chrw(10),x9));
  a1 = 0;
  a2 = 0;
  a3 = 0;
  D2: while (!(((((a1!=a2)&&(a1!=a3))&&(a2!=a3))&&(a4!=a5)))) {
    a1 = (int((rnd()*4))+2);
    a2 = (int((rnd()*8))+2);
    a3 = (int((rnd()*7))+2);
    a4 = (a3-((a1*a2)));
    a5 = (int((rnd()*7))+2);
  }
  v1 = cat("Work out the equation of a straight line that passes through the point (",a2,", ",a3,")",chrw(10),"and is parallel to the line y = ",a1,"x + ",a5);
  v2 = "Give your answer in the form y = mx + c";
  sett("Label8",cat(v1,chrw(10),v2));
  x1 = cat("y = ",a1,"x + c will often gain you one mark");
  x2 = cat("x coordinate is ",a2);
  x3 = cat("y coordinate is ",a3);
  x4 = cat("Substitute the numbers into the equation to find c (the y intercept)",chrw(10));
  x5 = cat(a3," = ",a1," x ",a2," + c");
  x6 = cat("c = ",a4);
  x7 = cat("y = ",a1,"x - ",abs(a4));
  sett("Label9",cat(x1,chrw(10),x2,chrw(10),x3,chrw(10),x4,chrw(10),x5,chrw(10),x6,chrw(10),x7));
}

function s16_ans() {

}

function ri(lo, hi) {
  lo = clng(lo);
  hi = clng(hi);
  let __r = 0;
  __r = clng((int((rnd()*(((hi-lo)+1))))+lo));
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

function fracstr(n, d) {
  n = clng(n);
  d = clng(d);
  let g = 0, __r = "";
  if ((d<0)) {
    n = clng((-n));
    d = clng((-d));
  }
  g = clng(gcd(n,d));
  n = clng((n/g));
  d = clng((d/g));
  if ((d==1)) {
    __r = cstr(n);
  } else {
    __r = cat(n,"/",d);
  }
  return __r;
}

function mx(n, d, v) {
  n = clng(n);
  d = clng(d);
  let g = 0, sg = "", __r = "";
  if ((d<0)) {
    n = clng((-n));
    d = clng((-d));
  }
  g = clng(gcd(n,d));
  n = clng((n/g));
  d = clng((d/g));
  sg = "";
  if ((n<0)) {
    sg = "-";
    n = clng((-n));
  }
  if ((d==1)) {
    if ((n==1)) {
      __r = cat(sg,v);
    } else {
      __r = cat(sg,n,v);
    }
  } else {
    __r = cat(sg,"(",n,"/",d,")",v);
  }
  return __r;
}

function co(n, v) {
  n = clng(n);
  let __r = "";
  if ((n==1)) {
    __r = v;
  } else if ((n==(-1))) {
    __r = cat("-",v);
  } else {
    __r = cat(n,v);
  }
  return __r;
}

function j(...p) {
  let i = 0, s = "", _ef1 = undefined, __r = "";
  F1: for (i = lbound(p), _eF1 = ubound(p); i<=_eF1; i += 1) {
    if ((i>lbound(p))) {
      s = cat(s,vbcr);
    }
    s = cat(s,p[i]);
  }
  __r = s;
  return __r;
}

function m2(x) {
  let __r = "";
  __r = format(x,"0.00");
  return __r;
}

function d1(x) {
  let __r = "";
  __r = format(x,"0.0");
  return __r;
}

function sq() {
  let __r = "";
  __r = chrw(178);
  return __r;
}

function dg() {
  let __r = "";
  __r = chrw(176);
  return __r;
}

function cap() {
  let __r = "";
  __r = chrw(8745);
  return __r;
}

function cup() {
  let __r = "";
  __r = chrw(8746);
  return __r;
}

function xi() {
  let __r = "";
  __r = chrw(958);
  return __r;
}

function tm() {
  let __r = "";
  __r = chrw(215);
  return __r;
}

function dv() {
  let __r = "";
  __r = chrw(247);
  return __r;
}

function th() {
  let __r = "";
  __r = chrw(952);
  return __r;
}

function inv() {
  let __r = "";
  __r = cat(chrw(8315),chrw(185));
  return __r;
}

function hf() {
  let __r = "";
  __r = chrw(189);
  return __r;
}

function pd() {
  let __r = "";
  __r = chrw(163);
  return __r;
}

function piv() {
  let __r = 0;
  __r = (4*atn(1));
  return __r;
}

function rad(d) {
  let __r = 0;
  __r = ((d*piv())/180);
  return __r;
}

function todeg(r) {
  let __r = 0;
  __r = ((r*180)/piv());
  return __r;
}

function y10_tangent_new() {
  let a = 0, b = 0, k = 0, area = 0, tl = "";
  resetslide("");
  a = clng(ri(1,6));
  b = clng(ri(1,6));
  k = clng(((a*a)+(b*b)));
  sett("TanQ1",j(cat("The point P(",a,", ",b,") lies on the circle x",sq()," + y",sq()," = ",k,"."),"Find the equation of the tangent to the circle at P.","Give your answer in the form y = mx + c."));
  sett("TanP",cat("P(",a,", ",b,")"));
  sett("TanCirc",cat("x",sq()," + y",sq()," = ",k));
  sett("AnsTan1",j(cat("Gradient of OP = ",fracstr(b,a)),cat("Tangent is perpendicular to the radius, so gradient = ",fracstr((-a),b)),cat("y - ",b," = ",fracstr((-a),b),"(x - ",a,")"),cat("y = ",mx((-a),b,"x")," + ",fracstr(k,b)),cat("(or ",co(a,"x")," + ",co(b,"y")," = ",k,")")));
  a = clng(ri(1,6));
  b = clng(ri(1,6));
  if ((rnd()<0.5)) {
    a = clng((-a));
  }
  if ((rnd()<0.5)) {
    b = clng((-b));
  }
  k = clng(((a*a)+(b*b)));
  area = ((k*k)/((2*abs((a*b)))));
  tl = "";
  if ((area!=int(area))) {
    tl = cat(" = ",m2(area));
  }
  sett("TanQ2",j(cat("The point P(",a,", ",b,") lies on the circle x",sq()," + y",sq()," = ",k,"."),"The tangent to the circle at P meets the x-axis at A and the y-axis at B.","O is the origin. Work out the area of triangle OAB."));
  sett("AnsTan2",j(cat("Gradient of OP = ",fracstr(b,a),", so gradient of tangent = ",fracstr((-a),b)),cat("Tangent: y = ",mx((-a),b,"x")," + c through P(",a,", ",b,")"),cat("c = ",fracstr(k,b),", so B = (0, ",fracstr(k,b),")"),cat("At A, y = 0:  x = ",fracstr(k,a),", so A = (",fracstr(k,a),", 0)"),cat("Area = ",hf()," ",tm()," ",fracstr(k,abs(a))," ",tm()," ",fracstr(k,abs(b))," = ",fracstr((k*k),(2*abs((a*b)))),tl," units",sq())));
}

function inb(x, typ, m) {
  x = clng(x);
  typ = clng(typ);
  m = clng(m);
  let _sc0 = undefined, __r = false;
  _sc0 = typ;
  if (false) {
  } else if ((_sc0==1)) {
    __r = ((vmod(m,x)==0));
  } else if ((_sc0==2)) {
    __r = (((((((((x==2)||(x==3))||(x==5))||(x==7))||(x==11))||(x==13))||(x==17))||(x==19)));
  } else if ((_sc0==3)) {
    __r = (((((x==1)||(x==4))||(x==9))||(x==16)));
  } else if ((_sc0==4)) {
    __r = ((vmod(x,2)==1));
  } else {
    __r = ((vmod(x,2)==0));
  }
  return __r;
}

function notstr(i) {
  i = clng(i);
  let _sc0 = undefined, __r = "";
  _sc0 = i;
  if (false) {
  } else if ((_sc0==1)) {
    __r = cat("A ",cap()," B");
  } else if ((_sc0==2)) {
    __r = cat("A ",cup()," B");
  } else if ((_sc0==3)) {
    __r = "A'";
  } else if ((_sc0==4)) {
    __r = "B'";
  } else if ((_sc0==5)) {
    __r = cat("A ",cap()," B'");
  } else if ((_sc0==6)) {
    __r = cat("A' ",cap()," B");
  } else if ((_sc0==7)) {
    __r = cat("(A ",cup()," B)'");
  } else if ((_sc0==8)) {
    __r = cat("(A ",cap()," B)'");
  } else if ((_sc0==9)) {
    __r = cat("A' ",cup()," B");
  } else {
    __r = cat("A ",cup()," B'");
  }
  return __r;
}

function brace(s) {
  let __r = "";
  if ((s=="")) {
    __r = "{ }";
  } else {
    __r = cat("{",s,"}");
  }
  return __r;
}

function addto(s, x) {
  x = clng(x);
  let __r = "";
  if ((s=="")) {
    __r = cstr(x);
  } else {
    __r = cat(s,", ",x);
  }
  return __r;
}

function y10_sets1_new() {
  let n = 0, p = 0, typ = 0, m = 0, x = 0, ao = "", ab = "", bo = "", ne = "", nao = 0, nab = 0, nbo = 0, bn = "", s1 = 0, s2 = 0, ina = false, inbb = false, _sc0 = undefined, _ef2 = undefined;
  D1: do {
    n = clng(ri(12,20));
    p = clng(ri(2,5));
    typ = clng(ri(1,5));
    m = clng(12);
    if ((typ==1)) {
      _sc0 = ri(1,4);
      if (false) {
      } else if ((_sc0==1)) {
        m = clng(12);
      } else if ((_sc0==2)) {
        m = clng(16);
      } else if ((_sc0==3)) {
        m = clng(18);
      } else if ((_sc0==4)) {
        m = clng(20);
      }
      if ((m>n)) {
        m = clng(12);
      }
    }
    ao = "";
    ab = "";
    bo = "";
    ne = "";
    nao = clng(0);
    nab = clng(0);
    nbo = clng(0);
    F2: for (x = 1, _eF2 = n; x<=_eF2; x += 1) {
      ina = ((vmod(x,p)==0));
      inbb = inb(x,typ,m);
      if ((ina&&inbb)) {
        ab = addto(ab,x);
        nab = clng((nab+1));
      } else if (ina) {
        ao = addto(ao,x);
        nao = clng((nao+1));
      } else if (inbb) {
        bo = addto(bo,x);
        nbo = clng((nbo+1));
      } else {
        ne = addto(ne,x);
      }
    }
  } while (!((((nab>0)&&(nao>0))&&(nbo>0))));
  _sc0 = typ;
  if (false) {
  } else if ((_sc0==1)) {
    bn = cat("factors of ",m);
  } else if ((_sc0==2)) {
    bn = "prime numbers";
  } else if ((_sc0==3)) {
    bn = "square numbers";
  } else if ((_sc0==4)) {
    bn = "odd numbers";
  } else {
    bn = "even numbers";
  }
  s1 = clng(ri(1,10));
  D3: do {
    s2 = clng(ri(1,10));
  } while (!((s2!=s1)));
  resetslide(cat(",S",s1,",R",s2,","));
  sett("SetQ1",j(cat(xi()," = {integers from 1 to ",n,"}"),cat("A = {multiples of ",p,"}"),cat("B = {",bn,"}"),"(a) Complete the Venn diagram.",cat("(b) List the members of A ",cap()," B."),cat("(c) List the members of A' ",cap()," B."),cat("(d) A number is chosen at random from ",xi(),". Find P(A ",cup()," B).")));
  sett("AnsSet1",j(cat("(a) A only: ",brace(ao),"    A and B: ",brace(ab)),cat("     B only: ",brace(bo),"    Neither: ",brace(ne)),cat("(b) A ",cap()," B = ",brace(ab)),cat("(c) A' ",cap()," B = ",brace(bo)),cat("(d) P(A ",cup()," B) = ",fracstr(((nao+nab)+nbo),n))));
  sett("AnsShade",notstr(s1));
  sett("SetQ2b",cat("(b) Shade the region  ",notstr(s2)));
}

function y10_sets2_new() {
  let c = 0, b = 0, fo = 0, so = 0, n = 0, f = 0, s = 0, t = 0, r1 = 0, r2 = 0, r3 = 0, r4 = 0, nn = 0, s0 = "", both = "", one = "", x = "", y = "", lx = "", ly = "", _sc0 = undefined;
  resetslide("");
  c = clng(ri(1,3));
  b = clng(ri(2,8));
  fo = clng(ri(3,12));
  so = clng(ri(3,12));
  n = clng(ri(2,8));
  f = clng((fo+b));
  s = clng((so+b));
  t = clng((((fo+so)+b)+n));
  _sc0 = c;
  if (false) {
  } else if ((_sc0==1)) {
    s0 = cat("There are ",t," students in a class. ",f," study French, ",s," study Spanish and ",n," study neither.");
    both = "study both languages";
    one = "study exactly one language";
    x = "French";
    y = "Spanish";
    lx = "F";
    ly = "S";
  } else if ((_sc0==2)) {
    s0 = cat(t," people were asked about their pets. ",f," own a cat, ",s," own a dog and ",n," own neither.");
    both = "own a cat and a dog";
    one = "own exactly one of these pets";
    x = "Cat";
    y = "Dog";
    lx = "C";
    ly = "D";
  } else {
    s0 = cat("There are ",t," students in a sports club. ",f," play football, ",s," play netball and ",n," play neither.");
    both = "play both sports";
    one = "play exactly one sport";
    x = "Football";
    y = "Netball";
    lx = "F";
    ly = "N";
  }
  sett("Set2Q1",j(s0,"(a) Draw a Venn diagram to show this information.",cat("(b) One is chosen at random. Find the probability that they ",both,"."),cat("(c) Find the probability that they ",one,".")));
  sett("LA4",lx);
  sett("LB4",ly);
  sett("AnsSet2a",j(cat("(a) Both = ",f," + ",s," + ",n," - ",t," = ",b),cat("     ",x," only = ",f," - ",b," = ",fo,",  ",y," only = ",s," - ",b," = ",so,",  Neither = ",n),cat("(b) P(both) = ",fracstr(b,t)),cat("(c) P(exactly one) = (",fo," + ",so,")/",t," = ",fracstr((fo+so),t))));
  r1 = clng(ri(2,15));
  r2 = clng(ri(1,10));
  r3 = clng(ri(2,15));
  r4 = clng(ri(1,12));
  nn = clng((((r1+r2)+r3)+r4));
  sett("VnA",cstr(r1));
  sett("VnAB",cstr(r2));
  sett("VnB",cstr(r3));
  sett("VnOut",cstr(r4));
  sett("AnsSet2b",j(cat("(a) ",r1," + ",r2," + ",r3," = ",(((r1+r2)+r3))),cat("(b) ",r1),cat("(c) (",r3," + ",r4,")/",nn," = ",fracstr((r3+r4),nn)),cat("(d) ",fracstr(r4,nn))));
}

function y10_trig1_new() {
  let p = 0, al = 0, be = 0, ab = 0, bd = 0, bc = 0, dc = 0, s = 0, b = 0, hb = 0, q = 0, h = 0, area = 0, cq = 0;
  resetslide("");
  p = clng(ri(8,20));
  al = clng(ri(45,70));
  be = clng(ri(20,(al-12)));
  ab = (p*sin(rad(al)));
  bd = (p*cos(rad(al)));
  bc = (ab/tan(rad(be)));
  dc = (bc-bd);
  sett("TrQ1",j("ABC is a right-angled triangle. D is a point on BC.",cat("AD = ",p," cm, angle ADB = ",al,dg()," and angle ACB = ",be,dg(),"."),"Work out the length of DC. Give your answer to 1 decimal place."));
  sett("TrAD",cat(p," cm"));
  sett("TrAl",cat(al,dg()));
  sett("TrBe",cat(be,dg()));
  sett("AnsTr1",j(cat("AB = ",p," ",tm()," sin(",al,dg(),") = ",m2(ab)," cm"),cat("BD = ",p," ",tm()," cos(",al,dg(),") = ",m2(bd)," cm"),cat("tan(",be,dg(),") = AB ",dv()," BC, so BC = ",m2(ab)," ",dv()," tan(",be,dg(),") = ",m2(bc)," cm"),cat("DC = BC - BD = ",m2(bc)," - ",m2(bd)," = ",d1(dc)," cm")));
  s = clng(ri(8,15));
  b = clng((2*ri(3,(s-2))));
  hb = clng((b/2));
  cq = (hb/s);
  q = todeg(atn((sqr((1-(cq*cq)))/cq)));
  h = (s*sin(rad(q)));
  area = ((0.5*b)*h);
  sett("TrQ2",j(cat("PQR is an isosceles triangle. PQ = PR = ",s," cm and QR = ",b," cm."),"(a) Work out the size of angle PQR.","(b) Work out the area of the triangle.","Give your answers to 1 decimal place."));
  sett("TrS1",cat(s," cm"));
  sett("TrS2",cat(s," cm"));
  sett("TrB",cat(b," cm"));
  sett("AnsTr2",j(cat("Split the triangle into two right-angled triangles: M is the midpoint of QR, QM = ",hb," cm"),cat("(a) cos(PQR) = ",hb," ",dv()," ",s,", so PQR = cos",inv(),"(",hb," ",dv()," ",s,") = ",d1(q),dg()),cat("(b) PM = ",s," ",tm()," sin(",d1(q),dg(),") = ",m2(h)," cm"),cat("Area = ",hf()," ",tm()," ",b," ",tm()," ",m2(h)," = ",d1(area)," cm",sq())));
}

function y10_trig2_new() {
  let d = 0, al = 0, x = 0, e = 0, h = 0, th2 = 0, a = 0, b = 0, hs = 0;
  resetslide("");
  d = clng(ri(20,40));
  al = clng(ri(25,40));
  x = clng(ri(5,(d-8)));
  h = (d*tan(rad(al)));
  e = clng((d-x));
  th2 = todeg(atn((h/e)));
  sett("TrQ3",j(cat("Sam stands ",d," m from the foot of a vertical tree on flat ground. The angle of elevation of the top of the tree is ",al,dg(),"."),cat("Sam walks ",x," m directly towards the tree."),"Work out the new angle of elevation of the top of the tree. Give your answer to 1 decimal place. (Ignore Sam's height.)"));
  sett("TrAl3",cat(al,dg()));
  sett("TrX3",cat(x," m"));
  sett("TrD3",cat(d," m"));
  sett("AnsTr3",j(cat("Height of tree = ",d," ",tm()," tan(",al,dg(),") = ",m2(h)," m"),cat("New distance from the tree = ",d," - ",x," = ",e," m"),cat("tan ",th()," = ",m2(h)," ",dv()," ",e),cat(th()," = tan",inv(),"(",m2(h)," ",dv()," ",e,") = ",d1(th2),dg())));
  a = clng(ri(5,15));
  b = clng(ri(3,12));
  hs = sqr(((a*a)+(b*b)));
  th2 = todeg(atn((b/a)));
  sett("TrQ4",j(cat("A boat leaves harbour H. It sails ",a," km due North and then ",b," km due East to a point S."),"(a) Work out the distance HS.","(b) Work out the bearing of S from H.","(c) Work out the bearing of H from S.","Give your answers to 1 decimal place."));
  sett("TrA4",cat(a," km"));
  sett("TrB4",cat(b," km"));
  sett("AnsTr4",j(cat("(a) HS = ",chrw(8730),"(",a,sq()," + ",b,sq(),") = ",chrw(8730),(((a*a)+(b*b)))," = ",d1(hs)," km"),cat("(b) tan ",th()," = ",b," ",dv()," ",a,", so ",th()," = tan",inv(),"(",b," ",dv()," ",a,") = ",d1(th2),dg()),cat("     Bearing of S from H = ",format(th2,"000.0"),dg()),cat("(c) Bearing of H from S = ",d1(th2)," + 180 = ",format((th2+180),"000.0"),dg())));
}

function y10_sim1_new() {
  let a1 = 0, c1 = 0, a2 = 0, c2 = 0, pa = 0, pc = 0, t1 = 0, t2 = 0, x = 0, y = 0, p1 = 0, q1 = 0, p2 = 0, q2 = 0, t3 = 0, t4 = 0, kk = 0;
  resetslide("");
  D1: do {
    a1 = clng(ri(1,5));
    c1 = clng(ri(1,5));
    a2 = clng(ri(1,5));
    c2 = clng(ri(1,5));
  } while (!(((a1*c2)!=(a2*c1))));
  pa = (ri(12,24)/2);
  pc = (ri(6,((pa*2)-1))/2);
  t1 = ((a1*pa)+(c1*pc));
  t2 = ((a2*pa)+(c2*pc));
  kk = clng(((c1*a2)-(c2*a1)));
  sett("SimQ1",j(cat("At a cinema, ",((n,w)=>n+" "+w+(n==1?"":"s"))(a1,"adult ticket")," and ",((n,w)=>n+" "+w+(n==1?"":"s"))(c1,"child ticket")," cost ",pd(),m2(t1),"."),cat(((n,w)=>n+" "+w+(n==1?"":"s"))(a2,"adult ticket")," and ",((n,w)=>n+" "+w+(n==1?"":"s"))(c2,"child ticket")," cost ",pd(),m2(t2),"."),"Work out the cost of one adult ticket and the cost of one child ticket."));
  sett("AnsSim1",j("Let a = cost of an adult ticket and c = cost of a child ticket.",cat(co(a1,"a")," + ",co(c1,"c")," = ",m2(t1),"   (1)"),cat(co(a2,"a")," + ",co(c2,"c")," = ",m2(t2),"   (2)"),cat("(1) ",tm()," ",a2,":  ",co((a1*a2),"a")," + ",co((c1*a2),"c")," = ",m2((t1*a2))),cat("(2) ",tm()," ",a1,":  ",co((a1*a2),"a")," + ",co((c2*a1),"c")," = ",m2((t2*a1))),cat("Subtract:  ",co(kk,"c")," = ",m2(((t1*a2)-(t2*a1))),",  so c = ",m2(pc)),cat("Substitute into (1):  ",co(a1,"a")," + ",m2((c1*pc))," = ",m2(t1),",  so a = ",m2(pa)),cat("Adult ticket ",pd(),m2(pa),", child ticket ",pd(),m2(pc))));
  D2: do {
    x = clng(ri(2,9));
    y = clng(ri(1,6));
    p1 = clng(ri(1,4));
    q1 = clng(ri(1,4));
    p2 = clng(ri(2,5));
    q2 = clng(ri(1,3));
  } while (!((((p2*x)-(q2*y))>=3)));
  t3 = clng(((p1*x)+(q1*y)));
  t4 = clng(((p2*x)-(q2*y)));
  sett("RecTop",cat(co(p1,"x")," + ",co(q1,"y")));
  sett("RecBot",cat(t3," cm"));
  sett("RecLeft",cat(co(p2,"x")," - ",co(q2,"y")));
  sett("RecRight",cat(t4," cm"));
  sett("AnsSim2",j("Opposite sides of a rectangle are equal:",cat(co(p1,"x")," + ",co(q1,"y")," = ",t3,"   (1)"),cat(co(p2,"x")," - ",co(q2,"y")," = ",t4,"   (2)"),cat("(1) ",tm()," ",q2,":  ",co((p1*q2),"x")," + ",co((q1*q2),"y")," = ",((t3*q2))),cat("(2) ",tm()," ",q1,":  ",co((p2*q1),"x")," - ",co((q1*q2),"y")," = ",((t4*q1))),cat("Add:  ",co(((p1*q2)+(p2*q1)),"x")," = ",(((t3*q2)+(t4*q1))),",  so x = ",x),cat("Substitute into (1):  ",((p1*x))," + ",co(q1,"y")," = ",t3,",  so y = ",y),cat("(b) Area = ",t3," ",tm()," ",t4," = ",((t3*t4))," cm",sq())));
}

function y10_sim2_new() {
  let lo = 0, hi = 0, n = 0, yh = 0, xl = 0, v = 0, m = 0, c = 0, x1 = 0, x2 = 0, y1 = 0, y2 = 0, ct = "", _sc0 = undefined;
  resetslide("");
  _sc0 = ri(1,4);
  if (false) {
  } else if ((_sc0==1)) {
    lo = clng(10);
    hi = clng(20);
  } else if ((_sc0==2)) {
    lo = clng(20);
    hi = clng(50);
  } else if ((_sc0==3)) {
    lo = clng(10);
    hi = clng(50);
  } else {
    lo = clng(5);
    hi = clng(20);
  }
  n = clng(ri(8,25));
  yh = clng(ri(2,(n-2)));
  xl = clng((n-yh));
  v = clng(((lo*xl)+(hi*yh)));
  sett("SimQ3",j(cat("Jo has ",n," coins. Each coin is either a ",lo,"p coin or a ",hi,"p coin."),cat("The total value of the coins is ",pd(),m2((v/100)),"."),cat("How many ",lo,"p coins and how many ",hi,"p coins does Jo have?")));
  sett("AnsSim3",j(cat("Let x = number of ",lo,"p coins and y = number of ",hi,"p coins."),cat("x + y = ",n,"   (1)"),cat(lo,"x + ",hi,"y = ",v,"   (2)   (in pence)"),cat("(1) ",tm()," ",lo,":  ",lo,"x + ",lo,"y = ",((lo*n))),cat("(2) - (1)",tm(),lo,":  ",co((hi-lo),"y")," = ",((v-(lo*n))),",  so y = ",yh),cat("x = ",n," - ",yh," = ",xl),cat(xl," coins of ",lo,"p and ",yh," coins of ",hi,"p")));
  D1: do {
    m = clng(ri((-4),5));
  } while (!((m!=0)));
  c = clng(ri((-8),8));
  D2: do {
    x1 = clng(ri((-3),3));
  } while (!((x1!=0)));
  x2 = clng(ri((x1+1),6));
  y1 = clng(((m*x1)+c));
  y2 = clng(((m*x2)+c));
  ct = "";
  if ((c>0)) {
    ct = cat(" + ",c);
  }
  if ((c<0)) {
    ct = cat(" - ",((-c)));
  }
  sett("SimQ4",j(cat("A straight line passes through the points (",x1,", ",y1,") and (",x2,", ",y2,")."),"By forming and solving two simultaneous equations, find the equation of the line in the form y = mx + c."));
  sett("AnsSim4",j(cat(y1," = ",co(x1,"m")," + c   (1)"),cat(y2," = ",co(x2,"m")," + c   (2)"),cat("(2) - (1):  ",((y2-y1))," = ",co((x2-x1),"m"),",  so m = ",m),cat("Substitute into (1):  c = ",y1," - (",x1," ",tm()," ",m,") = ",c),cat("y = ",mx(m,1,"x"),ct)));
}

function y10_graphs1_new() {
  let k = 0, jj = 0, n = 0, f = 0, r = 0, r2 = 0, ca = 0, cb = 0, s0 = "", who = "", a1 = "", a2 = "", a3 = "", a4 = "", ch = "", _sc0 = undefined;
  k = clng(ri(1,3));
  jj = clng(ri(1,3));
  resetslide(cat(",D",k,",T",jj,","));
  _sc0 = k;
  if (false) {
  } else if ((_sc0==1)) {
    s0 = "Amy cycles from home to a park and then cycles home.";
    who = "Amy";
    a1 = "(a) 60 - 40 = 20 minutes";
    a2 = cat("(b) 16 km in 40 minutes = 16 ",dv()," (40/60) = 24 km/h");
    a3 = "(c) Total distance = 16 + 16 = 32 km, total time = 2 hours";
    a4 = cat("     Average speed = 32 ",dv()," 2 = 16 km/h");
  } else if ((_sc0==2)) {
    s0 = "Ben drives from home to visit a friend, stopping twice on the way, and then drives home.";
    who = "Ben";
    a1 = "(a) 20 + 20 = 40 minutes";
    a2 = cat("(b) 30 km in 30 minutes = 30 ",dv()," 0.5 = 60 km/h");
    a3 = "(c) Total distance = 60 + 60 = 120 km, total time = 3 hours";
    a4 = cat("     Average speed = 120 ",dv()," 3 = 40 km/h");
  } else {
    s0 = "Cara walks from home to the shop and then walks home.";
    who = "Cara";
    a1 = "(a) 75 - 45 = 30 minutes";
    a2 = cat("(b) 3 km in 45 minutes = 3 ",dv()," 0.75 = 4 km/h");
    a3 = "(c) Total distance = 3 + 3 = 6 km, total time = 2 hours";
    a4 = cat("     Average speed = 6 ",dv()," 2 = 3 km/h");
  }
  sett("GrQ1",j(cat(s0," The graph shows the journey."),cat("(a) How long did ",who," stop for in total?"),cat("(b) Work out ",who,"'s speed for the first part of the journey, in km/h."),"(c) Work out the average speed for the whole journey, in km/h."));
  sett("AnsGr1",j(a1,a2,a3,a4));
  _sc0 = jj;
  if (false) {
  } else if ((_sc0==1)) {
    f = 4;
    r = 1.5;
    r2 = 2;
  } else if ((_sc0==2)) {
    f = 6;
    r = 1;
    r2 = 2;
  } else {
    f = 3;
    r = 2;
    r2 = 2.5;
  }
  D1: do {
    n = clng(ri(2,20));
    ca = (f+(r*n));
    cb = (r2*n);
  } while (!((ca!=cb)));
  if ((ca<cb)) {
    ch = "A";
  } else {
    ch = "B";
  }
  sett("GrQ2",j("The graph shows the cost of a taxi journey with two companies.","(a) What is Company A's fixed charge?","(b) How much does Company A charge per mile?",cat("(c) Lily travels ",n," miles. Which company is cheaper, and by how much?")));
  sett("AnsGr2",j(cat("(a) ",pd(),m2(f)," (where the line meets the cost axis)"),cat("(b) Cost goes up ",pd(),m2((r*10))," every 10 miles, so ",pd(),m2(r)," per mile"),cat("(c) A: ",m2(f)," + ",n," ",tm()," ",m2(r)," = ",pd(),m2(ca),"   B: ",n," ",tm()," ",m2(r2)," = ",pd(),m2(cb)),cat("     Company ",ch," is cheaper by ",pd(),m2(abs((ca-cb))))));
}

function y10_graphs2_new() {
  let k = 0, w = 0, v = 0, p = 0, q = 0, bigp = 0, kk = 0, bigq = 0, qp = 0, cur = "", sm = "", pr = "", rt = 0, stp = 0, wh = "";
  k = clng(ri(1,2));
  w = clng(ri(1,4));
  D1: do {
    v = clng(ri(1,4));
  } while (!((v!=w)));
  resetslide(cat(",C",k,",W",w,",V",v,","));
  if ((k==1)) {
    cur = "euros";
    sm = chrw(8364);
    rt = 1.2;
    stp = clng(5);
    pr = cat(pd(),"50 = ",sm,"60");
    p = clng((5*ri(1,9)));
    q = clng((6*ri(1,9)));
    bigp = clng((5*ri(12,30)));
  } else {
    cur = "US dollars";
    sm = "$";
    rt = 1.25;
    stp = clng(4);
    pr = cat(pd(),"40 = ",sm,"50");
    p = clng((4*ri(1,9)));
    q = clng((5*ri(1,9)));
    bigp = clng((4*ri(15,40)));
  }
  D2: do {
    kk = clng(ri((-4),4));
  } while (!((kk!=0)));
  bigq = clng(clng(((rt*bigp)+((kk*rt)*stp))));
  qp = clng((bigp+(kk*stp)));
  if ((bigp<qp)) {
    wh = "in the UK";
  } else {
    wh = "abroad";
  }
  sett("GrQ3",j(cat("The graph can be used to convert between pounds (",pd(),") and ",cur,"."),cat("(a) Change ",pd(),p," to ",cur,"."),cat("(b) Change ",sm,q," to pounds."),cat("(c) A pair of trainers costs ",pd(),bigp," in the UK and ",sm,bigq," abroad. Where are they cheaper, and by how much in pounds?")));
  sett("AnsGr3",j(cat("(a) ",sm,clng((p*rt))),cat("(b) ",pd(),clng((q/rt))),cat("(c) From the graph, ",pr,", so ",pd(),"1 = ",sm,m2(rt)),cat("     ",sm,bigq," ",dv()," ",m2(rt)," = ",pd(),qp),cat("     Cheaper ",wh," by ",pd(),abs((qp-bigp)))));
}

function num(x) {
  let __r = "";
  if ((abs((x-round(x)))<0.000001)) {
    __r = cstr(round(x));
  } else {
    __r = format(x,"0.0");
  }
  return __r;
}

function sf3(x) {
  let d = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  d = clng((2-int((log(abs(x))/log(10)))));
  if ((d<=0)) {
    __r = cstr((round((x/Math.pow(10,((-d)))))*Math.pow(10,((-d)))));
  } else {
    __r = format(x,cat("0.",string(d,"0")));
  }
  return __r;
}

function y10_loci_new() {
  let k = 0, jj = 0, w = 0, h = 0, sc = 0, nr = "", fr = "", r = 0, c = "", it = "", x = "", s1 = "", s2 = "", s3 = "", d = 0, sh = "", _sc0 = undefined;
  k = clng(ri(1,4));
  jj = clng(ri(1,4));
  resetslide(cat(",L",k,",G",jj,","));
  _sc0 = k;
  if (false) {
  } else if ((_sc0==1)) {
    w = clng(12);
    h = clng(8);
    sc = clng(2);
    nr = "Q";
    fr = "P";
    r = clng(6);
    c = "R";
    it = "heater";
  } else if ((_sc0==2)) {
    w = clng(10);
    h = clng(6);
    sc = clng(1);
    nr = "S";
    fr = "P";
    r = clng(5);
    c = "R";
    it = "desk";
  } else if ((_sc0==3)) {
    w = clng(16);
    h = clng(10);
    sc = clng(2);
    nr = "P";
    fr = "R";
    r = clng(8);
    c = "Q";
    it = "lamp";
  } else {
    w = clng(15);
    h = clng(9);
    sc = clng(3);
    nr = "R";
    fr = "Q";
    r = clng(9);
    c = "S";
    it = "plant pot";
  }
  sett("LocQ1",j(cat("The plan of a room PQRS is drawn using a scale of 1 cm to ",sc," m."),cat("The room is ",w," m long and ",h," m wide. Draw the plan accurately."),cat("A ",it," must be closer to ",nr," than to ",fr," and less than ",r," m from ",c,"."),cat("Shade the region where the ",it," can go.")));
  sett("AnsLoc1",j(cat("Draw ",num((w/sc))," cm by ",num((h/sc))," cm."),cat("Perpendicular bisector of ",nr,fr,"."),cat("Arc, radius ",num((r/sc))," cm, centre ",c,"."),cat("Shade the ",nr," side of the bisector, inside the arc.")));
  _sc0 = jj;
  if (false) {
  } else if ((_sc0==1)) {
    w = clng(14);
    h = clng(10);
    sc = clng(2);
    r = clng(6);
    x = "G";
    s1 = "EF";
    s2 = "EH";
    d = clng(4);
    s3 = "HG";
    sh = "E";
    it = "bench";
  } else if ((_sc0==2)) {
    w = clng(12);
    h = clng(8);
    sc = clng(1);
    r = clng(5);
    x = "E";
    s1 = "FG";
    s2 = "GH";
    d = clng(3);
    s3 = "EF";
    sh = "G";
    it = "bird table";
  } else if ((_sc0==3)) {
    w = clng(16);
    h = clng(12);
    sc = clng(2);
    r = clng(7);
    x = "H";
    s1 = "HG";
    s2 = "GF";
    d = clng(5);
    s3 = "FG";
    sh = "G";
    it = "pond";
  } else {
    w = clng(10);
    h = clng(10);
    sc = clng(1);
    r = clng(4);
    x = "F";
    s1 = "EH";
    s2 = "HG";
    d = clng(3);
    s3 = "EF";
    sh = "H";
    it = "shed";
  }
  sett("LocQ2",j(cat("A garden EFGH is drawn using a scale of 1 cm to ",sc," m."),cat("The garden is ",w," m long and ",h," m wide. Draw the plan accurately."),cat("A ",it," must be at least ",r," m from ",x,", nearer to ",s1," than to ",s2,", and less than ",d," m from ",s3,"."),cat("Shade the region where the ",it," can go.")));
  sett("AnsLoc2",j(cat("Draw ",num((w/sc))," cm by ",num((h/sc))," cm."),cat("Arc, radius ",num((r/sc))," cm, centre ",x,": stay outside it."),cat("Bisect the angle at ",sh,": stay on the ",s1," side."),cat("Line parallel to ",s3,", ",num((d/sc))," cm away: stay between it and ",s3,".")));
}

function y10_scale_new() {
  let n = 0, l = 0, h = 0, s = 0, d = 0, k = 0, _sc0 = undefined;
  resetslide("");
  _sc0 = ri(1,7);
  if (false) {
  } else if ((_sc0==1)) {
    n = clng(24);
  } else if ((_sc0==2)) {
    n = clng(32);
  } else if ((_sc0==3)) {
    n = clng(43);
  } else if ((_sc0==4)) {
    n = clng(50);
  } else if ((_sc0==5)) {
    n = clng(76);
  } else if ((_sc0==6)) {
    n = clng(87);
  } else {
    n = clng(148);
  }
  l = (ri(50,400)/10);
  h = (ri(18,25)/10);
  sett("ScQ1",j(cat("A model bus is made using a scale of 1 : ",n,"."),cat("(a) The model bus is ",l," cm long. Work out the length of the real bus in metres."),cat("(b) A real door is ",h," m high. Work out the height of the model door in millimetres."),"Give your answers to 1 decimal place."));
  sett("AnsSc1",j(cat("(a) Real length = ",l," ",tm()," ",n," = ",((l*n))," cm"),cat("     ",((l*n))," cm ",dv()," 100 = ",d1(((l*n)/100))," m"),cat("(b) ",h," m = ",((h*1000))," mm"),cat("     Model height = ",((h*1000))," ",dv()," ",n," = ",d1(((h*1000)/n))," mm")));
  _sc0 = ri(1,5);
  if (false) {
  } else if ((_sc0==1)) {
    s = clng(10000);
  } else if ((_sc0==2)) {
    s = clng(20000);
  } else if ((_sc0==3)) {
    s = clng(25000);
  } else if ((_sc0==4)) {
    s = clng(40000);
  } else {
    s = clng(50000);
  }
  d = (ri(4,30)/2);
  k = (ri(5,60)/10);
  sett("ScQ2",j(cat("A map has a scale of 1 : ",s,"."),"(a) Complete: 1 cm on the map represents ___ m in real life.",cat("(b) Two villages are ",d," cm apart on the map. Work out the real distance in km."),cat("(c) A footpath is ",k," km long. How long is it on the map, in cm?")));
  sett("AnsSc2",j(cat("(a) ",s," cm = ",((s/100))," m, so 1 cm represents ",((s/100))," m"),cat("(b) ",d," ",tm()," ",s," = ",((d*s))," cm = ",(((d*s)/100000))," km"),cat("(c) ",k," km = ",((k*100000))," cm"),cat("     ",((k*100000))," ",dv()," ",s," = ",round(((k*100000)/s),3)," cm")));
}

function y10_cyl_new() {
  let r = 0, h = 0, csa = 0, ends = 0, l = 0, w = 0, hh = 0, p = 0, q = 0, g = 0, v = 0, wt = 0, _sc0 = undefined;
  resetslide("");
  r = (ri(25,90)/100);
  h = (ri(100,250)/100);
  csa = (((2*piv())*r)*h);
  ends = (((2*piv())*r)*r);
  sett("CylQ",j(cat("A cylinder has radius ",m2(r)," m and height ",m2(h)," m."),"(a) Work out the curved surface area of the cylinder.","(b) Work out the total surface area of the cylinder.",cat("Give your answers in m",sq()," correct to 3 significant figures.")));
  sett("CylR",cat(m2(r)," m"));
  sett("CylH",cat(m2(h)," m"));
  sett("AnsCyl",j(cat("Curved surface = circumference of the end ",tm()," height"),cat("(a) CSA = 2 ",tm()," ",chrw(960)," ",tm()," ",m2(r)," ",tm()," ",m2(h)," = ",sf3(csa)," m",sq()),cat("(b) Two circular ends = 2 ",tm()," ",chrw(960)," ",tm()," ",m2(r),sq()," = ",sf3(ends)," m",sq()),cat("     Total = ",m2(csa)," + ",m2(ends)," = ",sf3((csa+ends))," m",sq())));
  l = clng(ri(20,40));
  w = clng(ri(10,25));
  hh = clng(ri(15,30));
  _sc0 = ri(1,5);
  if (false) {
  } else if ((_sc0==1)) {
    p = clng(1);
    q = clng(2);
  } else if ((_sc0==2)) {
    p = clng(2);
    q = clng(3);
  } else if ((_sc0==3)) {
    p = clng(3);
    q = clng(4);
  } else if ((_sc0==4)) {
    p = clng(3);
    q = clng(5);
  } else {
    p = clng(4);
    q = clng(5);
  }
  _sc0 = ri(1,6);
  if (false) {
  } else if ((_sc0==1)) {
    g = clng(150);
  } else if ((_sc0==2)) {
    g = clng(200);
  } else if ((_sc0==3)) {
    g = clng(250);
  } else if ((_sc0==4)) {
    g = clng(275);
  } else if ((_sc0==5)) {
    g = clng(300);
  } else {
    g = clng(330);
  }
  v = clng(((l*w)*hh));
  wt = ((v*p)/q);
  sett("TankQ",j(cat("A fish tank is a cuboid ",l," cm long, ",w," cm wide and ",hh," cm high."),cat("The tank is ",p,"/",q," full of water. A jug holds ",g," ml."),"How many jugs can be completely filled with the water from the tank?"));
  sett("TkL",cat(l," cm"));
  sett("TkW",cat(w," cm"));
  sett("TkH",cat(hh," cm"));
  sett("TkG",cat(g," ml"));
  sett("AnsTank",j(cat("Volume of tank = ",l," ",tm()," ",w," ",tm()," ",hh," = ",v," cm",chrw(179)),cat("Water = ",p,"/",q," ",tm()," ",v," = ",num(wt)," cm",chrw(179)," = ",num(wt)," ml  (1 cm",chrw(179)," = 1 ml)"),cat(num(wt)," ",dv()," ",g," = ",m2((wt/g))),cat(int((wt/g))," jugs can be completely filled (round down)")));
}

function y10_trig3d_new() {
  let l = 0, w = 0, h = 0, ac = 0, ag = 0, t1 = 0, a = 0, phi = 0, ht = 0, pm = 0, t2 = 0;
  resetslide("");
  l = clng(ri(4,12));
  w = clng(ri(3,9));
  h = clng(ri(3,10));
  ac = sqr(((l*l)+(w*w)));
  ag = sqr((((l*l)+(w*w))+(h*h)));
  t1 = todeg(atn((h/ac)));
  sett("T3Q1",j("ABCDEFGH is a cuboid.",cat("AB = ",l," cm, BC = ",w," cm and AE = ",h," cm."),"(a) Work out the length of AG.","(b) Work out the angle between AG and the base ABCD.","Give your answers to 1 decimal place."));
  sett("T3L",cat(l," cm"));
  sett("T3W",cat(w," cm"));
  sett("T3H",cat(h," cm"));
  sett("AnsT31",j(cat("AC = ",chrw(8730),"(",l,sq()," + ",w,sq(),") = ",chrw(8730),(((l*l)+(w*w)))," = ",m2(ac)," cm"),cat("(a) AG = ",chrw(8730),"(AC",sq()," + ",h,sq(),") = ",chrw(8730),((((l*l)+(w*w))+(h*h)))," = ",d1(ag)," cm"),"(b) Triangle ACG has a right angle at C",cat("     tan ",th()," = ",h," ",dv()," ",m2(ac),",  ",th()," = ",d1(t1),dg())));
  a = clng(ri(6,14));
  phi = clng((10*ri(8,15)));
  ht = clng(ri(5,15));
  pm = (a*cos(rad((phi/2))));
  t2 = todeg(atn((ht/pm)));
  sett("T3Q2",j("PQR is a triangle on horizontal ground.",cat("PQ = PR = ",a," m and angle QPR = ",phi,dg(),"."),cat("A vertical post PT is ",ht," m tall. M is the midpoint of QR."),"Work out the angle between TM and the ground. Give your answer to 1 decimal place."));
  sett("T3a1",cat(a," m"));
  sett("T3a2",cat(a," m"));
  sett("T3ang",cat(phi,dg()));
  sett("T3Post",cat(ht," m"));
  sett("AnsT32",j(cat("PM bisects angle QPR, so angle QPM = ",((phi/2)),dg()," and PMQ = 90",dg()),cat("PM = ",a," ",tm()," cos(",((phi/2)),dg(),") = ",m2(pm)," m"),"Triangle TPM has a right angle at P",cat("tan ",th()," = ",ht," ",dv()," ",m2(pm),",  ",th()," = ",d1(t2),dg())));
}

function ri(lo, hi) {
  lo = clng(lo);
  hi = clng(hi);
  let __r = 0;
  __r = clng((int((rnd()*(((hi-lo)+1))))+lo));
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

function fr(n, d) {
  n = clng(n);
  d = clng(d);
  let __r = "";
  __r = cat(n,"/",d);
  return __r;
}

function frx(n, d) {
  n = clng(n);
  d = clng(d);
  let g = 0, __r = "";
  __r = cat(n,"/",d);
  g = clng(gcd(n,d));
  if ((g>1)) {
    if (((d/g)==1)) {
      __r = cat(__r," (= ",((n/g)),")");
    } else {
      __r = cat(__r," (= ",((n/g)),"/",((d/g)),")");
    }
  }
  return __r;
}

function j(...p) {
  let i = 0, s = "", _ef1 = undefined, __r = "";
  F1: for (i = lbound(p), _eF1 = ubound(p); i<=_eF1; i += 1) {
    if ((i>lbound(p))) {
      s = cat(s,vbcr);
    }
    s = cat(s,p[i]);
  }
  __r = s;
  return __r;
}

function y10_treerecap_new() {
  let shp = undefined, q1 = "", q2 = "", c1 = "", c2 = "", l1 = "", l2 = "", h1 = "", h2 = "", pb = "", n = 0, a = 0, m = 0, bigd = 0, r = 0, b = 0;
  if ((ri(0,1)==0)) {
    q1 = "Kasha has {n} scarves. {a} are silk and the rest are wool.";
    q2 = "She chooses a scarf at random and replaces it. The next day she chooses another scarf at random.";
    c1 = "Silk";
    c2 = "Wool";
    l1 = "S";
    l2 = "W";
    h1 = "First day";
    h2 = "Second day";
    pb = "she chooses a different type of scarf on each day";
  } else {
    q1 = "There are {n} counters in a box. {a} are yellow and the rest are purple.";
    q2 = "A counter is taken at random and replaced. Then a second counter is taken at random.";
    c1 = "Yellow";
    c2 = "Purple";
    l1 = "Y";
    l2 = "P";
    h1 = "First counter";
    h2 = "Second counter";
    pb = "the two counters are different colours";
  }
  n = clng(ri(5,12));
  a = clng(ri(2,(n-2)));
  m = clng((n-a));
  sett("TreeQ3",j(replace(replace(q1,"{n}",n),"{a}",a),q2,"(a) Complete the tree diagram.",cat("(b) Work out the probability that ",pb,".")));
  sett("Tr3H1",h1);
  sett("Tr3H2",h2);
  sett("Tr3L1u",c1);
  sett("Tr3L1d",c2);
  sett("Tr3L2uu",c1);
  sett("Tr3L2du",c1);
  sett("Tr3L2ud",c2);
  sett("Tr3L2dd",c2);
  sett("AnsTr3_1u",fr(a,n));
  sett("AnsTr3_1d",fr(m,n));
  sett("AnsTr3_2uu",fr(a,n));
  sett("AnsTr3_2ud",fr(m,n));
  sett("AnsTr3_2du",fr(a,n));
  sett("AnsTr3_2dd",fr(m,n));
  bigd = clng((n*n));
  sett("AnsTr3W",cat("P(",l1,",",l2,") + P(",l2,",",l1,") = ",((a*m)),"/",bigd," + ",((a*m)),"/",bigd," = ",frx(((2*a)*m),bigd)));
  if ((ri(0,1)==0)) {
    q1 = "A bag contains {r} red marbles and {b} blue marbles.";
    q2 = "A marble is taken at random and put to one side. Then another marble is taken at random.";
    c1 = "Red";
    c2 = "Blue";
    l1 = "R";
    l2 = "B";
    h1 = "First marble";
    h2 = "Second marble";
    pb = "at least one of the marbles is blue";
  } else {
    q1 = "Leila has {r} fish stickers and {b} snake stickers.";
    q2 = "She takes a sticker at random and sticks it in an album. Then she takes another sticker at random.";
    c1 = "Fish";
    c2 = "Snake";
    l1 = "F";
    l2 = "S";
    h1 = "First sticker";
    h2 = "Second sticker";
    pb = "at least one of the stickers is a snake";
  }
  r = clng(ri(3,8));
  b = clng(ri(2,5));
  n = clng((r+b));
  bigd = clng((n*((n-1))));
  sett("TreeQ5",j(replace(replace(q1,"{r}",r),"{b}",b),q2,"(a) Complete the tree diagram.",cat("(b) Work out the probability that ",pb,".")));
  sett("Tr5H1",h1);
  sett("Tr5H2",h2);
  sett("Tr5L1u",c1);
  sett("Tr5L1d",c2);
  sett("Tr5L2uu",c1);
  sett("Tr5L2du",c1);
  sett("Tr5L2ud",c2);
  sett("Tr5L2dd",c2);
  sett("AnsTr5_1u",fr(r,n));
  sett("AnsTr5_1d",fr(b,n));
  sett("AnsTr5_2uu",fr((r-1),(n-1)));
  sett("AnsTr5_2ud",fr(b,(n-1)));
  sett("AnsTr5_2du",fr(r,(n-1)));
  sett("AnsTr5_2dd",fr((b-1),(n-1)));
  sett("AnsTr5W",cat("P(at least one ",lcase(c2),") = 1 - P(",l1,",",l1,") = 1 - ",((r*((r-1)))),"/",bigd," = ",frx((bigd-(r*((r-1)))),bigd)));
}

const PG={2:{kind:"cls",nw:s2_new,an:s2_ans},4:{kind:"cls",nw:s4_new,an:s4_ans},3:{kind:"cls",nw:s3_new,an:s3_ans},5:{kind:"cls",nw:s5_new,an:s5_ans},7:{kind:"cls",nw:s7_new,an:s7_ans},8:{kind:"cls",nw:s8_new,an:s8_ans},10:{kind:"cls",nw:s10_new,an:s10_ans},6:{kind:"cls",nw:s6_new,an:s6_ans},9:{kind:"cls",nw:s9_new,an:s9_ans},11:{kind:"cls",nw:s11_new,an:s11_ans},15:{kind:"cls",nw:s15_new,an:s15_ans},12:{kind:"cls",nw:s12_new,an:s12_ans},13:{kind:"cls",nw:s13_new,an:s13_ans},14:{kind:"cls",nw:s14_new,an:s14_ans},16:{kind:"cls",nw:s16_new,an:s16_ans},30:{kind:"extra",nw:y10_treerecap_new},23:{kind:"extra",nw:y10_sim2_new},27:{kind:"extra",nw:y10_scale_new},18:{kind:"extra",nw:y10_sets1_new},17:{kind:"extra",nw:y10_tangent_new},19:{kind:"extra",nw:y10_sets2_new},22:{kind:"extra",nw:y10_sim1_new},25:{kind:"extra",nw:y10_graphs2_new},29:{kind:"extra",nw:y10_cyl_new},24:{kind:"extra",nw:y10_graphs1_new},21:{kind:"extra",nw:y10_trig2_new},20:{kind:"extra",nw:y10_trig1_new},28:{kind:"extra",nw:y10_trig3d_new},26:{kind:"extra",nw:y10_loci_new}};
function gen(n){const p=PG[n];OUT={};VIS={};PICKS='';p.nw();const Q={text:{...OUT},vis:{...VIS},picks:PICKS};
  if(p.an){p.an();}const A={text:{...OUT},vis:{...VIS},picks:PICKS};return{Q,A}}
return {gen,pages:Object.keys(PG).map(Number)};
})();
const Y10RP={"crop":[76,36,880,476],"pages":{"2":{"kind":"cls","texts":[{"name":"Label8","box":[17.4,11.7,341.1,75.4],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label9","box":[17.4,100.9,226.4,33.3],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label1","box":[11.6,146.4,341.1,75.4],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label2","box":[13.8,222.3,226.4,54.9],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label3","box":[11.6,292.4,341.1,75.4],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label4","box":[13.8,368.3,226.4,54.9],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label5","box":[419.5,177.9,87.0,22.9],"size":14.25,"align":"center","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label6","box":[469.2,117.5,45.3,22.1],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label7","box":[376.8,193.9,310.0,75.4],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label10","box":[379.0,269.9,283.9,168.4],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"}],"layers":[],"hidden0":[]},"3":{"kind":"cls","texts":[{"name":"Label1","box":[117.1,177.9,53.4,18.6],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label2","box":[158.9,70.4,66.6,18.6],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label3","box":[19.8,213.0,345.9,93.0],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label4","box":[17.7,333.5,296.7,123.2],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label5","box":[469.8,176.7,53.4,18.6],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label6","box":[511.6,69.2,66.6,18.6],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label7","box":[372.4,211.8,294.6,108.4],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label8","box":[370.4,333.5,296.7,122.0],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"}],"layers":[],"hidden0":[]},"4":{"kind":"cls","texts":[{"name":"Label2","box":[211.0,63.4,66.6,18.6],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label3","box":[17.7,221.0,345.9,93.0],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label4","box":[17.7,333.5,339.3,71.1],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label5","box":[378.8,216.7,304.3,93.0],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label1","box":[378.8,329.3,298.5,71.1],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"}],"layers":[],"hidden0":[]},"5":{"kind":"cls","texts":[{"name":"Label8","box":[15.8,18.2,341.1,43.8],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label9","box":[15.8,64.5,226.4,33.3],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label1","box":[13.5,121.8,341.1,33.3],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label2","box":[13.5,156.1,226.4,25.8],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label3","box":[373.6,139.2,303.9,98.5],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label5","box":[375.6,233.8,299.9,60.2],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label4","box":[382.8,50.4,49.6,19.4],"size":14.25,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label6","box":[375.6,304.0,315.6,83.9],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label7","box":[374.0,388.6,299.9,75.8],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label10","box":[17.4,196.9,315.6,115.5],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label11","box":[13.5,327.7,299.9,75.8],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"}],"layers":[],"hidden0":[]},"6":{"kind":"cls","texts":[{"name":"Label5","box":[19.2,250.3,396.2,95.3],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label7","box":[16.4,352.8,387.6,52.2],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label1","box":[150.8,153.9,32.5,18.9],"size":14.25,"align":"center","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label6","box":[17.4,419.4,396.2,34.5],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label2","box":[205.7,153.9,32.5,18.9],"size":14.25,"align":"center","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label3","box":[263.6,153.8,32.5,18.9],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label4","box":[312.3,202.1,32.5,18.9],"size":14.25,"align":"center","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label9","box":[423.1,10.1,253.0,21.0],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label8","box":[427.5,142.2,253.0,85.9],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label23","box":[424.0,60.4,70.5,23.9],"size":13.8,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label24","box":[517.7,118.5,115.5,18.2],"size":13.8,"align":"center","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label25","box":[575.5,49.4,95.4,21.0],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label11","box":[425.7,244.2,253.0,55.7],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label10","box":[424.0,299.4,253.0,165.0],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"}],"layers":[],"hidden0":[]},"7":{"kind":"cls","texts":[{"name":"Label2","box":[264.7,110.5,66.6,18.6],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label3","box":[17.7,221.0,345.9,40.2],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label4","box":[16.4,275.6,339.3,171.7],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label1","box":[187.3,173.0,53.4,18.6],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label5","box":[110.5,20.8,66.6,18.6],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label7","box":[49.7,152.8,53.4,18.6],"size":14.25,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label6","box":[16.4,56.8,66.6,18.6],"size":14.25,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label9","box":[495.0,184.1,53.4,18.6],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label8","box":[193.7,118.3,53.4,18.6],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#ffc080"},{"name":"Label10","box":[376.8,211.7,302.1,40.2],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label11","box":[375.6,266.3,296.3,171.7],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label12","box":[523.8,118.4,46.4,18.6],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"}],"layers":[],"hidden0":[]},"8":{"kind":"cls","texts":[{"name":"Label3","box":[17.7,221.0,175.0,40.2],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label4","box":[16.4,275.6,183.6,171.7],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label1","box":[105.4,154.9,53.4,18.6],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label7","box":[58.4,93.7,53.4,18.6],"size":14.25,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label2","box":[290.3,40.5,33.4,18.6],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label5","box":[218.8,82.3,45.3,18.6],"size":14.25,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label6","box":[365.3,103.6,33.4,18.6],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label8","box":[305.0,112.1,45.3,18.6],"size":14.25,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label9","box":[395.6,177.9,33.4,18.6],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label10","box":[302.3,205.9,45.3,18.6],"size":14.25,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label11","box":[227.5,227.6,270.9,29.3],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label12","box":[421.5,17.8,264.9,171.7],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label13","box":[323.7,277.0,367.6,35.3],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label14","box":[392.6,316.2,289.8,148.2],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label15","box":[308.5,364.9,48.4,18.6],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"}],"layers":[],"hidden0":[]},"9":{"kind":"cls","texts":[{"name":"Label3","box":[20.7,15.4,259.7,114.5],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label4","box":[20.7,130.6,259.7,181.7],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label1","box":[319.5,21.5,259.7,114.5],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label2","box":[319.5,136.8,259.7,185.8],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label6","box":[20.7,355.1,259.7,92.5],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label5","box":[308.6,360.3,259.7,92.1],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"}],"layers":[],"hidden0":[]},"10":{"kind":"cls","texts":[{"name":"Label3","box":[20.7,15.4,259.7,42.6],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label4","box":[20.7,63.4,259.7,69.6],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label2","box":[20.7,187.8,259.7,42.6],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label1","box":[20.7,235.8,159.0,62.6],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label5","box":[205.7,275.8,42.0,19.0],"size":14.25,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label6","box":[270.0,271.7,65.4,17.5],"size":14.25,"align":"center","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label7","box":[270.0,294.8,65.4,17.5],"size":14.25,"align":"center","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label8","box":[20.7,309.0,159.0,24.0],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label9","box":[205.7,349.0,42.0,19.0],"size":14.25,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label10","box":[270.5,344.9,65.4,17.5],"size":14.25,"align":"center","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label11","box":[270.5,368.0,65.4,17.5],"size":14.25,"align":"center","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label12","box":[373.7,11.8,259.7,42.6],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label13","box":[372.2,59.9,183.7,62.6],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label14","box":[539.5,70.7,42.0,19.0],"size":14.25,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label15","box":[598.1,62.5,65.4,17.5],"size":14.25,"align":"center","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label16","box":[598.1,85.7,65.4,17.5],"size":14.25,"align":"center","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label17","box":[372.9,180.9,259.7,42.6],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label18","box":[376.2,228.2,170.8,228.0],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label22","box":[541.1,414.9,36.5,19.0],"size":14.25,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label23","box":[600.3,410.8,65.4,17.5],"size":14.25,"align":"center","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label24","box":[600.3,434.0,65.4,17.5],"size":14.25,"align":"center","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"}],"layers":[{"name":"TextBox 53","img":"s10_0.webp","box":[249.0,-36.0,635.5,540.0]},{"name":"Straight Connector 45","img":"s10_1.webp","box":[270.0,-36.0,614.5,540.0]},{"name":"Straight Connector 51","img":"s10_2.webp","box":[270.5,-36.0,614.0,540.0]},{"name":"Straight Connector 27","img":"s10_3.webp","box":[598.0,-36.0,286.5,540.0]},{"name":"TextBox 58","img":"s10_4.webp","box":[579.0,-36.0,305.5,540.0]},{"name":"Straight Connector 59","img":"s10_5.webp","box":[605.0,-36.0,279.5,540.0]}],"hidden0":["TextBox 53","Straight Connector 45","Straight Connector 51","Straight Connector 27","TextBox 58","Straight Connector 59"]},"11":{"kind":"cls","texts":[{"name":"Label2","box":[12.3,35.9,159.0,32.3],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label1","box":[12.3,74.6,293.4,237.7],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label5","box":[168.3,33.9,42.0,19.0],"size":14.25,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label6","box":[222.6,24.9,65.4,17.5],"size":14.25,"align":"center","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label7","box":[222.6,48.0,65.4,17.5],"size":14.25,"align":"center","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label3","box":[69.6,339.5,42.0,19.0],"size":14.25,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label4","box":[123.9,330.4,65.4,17.5],"size":14.25,"align":"center","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label8","box":[123.9,353.6,65.4,17.5],"size":14.25,"align":"center","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label9","box":[510.5,15.3,73.4,26.6],"size":20.0,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label10","box":[550.2,142.9,64.5,24.4],"size":20.0,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label11","box":[411.7,189.2,52.4,20.0],"size":20.0,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label12","box":[411.0,110.5,64.5,24.4],"size":20.0,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label13","box":[397.2,275.6,274.6,95.4],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"}],"layers":[{"name":"Straight Connector 36","img":"s11_0.webp","box":[124.0,-36.0,760.5,540.0]}],"hidden0":["Straight Connector 36"]},"12":{"kind":"cls","texts":[{"name":"Label1","box":[262.0,36.7,91.8,21.6],"size":20.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label2","box":[243.1,148.8,78.4,24.8],"size":20.25,"align":"center","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label3","box":[15.5,37.3,107.4,27.0],"size":20.25,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label4","box":[20.8,257.2,343.6,190.4],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label5","box":[25.2,189.0,327.1,33.2],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label10","box":[574.7,28.9,62.4,20.0],"size":20.0,"align":"center","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label11","box":[569.6,138.1,84.9,24.5],"size":20.0,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label12","box":[416.5,178.6,78.6,23.2],"size":20.0,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label13","box":[454.6,65.7,84.9,24.5],"size":20.0,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label6","box":[390.8,273.3,302.9,190.4],"size":13.8,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label7","box":[388.4,232.9,288.4,33.2],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"}],"layers":[],"hidden0":[]},"13":{"kind":"cls","texts":[{"name":"Label9","box":[384.1,228.4,285.4,73.7],"size":15.75,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label1","box":[36.4,210.7,319.4,112.8],"size":15.75,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label2","box":[115.4,183.3,64.5,24.4],"size":15.75,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label3","box":[34.7,332.9,291.3,111.5],"size":15.75,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label4","box":[259.7,156.1,43.0,19.6],"size":15.75,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label5","box":[156.6,64.1,67.6,16.5],"size":15.75,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label6","box":[479.8,22.8,64.5,24.4],"size":15.75,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label7","box":[455.4,99.6,43.0,19.6],"size":15.75,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label8","box":[378.1,46.4,43.0,19.6],"size":15.75,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label10","box":[380.6,310.9,291.3,111.5],"size":15.75,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"}],"layers":[],"hidden0":[]},"14":{"kind":"cls","texts":[{"name":"Label9","box":[391.3,165.5,291.3,145.6],"size":15.75,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label1","box":[21.7,171.4,319.4,152.0],"size":15.75,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label3","box":[23.2,333.6,291.3,107.8],"size":15.75,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label5","box":[125.4,134.3,165.1,16.5],"size":15.75,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label6","box":[487.5,145.3,64.5,16.6],"size":15.75,"align":"center","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label10","box":[390.9,296.8,291.3,152.9],"size":15.75,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label2","box":[152.3,102.1,54.4,15.5],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label4","box":[125.4,69.3,42.6,16.1],"size":14.25,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label7","box":[408.1,83.8,60.5,18.5],"size":14.25,"align":"right","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"}],"layers":[{"name":"Picture 40","img":"s14_0.webp","box":[461.5,-36.0,423.0,540.0]}],"hidden0":["Picture 40"]},"15":{"kind":"cls","texts":[{"name":"Label8","box":[17.4,11.7,341.1,89.2],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label9","box":[17.4,100.9,341.1,211.5],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label1","box":[370.7,11.7,307.8,56.4],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label2","box":[370.6,70.4,316.2,155.3],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label3","box":[373.8,250.4,307.8,56.4],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label4","box":[373.7,309.1,316.2,155.3],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"}],"layers":[],"hidden0":[]},"16":{"kind":"cls","texts":[{"name":"Label8","box":[17.4,11.7,341.1,89.2],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label9","box":[17.4,100.9,341.1,211.5],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label1","box":[376.8,11.7,305.4,89.2],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#000000","ans":false,"static":null,"label":true,"back":"#fff6dd"},{"name":"Label2","box":[376.8,100.9,305.4,253.1],"size":14.25,"align":"left","bold":false,"anchor":"t","ins":[0,0,0,0],"color":"#ff0000","ans":true,"static":null,"label":true,"back":"#fff6dd"}],"layers":[],"hidden0":[]},"17":{"kind":"extra","texts":[{"name":"TanQ1","box":[14.7,8.6,345.6,75.6],"size":14.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"TanP","box":[219.8,123.8,93.6,23.0],"size":13.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"TanCirc","box":[62.6,286.5,108.0,23.0],"size":12.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsTan1","box":[14.7,320.4,345.6,144.0],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"TanQ2","box":[373.3,8.6,316.1,115.2],"size":14.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsTan2","box":[373.3,136.8,316.1,230.4],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null}],"layers":[],"hidden0":[]},"18":{"kind":"extra","texts":[{"name":"SetQ1","box":[14.7,8.6,345.6,162.0],"size":14.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsSet1","box":[14.7,320.4,345.6,144.0],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"AnsShade","box":[373.3,181.4,316.1,30.2],"size":18.0,"align":"center","bold":true,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"SetQ2b","box":[373.3,227.5,316.1,32.4],"size":14.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null}],"layers":[{"name":"QPicS1","img":"s18_0.webp","box":[404.5,-36.0,480.0,540.0]},{"name":"QPicS2","img":"s18_1.webp","box":[404.5,-36.0,480.0,540.0]},{"name":"QPicS3","img":"s18_2.webp","box":[404.5,-36.0,480.0,540.0]},{"name":"QPicS4","img":"s18_3.webp","box":[404.5,-36.0,480.0,540.0]},{"name":"QPicS5","img":"s18_4.webp","box":[404.5,-36.0,480.0,540.0]},{"name":"QPicS6","img":"s18_5.webp","box":[404.5,-36.0,480.0,540.0]},{"name":"QPicS7","img":"s18_6.webp","box":[404.5,-36.0,480.0,540.0]},{"name":"QPicS8","img":"s18_7.webp","box":[404.5,-36.0,480.0,540.0]},{"name":"QPicS9","img":"s18_8.webp","box":[404.5,-36.0,480.0,540.0]},{"name":"QPicS10","img":"s18_9.webp","box":[404.5,-36.0,480.0,540.0]},{"name":"AnsPicR1","img":"s18_10.webp","box":[404.5,-36.0,480.0,540.0]},{"name":"AnsPicR2","img":"s18_11.webp","box":[404.5,-36.0,480.0,540.0]},{"name":"AnsPicR3","img":"s18_12.webp","box":[404.5,-36.0,480.0,540.0]},{"name":"AnsPicR4","img":"s18_13.webp","box":[404.5,-36.0,480.0,540.0]},{"name":"AnsPicR5","img":"s18_14.webp","box":[404.5,-36.0,480.0,540.0]},{"name":"AnsPicR6","img":"s18_15.webp","box":[404.5,-36.0,480.0,540.0]},{"name":"AnsPicR7","img":"s18_16.webp","box":[404.5,-36.0,480.0,540.0]},{"name":"AnsPicR8","img":"s18_17.webp","box":[404.5,-36.0,480.0,540.0]},{"name":"AnsPicR9","img":"s18_18.webp","box":[404.5,-36.0,480.0,540.0]},{"name":"AnsPicR10","img":"s18_19.webp","box":[404.5,-36.0,480.0,540.0]}],"hidden0":["QPicS1","QPicS2","QPicS4","QPicS5","QPicS6","QPicS7","QPicS8","QPicS9","QPicS10","AnsPicR1","AnsPicR2","AnsPicR3","AnsPicR4","AnsPicR5","AnsPicR6","AnsPicR7","AnsPicR8","AnsPicR9","AnsPicR10"]},"19":{"kind":"extra","texts":[{"name":"Set2Q1","box":[14.7,8.6,345.6,151.2],"size":14.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"LA4","box":[76.3,170.2,72.0,23.0],"size":13.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"LB4","box":[225.3,170.2,72.0,23.0],"size":13.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsSet2a","box":[14.7,306.0,345.6,158.4],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"VnA","box":[450.9,220.7,43.2,23.0],"size":16.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"VnAB","box":[507.2,220.7,43.2,23.0],"size":16.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"VnB","box":[563.5,220.7,43.2,23.0],"size":16.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"VnOut","box":[608.3,271.4,43.2,23.0],"size":16.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsSet2b","box":[373.3,313.2,316.1,151.2],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null}],"layers":[],"hidden0":[]},"20":{"kind":"extra","texts":[{"name":"TrQ1","box":[14.7,8.6,345.6,93.6],"size":14.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"TrAD","box":[94.3,179.3,64.8,23.0],"size":12.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"TrAl","box":[93.5,240.5,43.2,23.0],"size":11.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"TrBe","box":[229.2,242.1,43.2,23.0],"size":11.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsTr1","box":[14.7,302.4,345.6,162.0],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"TrQ2","box":[373.3,8.6,316.1,111.6],"size":14.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"TrS1","box":[417.6,175.0,57.6,23.0],"size":12.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"TrS2","box":[586.0,175.0,57.6,23.0],"size":12.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"TrB","box":[501.8,272.3,57.6,23.0],"size":12.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsTr2","box":[373.3,302.4,316.1,162.0],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null}],"layers":[],"hidden0":[]},"21":{"kind":"extra","texts":[{"name":"TrQ3","box":[14.7,8.6,345.6,126.0],"size":14.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"TrAl3","box":[82.8,235.5,43.2,23.0],"size":11.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"TrX3","box":[75.2,269.8,50.4,23.0],"size":11.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"TrD3","box":[156.2,292.8,50.4,23.0],"size":11.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsTr3","box":[14.7,320.4,345.6,144.0],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"TrQ4","box":[373.3,8.6,316.1,129.6],"size":14.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"TrA4","box":[415.2,182.9,57.6,23.0],"size":11.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"TrB4","box":[509.0,133.9,57.6,23.0],"size":11.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsTr4","box":[373.3,320.4,316.1,144.0],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null}],"layers":[],"hidden0":[]},"22":{"kind":"extra","texts":[{"name":"SimQ1","box":[14.7,8.6,345.6,97.2],"size":14.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsSim1","box":[14.7,187.2,345.6,277.2],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"RecTop","box":[489.2,120.0,86.4,23.0],"size":12.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"RecBot","box":[489.2,216.5,86.4,23.0],"size":12.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"RecLeft","box":[376.2,168.3,86.4,23.0],"size":12.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"RecRight","box":[602.2,168.3,86.4,23.0],"size":12.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsSim2","box":[373.3,248.4,316.1,216.0],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null}],"layers":[],"hidden0":[]},"23":{"kind":"extra","texts":[{"name":"SimQ3","box":[14.7,8.6,345.6,90.0],"size":14.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsSim3","box":[14.7,190.8,345.6,273.6],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"SimQ4","box":[373.3,8.6,316.1,108.0],"size":14.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsSim4","box":[373.3,136.8,316.1,216.0],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null}],"layers":[],"hidden0":[]},"24":{"kind":"extra","texts":[{"name":"GrQ1","box":[14.7,8.6,345.6,122.4],"size":13.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsGr1","box":[14.7,331.2,345.6,133.2],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"GrQ2","box":[373.3,8.6,316.1,115.2],"size":13.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsGr2","box":[373.3,331.2,316.1,133.2],"size":11.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null}],"layers":[{"name":"QPicD1","img":"s24_0.webp","box":[21.0,-36.0,863.5,540.0]},{"name":"QPicD2","img":"s24_1.webp","box":[21.0,-36.0,863.5,540.0]},{"name":"QPicD3","img":"s24_2.webp","box":[21.0,-36.0,863.5,540.0]},{"name":"QPicT1","img":"s24_3.webp","box":[377.5,-36.0,507.0,540.0]},{"name":"QPicT2","img":"s24_4.webp","box":[377.5,-36.0,507.0,540.0]},{"name":"QPicT3","img":"s24_5.webp","box":[377.5,-36.0,507.0,540.0]}],"hidden0":["QPicD2","QPicD3","QPicT2","QPicT3"]},"25":{"kind":"extra","texts":[{"name":"GrQ3","box":[14.7,8.6,345.6,126.0],"size":13.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsGr3","box":[14.7,327.6,345.6,136.8],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null}],"layers":[{"name":"QPicC1","img":"s25_0.webp","box":[32.0,-36.0,852.5,540.0]},{"name":"QPicC2","img":"s25_1.webp","box":[32.0,-36.0,852.5,540.0]},{"name":"QPicW1","img":"s25_2.webp","box":[411.0,-36.0,473.5,540.0]},{"name":"AnsPicW1","img":"s25_3.webp","box":[543.5,-36.0,341.0,540.0]},{"name":"QPicW2","img":"s25_4.webp","box":[411.0,-36.0,473.5,540.0]},{"name":"AnsPicW2","img":"s25_5.webp","box":[543.5,-36.0,341.0,540.0]},{"name":"QPicW3","img":"s25_6.webp","box":[411.0,-36.0,473.5,540.0]},{"name":"AnsPicW3","img":"s25_7.webp","box":[543.5,-36.0,341.0,540.0]},{"name":"QPicW4","img":"s25_8.webp","box":[411.0,-36.0,473.5,540.0]},{"name":"AnsPicW4","img":"s25_9.webp","box":[543.5,-36.0,341.0,540.0]},{"name":"QPicV1","img":"s25_10.webp","box":[411.0,-36.0,473.5,540.0]},{"name":"AnsPicV1","img":"s25_11.webp","box":[543.5,-36.0,341.0,540.0]},{"name":"QPicV2","img":"s25_12.webp","box":[411.0,-36.0,473.5,540.0]},{"name":"AnsPicV2","img":"s25_13.webp","box":[543.5,-36.0,341.0,540.0]},{"name":"QPicV3","img":"s25_14.webp","box":[411.0,-36.0,473.5,540.0]},{"name":"AnsPicV3","img":"s25_15.webp","box":[543.5,-36.0,341.0,540.0]},{"name":"QPicV4","img":"s25_16.webp","box":[411.0,-36.0,473.5,540.0]},{"name":"AnsPicV4","img":"s25_17.webp","box":[543.5,-36.0,341.0,540.0]}],"hidden0":["QPicC2","QPicW1","AnsPicW1","QPicW2","AnsPicW2","QPicW3","AnsPicW3","AnsPicW4","QPicV1","AnsPicV1","QPicV2","AnsPicV2","AnsPicV3","QPicV4","AnsPicV4"]},"26":{"kind":"extra","texts":[{"name":"LocQ1","box":[14.7,8.6,345.6,136.8],"size":13.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsLoc1","box":[205.5,313.2,154.8,151.2],"size":11.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"LocQ2","box":[373.3,8.6,316.1,136.8],"size":13.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsLoc2","box":[564.1,313.2,125.3,151.2],"size":11.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null}],"layers":[{"name":"QPicL1","img":"s26_0.webp","box":[93.0,-36.0,791.5,540.0]},{"name":"AnsPicL1","img":"s26_1.webp","box":[30.5,-36.0,854.0,540.0]},{"name":"QPicL2","img":"s26_2.webp","box":[86.5,-36.0,798.0,540.0]},{"name":"AnsPicL2","img":"s26_3.webp","box":[30.5,-36.0,854.0,540.0]},{"name":"QPicL3","img":"s26_4.webp","box":[89.0,-36.0,795.5,540.0]},{"name":"AnsPicL3","img":"s26_5.webp","box":[30.5,-36.0,854.0,540.0]},{"name":"QPicL4","img":"s26_6.webp","box":[86.5,-36.0,798.0,540.0]},{"name":"AnsPicL4","img":"s26_7.webp","box":[30.5,-36.0,854.0,540.0]},{"name":"QPicG1","img":"s26_8.webp","box":[441.0,-36.0,443.5,540.0]},{"name":"AnsPicG1","img":"s26_9.webp","box":[389.0,-36.0,495.5,540.0]},{"name":"QPicG2","img":"s26_10.webp","box":[436.5,-36.0,448.0,540.0]},{"name":"AnsPicG2","img":"s26_11.webp","box":[389.0,-36.0,495.5,540.0]},{"name":"QPicG3","img":"s26_12.webp","box":[444.0,-36.0,440.5,540.0]},{"name":"AnsPicG3","img":"s26_13.webp","box":[389.0,-36.0,495.5,540.0]},{"name":"QPicG4","img":"s26_14.webp","box":[460.0,-36.0,424.5,540.0]},{"name":"AnsPicG4","img":"s26_15.webp","box":[398.5,-36.0,486.0,540.0]}],"hidden0":["QPicL1","AnsPicL1","QPicL2","AnsPicL2","QPicL4","AnsPicL4","QPicG1","AnsPicG1","QPicG3","AnsPicG3","QPicG4","AnsPicG4"]},"27":{"kind":"extra","texts":[{"name":"ScQ1","box":[14.7,8.6,345.6,144.0],"size":14.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsSc1","box":[14.7,172.8,345.6,172.8],"size":13.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"ScQ2","box":[373.3,8.6,316.1,165.6],"size":14.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsSc2","box":[373.3,187.2,316.1,172.8],"size":13.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null}],"layers":[],"hidden0":[]},"28":{"kind":"extra","texts":[{"name":"T3Q1","box":[14.7,8.6,345.6,108.0],"size":14.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"T3L","box":[124.8,264.7,57.6,23.0],"size":11.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"T3W","box":[257.6,234.0,57.6,23.0],"size":11.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"T3H","box":[23.3,210.1,57.6,23.0],"size":11.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsT31","box":[14.7,295.2,345.6,169.2],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"T3Q2","box":[373.3,8.6,316.1,115.2],"size":14.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"T3a1","box":[503.6,197.2,50.4,23.0],"size":11.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"T3a2","box":[450.4,252.8,50.4,23.0],"size":11.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"T3ang","box":[460.9,227.0,43.2,23.0],"size":10.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"T3Post","box":[409.2,180.7,50.4,23.0],"size":11.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsT32","box":[373.3,302.4,316.1,162.0],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null}],"layers":[],"hidden0":[]},"29":{"kind":"extra","texts":[{"name":"CylQ","box":[14.7,8.6,345.6,90.0],"size":14.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"CylR","box":[171.4,123.1,64.8,23.0],"size":12.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"CylH","box":[233.6,198.7,64.8,23.0],"size":12.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsCyl","box":[14.7,295.2,345.6,169.2],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"TankQ","box":[373.3,8.6,316.1,108.0],"size":14.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"TkL","box":[478.1,256.2,57.6,23.0],"size":11.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"TkW","box":[579.6,243.4,57.6,23.0],"size":11.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"TkH","box":[376.0,204.4,57.6,23.0],"size":11.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"TkG","box":[614.2,182.3,57.6,23.0],"size":11.0,"align":"center","bold":false,"anchor":"ctr","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsTank","box":[373.3,295.2,316.1,169.2],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[3.6,2.16,3.6,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null}],"layers":[],"hidden0":[]},"30":{"kind":"extra","texts":[{"name":"TreeQ3","box":[14.7,23.0,345.6,93.6],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"Tr3L1u","box":[96.2,196.6,74.3,21.6],"size":12.0,"align":"left","bold":false,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"Tr3L1d","box":[96.2,285.8,74.3,21.6],"size":12.0,"align":"left","bold":false,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"Tr3L2uu","box":[238.7,172.8,85.4,21.6],"size":12.0,"align":"left","bold":false,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"Tr3L2ud","box":[238.7,220.3,85.4,21.6],"size":12.0,"align":"left","bold":false,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"Tr3L2du","box":[238.7,262.1,85.4,21.6],"size":12.0,"align":"left","bold":false,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"Tr3L2dd","box":[238.7,309.6,85.4,21.6],"size":12.0,"align":"left","bold":false,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsTr3_1u","box":[18.8,198.0,44.6,21.6],"size":12.0,"align":"center","bold":true,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"AnsTr3_1d","box":[18.8,284.4,44.6,21.6],"size":12.0,"align":"center","bold":true,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"AnsTr3_2uu","box":[175.5,165.2,44.6,21.6],"size":12.0,"align":"center","bold":true,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"AnsTr3_2ud","box":[175.5,227.9,44.6,21.6],"size":12.0,"align":"center","bold":true,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"AnsTr3_2du","box":[175.5,254.5,44.6,21.6],"size":12.0,"align":"center","bold":true,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"AnsTr3_2dd","box":[175.5,317.2,44.6,21.6],"size":12.0,"align":"center","bold":true,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"Tr3H1","box":[73.3,139.7,92.9,19.4],"size":11.0,"align":"center","bold":true,"anchor":"ctr","ins":[0.0,0.0,0.0,0.0],"wrap":true,"color":"#FFFFFF","ans":false,"static":null},{"name":"Tr3H2","box":[194.1,139.7,92.9,19.4],"size":11.0,"align":"center","bold":true,"anchor":"ctr","ins":[0.0,0.0,0.0,0.0],"wrap":true,"color":"#FFFFFF","ans":false,"static":null},{"name":"AnsTr3W","box":[14.7,345.6,345.6,64.8],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"TreeQ5","box":[373.3,23.0,316.8,93.6],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"Tr5L1u","box":[454.8,196.6,74.3,21.6],"size":12.0,"align":"left","bold":false,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"Tr5L1d","box":[454.8,285.8,74.3,21.6],"size":12.0,"align":"left","bold":false,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"Tr5L2uu","box":[597.2,172.8,85.4,21.6],"size":12.0,"align":"left","bold":false,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"Tr5L2ud","box":[597.2,220.3,85.4,21.6],"size":12.0,"align":"left","bold":false,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"Tr5L2du","box":[597.2,262.1,85.4,21.6],"size":12.0,"align":"left","bold":false,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"Tr5L2dd","box":[597.2,309.6,85.4,21.6],"size":12.0,"align":"left","bold":false,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#000000","ans":false,"static":null},{"name":"AnsTr5_1u","box":[377.4,198.0,44.6,21.6],"size":12.0,"align":"center","bold":true,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"AnsTr5_1d","box":[377.4,284.4,44.6,21.6],"size":12.0,"align":"center","bold":true,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"AnsTr5_2uu","box":[534.1,165.2,44.6,21.6],"size":12.0,"align":"center","bold":true,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"AnsTr5_2ud","box":[534.1,227.9,44.6,21.6],"size":12.0,"align":"center","bold":true,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"AnsTr5_2du","box":[534.1,254.5,44.6,21.6],"size":12.0,"align":"center","bold":true,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"AnsTr5_2dd","box":[534.1,317.2,44.6,21.6],"size":12.0,"align":"center","bold":true,"anchor":"ctr","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null},{"name":"Tr5H1","box":[431.9,139.7,92.9,19.4],"size":11.0,"align":"center","bold":true,"anchor":"ctr","ins":[0.0,0.0,0.0,0.0],"wrap":true,"color":"#FFFFFF","ans":false,"static":null},{"name":"Tr5H2","box":[552.6,139.7,92.9,19.4],"size":11.0,"align":"center","bold":true,"anchor":"ctr","ins":[0.0,0.0,0.0,0.0],"wrap":true,"color":"#FFFFFF","ans":false,"static":null},{"name":"AnsTr5W","box":[373.3,345.6,316.8,64.8],"size":12.0,"align":"left","bold":false,"anchor":"t","ins":[2.16,2.16,2.16,2.16],"wrap":true,"color":"#FF0000","ans":true,"static":null}],"layers":[],"hidden0":[]}}};
