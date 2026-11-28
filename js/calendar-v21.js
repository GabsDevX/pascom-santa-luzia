(()=>{"use strict";
const by=id=>document.getElementById(id);
const root=by("program-list"),dialog=by("day-dialog");
const mk=(tag,text,cls)=>{const x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x};
const fmt=new Intl.DateTimeFormat("pt-BR",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"});
const dateObj=s=>new Date(s+"T12:00:00Z");
const iso=d=>d.toISOString().slice(0,10);
const short=s=>s.slice(8,10)+"/"+s.slice(5,7);
const chip=(t,c)=>mk("span",t,"event-chip "+c);
let lastCell=null;
function detail(title,text){const e=mk("section",undefined,"day-detail");e.append(mk("h3",title),mk("p",text));return e}
function openDay(day,p,cell){if(lastCell)lastCell.classList.remove("selected");lastCell=cell;cell.classList.add("selected");by("day-title").textContent=fmt.format(dateObj(day.date));const body=by("day-body");body.replaceChildren();
if(p)body.append(detail("Pastorais homenageadas / celebração",p));
if(day.date==="2026-12-01")body.append(detail("Orientação PASCOM","Sugestão: vestimenta preta e, para quem tiver, camisa da pastoral."));
if(day.note)body.append(detail("Observação",day.note));
const s=mk("section",undefined,"day-detail");s.append(mk("h3","Equipe PASCOM escalada"));for(const [role,people] of Object.entries(day.assignments)){if(!people.length)continue;s.append(mk("p",role,"role"),mk("p",people.join(", "),"people"))}body.append(s);
body.append(mk("p","Horários não informados na escala original.","hint"));if(typeof dialog.showModal==="function")dialog.showModal();else dialog.setAttribute("open","");}
function close(){if(typeof dialog.close==="function")dialog.close();else dialog.removeAttribute("open");if(lastCell)lastCell.focus()}
by("close-day").onclick=close;by("day-done").onclick=close;dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}});
let source=null,manual=false;
const media=matchMedia("(max-width: 700px)");
let mode=media.matches?"agenda":"calendar";
const calendarBtn=by("view-calendar"),agendaBtn=by("view-agenda");
function setMode(m){mode=m;calendarBtn.setAttribute("aria-pressed",String(m==="calendar"));agendaBtn.setAttribute("aria-pressed",String(m==="agenda"));if(source)renderView()}
calendarBtn.onclick=()=>{manual=true;setMode("calendar")};agendaBtn.onclick=()=>{manual=true;setMode("agenda")};
if(media.addEventListener)media.addEventListener("change",e=>{if(!manual)setMode(e.matches?"agenda":"calendar")});
function labelsFor(day,p){const tags=[];if(p)tags.push([p,"parish"]);if(day.assignments["Barraca de comida"]?.length)tags.push(["Barraca PASCOM","food"]);if(day.assignments.Treinamento?.length)tags.push(["Treinamento","training"]);if(day.note==="Procissão")tags.push(["Procissão","procession"]);if(!tags.length)tags.push(["Escala PASCOM","parish"]);return tags}
function isSpecial(day){return day.date==="2026-12-01"||day.note==="Procissão"}
function renderView(){const {days,program,ordered}=source;lastCell=null;
if(mode==="agenda"){const list=mk("div",undefined,"agenda-list");for(const key of ordered){const day=days.get(key),p=program.get(short(key)),date=dateObj(key),tags=labelsFor(day,p);const cell=mk("button",undefined,"agenda-card"+(isSpecial(day)?" special":""));cell.type="button";const dt=mk("span",undefined,"agenda-date");dt.append(mk("b",String(date.getUTCDate())),mk("small",key.slice(5,7)==="11"?"Nov":"Dez"));const info=mk("span",undefined,"agenda-content");info.append(mk("small",new Intl.DateTimeFormat("pt-BR",{weekday:"long",timeZone:"UTC"}).format(date)),mk("strong",p||(day.note==="Procissão"?"Procissão de Santa Luzia":"Missa e escala PASCOM")));const t=mk("span",undefined,"agenda-tags");for(const [label,color] of tags){if(p&&label===p||day.note==="Procissão"&&label==="Procissão")continue;t.append(chip(label,color))}if(t.childNodes.length)info.append(t);cell.append(dt,info,mk("span","›","agenda-arrow"));cell.setAttribute("aria-label",fmt.format(date)+" — "+tags.map(x=>x[0]).join("; "));cell.onclick=()=>openDay(day,p,cell);list.append(cell)}root.replaceChildren(list);return}
const start=dateObj(ordered[0]),end=dateObj(ordered[ordered.length-1]);start.setUTCDate(start.getUTCDate()-start.getUTCDay());end.setUTCDate(end.getUTCDate()+6-end.getUTCDay());const grid=mk("div",undefined,"week-grid");for(const w of ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"])grid.append(mk("div",w,"week-label"));for(let date=new Date(start);date<=end;date.setUTCDate(date.getUTCDate()+1)){const key=iso(date),day=days.get(key),p=program.get(short(key));const number=mk("span",String(date.getUTCDate()),"day-number");if(date.getUTCDate()===1||key===ordered[0])number.append(mk("span",date.getUTCMonth()===10?"nov":"dez","day-month"));if(!day){const blank=mk("div",undefined,"calendar-cell empty");blank.append(number);grid.append(blank);continue}const cell=mk("button",undefined,"calendar-cell"+(isSpecial(day)?" special":""));cell.type="button";cell.append(number);const tags=labelsFor(day,p);for(const [label,color] of tags)cell.append(chip(label,color));cell.setAttribute("aria-label",fmt.format(dateObj(key))+" — "+tags.map(x=>x[0]).join("; "));cell.onclick=()=>openDay(day,p,cell);grid.append(cell)}root.replaceChildren(grid)}
(async()=>{try{const [p,s]=await Promise.all(["data/central-2026.json","data/trezenario-2026.json"].map(u=>fetch(u,{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error(r.status);return r.json()})));const program=new Map(p.program),days=new Map(s.days.map(d=>[d.date,d])),ordered=[...days.keys()].sort();source={program,days,ordered};by("calendar-range").textContent=short(ordered[0])+" a "+short(ordered[ordered.length-1]);setMode(mode)}catch(e){root.textContent="Não foi possível carregar a programação. Atualize a página.";console.error(e)}})();
})();