/* Page rendering, navigation and search. Content lives in content.js. */
const $=s=>document.querySelector(s), app=$("#app"), q=$("#q");
const link=id=>`<a href="#/${id}">${PAGES[id].title}</a>`;
const rows=ids=>`<div class="index">${ids.map(i=>`<a href="#/${i}"><strong>${PAGES[i].title}</strong><span>${PAGES[i].desc}</span></a>`).join("")}</div>`;
const LABEL={s:"Secondary source checked",g:"General explanation, verify before use",p:"Placeholder"};
const card=(x,open)=>`<details${open?" open":""}><summary>${x.t}<small><span class="tag ${x.status}">${LABEL[x.status]}</span> ${x.status=="p"?"":"Last updated "+(x.date||CHECKED)}</small></summary>${x.body}${x.src?`<p>Sources: ${x.src.map(k=>`<a href="${SOURCES[k][1]}" target="_blank" rel="noopener">${SOURCES[k][0]}</a>`).join(", ")}</p>`:""}</details>`;
$("#nav").innerHTML=`<a href="#/">Home</a>`+MENU.map(([id,sub])=>`<div class="drop">${link(id)}${sub?`<div class="sub">${sub.map(link).join("")}</div>`:""}</div>`).join("");
$("#links").innerHTML=MENU.map(m=>link(m[0])).join(" &nbsp; ");
function render(){
  const term=q.value.trim().toLowerCase(), id=location.hash.slice(2), p=PAGES[id];
  if(term){
    const hits=[];
    for(const [k,pg] of Object.entries(PAGES)) for(const x of pg.items)
      if((pg.title+" "+x.t+" "+x.body.replace(/<[^>]+>/g," ")).toLowerCase().includes(term)) hits.push(`<p>In ${link(k)}</p>`+card(x));
    app.innerHTML=`<h1>Search results</h1><p>${hits.length} found</p>${hits.join("")||"<p>Try a shorter word, such as tax or leave.</p>"}`;
  } else if(!p){
    app.innerHTML=`<h1>Finance and Accounting Essential</h1><p class="lead">Your practical knowledge hub for finance, accounting standards, Cambodia tax regulations, and HR compliance. Find essential resources, understand regulations, and simplify your daily professional work.</p>${rows(MENU.map(m=>m[0]))}<h2>Popular topics</h2><p class="quick">${POPULAR.map(([t,i])=>`<a href="#/${i}">${t}</a>`).join("")}</p>`;
  } else {
    const sub=Object.keys(PAGES).filter(k=>PAGES[k].parent==id);
    app.innerHTML=`<p class="crumbs"><a href="#/">Home</a> / ${p.parent?link(p.parent)+" / ":""}${p.title}</p><h1>${p.title}</h1><p class="lead">${p.desc}</p>${sub.length?rows(sub):""}${p.items.map(x=>card(x)).join("")}`;
  }
  document.querySelectorAll("#nav a").forEach(a=>a.getAttribute("href")=="#/"+id?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  calc();
}
/* Resident Tax on Salary: [upper limit, rate, quick deduction] */
function calc(){
  if(!$("#sal"))return;
  const base=Math.max(0,$("#sal").value-150000*Math.max(0,$("#dep").value));
  const [,r,d]=[[15e5,0,0],[2e6,.05,75000],[85e5,.1,175000],[125e5,.15,6e5],[Infinity,.2,1225000]].find(b=>base<=b[0]);
  $("#out").textContent="KHR "+Math.round(base*r-d).toLocaleString("en-US");
}
function menu(open){$("#nav").classList.toggle("open",open);$("#menu").setAttribute("aria-expanded",open)}
app.addEventListener("input",calc);
q.addEventListener("input",render);
addEventListener("hashchange",()=>{q.value="";menu(false);render();scrollTo(0,0)});
$("#menu").onclick=()=>menu(!$("#nav").classList.contains("open"));
addEventListener("scroll",()=>$("#top").hidden=scrollY<300);
$("#top").onclick=()=>scrollTo({top:0});
render();
