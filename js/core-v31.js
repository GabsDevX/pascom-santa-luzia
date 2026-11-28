"use strict";
window.PASCOM=(()=>{
  const config={eventPath:"data/trezenario-2026.json",programPath:"data/central-2026.json",pix:"13682919003501",
    recipients:{convites:{name:"Diego Barros — responsável pelos convites",phone:"5573999790124",display:"(73) 99979-0124"},doacoes:{name:"Coordenação PASCOM — Layla Camylla",phone:"5573998311911",display:"(73) 99831-1911"},permutas:{name:"Coordenação PASCOM — Layla Camylla",phone:"5573998311911",display:"(73) 99831-1911"}}};
  const requests=new Map();
  function load(path){if(!requests.has(path))requests.set(path,fetch(path,{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json()}));return requests.get(path)}
  const dateText=s=>s.slice(8,10)+"/"+s.slice(5,7);
  const getAssignments=(days,n)=>days.flatMap(d=>Object.entries(d.assignments).filter(([,v])=>v.includes(n)).map(([role])=>({date:d.date,role})));
  const key=a=>a.date+"|"+a.role;
  function validateSwap(days,from,to,original,returned){
    const errors=[],warnings=[];
    const own=getAssignments(days,from),other=getAssignments(days,to);
    if(!from||!to||from===to)errors.push("Escolha dois integrantes diferentes.");
    if(!own.some(a=>key(a)===original))errors.push("A atividade original não consta na escala do solicitante.");
    if(returned&&!other.some(a=>key(a)===returned))errors.push("A contrapartida não consta na escala do substituto.");
    if(other.some(a=>key(a)===original))errors.push("O substituto já está escalado nessa mesma atividade.");
    if(returned&&own.some(a=>key(a)===returned))errors.push("O solicitante já está escalado na atividade de contrapartida.");
    if(original&&other.some(a=>a.date===original.split("|")[0]&&key(a)!==returned&&key(a)!==original))warnings.push("O substituto tem outra atividade na data original.");
    if(returned&&own.some(a=>a.date===returned.split("|")[0]&&key(a)!==original&&key(a)!==returned))warnings.push("O solicitante tem outra atividade na data da contrapartida.");
    return {errors,warnings};
  }
  const esc=s=>String(s).replace(/\\/g,"\\\\").replace(/\r\n|\r|\n/g,"\\n").replace(/;/g,"\\;").replace(/,/g,"\\,");
  const bytes=c=>{const n=c.codePointAt(0);return n<128?1:n<2048?2:n<65536?3:4};
  function fold(line){let out="",n=0;for(const ch of line){const b=bytes(ch);if(n+b>75){out+="\r\n ";n=1}out+=ch;n+=b}return out}
  const compact=d=>d.replace(/-/g,"");
  function nextDay(d){const x=new Date(d+"T12:00:00Z");x.setUTCDate(x.getUTCDate()+1);return x.toISOString().slice(0,10)}
  function makeICS(event,name,days,now=new Date()){
    const stamp=now.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/,"Z");
    const slug=name.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-");
    const lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//PASCOM Santa Luzia//Central de Escalas//PT-BR","CALSCALE:GREGORIAN","METHOD:PUBLISH","X-WR-CALNAME:"+esc("PASCOM — "+name)];
    for(const d of days){lines.push("BEGIN:VEVENT","UID:"+event.id+"-"+slug+"-"+d.date+"@pascom-santa-luzia","DTSTAMP:"+stamp,"SEQUENCE:"+Number(event.revision||1),"DTSTART;VALUE=DATE:"+compact(d.date),"DTEND;VALUE=DATE:"+compact(nextDay(d.date)),"SUMMARY:"+esc("PASCOM — "+d.tasks.join(" / ")),"DESCRIPTION:"+esc(event.title+"\nIntegrante: "+name+"\n"+(d.note?d.note+"\n":"")+"Horários não informados. Confira a escala atual em https://gabsdevx.github.io/pascom-santa-luzia/"),"TRANSP:TRANSPARENT","END:VEVENT")}
    lines.push("END:VCALENDAR");return lines.map(fold).join("\r\n")+"\r\n";
  }
  const calendarSlug=name=>name.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  const calendarFeed=name=>"https://gabsdevx.github.io/pascom-santa-luzia/calendarios/"+calendarSlug(name)+".ics";
  function googleCalendar(event,name,day){
    const params=new URLSearchParams({action:"TEMPLATE",text:"PASCOM — "+day.tasks.join(" / "),dates:compact(day.date)+"/"+compact(nextDay(day.date)),details:event.title+"\nIntegrante: "+name+"\n"+(day.note?day.note+"\n":"")+"Horários a confirmar. Confira a escala oficial: https://gabsdevx.github.io/pascom-santa-luzia/"});
    return "https://calendar.google.com/calendar/render?"+params.toString();
  }
  const recipientFor=module=>config.recipients[module]||null;
  const whatsapp=(module,message)=>{const r=recipientFor(module);if(!r)throw Error("Destinatário não configurado");return "https://wa.me/"+r.phone+"?text="+encodeURIComponent(message)};
  return {config,event:()=>load(config.eventPath),program:()=>load(config.programPath),dateText,getAssignments,validateSwap,makeICS,calendarSlug,calendarFeed,googleCalendar,recipientFor,whatsapp};
})();