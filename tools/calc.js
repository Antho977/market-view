const fs=require('fs'),vm=require('vm');const W={};vm.createContext(W);
const dir='/home/user/market-view/';
for(const f of ['mv-data.js','mv-calendar.js','mv-aalberts.js','mv-ev.js'])vm.runInContext(fs.readFileSync(dir+f,'utf8').replace(/window\./g,'this.'),W);
const D=W.MV,dates=D.dates,n0=dates.length,last=dates[n0-1];
const parseD=s=>new Date(s+'T00:00:00Z'),iso=d=>d.toISOString().slice(0,10);
const d=parseD(last),q=Math.floor(d.getUTCMonth()/3);const y=q===0?d.getUTCFullYear()-1:d.getUTCFullYear(),pq=q===0?3:q-1;
const LQ={anchor:iso(new Date(Date.UTC(y,pq*3,0))),end:iso(new Date(Date.UTC(y,pq*3+3,0))),label:`Q${pq+1} ${y}`};
const minus=m=>{const x=parseD(last);x.setUTCMonth(x.getUTCMonth()-m);return iso(x)};
const R={all:{anchor:dates[0],end:last},ytd:{anchor:(d.getUTCFullYear()-1)+'-12-31',end:last},q:{anchor:LQ.anchor,end:LQ.end},'1m':{anchor:minus(1),end:last}};
const win=k=>{const r=R[k];let b=0;for(let i=0;i<n0;i++)if(dates[i]<=r.anchor)b=i;let e=n0-1;for(let i=n0-1;i>=0;i--)if(dates[i]<=r.end){e=i;break}return{b,e}};
const valAt=(id,i)=>{const s=D.series[id];for(let k=i;k>=0;k--)if(s[k]!=null)return s[k];return null};
const perf=(id,k)=>{const{b,e}=win(k),v0=valAt(id,b),v1=valAt(id,e);return v0&&v1!=null?(v1/v0-1)*100:null};
const out={last,LQ,segments:{}};
for(const [s,ids] of Object.entries(D.segments)){out.segments[s]=ids.filter(i=>D.series[i]).map(id=>({id,name:D.companies[id].name,self:!!D.companies[id].self,index:!!D.companies[id].index,all:perf(id,'all'),ytd:perf(id,'ytd'),q:perf(id,'q'),m1:perf(id,'1m')}));}
// weekly-ish series for line chart (every 5th date)
const idx=[];for(let i=0;i<n0;i+=5)idx.push(i);if(idx[idx.length-1]!==n0-1)idx.push(n0-1);
out.lineDates=idx.map(i=>dates[i]);out.lines={};for(const id of Object.keys(D.series))out.lines[id]=idx.map(i=>{const v=valAt(id,i);return v==null?null:+(v/valAt(id,0)*100).toFixed(1)});
out.aalb=W.MV_AALB.rows;out.ev=W.MV_EV.rows;out.cal=W.MV_CAL;out.companies=D.companies;
fs.writeFileSync('data.json',JSON.stringify(out));
for(const s in out.segments){console.log('\n'+s);[...out.segments[s]].sort((a,b)=>b.all-a.all).forEach((r,i)=>console.log(i+1,r.name.padEnd(22),[r.all,r.ytd,r.q,r.m1].map(v=>v==null?'-':v.toFixed(1)).join('  ')))}
console.log(LQ,last);
const a=W.MV_AALB.rows;const p=a.map(r=>r[1]);console.log('aalb first',a[0],'last',a[a.length-1],'max',Math.max(...p),'min',Math.min(...p),'avgvol',Math.round(a.reduce((s,r)=>s+r[2],0)/a.length));
const hi=a.find(r=>r[1]===Math.max(...p)),lo=a.find(r=>r[1]===Math.min(...p));console.log(hi,lo);
