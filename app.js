const views = ["chats","contacts","stories","settings"];
const toast = (message) => {
  const el = document.querySelector("#toast");
  el.textContent = message; el.classList.add("show");
  window.clearTimeout(toast.timer); toast.timer = window.setTimeout(()=>el.classList.remove("show"),2400);
};
function showView(name){
  if(!views.includes(name)) return;
  document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===`view-${name}`));
  document.querySelectorAll("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
  document.querySelector(".chat-layout")?.classList.remove("show-conversation");
}
document.querySelectorAll("[data-view]").forEach(button=>button.addEventListener("click",()=>showView(button.dataset.view)));

const chatData = {
  nexus:{name:"NEXUS TEAM",initial:"N",status:"Пространство проекта",color:"avatar-purple"},
  alex:{name:"Александр",initial:"А",status:"Личный чат · пример",color:"avatar-blue"},
  design:{name:"Дизайн / идеи",initial:"D",status:"Групповой чат · пример",color:"avatar-pink"}
};
document.querySelectorAll(".chat-row").forEach(row=>row.addEventListener("click",()=>{
  const data=chatData[row.dataset.chat]; if(!data)return;
  document.querySelectorAll(".chat-row").forEach(r=>r.classList.toggle("selected",r===row));
  document.querySelector("#conversation-name").textContent=data.name;
  document.querySelector("#conversation-status").textContent=data.status;
  const avatar=document.querySelector("#conversation-avatar"); avatar.textContent=data.initial; avatar.className=`avatar ${data.color}`;
  const layout=document.querySelector(".chat-layout"); if(window.innerWidth<=650)layout.classList.add("show-conversation");
}));
document.querySelector("#chat-search").addEventListener("input",e=>{
  const q=e.target.value.toLocaleLowerCase("ru");
  document.querySelectorAll(".chat-row").forEach(row=>row.hidden=!row.innerText.toLocaleLowerCase("ru").includes(q));
});
document.querySelector("#contact-search").addEventListener("input",e=>{
  const q=e.target.value.toLocaleLowerCase("ru");
  document.querySelectorAll(".person-row").forEach(row=>row.hidden=!row.innerText.toLocaleLowerCase("ru").includes(q));
});
document.querySelector("#new-chat").addEventListener("click",()=>toast("Создание чата станет доступно после подключения Firebase."));
document.querySelector("#add-contact").addEventListener("click",()=>toast("Поиск пользователей подключим вместе с системой аккаунтов."));
document.querySelector("#add-story").addEventListener("click",()=>toast("Публикация историй появится на этапе медиа."));
document.querySelector("#story-own").addEventListener("click",()=>toast("Загрузка историй пока не подключена."));
document.querySelector("#composer").addEventListener("submit",e=>e.preventDefault());

const root=document.documentElement;
const theme=document.querySelector("#theme-select"), accent=document.querySelector("#accent-select"), font=document.querySelector("#font-select");
function applyLocalSettings(){
  try{
    const saved=JSON.parse(localStorage.getItem("nexus-ui")||"{}");
    theme.value=saved.theme||"dark"; accent.value=saved.accent||"#9b6cff"; font.value=saved.font||"16";
    root.dataset.theme=theme.value; root.style.setProperty("--accent",accent.value); root.style.fontSize=`${font.value}px`;
  }catch{root.dataset.theme="dark";}
}
function saveLocalSettings(){
  root.dataset.theme=theme.value; root.style.setProperty("--accent",accent.value); root.style.fontSize=`${font.value}px`;
  localStorage.setItem("nexus-ui",JSON.stringify({theme:theme.value,accent:accent.value,font:font.value}));
}
[theme,accent,font].forEach(el=>el.addEventListener("change",saveLocalSettings));
applyLocalSettings();

if("serviceWorker" in navigator && location.protocol!=="file:"){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));
}
