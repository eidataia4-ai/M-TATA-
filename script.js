const nav=document.getElementById("nav");
document.getElementById("menuToggle").addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const langButton=document.getElementById("langToggle");
let language="ar";
function setLanguage(next){
 language=next;document.documentElement.lang=next;document.documentElement.dir=next==="ar"?"rtl":"ltr";document.body.setAttribute("lang",next);
 document.querySelectorAll("[data-ar][data-en]").forEach(el=>{const value=el.dataset[next];if(value!==undefined)el.innerHTML=value;});
 langButton.textContent=next==="ar"?"EN":"عربي";
}
langButton.addEventListener("click",()=>setLanguage(language==="ar"?"en":"ar"));
document.getElementById("themeToggle").addEventListener("click",()=>document.body.classList.toggle("light"));
document.getElementById("year").textContent=new Date().getFullYear();