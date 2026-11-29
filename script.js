const languageSelect=document.querySelector("#lang-select");
const menuToggle=document.querySelector("#menu-toggle");
const nav=document.querySelector("#main-nav");
function setLanguage(language){
  document.documentElement.lang=language;
  document.querySelectorAll("[data-en]").forEach(element=>{
    const value=element.dataset[language];
    if(value!==undefined) element.innerHTML=value;
  });
  languageSelect.value=language;
  try{localStorage.setItem("silv-language",language)}catch(error){}
}
languageSelect.addEventListener("change",()=>setLanguage(languageSelect.value));
try{
  const saved=localStorage.getItem("silv-language");
  if(saved==="es") setLanguage("es");
}catch(error){}
menuToggle.addEventListener("click",()=>{
  const open=nav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded",String(open));
  menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  nav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded","false");
  menuToggle.setAttribute("aria-label","Open navigation");
}));
document.querySelector("#year").textContent=new Date().getFullYear();
document.querySelectorAll(".faq-list details").forEach(item=>{
  item.addEventListener("toggle",()=>{
    if(item.open){
      document.querySelectorAll(".faq-list details").forEach(other=>{
        if(other!==item) other.open=false;
      });
    }
  });
});
document.querySelectorAll(".project-details").forEach(item=>{
  item.addEventListener("toggle",()=>{
    if(item.open){
      document.querySelectorAll(".project-details").forEach(other=>{
        if(other!==item) other.open=false;
      });
    }
  });
});

document.querySelectorAll("[data-open-project]").forEach(button=>{
  button.addEventListener("click",()=>{
    const details=document.getElementById(button.dataset.openProject);
    if(!details)return;
    const opening=!details.open;
    document.querySelectorAll(".project-details").forEach(other=>{other.open=false});
    details.open=opening;
    document.querySelectorAll("[data-open-project]").forEach(other=>other.setAttribute("aria-expanded",String(other===button&&opening)));
    if(opening) details.scrollIntoView({behavior:"smooth",block:"center"});
  });
});
document.querySelectorAll(".project-details").forEach(details=>{
  details.addEventListener("toggle",()=>{
    const button=document.querySelector('[data-open-project="'+details.id+'"]');
    if(button)button.setAttribute("aria-expanded",String(details.open));
  });
});
