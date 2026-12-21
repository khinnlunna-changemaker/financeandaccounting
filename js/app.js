/* Routing, pages, search. Text lives in content.js and topics.js. */
const $=s=>document.querySelector(s), app=$("#app"), q=$("#q");
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-");
const ITEMS={};Object.values(PAGES).forEach(p=>p.items.forEach(x=>ITEMS[x.t]=x));
const ALL=[];TREE.forEach(([cat,,groups])=>groups.forEach(([g,ts])=>ts.forEach(([t,intro,secs])=>ALL.push({t,intro,cat,g,id:slug(t),secs:secs.map(s=>typeof s=="string"?ITEMS[s]:{t:s[0],body:s[1],status:s[2],src:s[3]})}))));
const a=t=>`<a href="#/${t.id}">${t.t}</a>`;
const STATUS={s:"Secondary source checked",g:"General explanation, verify before use",p:"Placeholder"};
const text=t=>[t.t,t.intro,t.cat,t.g,...t.secs.map(s=>s.t+" "+s.body)].join(" ").replace(/<[^>]+>/g," ").toLowerCase();
const list=ts=>`<ul class="list">${ts.map(t=>`<li>${a(t)}<span>${t.cat} / ${t.g}. ${t.intro}</span></li>`).join("")||"<li>No match. Try a shorter word.</li>"}</ul>`;
const section=(s,i)=>`<section id="s${i}"><h2>${s.t}</h2><p class="status">${STATUS[s.status]}</p>${s.body}</section>`;
function side(cur){return TREE.map(([cat,,groups])=>`<details${cur&&cur.cat==cat?" open":""}><summary>${cat}</summary>${groups.map(([g])=>`<h3>${g}</h3>`+ALL.filter(t=>t.cat==cat&&t.g==g).map(t=>`<a href="#/${t.id}"${t==cur?' aria-current="page"':""}>${t.t}</a>`).join("")).join("")}</details>`).join("")}
function article(t){
 const refs=[...new Set(t.secs.flatMap(s=>s.src||[]))];
 const toc=t.secs.map((s,i)=>[s.t,"s"+i]).concat([["References","refs"]]);
 return `<div class="doc"><aside class="side">${side(t)}</aside><article><p class="crumbs"><a href="#/">Home</a> / <a href="#/${slug(t.cat)}">${t.cat}</a> / ${t.g}</p><h1>${t.t}</h1><p class="lead">${t.intro}</p><p class="status">Last updated ${CHECKED}</p>
 ${t.secs.map(section).join("")||"<section><h2>In preparation</h2><p>This page has not been written yet. Do not rely on it until its content and references are added.</p></section>"}
 <section id="refs"><h2>References</h2>${refs.length?`<ul>${refs.map(k=>`<li><a href="${SOURCES[k][1]}" target="_blank" rel="noopener">${SOURCES[k][0]}</a></li>`).join("")}</ul>`:"<p>No references added yet.</p>"}<button class="btn" data-dl="${t.id}">Download this page</button></section></article>
 <nav class="toc" aria-label="On this page"><strong>On this page</strong>${toc.map(([n,i])=>`<button data-go="${i}">${n}</button>`).join("")}</nav></div>`}
