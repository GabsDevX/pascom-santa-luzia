(()=>{"use strict";
const by=id=>document.getElementById(id);
const root=by("program-list"),dialog=by("day-dialog");
const mk=(tag,text,cls)=>{const x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x};
const fmt=new Intl.DateTimeFormat("pt-BR",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"});
const dateObj=s=>new Date(s+"T12:00:00Z");
const iso=d=>d.toISOString().slice(0,10);
const short=s=>s.slice(8,10)+"/"+s.slice(5,7);
const shapes={"parish":"<path d=\"M12 3v5M9 5h6M5 21V12l7-5 7 5v9H5Zm5 0v-6h4v6\"/>","food":"<path d=\"M4 3v7m3-7v7m3-7v7M4 10c0 4 6 4 6 0M7 14v7M18 3c-3 2-4 5-4 9h4m0-9v18\"/>","training":"<path d=\"m2 9 10-5 10 5-10 5-10-5Zm4 2v6c4 3 8 3 12 0v-6M22 9v6\"/>","procession":"<path d=\"M12 3v18M5 9h14\"/>"};const chip=(t,c)=>{const e=mk("span",undefined,"event-chip "+c),icon=mk("span",undefined,"chip-icon");icon.setAttribute("aria-hidden","true");icon.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+shapes[c]+'</svg>';e.append(icon,mk("span",t,"chip-label"));return e};
let lastCell=null;
function detail(title,text){const e=mk("section",undefined,"day-detail");e.append(mk("h3",title),mk("p",text));return e}
function openDay(day,p,cell){if(lastCell)lastCell.classList.remove("selected");lastCell=cell;activeDate=day.date;cell.classList.add("selected");by("day-title").textContent=fmt.format(dateObj(day.date));const body=by("day-body");body.replaceChildren();
if(p)body.append(detail("Pastorais homenageadas / celebração",p));
if(day.date==="2026-12-01")body.append(detail("Orientação PASCOM","Sugestão: vestimenta preta e, para quem tiver, camisa da pastoral."));
if(day.note)body.append(detail("Observação",day.note));
const s=mk("section",undefined,"day-detail");s.append(mk("h3","Equipe PASCOM escalada"));for(const [role,people] of Object.entries(day.assignments)){if(!people.length)continue;s.append(mk("p",role,"role"),mk("p",people.join(", "),"people"))}body.append(s);
body.append(mk("p","Horários não informados na escala original.","hint"));if(typeof dialog.showModal==="function")dialog.showModal();else dialog.setAttribute("open","");}
function close(){if(typeof dialog.close==="function")dialog.close();else dialog.removeAttribute("open");if(lastCell)lastCell.focus()}
by("close-day").onclick=close;by("day-done").onclick=close;dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}});
let source=null,manual=false;
const media=matchMedia("(max-width: 700px)");
let mode=media.matches?"day":"calendar";let activeDate=null;
const calendarBtn=by("view-calendar"),agendaBtn=by("view-agenda"),dayBtn=by("view-day");
function setMode(m){mode=m;dayBtn.setAttribute("aria-pressed",String(m==="day"));by("calendar-legend").hidden=m!=="calendar";calendarBtn.setAttribute("aria-pressed",String(m==="calendar"));agendaBtn.setAttribute("aria-pressed",String(m==="agenda"));if(source)renderView()}
dayBtn.onclick=()=>{manual=true;setMode("day")};calendarBtn.onclick=()=>{manual=true;setMode("calendar")};agendaBtn.onclick=()=>{manual=true;setMode("agenda")};
if(media.addEventListener)media.addEventListener("change",e=>{if(!manual)setMode(e.matches?"day":"calendar")});
function labelsFor(day,p){const tags=[];if(p)tags.push([p,"parish"]);if(day.assignments["Barraca de comida"]?.length)tags.push(["Barraca PASCOM","food"]);if(day.assignments.Treinamento?.length)tags.push(["Treinamento","training"]);if(day.note==="Procissão")tags.push(["Procissão","procession"]);if(!tags.length)tags.push(["Missa e escala PASCOM","parish"]);return tags}
function isSpecial(day){return day.date==="2026-12-01"||day.note==="Procissão"}

