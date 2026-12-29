import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";
import { firebaseConfig } from "./firebase-config.js";

const fallback={titulo:"Tecnologia que simplifica o seu dia.",descricao:"Descubra aplicativos, ferramentas digitais e conteúdos que ajudam você a aproveitar melhor a tecnologia — tudo em um só lugar.",itens:[]};
const escapeHTML=s=>String(s??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=id=>document.getElementById(id);
let filtro="todos";
const search=$("search");
function render(data){
  const titulo=data?.titulo||fallback.titulo, descricao=data?.descricao||fallback.descricao;
  $("heroTitle").textContent=titulo; $("heroText").textContent=descricao;
  const icons={apps:"▣",ferramentas:"✧",tutoriais:"⌘",servicos:"◈"},colors={apps:"",ferramentas:"violet",tutoriais:"orange",servicos:"green"},labels={apps:"APLICATIVOS",ferramentas:"FERRAMENTAS",tutoriais:"TUTORIAIS",servicos:"SERVIÇOS"};
  const itens=Array.isArray(data?.itens)?data.itens:[];
  $("cards").innerHTML=itens.map(it=>`<article class="card" data-category="${escapeHTML(it.categoria)}" data-search="${escapeHTML((it.titulo||"")+" "+(it.descricao||""))}"><div class="cardtop"><div class="appicon ${colors[it.categoria]||""}">${escapeHTML(it.icone||icons[it.categoria]||"✦")}</div><span class="tag">${escapeHTML(it.etiqueta||labels[it.categoria]||"RECURSO")}</span></div><h3>${escapeHTML(it.titulo||"Recurso")}</h3><p>${escapeHTML(it.descricao||"")}</p><a href="${escapeHTML(it.url||"#")}" ${it.url?"target=\"_blank\" rel=\"noopener noreferrer\"":""}>${escapeHTML(it.acao||"Conhecer recurso")} →</a></article>`).join("");
  filtrar();
}
function filtrar(){let termo=search.value.trim().toLocaleLowerCase("pt-BR"),n=0;document.querySelectorAll(".card").forEach(c=>{let ok=(filtro==="todos"||c.dataset.category===filtro)&&(!termo||(c.dataset.search+" "+c.textContent).toLocaleLowerCase("pt-BR").includes(termo));c.hidden=!ok;if(ok)n++});$("empty").style.display=n?"none":"block"}
$("year").textContent=new Date().getFullYear();
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");filtro=b.dataset.filter;filtrar()}));search.addEventListener("input",filtrar);
document.querySelectorAll(".question").forEach(b=>b.addEventListener("click",()=>{let p=b.parentElement,open=p.classList.toggle("open");b.setAttribute("aria-expanded",String(open));b.lastElementChild.textContent=open?"−":"＋"}));
const menu=$("menu"),links=$("links");menu.addEventListener("click",()=>{links.classList.toggle("open");menu.textContent=links.classList.contains("open")?"✕":"☰"});links.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{links.classList.remove("open");menu.textContent="☰"}));
render(fallback);
const configured=firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith("COLE_") && firebaseConfig.databaseURL && !firebaseConfig.databaseURL.includes("SEU_PROJETO");
if(configured){try{const app=initializeApp(firebaseConfig),db=getDatabase(app);onValue(ref(db,"lucasapps/content"),snap=>{if(snap.exists())render(snap.val());});}catch(e){console.error("Firebase indisponível; exibindo conteúdo padrão.",e)}}