const visual=`<svg viewBox="0 0 400 320" aria-hidden="true"><path fill="#EFF7FA" d="M60 20h320v280H60z"/><path fill="#A9D6E5" d="M110 300V130l70-30v200z"/><path fill="#E9DED5" d="M180 300V60l60 25v215z"/><path fill="#19324D" d="M240 300V150h46v150z"/><g stroke="#75828A" fill="none"><path d="M20 300h370M286 300V40l70 30v230M300 46v254M314 52v248M328 58v242M342 64v236M110 160l70-30M110 190l70-30M110 220l70-30"/></g></svg>`;
function home(){return `<div class="hero"><div><h1>Finance and Accounting Essential</h1><p class="lead">Your trusted knowledge resource for financial management, accounting standards, Cambodian tax regulations, and HR compliance. Bringing essential professional knowledge and practical references together in one place.</p><button class="btn" data-go="explore">Explore Resources</button></div>${visual}</div>
<div class="wrap" id="explore"><h2>Explore Professional Resources</h2>${TREE.map(([c,d],i)=>`<a class="row" href="#/${slug(c)}"><span>0${i+1}</span><strong>${c}</strong><p>${d}</p></a>`).join("")}
<h2>Latest updates</h2><ul class="list">${UPDATES.map(([d,n,t])=>`<li><a href="#/${slug(t)}">${n}</a><span>${d}</span></li>`).join("")}</ul></div>`}
function render(){
 const id=location.hash.slice(2), term=q.value.trim().toLowerCase(), t=ALL.find(x=>x.id==id), c=TREE.find(x=>slug(x[0])==id);
 if(term) app.innerHTML=`<div class="wrap"><h1>Search results</h1>${list(ALL.filter(x=>text(x).includes(term)))}</div>`;
 else if(t) app.innerHTML=article(t);
 else if(c) app.innerHTML=`<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / ${c[0]}</p><h1>${c[0]}</h1><p class="lead">${c[1]}</p>${c[2].map(([g])=>`<h2>${g}</h2>`+list(ALL.filter(x=>x.cat==c[0]&&x.g==g))).join("")}</div>`;
 else if(id=="library") app.innerHTML=`<div class="wrap"><h1>Resource library</h1><p class="lead">Every reference page. Type in the search bar to filter, or open a page to download it.</p>${list(ALL)}</div>`;
 else app.innerHTML=home();
 calc();
}
/* Resident Tax on Salary: [upper limit, rate, quick deduction] */
function calc(){if(!$("#sal"))return;const base=Math.max(0,$("#sal").value-150000*Math.max(0,$("#dep").value));
 const [,r,d]=[[15e5,0,0],[2e6,.05,75000],[85e5,.1,175000],[125e5,.15,6e5],[Infinity,.2,1225000]].find(b=>base<=b[0]);
 $("#out").textContent="KHR "+Math.round(base*r-d).toLocaleString("en-US")}
/* Download a page as a standalone, printable HTML document */
function download(t){const refs=[...new Set(t.secs.flatMap(s=>s.src||[]))].map(k=>`<li>${SOURCES[k][0]}: ${SOURCES[k][1]}</li>`).join("");
 const body=t.secs.filter(s=>!s.body.includes("<input")).map(section).join("")||"<p>In preparation.</p>";
 const url=URL.createObjectURL(new Blob([`<!doctype html><meta charset="utf-8"><title>${t.t}</title><style>body{font:15px/1.6 sans-serif;max-width:700px;margin:40px auto}td,th{border:1px solid #999;padding:5px}table{border-collapse:collapse}</style><h1>${t.t}</h1><p>Finance & Accounting Essential. Last updated ${CHECKED}.</p>${body}<ul>${refs}</ul>`],{type:"text/html"}));
 Object.assign(document.createElement("a"),{href:url,download:t.id+".html"}).click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
$("#nav").innerHTML=`<a href="#/">Home</a>`+TREE.map(([c,,gs])=>`<div class="drop"><a href="#/${slug(c)}">${c}</a><div class="sub">${gs.map(([g])=>{const ts=ALL.filter(t=>t.cat==c&&t.g==g);return g=="Topics"?ts.map(a).join(""):`<a href="#/${ts[0].id}">${g}</a>`}).join("")}</div></div>`).join("");
$("#links").innerHTML=TREE.map(([c])=>`<a href="#/${slug(c)}">${c}</a>`).join("")+`<a href="#/library">Resource library</a>`;
document.addEventListener("click",e=>{const d=e.target.dataset;if(d.go)document.getElementById(d.go).scrollIntoView();if(d.dl)download(ALL.find(t=>t.id==d.dl))});
app.addEventListener("input",calc);q.addEventListener("input",render);
addEventListener("hashchange",()=>{q.value="";$("#nav").classList.remove("open");document.activeElement.blur();render();scrollTo(0,0)});
$("#menu").onclick=()=>$("#nav").classList.toggle("open");
addEventListener("scroll",()=>$("#top").hidden=scrollY<300);$("#top").onclick=()=>scrollTo(0,0);
render();
