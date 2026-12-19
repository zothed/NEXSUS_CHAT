const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const toast=msg=>{const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("show"),2300)};
const modal=(title,text)=>{$("#modal-title").textContent=title;$("#modal-text").textContent=text;$("#modal").classList.add("show")};
$("#modal-close").onclick=$("#modal-ok").onclick=()=>$("#modal").classList.remove("show");
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")$("#modal").classList.remove("show")});
function view(name){$$(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+name));$$("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===name));$(".chat-workspace")?.classList.remove("show-conversation")}
$$("[data-view]").forEach(b=>b.addEventListener("click",()=>view(b.dataset.view)));
const chats={nexus:["NEXUS COMMUNITY","N","сообщество · 128 участников","av-nexus"],maria:["Мария","М","была недавно","av-maria"],alex:["Александр","А","онлайн","av-alex"],design:["Дизайн / идеи","D","группа · 8 участников","av-group"],saved:["Избранное","▣","личное хранилище","av-saved"]};
$$(".chat-item").forEach(b=>b.onclick=()=>{const d=chats[b.dataset.chat];$$(".chat-item").forEach(x=>x.classList.toggle("selected",x===b));$("#active-name").textContent=d[0];$("#active-status").textContent=d[2];$("#active-avatar").textContent=d[1];$("#active-avatar").className="avatar "+d[3];$(".chat-workspace").classList.add("show-conversation")});
$("#chat-search").oninput=e=>{$$(".chat-item").forEach(x=>x.hidden=!x.innerText.toLowerCase().includes(e.target.value.toLowerCase()))};
$$(".filter").forEach(b=>b.onclick=()=>{$$(".filter").forEach(x=>x.classList.toggle("active",x===b));$$(".chat-item").forEach(x=>x.hidden=b.dataset.filter==="groups"?!["design","nexus"].includes(x.dataset.chat):b.dataset.filter==="personal"?["design","nexus"].includes(x.dataset.chat):false)});
$("#people-search").oninput=e=>{$$(".person-card").forEach(x=>x.hidden=!x.innerText.toLowerCase().includes(e.target.value.toLowerCase()))};
const pop=(t,m)=>modal(t,m);
["#compose","#add-contact","#invite"].forEach(s=>$(s)?.addEventListener("click",()=>pop("Пока в разработке","Поиск пользователей, создание чатов и отправка приглашений заработают после подключения Firebase.")));
["#create-story","#my-story"].forEach(s=>$(s)?.addEventListener("click",()=>pop("Истории","Загрузка фотографий и видео будет добавлена после подключения Firebase Storage.")));
$("#story-learn").onclick=()=>pop("Как работают истории","Ты сможешь публиковать фото и видео, выбирать аудиторию и видеть список просмотров. Истории будут автоматически истекать."));
$("#profile-open").onclick=$("#mobile-profile").onclick=()=>pop("Профиль пользователя","Профили и уникальные @username появятся после подключения Firebase Authentication.");
$("#chat-details").onclick=()=>pop("Информация о чате","Участники, медиа, закреплённые сообщения и настройки группы будут подключены на следующих этапах.");
$("#attach").onclick=()=>pop("Вложения","Отправка фотографий, видео и документов появится после реализации Storage и проверки типов файлов.");
$("#filter-btn").onclick=()=>toast("Выбери фильтр: Все, Личные или Группы.");
$$("[data-toast]").forEach(b=>b.onclick=()=>toast(b.dataset.toast));
$$(".setting-tab").forEach(b=>b.onclick=()=>{const key=b.dataset.setting;$$(".setting-tab").forEach(x=>x.classList.toggle("active",x===b));$$(".setting-panel").forEach(x=>x.classList.toggle("active",x.id==="setting-"+key))});
const root=document.documentElement;
function load(){let s={};try{s=JSON.parse(localStorage.getItem("nexus-full-ui")||"{}")}catch{};root.dataset.theme=s.theme||"dark";root.style.setProperty("--accent",s.accent||"#a77aff");root.style.setProperty("--font",(s.font||16)+"px");$("#font-size").value=s.font||16;$("#font-value").textContent=(s.font||16)+" px";$("#animations").checked=s.animations!==false;$$(".theme-choice").forEach(x=>x.classList.toggle("active",x.dataset.theme===root.dataset.theme));$$(".swatch").forEach(x=>x.classList.toggle("selected",x.dataset.color===(s.accent||"#a77aff")))}
function save(){const s={theme:root.dataset.theme||"dark",accent:getComputedStyle(root).getPropertyValue("--accent").trim(),font:$("#font-size").value,animations:$("#animations").checked};localStorage.setItem("nexus-full-ui",JSON.stringify(s));$("#font-value").textContent=s.font+" px";root.style.setProperty("--font",s.font+"px");root.classList.toggle("no-motion",!s.animations)}
$$(".theme-choice").forEach(b=>b.onclick=()=>{root.dataset.theme=b.dataset.theme;save();$$(".theme-choice").forEach(x=>x.classList.toggle("active",x===b))});
$$(".swatch").forEach(b=>b.onclick=()=>{root.style.setProperty("--accent",b.dataset.color);$$(".swatch").forEach(x=>x.classList.toggle("selected",x===b));save()});
$("#custom-color").oninput=e=>{root.style.setProperty("--accent",e.target.value);save()};
$("#font-size").oninput=save;$("#animations").onchange=save;load();
if("serviceWorker"in navigator&&location.protocol!=="file:")addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));