const weekFmt=new Intl.DateTimeFormat("pt-BR",{weekday:"short",timeZone:"UTC"});
const fullWeekFmt=new Intl.DateTimeFormat("pt-BR",{weekday:"long",timeZone:"UTC"});
const monthFmt=new Intl.DateTimeFormat("pt-BR",{month:"short",timeZone:"UTC"});
function localDate(){return new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"2-digit",day:"2-digit",timeZone:"America/Bahia"}).format(new Date())}
function initialDate(ordered){const today=localDate();return ordered.find(x=>x>=today)||ordered[ordered.length-1]}
function serviceBlock(title,people,kind){
 const row=mk("div",undefined,"daily-service "+kind),symbol=mk("span",undefined,"service-symbol"),content=mk("div",undefined,"service-content");
 symbol.setAttribute("aria-hidden","true");symbol.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(shapes[kind]||'<path d="M4 6h16M4 12h16M4 18h16"/>')+'</svg>';
 content.append(mk("h4",title),mk("p",people.join(" · ")));row.append(symbol,content);return row
}
function renderDaily(){
 const {days,program,ordered}=source;if(!activeDate||!days.has(activeDate))activeDate=initialDate(ordered);
 const shell=mk("div",undefined,"daily-view"),nav=mk("div",undefined,"day-navigation"),prev=mk("button","‹","day-step"),next=mk("button","›","day-step"),position=mk("span",undefined,"day-position");
 prev.type=next.type="button";prev.setAttribute("aria-label","Dia anterior");next.setAttribute("aria-label","Próximo dia");nav.append(prev,position,next);
 const strip=mk("div",undefined,"date-strip");strip.setAttribute("role","group");strip.setAttribute("aria-label","Selecione o dia do Trezenário");const buttons=new Map();
 for(const key of ordered){const dt=dateObj(key),b=mk("button",undefined,"date-choice"+(isSpecial(days.get(key))?" special-date":""));b.type="button";b.setAttribute("aria-label",fmt.format(dt));b.append(mk("span",weekFmt.format(dt).replace(".",""),"choice-week"),mk("strong",String(dt.getUTCDate()).padStart(2,"0")),mk("span",monthFmt.format(dt).replace(".",""),"choice-month"));if(isSpecial(days.get(key)))b.append(mk("span","★","choice-star"));b.onclick=()=>select(key,true);buttons.set(key,b);strip.append(b)}
 const help=mk("p","Deslize as datas ou use as setas.","date-swipe-hint"),panel=mk("div",undefined,"daily-panel");panel.setAttribute("aria-live","polite");shell.append(nav,strip,help,panel);root.replaceChildren(shell);
 function select(key,scroll){
  if(!days.has(key))return;activeDate=key;const day=days.get(key),p=program.get(short(key)),idx=ordered.indexOf(key),dt=dateObj(key);
  for(const [id,b] of buttons)b.setAttribute("aria-pressed",String(id===key));prev.disabled=idx===0;next.disabled=idx===ordered.length-1;position.textContent="Dia "+(idx+1)+" de "+ordered.length;
  if(scroll){const b=buttons.get(key);strip.scrollTo({left:Math.max(0,b.offsetLeft-strip.offsetLeft-(strip.clientWidth-b.offsetWidth)/2),behavior:"auto"})}
  const top=mk("div",undefined,"daily-hero"+(isSpecial(day)?" featured":""));top.append(mk("span",fullWeekFmt.format(dt)+" · "+short(key),"daily-date"),mk("h3",p||(day.note==="Procissão"?"Procissão de Santa Luzia":"Missa"),"daily-title"));
  if(p)top.append(mk("span",key==="2026-11-30"?"Celebração de envio":"Pastorais homenageadas","daily-category"));else if(day.note==="Procissão")top.append(mk("span","Encerramento do Trezenário","daily-category"));
  panel.replaceChildren(top);
  if(key==="2026-12-01"){const n=mk("div",undefined,"daily-notice");n.append(mk("strong","Orientação PASCOM"),mk("p","Sugestão: vestimenta preta e, para quem tiver, camisa da pastoral."));panel.append(n)}
  if(day.note&&day.note!=="Procissão"){const n=mk("div",undefined,"daily-notice");n.append(mk("strong","Observação"),mk("p",day.note));panel.append(n)}
  const team=mk("section",undefined,"daily-team");team.append(mk("h3","Equipe PASCOM escalada"));const types={"Missa":"parish","Barraca de comida":"food","Treinamento":"training"};let count=0;
  for(const [role,people] of Object.entries(day.assignments)){if(!people.length)continue;team.append(serviceBlock(role,people,types[role]||"support"));count++}
  if(!count)team.append(mk("p","Nenhuma atribuição informada."));
  team.append(mk("p","Horários não informados na escala original.","daily-hint"));panel.append(team);
 }
 prev.onclick=()=>select(ordered[ordered.indexOf(activeDate)-1],true);next.onclick=()=>select(ordered[ordered.indexOf(activeDate)+1],true);select(activeDate,false);
 // When opened from a hidden section, wait for the first actual layout before centering.
 const align=()=>{const b=buttons.get(activeDate);if(strip.clientWidth&&b)strip.scrollLeft=Math.max(0,b.offsetLeft-strip.offsetLeft-(strip.clientWidth-b.offsetWidth)/2)};
 if(typeof ResizeObserver!=="undefined"){const observer=new ResizeObserver(()=>{if(strip.clientWidth){align();observer.disconnect()}});observer.observe(strip)}else align();
}

