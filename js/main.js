const WEB3FORMS_ACCESS_KEY = "5ff35e21-87dc-401a-9cd0-0497b648254c";

async function sendEnquiry(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const status = form.querySelector("#fm");
  if (button.disabled) return;

  status.hidden = false;
  if (!WEB3FORMS_ACCESS_KEY.trim() || WEB3FORMS_ACCESS_KEY === "YOUR_ACCESS_KEY_HERE") {
    status.textContent = "Online enquiries are not configured yet. Please contact us by phone or WhatsApp.";
    return;
  }

  const label = button.textContent;
  button.disabled = true;
  button.textContent = "Sending…";
  status.textContent = "Sending your enquiry…";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const body = new FormData(form);
    body.set("access_key", WEB3FORMS_ACCESS_KEY.trim());
    body.set("subject", "D.S. Industries website enquiry");
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { Accept: "application/json" },
      signal: controller.signal,
      body
    });
    const result = await response.json();
    if (!response.ok || result.success !== true) {
      status.textContent = "We couldn't send your enquiry. Please try again or contact us by phone.";
      return;
    }
    form.reset();
    status.textContent = "Thank you! Your enquiry has been sent.";
  } catch {
    status.textContent = "We couldn't confirm delivery. Please check your connection or contact us by phone.";
  } finally {
    clearTimeout(timeout);
    button.disabled = false;
    button.textContent = label;
  }
}

const $=s=>document.querySelector(s),app=$("#app");let cat="All";
const categoryLink=c=>"/products/category/"+encodeURIComponent(c.toLowerCase().replace(/\s+/g,"-"));
const photo=p=>`<img class="part-photo" src="${p.photo||'images/'+p.id+'.jpg'}" alt="${p.name}">`;
function categoryCard(c){
 const parts=P.filter(p=>p.cat===c);
 return `<a class="card" href="${categoryLink(c)}">${parts.length?photo(parts[0]):""}
 <div class="b"><span class="pn">${parts.length} ${parts.length===1?"part":"parts"}</span>
 <h3>${c}</h3><p>${CATDESC[c]}</p><strong>View parts →</strong></div></a>`;
}
function partCard(p){
 return `<a class="card" href="/products/${encodeURIComponent(p.id)}">${photo(p)}
 <div class="b"><span class="pn">${p.pn}</span><h3>${p.name}</h3><p>${p.cat}</p><strong>View details →</strong></div></a>`;
}
function setupViewer(p){
 const button=$("#toggle3d"), stage=$("#stage"), hint=$("#hint");
 if(!button)return;
 let viewer;
 button.onclick=async()=>{
   if(viewer){
     viewer.remove();
     viewer=null;
     stage.querySelector("img").hidden=false;
     button.textContent="Open in 3D";
     hint.textContent="";
     return;
   }
   button.disabled=true;
   hint.textContent="Loading 3D view…";
   try{
     await import("./vendor/model-viewer.min.js");
     viewer=document.createElement("model-viewer");
     viewer.setAttribute("camera-controls","");
     viewer.setAttribute("camera-orbit","32deg 56deg auto");
     viewer.setAttribute("shadow-intensity","1");
     viewer.setAttribute("exposure","1.15");
     viewer.alt=p.name+" interactive model";
     viewer.src=p.model||"models/"+p.id+".glb";
     viewer.onload=()=>{if(viewer?.isConnected)hint.textContent="Drag to rotate · Scroll or pinch to zoom"};
     viewer.onerror=()=>{
       if(!viewer?.isConnected)return;
       button.click();
       hint.textContent="3D preview unavailable. Showing the still image.";
     };
     stage.querySelector("img").hidden=true;
     stage.append(viewer);
     button.textContent="Back to photo";
   }catch{
     hint.textContent="3D preview unavailable. Try opening the site through a web server.";
   }finally{button.disabled=false}
 };
}

