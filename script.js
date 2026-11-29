let lang="en";const languageSelect=document.querySelector("#lang-select");function setLang(next){lang=next;document.documentElement.lang=next;document.querySelectorAll("[data-en]").forEach(el=>{el.innerHTML=el.dataset[next]});languageSelect.value=next;document.dispatchEvent(new Event("silv-language-change"));try{localStorage.setItem("silv-lang",next)}catch(e){}}languageSelect.addEventListener("change",()=>setLang(languageSelect.value));try{if(localStorage.getItem("silv-lang")==="es")setLang("es")}catch(e){}const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));const menu=document.querySelector("#menu"),nav=document.querySelector("nav");menu.addEventListener("click",()=>nav.classList.toggle("open"));nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));document.querySelector("#year").textContent=new Date().getFullYear();
document.querySelectorAll(".faq-item").forEach(item=>{item.addEventListener("toggle",()=>{if(item.open){document.querySelectorAll(".faq-item").forEach(other=>{if(other!==item)other.open=false})}})});

const serviceData={
 business:{url:"yourbusiness.com",brand:"YOUR BUSINESS",kicker:["LOCAL BUSINESS · EST. 2026","NEGOCIO LOCAL · DESDE 2026"],headline:["Good work.<br>Made easy<br><i>to find.</i>","Un buen trabajo.<br>Fácil de<br><i>encontrar.</i>"],cta:["DISCOVER MORE ↗","DESCUBRIR MÁS ↗"],footer:["MADE FOR YOUR BUSINESS","HECHO PARA TU NEGOCIO"],description:["A complete website to introduce your business, explain your services and make it easy for customers to reach you.","Una web completa para presentar tu negocio, explicar tus servicios y facilitar que los clientes contacten contigo."]},
 landing:{url:"yourcampaign.com",brand:"THE BIG IDEA",kicker:["ONE CLEAR MESSAGE · ONE NEXT STEP","UN MENSAJE CLARO · UN SIGUIENTE PASO"],headline:["Make your<br>next move<br><i>count.</i>","Haz que tu<br>siguiente paso<br><i>cuente.</i>"],cta:["GET STARTED ↗","EMPEZAR ↗"],footer:["FOCUSED ON ONE GOAL","ENFOCADO EN UN OBJETIVO"],description:["A focused page for a product, service or campaign, designed to keep the message clear and the next step obvious.","Una página enfocada en un producto, servicio o campaña, con un mensaje claro y un siguiente paso evidente."]},
 redesign:{url:"yourbusiness.com",brand:"A FRESH START",kicker:["A CLEARER WAY TO SHOW UP","UNA FORMA MÁS CLARA DE PRESENTARTE"],headline:["A better<br>way to be<br><i>seen.</i>","Una mejor<br>forma de<br><i>destacar.</i>"],cta:["EXPLORE THE SITE ↗","EXPLORAR LA WEB ↗"],footer:["REFINED, NOT REINVENTED","RENOVADA, NO REINVENTADA"],description:["Refresh an existing website with clearer structure, updated visuals and a smoother experience across screen sizes.","Renueva una web existente con una estructura más clara, un diseño actualizado y una experiencia más sencilla en distintos dispositivos."]},
 portfolio:{url:"yourname.design",brand:"YOUR NAME",kicker:["SELECTED WORK · PERSONAL SITE","TRABAJO DESTACADO · WEB PERSONAL"],headline:["Ideas into<br>work worth<br><i>seeing.</i>","Ideas en<br>proyectos que<br><i>destacan.</i>"],cta:["VIEW SELECTED WORK ↗","VER PROYECTOS ↗"],footer:["YOUR WORK, YOUR STORY","TU TRABAJO, TU HISTORIA"],description:["A personal website to present your work, skills and experience in a way that feels clear, considered and recognisably yours.","Una web personal para presentar tu trabajo, habilidades y experiencia de forma clara y con una identidad propia."]}
};
let activeService="business";
function updateService(key){
 const item=serviceData[key];if(!item)return;activeService=key;
 document.querySelectorAll(".service-option").forEach(button=>{const active=button.dataset.service===key;button.classList.toggle("active",active);button.setAttribute("aria-pressed",String(active))});
 const index=["business","landing","redesign","portfolio"].indexOf(key)+1;
 document.querySelector("#service-index").textContent=String(index).padStart(2,"0")+" / 04";
 document.querySelector("#service-url").textContent=item.url;
 document.querySelector("#preview-brand").textContent=item.brand;
 document.querySelector("#preview-kicker").textContent=item.kicker[lang==="es"?1:0];
 document.querySelector("#preview-headline").innerHTML=item.headline[lang==="es"?1:0];
 document.querySelector("#preview-cta").textContent=item.cta[lang==="es"?1:0];
 document.querySelector("#preview-footer-left").textContent=item.footer[lang==="es"?1:0];
 document.querySelector("#service-description").textContent=item.description[lang==="es"?1:0];
 document.querySelector("#service-preview").className="service-browser-content is-"+key;
}
document.querySelectorAll(".service-option").forEach(button=>button.addEventListener("click",()=>updateService(button.dataset.service)));
document.addEventListener("silv-language-change",()=>updateService(activeService));
if(lang==="es")updateService(activeService);


document.querySelectorAll(".project-entry").forEach(entry=>{
  entry.addEventListener("toggle",()=>{
    if(entry.open){
      document.querySelectorAll(".project-entry").forEach(other=>{
        if(other!==entry) other.open=false;
      });
    }
  });
});
