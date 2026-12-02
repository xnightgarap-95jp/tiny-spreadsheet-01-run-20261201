import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const D={e:'#DIV/0!'},V={e:'#VALUE!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'},isE=v=>v&&v.e,fl=Math.floor;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function ps(s){
const t=[...s.matchAll(TK)];
let i=0;
const at=x=>[x.charCodeAt(0)-64,+x.slice(1)];
const op=v=>t[i]?.[5]===v;
const bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(t[i]?.[5]))a=['b',t[i++][5],a,nx()];return a};
const prim=()=>{
const x=t[i++];
if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const p=x[3].replace(/\$/g,'').split(':'),a=at(p[0]);
if(p.length<2)return['g',a[0],a[1],a[0],a[1],1];
const b=at(p[1]);
return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(x[4]){const w=x[4].toUpperCase();
if(op('(')){const a=[];i++;while(!op(')')){a.push(cm());if(op(','))i++}i++;return['f',w,a]}
if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];return['x',w]}
const q=cm();i++;return q};
const un=()=>(op('-')||op('+')?['n',t[i++][5],un()]:prim());
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
const cm=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return cm()}
function wb(text){
const cs=new Map(),od=[];
for(const line of text.split('\n').filter(Boolean)){
const[rf,s]=line.split('\t');
const c=rf.charCodeAt(0)-64,r=+rf.slice(1),x={c,r,rf};
if(s[0]==='='){x.f=1;x.a=ps(s.slice(1));od.push(x)}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cs.set(r*32+c,x)}
const fs=[...cs.values()].filter(x=>x.f);
const wk=(n,o)=>{const k=n[0];
if(k==='g'){for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.push(g)}
else if(k==='b')wk(n[2],o),wk(n[3],o);
else if(k==='n'||k==='p')wk(n[k==='n'?2:1],o);
else if(k==='f')for(const a of n[2])wk(a,o)};
const cc=new Set();
for(const f of fs){const sn=[f],st=[f];let h=0;
while(st.length&&!h){const ds=[];wk(st.pop().a,ds);
for(const g of ds)if(g===f){h=1;break}else if(!sn.includes(g)){sn.push(g);st.push(g)}}
h&&cc.add(f)}
const fin=x=>isFinite(x)?x:U;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>typeof v==='number'?v:v===null?0:isE(v)?v:typeof v==='boolean'?+v:((m)=>m?+m[1]/(m[2]?100:1):V)(NT.exec(v));
const toT=v=>typeof v==='string'?v:v===null?'':isE(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const toB=v=>typeof v==='boolean'?v:isE(v)?v:v===null?false:typeof v==='number'?v!==0:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:V;
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const nz=(v,t)=>v===null?(typeof t==='number'?0:typeof t==='string'?'':false):v;
const or=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);
if(x!==y)return x<y?-1:1;
if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}
const p=Number(a),q=Number(b);return p<q?-1:p>q?1:0};
const get=(c,r)=>{const x=cs.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(cc.has(x))return C;if(x.v===undefined)try{x.v=ev(x.a)??0}catch(e){x.v=e}return x.v};
const rc=n=>n[0]==='g'?n.slice(1,5):null;
const ca=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const nm=a=>{const o=[];for(const x of a){const q=rc(x);
if(q)for(const v of ca(q)){if(isE(v))throw v;if(typeof v==='number')o.push(v)}else{const v=toN(ev(x));if(isE(v))throw v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];
if(x==null||v==null||isE(x)||isE(v)||rk(x)!==rk(v))continue;
const o=or(x,v);if(!t&&!o)return k;if(t){if(t>0?o<=0:o>=0)f=k;else break}}
return f};
const gv=n=>{const v=toN(ev(n));if(isE(v))throw v;return Math.trunc(v)};
const ck=(f,l,h)=>(a,...r)=>a.length>=l&&a.length<=h?f(a,...r):V;
const sd=ck((a,lf)=>{const t=toT(ev(a[0]));if(isE(t))return t;const n=a.length===2?gv(a[1]):1;if(n<0)return V;return lf?t.slice(0,n):n===0?'':t.slice(-n)},1,2);
const pt=ck((a,k)=>{let n=toN(ev(a[0]));if(isE(n))return n;n=fl(n);if(n<61||n>2958465)return U;const t=new Date((n+120528)*864e5);return[t.getUTCFullYear()-400,t.getUTCMonth()+1,t.getUTCDate()][k]},1,1);
const ag=(a,f)=>f(nm(a));
const F={__proto__:null,
SUM:a=>ag(a,x=>fin(x.reduce((s,y)=>s+y,0))),AVERAGE:a=>ag(a,x=>x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):D),
MIN:a=>ag(a,x=>x.length?x.reduce((m,y)=>y<m?y:m):0),MAX:a=>ag(a,x=>x.length?x.reduce((m,y)=>y>m?y:m):0),
COUNT:a=>{let n=0;
for(const x of a){const q=rc(x);
if(q){for(const v of ca(q))if(typeof v==='number')n++;continue}
const v=ev(x);
if(typeof v==='number')n++;else if(typeof v==='boolean'||(typeof v==='string'&&NT.test(v)))n++}
return n},
IF:ck(a=>{const c=toB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},2,3),
VLOOKUP:ck(a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;const col=gv(a[2]);const ap=a.length===4?toB(ev(a[3])):true;if(isE(ap))return ap;if(col<1)return V;if(col>q[2]-q[0]+1)return R;const k=lk(v,ca([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return A;return get(q[0]+col-1,q[1]+k)},3,4),
INDEX:ck(a=>{const q=rc(a[0]);if(!q)return V;let row=gv(a[1]),col=1;if(a.length===3)col=gv(a[2]);else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)return V;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return R;return get(q[0]+col-1,q[1]+row-1)},2,3),
MATCH:ck(a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length===3)t=Math.sign(gv(a[2]));if(q[1]!==q[3]&&q[0]!==q[2])return A;const k=lk(v,ca(q),t);return k<0?A:k+1},2,3),
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?ca(q):[ev(x)]){const t=toT(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:ck(a=>{const t=toT(ev(a[0]));return isE(t)?t:t.length},1,1),
DATE:ck(a=>{const[y,mo,da]=a.map(gv);if(y<1900||y>9999)return U;const mn=y*12+(mo-1),yy=fl(mn/12),s=((Y)=>Date.UTC(Y>=0&&Y<100?Y+400:Y,mn-yy*12,1)/864e5-(Y>=0&&Y<100?292194:146097))(yy+400)+(da-1)+25569;if(!isFinite(s)||s<61||s>2958465)return U;return s},3,3),
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const k=n[0];
if(k==='l')return n[1];if(k==='g')return n[5]?get(n[1],n[2]):V;if(k==='x')return N;
if(k==='n'){const v=ev(n[2]);return n[1]==='+'?v:((x)=>isE(x)?x:-x||0)(toN(v))}
if(k==='p'){const x=toN(ev(n[1]));return isE(x)?x:x/100}
if(k==='f')return F[n[1]]?F[n[1]](n[2]):N;
const a=ev(n[2]),b=ev(n[3]),op=n[1];
if(op==='&'){const s=toT(a);if(isE(s))return s;const t=toT(b);return isE(t)?t:s+t}
if(op==='='||op[0]==='<'||op[0]==='>'){if(isE(a))return a;if(isE(b))return b;const o=or(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
const x=toN(a);if(isE(x))return x;const y=toN(b);if(isE(y))return y;
if(op==='+')return fin(x+y);if(op==='-')return fin(x-y);if(op==='*')return fin(x*y);if(op==='/')return y===0?D:fin(x/y);
if(x===0&&y===0)return U;if(x===0&&y<0)return D;const p=x**y;return p!==p?U:fin(p)}
const fmt=v=>isE(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):v===null?'0':String(v);
return od.map(x=>x.rf+'\t'+fmt(get(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I).sort())fs.mkdirSync(O+'/'+id,{recursive:true}),fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
