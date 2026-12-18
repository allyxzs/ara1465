// pagina.ts — trilingual treaty-scroll desk (EN default, PT, ES).
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.
// The not-legal-advice disclaimer is a visible banner, not fine print.
import { DISCLAIMER, FLAGS, TRATADOS } from "./tratados.ts";

export const DICIONARIOS = {
  en: {
    title: "Space Law Notebook",
    subtitle: "The five UN space treaties and the Artemis Accords, unrolled on one desk: principles, articles and a scenario checker.",
    desk: "Treaty scroll desk · local only",
    disclaimerTitle: "Educational — not legal advice",
    disclaimer: DISCLAIMER.en,
    statInstruments: "Instruments on the desk",
    statBinding: "Binding treaties",
    statNonBinding: "Non-binding accords",
    statSpan: "Scroll span",
    scrollTitle: "The treaty scroll",
    scrollHint: "Solid seals are binding treaties; the dashed seal is the non-binding Artemis Accords. Tap a seal to jump to its card.",
    treatiesTitle: "Instruments and key principles",
    principles: "Key principles",
    binding: "Binding treaty",
    nonBinding: "Non-binding",
    scenarioTitle: "Scenario checker",
    scenarioHint: "Tick what your fictional mission does; the notebook points to the instruments and articles worth reading first. Nothing leaves this machine.",
    flag_launch: "Launch",
    flagHint_launch: "A state or company puts an object into space",
    flag_debris: "Orbital debris",
    flagHint_debris: "Fragments are created or left in orbit",
    flag_asteroidMining: "Asteroid mining",
    flagHint_asteroidMining: "Extracting resources from a celestial body",
    flag_crewInDanger: "Crew in danger",
    flagHint_crewInDanger: "Astronauts in distress or emergency landing",
    flag_thirdPartyDamage: "Damage to third parties",
    flagHint_thirdPartyDamage: "A space object harms people or property",
    flag_objectRegistration: "Object registration",
    flagHint_objectRegistration: "Registering a launched object",
    flag_weaponsInOrbit: "Weapons in orbit",
    flagHint_weaponsInOrbit: "Weapons stationed or tested in space",
    flag_celestialClaim: "Claiming a celestial body",
    flagHint_celestialClaim: "Sovereignty or ownership over Moon/asteroid land",
    assess: "Check scenario",
    loadDemo: "Load demo scenario",
    clear: "Clear flags",
    selected: "flags selected",
    resultTitle: "Read these articles",
    noFlags: "No flags ticked yet — choose at least one activity above, or load the demo scenario.",
    core: "Core",
    related: "Related",
    summaryLine: "{flags} flags · {notes} article notes ({core} core) · {treaties} instruments involved",
    error: "Could not check the scenario. Try again.",
    limits: "Honest limits: summaries are simplified and party status changes over time. This notebook explains the map of space law; it does not interpret your case, predict outcomes or replace the official treaty texts.",
    footer: "ARA 1465 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Caderno de Direito Espacial",
    subtitle: "Os cinco tratados espaciais da ONU e os Acordos Artemis, desenrolados numa mesa só: princípios, artigos e um verificador de cenário.",
    desk: "Mesa de pergaminhos de tratados · só local",
    disclaimerTitle: "Educacional — não é aconselhamento jurídico",
    disclaimer: DISCLAIMER.pt,
    statInstruments: "Instrumentos na mesa",
    statBinding: "Tratados vinculantes",
    statNonBinding: "Acordos não vinculantes",
    statSpan: "Extensão do pergaminho",
    scrollTitle: "O pergaminho dos tratados",
    scrollHint: "Selos sólidos são tratados vinculantes; o selo tracejado são os Acordos Artemis, não vinculantes. Toque num selo para ir ao cartão dele.",
    treatiesTitle: "Instrumentos e princípios-chave",
    principles: "Princípios-chave",
    binding: "Tratado vinculante",
    nonBinding: "Não vinculante",
    scenarioTitle: "Verificador de cenário",
    scenarioHint: "Marque o que a sua missão fictícia faz; o caderno aponta os instrumentos e artigos para ler primeiro. Nada sai desta máquina.",
    flag_launch: "Lançamento",
    flagHint_launch: "Um Estado ou empresa põe um objeto no espaço",
    flag_debris: "Detritos orbitais",
    flagHint_debris: "Fragmentos são criados ou deixados em órbita",
    flag_asteroidMining: "Mineração de asteroide",
    flagHint_asteroidMining: "Extrair recursos de um corpo celeste",
    flag_crewInDanger: "Tripulação em perigo",
    flagHint_crewInDanger: "Astronautas em perigo ou pouso de emergência",
    flag_thirdPartyDamage: "Dano a terceiros",
    flagHint_thirdPartyDamage: "Um objeto espacial fere pessoas ou bens",
    flag_objectRegistration: "Registro de objeto",
    flagHint_objectRegistration: "Registrar um objeto lançado",
    flag_weaponsInOrbit: "Armas em órbita",
    flagHint_weaponsInOrbit: "Armas estacionadas ou testadas no espaço",
    flag_celestialClaim: "Reivindicar um corpo celeste",
    flagHint_celestialClaim: "Soberania ou propriedade sobre solo da Lua/asteroide",
    assess: "Verificar cenário",
    loadDemo: "Carregar cenário da demo",
    clear: "Limpar flags",
    selected: "flags selecionadas",
    resultTitle: "Leia estes artigos",
    noFlags: "Nenhuma flag marcada ainda — escolha ao menos uma atividade acima, ou carregue o cenário da demo.",
    core: "Central",
    related: "Relacionado",
    summaryLine: "{flags} flags · {notes} notas de artigos ({core} centrais) · {treaties} instrumentos envolvidos",
    error: "Não foi possível verificar o cenário. Tente de novo.",
    limits: "Limites honestos: os resumos são simplificados e o status de parte muda com o tempo. Este caderno explica o mapa do direito espacial; não interpreta o seu caso, não prevê desfechos nem substitui os textos oficiais dos tratados.",
    footer: "ARA 1465 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Cuaderno de Derecho Espacial",
    subtitle: "Los cinco tratados espaciales de la ONU y los Acuerdos Artemis, desenrollados en una sola mesa: principios, artículos y un verificador de escenario.",
    desk: "Mesa de pergaminos de tratados · solo local",
    disclaimerTitle: "Educativo — no es asesoramiento jurídico",
    disclaimer: DISCLAIMER.es,
    statInstruments: "Instrumentos en la mesa",
    statBinding: "Tratados vinculantes",
    statNonBinding: "Acuerdos no vinculantes",
    statSpan: "Extensión del pergamino",
    scrollTitle: "El pergamino de los tratados",
    scrollHint: "Los sellos sólidos son tratados vinculantes; el sello discontinuo son los Acuerdos Artemis, no vinculantes. Toca un sello para ir a su tarjeta.",
    treatiesTitle: "Instrumentos y principios clave",
    principles: "Principios clave",
    binding: "Tratado vinculante",
    nonBinding: "No vinculante",
    scenarioTitle: "Verificador de escenario",
    scenarioHint: "Marca lo que hace tu misión ficticia; el cuaderno señala los instrumentos y artículos para leer primero. Nada sale de esta máquina.",
    flag_launch: "Lanzamiento",
    flagHint_launch: "Un Estado o empresa pone un objeto en el espacio",
    flag_debris: "Desechos orbitales",
    flagHint_debris: "Se crean o se dejan fragmentos en órbita",
    flag_asteroidMining: "Minería de asteroides",
    flagHint_asteroidMining: "Extraer recursos de un cuerpo celeste",
    flag_crewInDanger: "Tripulación en peligro",
    flagHint_crewInDanger: "Astronautas en peligro o aterrizaje de emergencia",
    flag_thirdPartyDamage: "Daño a terceros",
    flagHint_thirdPartyDamage: "Un objeto espacial daña personas o bienes",
    flag_objectRegistration: "Registro de objeto",
    flagHint_objectRegistration: "Registrar un objeto lanzado",
    flag_weaponsInOrbit: "Armas en órbita",
    flagHint_weaponsInOrbit: "Armas estacionadas o probadas en el espacio",
    flag_celestialClaim: "Reivindicar un cuerpo celeste",
    flagHint_celestialClaim: "Soberanía o propiedad sobre suelo de la Luna/asteroide",
    assess: "Verificar escenario",
    loadDemo: "Cargar escenario de la demo",
    clear: "Limpiar indicadores",
    selected: "indicadores seleccionados",
    resultTitle: "Lee estos artículos",
    noFlags: "Ningún indicador marcado aún — elige al menos una actividad arriba, o carga el escenario de la demo.",
    core: "Central",
    related: "Relacionado",
    summaryLine: "{flags} indicadores · {notes} notas de artículos ({core} centrales) · {treaties} instrumentos implicados",
    error: "No se pudo verificar el escenario. Inténtalo de nuevo.",
    limits: "Límites honestos: los resúmenes son simplificados y el estatus de parte cambia con el tiempo. Este cuaderno explica el mapa del derecho espacial; no interpreta tu caso, no predice resultados ni sustituye los textos oficiales de los tratados.",
    footer: "ARA 1465 · se ejecuta solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
};

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/<\//g, "<\\/");
  const tratadosJson = JSON.stringify(TRATADOS).replace(/<\//g, "<\\/");
  const flagsJson = JSON.stringify(FLAGS);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1465 · Space Law Notebook</title>
<style>
:root{--bg:#100c06;--panel:rgba(38,29,16,.72);--panel2:rgba(56,43,22,.78);--line:#4a3f28;--text:#f3ead2;--muted:#b3a582;--accent:#d6c48f;--accent2:#a68d54;--ink:#241c0e}
*{box-sizing:border-box}html,body{margin:0;padding:0}
body{background:radial-gradient(900px 480px at 85% -10%,rgba(214,196,143,.20),transparent 60%),radial-gradient(760px 460px at -10% 30%,rgba(166,141,84,.14),transparent 60%),var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:26px 18px 44px}
header{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start;justify-content:space-between}
.brand{display:flex;gap:16px;align-items:flex-start;min-width:min(100%,320px);flex:1}
.sealmark{flex:0 0 auto;width:62px;height:62px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#efe0b4,var(--accent) 55%,var(--accent2));display:grid;place-items:center;color:var(--ink);font-size:28px;box-shadow:0 8px 26px rgba(214,196,143,.35),inset 0 0 0 3px rgba(36,28,14,.35)}
h1{margin:0;font-size:clamp(26px,4.4vw,40px);line-height:1.08}
h1 .n{color:var(--accent)}
.sub{margin:7px 0 10px;color:var(--muted);max-width:640px;line-height:1.5}
.pill{display:inline-block;padding:5px 13px;border:1px solid var(--line);border-radius:999px;color:var(--accent);font-size:12.5px;font-weight:700;letter-spacing:.04em;background:var(--panel)}
.langs{display:flex;gap:4px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:4px;backdrop-filter:blur(10px)}
.langs button{border:0;background:transparent;color:var(--muted);font-weight:800;padding:7px 15px;border-radius:999px;cursor:pointer;font-size:14px}
.langs button.on{background:var(--accent);color:var(--ink)}
.disclaimer{margin:20px 0 4px;border:1.5px solid var(--accent);border-radius:18px;padding:15px 18px;background:linear-gradient(120deg,rgba(214,196,143,.18),rgba(214,196,143,.05));line-height:1.55}
.disclaimer b{display:block;color:var(--accent);letter-spacing:.05em;text-transform:uppercase;font-size:13px;margin-bottom:4px}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:14px;margin:20px 0 6px}
.stat{background:linear-gradient(160deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:20px;padding:16px 18px;backdrop-filter:blur(10px)}
.stat .v{font-size:42px;font-weight:850;line-height:1;color:var(--accent)}
.stat .k{color:var(--muted);margin-top:6px;font-size:13.5px}
h2{margin:30px 0 6px;font-size:clamp(20px,3vw,27px)}
.hint{color:var(--muted);margin:0 0 14px;line-height:1.55;max-width:820px}
.scrolldesk{border:1px solid var(--line);border-radius:24px;background:linear-gradient(90deg,#171208,#2a2010 50%,#171208);overflow-x:auto;overflow-y:hidden;box-shadow:inset 0 0 60px rgba(0,0,0,.55)}
.scrollinner{position:relative;min-width:680px;height:252px}
.scrollinner:before{content:"";position:absolute;left:4%;right:4%;top:50%;height:3px;border-radius:99px;background:linear-gradient(90deg,transparent,var(--accent),transparent)}
.seal{position:absolute;top:50%;transform:translate(-50%,-50%);width:56px;height:56px;border-radius:50%;border:2px solid #8a7648;background:radial-gradient(circle at 35% 30%,#efe0b4,var(--accent) 55%,var(--accent2));color:var(--ink);font-size:21px;cursor:pointer;display:grid;place-items:center;box-shadow:0 6px 20px rgba(0,0,0,.5)}
.seal.hollow{background:rgba(16,12,6,.65);border:2px dashed var(--accent);color:var(--accent)}
.seal:hover,.seal:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.seallab{position:absolute;transform:translateX(-50%);width:150px;text-align:center;pointer-events:none}
.seallab .y{color:var(--accent);font-weight:850;font-size:20px}
.seallab .nm{font-weight:700;font-size:13.5px;line-height:1.25}
.seallab .kd{color:var(--muted);font-size:11.5px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));gap:14px}
.card{background:linear-gradient(160deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:20px;padding:18px;backdrop-filter:blur(10px);scroll-margin-top:18px}
.card.flash{border-color:var(--accent);box-shadow:0 0 0 2px rgba(214,196,143,.55)}
.card .yr{color:var(--accent);font-weight:850;font-size:30px;line-height:1}
.badge{display:inline-block;padding:3px 11px;border-radius:999px;font-size:11.5px;font-weight:800;border:1px solid var(--accent2);color:var(--accent);margin-left:9px;vertical-align:middle}
.badge.nb{border-style:dashed;color:var(--muted)}
.card .name{font-size:19px;font-weight:780;margin:7px 0 5px;overflow-wrap:anywhere}
.card .focus{color:var(--muted);line-height:1.5;margin:0 0 10px}
.card h3{margin:0 0 6px;font-size:12.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.card ul{margin:0;padding-left:18px;line-height:1.55;font-size:14px}
.card li{margin:5px 0}
.desk{display:grid;grid-template-columns:minmax(min(100%,300px),5fr) minmax(min(100%,300px),7fr);gap:14px;align-items:start}
.panel{background:linear-gradient(160deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:20px;padding:18px;backdrop-filter:blur(10px)}
.flags{display:flex;flex-direction:column;gap:9px}
.flag{display:flex;gap:11px;align-items:flex-start;border:1px solid var(--line);border-radius:14px;padding:11px 13px;cursor:pointer;background:rgba(16,12,6,.4)}
.flag input{width:19px;height:19px;accent-color:var(--accent);margin-top:2px;flex:0 0 auto}
.flag b{display:block}
.flag span{color:var(--muted);font-size:13px;line-height:1.4}
.flag.on{border-color:var(--accent);background:rgba(214,196,143,.12)}
.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:15px}
.btn{background:var(--accent);color:var(--ink);border:0;border-radius:999px;padding:11px 22px;font-weight:850;cursor:pointer;font-size:15px}
.btn.ghost{background:transparent;color:var(--accent);border:1px solid var(--accent2)}
.selcount{color:var(--muted);font-size:13.5px}
.finding{border:1px solid var(--line);border-left:5px solid var(--accent2);border-radius:14px;padding:12px 15px;margin:10px 0;background:rgba(16,12,6,.4);line-height:1.55}
.finding.core{border-left-color:var(--accent)}
.finding .head{display:flex;flex-wrap:wrap;gap:7px 11px;align-items:baseline}
.finding .yr2{color:var(--accent);font-weight:850;font-size:19px}
.finding .art{font-weight:800}
.finding .rel{font-size:11.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;border:1px solid var(--line);border-radius:999px;padding:2px 9px;color:var(--muted)}
.finding.core .rel{color:var(--ink);background:var(--accent);border-color:var(--accent)}
.finding p{margin:6px 0 0;color:var(--muted)}
.summaryline{font-weight:750;color:var(--accent);line-height:1.5}
.muted{color:var(--muted);line-height:1.55}
footer{margin-top:32px;color:var(--muted);font-size:13.5px;line-height:1.65}
@media (max-width:760px){.desk{grid-template-columns:1fr}.stat .v{font-size:34px}}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand"><div class="sealmark" aria-hidden="true">§</div>
    <div><h1><span class="n">ARA 1465</span> · <span data-i18n="title"></span></h1>
    <p class="sub" data-i18n="subtitle"></p>
    <span class="pill" data-i18n="desk"></span></div>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<section class="disclaimer" role="note">
  <b data-i18n="disclaimerTitle"></b>
  <span data-i18n="disclaimer"></span>
</section>

<section class="stats" id="stats"></section>

<h2 data-i18n="scrollTitle"></h2>
<p class="hint" data-i18n="scrollHint"></p>
<div class="scrolldesk"><div class="scrollinner" id="scroll"></div></div>

<h2 data-i18n="treatiesTitle"></h2>
<div class="grid" id="grid"></div>

<h2 data-i18n="scenarioTitle"></h2>
<p class="hint" data-i18n="scenarioHint"></p>
<div class="desk">
  <div class="panel">
    <div class="flags" id="flags"></div>
    <div class="row">
      <button class="btn" id="assess" type="button" data-i18n="assess"></button>
      <button class="btn ghost" id="demo" type="button" data-i18n="loadDemo"></button>
      <button class="btn ghost" id="clear" type="button" data-i18n="clear"></button>
      <span class="selcount" id="selcount"></span>
    </div>
  </div>
  <div class="panel" aria-live="polite">
    <h3 style="margin:0 0 8px" data-i18n="resultTitle"></h3>
    <div id="result"></div>
  </div>
</div>

<footer><p data-i18n="limits"></p><p data-i18n="footer"></p></footer>
</div>
<script id="i18n-data" type="application/json">${i18nJson}</script>
<script id="tratados-data" type="application/json">${tratadosJson}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var TRATADOS = JSON.parse(document.getElementById("tratados-data").textContent);
var FLAGS = ${flagsJson};
var DEMO_FLAGS = ["launch", "debris", "asteroidMining", "objectRegistration"];
var lang = localStorage.getItem("ara1465-lang") || "en";
if (!I18N[lang]) lang = "en";
var lastResult = null;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function stat(v, k){ return '<div class="stat"><div class="v">' + v + '</div><div class="k">' + esc(k) + '</div></div>'; }
function checkedFlags(){
  var out = [];
  document.querySelectorAll("#flags input[type=checkbox]").forEach(function(cb){ if (cb.checked) out.push(cb.value); });
  return out;
}
function renderStatic(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1465 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  var binding = TRATADOS.filter(function(x){ return x.binding; }).length;
  document.getElementById("stats").innerHTML =
    stat(TRATADOS.length, t("statInstruments")) +
    stat(binding, t("statBinding")) +
    stat(TRATADOS.length - binding, t("statNonBinding")) +
    stat("1967–2020", t("statSpan"));
  document.getElementById("scroll").innerHTML = TRATADOS.map(function(tr, i){
    var left = 9 + i * (82 / (TRATADOS.length - 1));
    var up = i % 2 === 0;
    var labStyle = "left:" + left + "%;" + (up ? "bottom:calc(50% + 44px)" : "top:calc(50% + 44px)");
    return '<div class="seallab" style="' + labStyle + '"><div class="y">' + tr.year + '</div>' +
      '<div class="nm">' + esc(tr.shortName[lang]) + '</div>' +
      '<div class="kd">' + esc(tr.binding ? t("binding") : t("nonBinding")) + '</div></div>' +
      '<button type="button" class="seal' + (tr.binding ? "" : " hollow") + '" style="left:' + left + '%" data-jump="' + tr.id + '" aria-label="' + esc(tr.year + " " + tr.name[lang]) + '">§</button>';
  }).join("");
  document.querySelectorAll("[data-jump]").forEach(function(b){
    b.addEventListener("click", function(){
      var card = document.getElementById("card-" + b.getAttribute("data-jump"));
      if (!card) return;
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.add("flash");
      setTimeout(function(){ card.classList.remove("flash"); }, 1600);
    });
  });
  document.getElementById("grid").innerHTML = TRATADOS.map(function(tr){
    return '<article class="card" id="card-' + tr.id + '">' +
      '<span class="yr">' + tr.year + '</span>' +
      '<span class="badge' + (tr.binding ? "" : " nb") + '">' + esc(tr.binding ? t("binding") : t("nonBinding")) + '</span>' +
      '<div class="name">' + esc(tr.name[lang]) + '</div>' +
      '<p class="focus">' + esc(tr.focus[lang]) + '</p>' +
      '<h3>' + esc(t("principles")) + '</h3><ul>' +
      tr.principles[lang].map(function(p){ return "<li>" + esc(p) + "</li>"; }).join("") +
      "</ul></article>";
  }).join("");
  var keep = {};
  checkedFlags().forEach(function(f){ keep[f] = true; });
  document.getElementById("flags").innerHTML = FLAGS.map(function(f){
    return '<label class="flag' + (keep[f] ? " on" : "") + '"><input type="checkbox" value="' + f + '"' + (keep[f] ? " checked" : "") + '>' +
      "<span><b>" + esc(t("flag_" + f)) + "</b><span>" + esc(t("flagHint_" + f)) + "</span></span></label>";
  }).join("");
  document.querySelectorAll("#flags input[type=checkbox]").forEach(function(cb){
    cb.addEventListener("change", function(){
      cb.closest(".flag").classList.toggle("on", cb.checked);
      renderCount();
    });
  });
  renderCount();
  renderResult();
}
function renderCount(){
  document.getElementById("selcount").textContent = checkedFlags().length + " " + t("selected");
}
function renderResult(){
  var box = document.getElementById("result");
  if (!lastResult || !lastResult.findings.length){
    box.innerHTML = '<p class="muted">' + esc(t("noFlags")) + "</p>";
    return;
  }
  var s = lastResult.summary;
  var line = t("summaryLine")
    .replace("{flags}", s.flagCount).replace("{notes}", s.findingCount)
    .replace("{core}", s.coreCount).replace("{treaties}", s.treatiesInvolved.length);
  box.innerHTML = '<p class="summaryline">' + esc(line) + "</p>" + lastResult.findings.map(function(f){
    return '<div class="finding ' + f.relevance + '"><div class="head">' +
      '<span class="yr2">' + f.year + '</span><span class="art">' + esc(f.treaty) + " · " + esc(f.article) + "</span>" +
      '<span class="rel">' + esc(t(f.relevance)) + "</span>" +
      (f.binding ? "" : '<span class="rel">' + esc(t("nonBinding")) + "</span>") +
      "</div><p>" + esc(f.note) + "</p></div>";
  }).join("");
}
function assess(flags){
  fetch("/api/assess", { method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ flags: flags, lang: lang }) })
    .then(function(r){ return r.json().then(function(d){ if (!r.ok) throw new Error(d.error || "error"); return d; }); })
    .then(function(d){ lastResult = d; renderResult(); })
    .catch(function(){ document.getElementById("result").innerHTML = '<p class="muted">' + esc(t("error")) + "</p>"; });
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){
    lang = b.getAttribute("data-lang");
    localStorage.setItem("ara1465-lang", lang);
    renderStatic();
    var flags = checkedFlags();
    if (flags.length) assess(flags);
  });
});
document.getElementById("assess").addEventListener("click", function(){ assess(checkedFlags()); });
document.getElementById("clear").addEventListener("click", function(){
  document.querySelectorAll("#flags input[type=checkbox]").forEach(function(cb){
    cb.checked = false; cb.closest(".flag").classList.remove("on");
  });
  lastResult = null; renderCount(); renderResult();
});
document.getElementById("demo").addEventListener("click", function(){
  document.querySelectorAll("#flags input[type=checkbox]").forEach(function(cb){
    cb.checked = DEMO_FLAGS.indexOf(cb.value) >= 0;
    cb.closest(".flag").classList.toggle("on", cb.checked);
  });
  renderCount();
  assess(DEMO_FLAGS.slice());
});
renderStatic();
document.getElementById("demo").click();
</script>
</body>
</html>
`;
}