const gear='<svg class="g" viewBox="0 0 500 500" fill="none" stroke="#90baff" aria-hidden="true"><circle cx="250" cy="250" r="200" stroke-width="44" stroke-dasharray="32 22.6"/><circle cx="250" cy="250" r="170" stroke-width="10"/><circle cx="250" cy="250" r="60" stroke-width="10"/></svg>';
function sug(inp,box){const f=()=>{const v=inp.value.trim().toLowerCase();if(!v){box.style.display="none";return}
const r=P.filter(p=>[p.name,p.pn,p.cat,p.use].join(" ").toLowerCase().includes(v)).slice(0,6);
box.innerHTML=r.length?r.map(p=>`<a href="/products/${encodeURIComponent(p.id)}"><span>${p.name}</span><small>${p.pn}</small></a>`).join(""):'<a href="/contact"><span>No match. Contact us for this part</span></a>';box.style.display="block"};
inp.addEventListener("input",f);document.addEventListener("click",e=>{if(!box.contains(e.target)&&e.target!==inp)box.style.display="none"})}
const views={
home(){return`<div class="hero dark">${gear}<div class="w"><span class="eyebrow">Delhi NCR · Since 2011</span><h1>Precision parts,<br>made to order.</h1><p>D.S. Industries manufactures turned, machined and sheet metal parts for the automotive industry.</p>
<div class="cta"><a class="btn" href="/products">Explore Products</a><a class="btn o" href="/contact">Contact Us</a></div>
<div class="sb"><input id="hs" type="search" placeholder="Search by part name or number" aria-label="Search parts" autocomplete="off"><div class="sg" id="hg"></div></div></div></div>
<div class="stats"><div class="w"><div><b>2011</b><span>Established</span></div><div><b>Automotive</b><span>Industry served</span></div><div><b>3</b><span>Part families</span></div><div><b>6</b><span>Machine types</span></div></div></div>
<section><div class="w"><span class="eyebrow">What we make</span><h2>Product categories</h2><div class="grid" style="margin-top:32px">${CATS.map(categoryCard).join("")}</div></div></section>
<section class="dark"><div class="w split">
<div class="rv"><span class="eyebrow">Proprietor</span><h2>${CO.md}</h2><p>${CO.md} founded D.S. Industries in October 2011. He leads our work with automotive customers across Delhi NCR.</p><a class="btn o" href="/about">Meet the Proprietor</a></div>
<blockquote class="rv director-message">“${CO.ownerMessage}”</blockquote></div></section>
<section><div class="w"><span class="eyebrow">Why choose us</span><h2>Built on the shop floor</h2><div class="why rv"><div><b>01</b><h3>Since 2011</h3><p>Over a decade of manufacturing experience.</p></div><div><b>02</b><h3>Full machine range</h3><p>Turning, pressing, cutting, chamfering and tapping.</p></div><div><b>03</b><h3>Automotive focus</h3><p>Parts made for automotive applications.</p></div><div><b>04</b><h3>Delhi NCR supply</h3><p>Serving customers across Delhi NCR.</p></div></div></div></section>
<section class="dark"><div class="w" style="text-align:center"><h2>Need a part made?</h2><p>Send us your drawing or requirement and we will get back to you.</p><a class="btn" href="/contact">Contact Us</a></div></section>`},
about(){return`<div class="ph1"><div class="w"><span class="eyebrow">About us</span><h1>D.S. Industries</h1><p>Turned, machined and sheet metal parts for the automotive industry since 2011.</p></div></div>
<section><div class="w split"><div class="rv"><span class="eyebrow">Our story</span><h2>Company journey</h2><p>D.S. Industries was established in October 2011 by Parveen Kumar. We manufacture turned, machined and sheet metal parts for automotive customers in Delhi NCR.</p><p>Our office is in IMT Manesar, Gurugram. Our work combines CNC and Traub turning with pressing, cutting, chamfering and tapping.</p></div>
<div class="rv"><h3>Our machines</h3><ul class="list">${MACHINES.map(m=>`<li>${m}</li>`).join("")}</ul><div class="note">For a production enquiry, share your drawing, material, quantity and target delivery date.</div></div></div></section>
<section class="dark"><div class="w grid">${[["Mission","To make dependable, accurate parts on time and to build long-term relationships with our customers."],["Vision","To grow into a trusted name in automotive component manufacturing."],["Values","Quality, honesty, punctual delivery and respect for every customer."]].map(a=>`<div class="rv"><span class="eyebrow">${a[0]}</span><p>${a[1]}</p></div>`).join("")}</div></section>
<section><div class="w split"><div class="rv"><span class="eyebrow">Founder and Proprietor</span><h2>${CO.md}</h2>
<p>Since founding D.S. Industries in 2011, ${CO.md} has led the company’s work in turned, machined and sheet metal components for the automotive industry.</p>
<a class="btn" href="/contact">Contact Us</a></div>
<div class="rv"><h3>Message from the Proprietor</h3><blockquote class="director-message">“${CO.ownerMessage}”</blockquote></div></div></section>`},
products(){return `<div class="catalog-head"><div class="w">${gear}
 <div class="crumb"><a href="/">Home</a> / ${cat==="All"?"Products":'<a href="/products">Products</a> / '+cat}</div>
 <h1>${cat==="All"?"Our Products":cat}</h1></div></div>
 <section class="catalog"><div class="w"><div class="tools">
 <h2 id="heading"></h2><input type="search" id="ps" aria-label="Search parts" placeholder="Search by part name or number">
 </div><div id="pl" class="grid" aria-live="polite"></div></div></section>`},

contact(){return`<div class="ph1"><div class="w"><span class="eyebrow">Get in touch</span><h1>Contact Us</h1><p>Tell us what you need and we will respond as soon as possible.</p></div></div>
<section><div class="w ct"><div class="rv"><h2>D.S. Industries</h2><dl><dt>Telephone / Mobile</dt><dd><a href="tel:+919810884950">9810884950</a></dd><dt>Email</dt><dd><a href="mailto:${CO.email}">${CO.email}</a></dd><dt>WhatsApp</dt><dd><a href="https://wa.me/${CO.wa}" rel="noopener">9810884950</a></dd><dt>Works</dt><dd>${CO.office}</dd><dt>Operating Hours</dt><dd>24/7</dd><dt>Contact Hours</dt><dd>9 AM – 6 PM</dd><dt>Planning a visit?</dt><dd>Please call ahead to confirm a convenient time.</dd></dl>
<p style="margin-top:28px"><a class="btn o" href="${CO.map}" rel="noopener" target="_blank">Open in Google Maps</a></p></div>
<form class="rv" id="ef"><h2>Send an enquiry</h2><label for="n">Name</label><input class="f" id="n" name="name" required autocomplete="name"><label for="t">Phone number</label><input class="f" id="t" name="phone" type="tel" required autocomplete="tel"><label for="e">Email</label><input class="f" id="e" name="email" type="email" required autocomplete="email"><label for="m">Message</label><textarea id="m" name="message" rows="5" required></textarea>
<p><button class="btn" type="submit">Send Enquiry</button></p><div class="note" id="fm" role="status" aria-live="polite" hidden></div></form></div></section>`},
product(id){const p=P.find(x=>x.id===id);if(!p)return`<section><div class="w"><h2>Product not found</h2><a class="btn" href="/products">Back to products</a></div></section>`;
return`<section><div class="w"><div class="crumb"><a href="/">Home</a> / <a href="/products">Products</a> / <a href="${categoryLink(p.cat)}">${p.cat}</a> / ${p.name}</div>
<div class="split" style="align-items:start"><div><div id="stage">${photo(p)}</div>
${p.model===null?"":'<button class="btn" id="toggle3d">Open in 3D</button><div role="status" id="hint"></div>'}</div>
<div><span class="pn">${p.pn}${p.sample?" · Sample":""}</span><h1 style="font-size:clamp(2.2rem,5vw,3.6rem)">${p.name}</h1>${p.desc?`<p>${p.desc}</p>`:""}<table><tr><th>Category</th><td>${p.cat}</td></tr><tr><th>Material</th><td>${p.mat}</td></tr><tr><th>Specifications</th><td>${p.spec}</td></tr><tr><th>Applications</th><td>${p.use}</td></tr></table>
<p style="margin-top:28px"><a class="btn" href="/contact?part=${encodeURIComponent(p.id)}">Enquire about this part</a> <a class="btn o" href="https://wa.me/${CO.wa}?text=${encodeURIComponent("Enquiry for "+p.name+" ("+p.pn+")")}" rel="noopener">WhatsApp</a></p></div></div></div></section>`}};
function list(){
 const q=$("#ps").value.trim();
 const families=cat==="All"&&!q;
 const parts=P.filter(p=>(cat==="All"||cat===p.cat)&&[p.name,p.pn,p.cat,p.desc,p.mat,p.use].join(" ").toLowerCase().includes(q.toLowerCase()));
 $("#heading").textContent=families?"Product categories":q?"Search results":"Available parts";
 $("#pl").innerHTML=families?CATS.map(categoryCard).join(""):parts.map(partCard).join("")||'<div class="note">No matching parts. <button type="button" id="clear-search">Clear search</button> or <a href="/contact">contact us</a>.</div>';
 if($("#clear-search"))$("#clear-search").onclick=()=>{const i=$("#ps");i.value="";i.oninput();i.focus()};
}
function reveal(){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll(".rv:not(.in)").forEach(el=>o.observe(el))}
function navigate(url){
  if(url!==location.pathname+location.search) history.pushState(null,"",url);
  route();
}

