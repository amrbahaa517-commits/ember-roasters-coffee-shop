const data={
coffee:[["Espresso","32","Double shot, chocolate and orange peel"],["Flat White","48","Silky microfoam over a ristretto base"],["V60 Pour-over","65","Rotating single origin, floral and bright"],["Cortado","42","Equal parts espresso and warm milk"],["Iced Spanish Latte","58","Condensed milk, espresso, cold milk"]],
tea:[["Mint & Verbena","30","Fresh-steeped, lightly sweet"],["Hibiscus Cooler","36","Karkadeh, lime and a touch of honey"],["Hot Chocolate","52","70% dark, whole milk, sea salt"]],
bites:[["Butter Croissant","38","Baked every morning"],["Date & Walnut Cake","44","Moist, with a salted caramel glaze"],["Labneh Toast","55","Sourdough, olive oil, za'atar, cucumber"]]};
const list=document.getElementById("menuList");
function show(k){list.innerHTML=data[k].map(i=>`<li><b>${i[0]}</b><span>${i[1]} EGP</span><p>${i[2]}</p></li>`).join("")}
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("on",x===b));show(b.dataset.t)});
show("coffee");
const nav=document.getElementById("nav");addEventListener("scroll",()=>nav.classList.toggle("solid",scrollY>40));
const links=document.getElementById("links");document.getElementById("burger").onclick=()=>links.classList.toggle("open");links.onclick=()=>links.classList.remove("open");
document.getElementById("form").onsubmit=e=>{e.preventDefault();document.getElementById("ok").textContent="Thanks, we will confirm shortly (demo form, nothing is sent).";e.target.reset()};