function renderView(){const {days,program,ordered}=source;lastCell=null;if(mode==="day"){renderDaily();return}
if(mode==="agenda"){const list=mk("div",undefined,"agenda-list");for(const key of ordered){const day=days.get(key),p=program.get(short(key)),date=dateObj(key),tags=labelsFor(day,p);const cell=mk("button",undefined,"agenda-card"+(isSpecial(day)?" special":""));cell.type="button";const dt=mk("span",undefined,"agenda-date");dt.append(mk("b",String(date.getUTCDate())),mk("small",key.slice(5,7)==="11"?"Nov":"Dez"));const info=mk("span",undefined,"agenda-content");info.append(mk("small",new Intl.DateTimeFormat("pt-BR",{weekday:"long",timeZone:"UTC"}).format(date)),mk("strong",p||(day.note==="Procissão"?"Procissão de Santa Luzia":"Missa e escala PASCOM")));const t=mk("span",undefined,"agenda-tags");for(const [label,color] of tags){if(p&&label===p||day.note==="Procissão"&&label==="Procissão")continue;t.append(chip(label,color))}if(t.childNodes.length)info.append(t);cell.append(dt,info,mk("span","›","agenda-arrow"));cell.setAttribute("aria-label",fmt.format(date)+" — "+tags.map(x=>x[0]).join("; "));cell.onclick=()=>openDay(day,p,cell);list.append(cell)}root.replaceChildren(list);return}
const start=dateObj(ordered[0]),end=dateObj(ordered[ordered.length-1]);start.setUTCDate(start.getUTCDate()-start.getUTCDay());end.setUTCDate(end.getUTCDate()+6-end.getUTCDay());const grid=mk("div",undefined,"week-grid");for(const w of ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"])grid.append(mk("div",w,"week-label"));for(let date=new Date(start);date<=end;date.setUTCDate(date.getUTCDate()+1)){const key=iso(date),day=days.get(key),p=program.get(short(key));const number=mk("span",String(date.getUTCDate()),"day-number");if(date.getUTCDate()===1||key===ordered[0])number.append(mk("span",date.getUTCMonth()===10?"nov":"dez","day-month"));if(!day){const blank=mk("div",undefined,"calendar-cell empty");blank.setAttribute("aria-hidden","true");grid.append(blank);continue}const cell=mk("button",undefined,"calendar-cell"+(isSpecial(day)?" special":""));cell.type="button";cell.append(number);const tags=labelsFor(day,p),icons=mk("span",undefined,"cell-events");for(const [label,color] of tags)icons.append(chip(label,color));cell.append(icons);if(isSpecial(day))cell.append(mk("span","★","special-mark"));cell.setAttribute("aria-label",fmt.format(dateObj(key))+" — "+tags.map(x=>x[0]).join("; "));cell.onclick=()=>openDay(day,p,cell);grid.append(cell)}root.replaceChildren(grid)}
(async()=>{try{const [p,s]=await Promise.all([PASCOM.program(),PASCOM.event()]);const program=new Map(p.program),days=new Map(s.days.map(d=>[d.date,d])),ordered=[...days.keys()].sort();source={program,days,ordered};by("calendar-range").textContent=short(ordered[0])+" a "+short(ordered[ordered.length-1]);setMode(mode)}catch(e){root.textContent="Não foi possível carregar a programação. Atualize a página.";console.error(e)}})();
})();