// Convert bookmarks from the previous hash router without adding a history entry.
function upgradeBookmark(){
  const old=location.hash.slice(1);
  if(!old)return;
  const category=CATS.find(c=>old==="category-"+encodeURIComponent(c));
  const product=P.find(p=>old==="product-"+p.id);
  let path;
  if(category) path=categoryLink(category);
  else if(product) path="/products/"+encodeURIComponent(product.id);
  else if(old==="home") path="/";
  else if(/^(products|about|contact)(\?|$)/.test(old)) path="/"+old;
  if(path)history.replaceState(null,"",path);
}

function route(){
upgradeBookmark();
const path=location.pathname.replace(/\/+$/,"")||"/";
const params=new URLSearchParams(location.search);
const part=P.find(p=>p.id===params.get("part"));
const product=P.find(p=>path==="/products/"+encodeURIComponent(p.id));
cat=CATS.find(c=>categoryLink(c)===path)||"All";
let r="home",html;
if(path==="/products"||cat!=="All"){r="products";html=views.products()}
else if(path.startsWith("/products/")){r="products";html=views.product(product?.id)}
else if(path==="/about"||path==="/contact"){r=path.slice(1);html=views[r]()}
else html=views.home();
app.innerHTML=html;window.scrollTo(0,0);$("#nav").classList.remove("open");
document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.dataset.r===r));
document.title=({home:"D.S. Industries | Turned, Machined and Sheet Metal Parts",about:"About Us | D.S. Industries",products:"Our Products | D.S. Industries",contact:"Contact Us | D.S. Industries"})[r]||"Product | D.S. Industries";
if($("#ps")){
 const input=$("#ps");
 input.value=params.get("q")||"";
 input.oninput=list;
 list();
}
if($("#toggle3d"))setupViewer(product);
if($("#hs")){
 const input=$("#hs");
 sug(input,$("#hg"));
 input.onkeydown=e=>{if(e.key==="Enter"){const q=input.value.trim();navigate(q?"/products?q="+encodeURIComponent(q):"/products")}};
}

const form=$("#ef");
if(form){
  form.addEventListener("submit", sendEnquiry);
  if(part){
    form.elements.message.value = `I’m interested in the following part.\n\nPart name: ${part.name}\nPart number: ${part.pn}\n\n`;
    form.scrollIntoView({behavior:"instant",block:"start"});
  }
}
reveal()}
$("#menu").onclick=()=>{const n=$("#nav"),o=n.classList.toggle("open");$("#menu").setAttribute("aria-expanded",o)};
$("#sbtn").onclick=()=>{navigate("/products");$("#ps").focus()};
$("#yr").textContent=new Date().getFullYear();
document.addEventListener("click",event=>{
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const link=event.target.closest('a[href^="/"]');
  if(!link||link.target||link.hasAttribute("download")||link.origin!==location.origin)return;
  event.preventDefault();
  navigate(link.pathname+link.search);
});
addEventListener("popstate",route);
route();
