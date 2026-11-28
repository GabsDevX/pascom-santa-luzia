const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.resolve(__dirname,".."),dir=path.join(root,"calendarios");
const schedule=JSON.parse(fs.readFileSync(path.join(root,"data/trezenario-2026.json"),"utf8"));
const env={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,"js/core-v31.js"),"utf8"),env);
const api=env.window.PASCOM,names=[...new Set(schedule.days.flatMap(d=>Object.values(d.assignments).flat()))];
fs.mkdirSync(dir,{recursive:true});
const used=new Set();
for(const name of names){const slug=api.calendarSlug(name);if(!slug||used.has(slug))throw Error("Nome de calendário duplicado: "+slug);used.add(slug);const days=schedule.days.map(d=>({...d,tasks:Object.entries(d.assignments).filter(([,v])=>v.includes(name)).map(([role])=>role)})).filter(d=>d.tasks.length);fs.writeFileSync(path.join(dir,slug+".ics"),api.makeICS(schedule,name,days,new Date(schedule.updatedAt)));}
for(const file of fs.readdirSync(dir)){if(file.endsWith(".ics")&&!used.has(file.slice(0,-4)))fs.writeFileSync(path.join(dir,file),api.makeICS(schedule,file.slice(0,-4),[],new Date(schedule.updatedAt)));}
console.log("Calendários gerados: "+names.length);
