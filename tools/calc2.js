// adds daily series + 30-day window to data.json
const fs=require('fs'),vm=require('vm');const W={};vm.createContext(W);
vm.runInContext(fs.readFileSync('/home/user/market-view/mv-data.js','utf8').replace(/window\./g,'this.'),W);
const D=W.MV,dates=D.dates,n0=dates.length,last=dates[n0-1];
const valAt=(id,i)=>{const s=D.series[id];for(let k=i;k>=0;k--)if(s[k]!=null)return s[k];return null};
const x=new Date(last+'T00:00:00Z');x.setUTCMonth(x.getUTCMonth()-1);const a1=x.toISOString().slice(0,10);
let b=0;for(let i=0;i<n0;i++)if(dates[i]<=a1)b=i;
const out=JSON.parse(fs.readFileSync('data.json'));
out.daily={dates,series:{}};out.m1={dates:dates.slice(b),series:{}};
for(const id of Object.keys(D.series)){const v0=valAt(id,0),vb=valAt(id,b);
 out.daily.series[id]=dates.map((_,i)=>+(valAt(id,i)/v0*100).toFixed(2));
 out.m1.series[id]=dates.slice(b).map((_,k)=>+(valAt(id,b+k)/vb*100).toFixed(2));}
fs.writeFileSync('data.json',JSON.stringify(out));console.log(b,dates[b],out.m1.dates.length);
