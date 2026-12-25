const nav=document.getElementById("nav");
document.getElementById("menuToggle").addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
let language="ar";const langButton=document.getElementById("langToggle");
function setLanguage(next){language=next;document.documentElement.lang=next;document.documentElement.dir=next==="ar"?"rtl":"ltr";document.body.setAttribute("lang",next);document.querySelectorAll("[data-ar][data-en]").forEach(el=>{el.innerHTML=el.dataset[next]});langButton.textContent=next==="ar"?"EN":"عربي";if(typeof renderProjects==="function")renderProjects();}
langButton.addEventListener("click",()=>setLanguage(language==="ar"?"en":"ar"));
document.getElementById("themeToggle").addEventListener("click",()=>document.body.classList.toggle("light"));
document.getElementById("year").textContent=new Date().getFullYear();

// Project cards are rendered from verified project records.
const portfolioProjects = [
 {name:"Manaret Al Islam",ar:"منارة الإسلام",description:"متجر إلكتروني للأدوات المنزلية وأدوات المطبخ، يضم تصفح المنتجات وتفاصيلها وسلة التسوق وإرسال الطلبات.",descriptionEn:"An online homeware and kitchen store with product browsing, product details, a shopping cart, and order submission.",kind:"home",live:"https://minarat-al-islam.vercel.app/",code:"",status:"أحدث مشروع · متاح الآن",statusEn:"Latest project · Live"},
 {name:"Khaled Supermarket",ar:"سوبر ماركت خالد",description:"متجر إلكتروني للأغذية والمنتجات اليومية مع تجربة تسوق عربية.",descriptionEn:"An Arabic online supermarket for groceries and everyday products.",kind:"supermarket",live:"https://supermarket-khaled.onrender.com",code:"",status:"موقع متاح",statusEn:"Live website"},
 {name:"Lady Store",ar:"ليدي ستور",description:"متجر عربي للأزياء والإكسسوارات مع واجهة عملاء ولوحة إدارة.",descriptionEn:"An Arabic fashion and accessories store with a customer storefront and admin panel.",kind:"fashion",live:"https://ladystore.vercel.app/",code:"https://github.com/eidataia4-ai/LADY-STORE",status:"موقع وكود",statusEn:"Website & source"},
 {name:"Al Toop Store",ar:"الطوب ستور",description:"مشروع متجر للأدوات المنزلية والرفايع مع إدارة المنتجات والطلبات. نسخة التشغيل المباشر لم تُحدد بعد.",descriptionEn:"A home tools and accessories store with product and order management. A verified live storefront URL is not available yet.",kind:"home",live:"",code:"https://github.com/eidataia4-ai/AL-TOOP-STORY",status:"الكود متاح",statusEn:"Source available"},
 {name:"RIWAQ",ar:"رواق",description:"مشروع منصة تجارة إلكترونية متعددة البائعين، ما زال قيد التطوير.",descriptionEn:"A multi-vendor commerce platform project, currently in development.",kind:"furniture",live:"",code:"https://github.com/eidataia4-ai/riwaq-store",status:"قيد التطوير",statusEn:"In development"}
];
const projectsGrid=document.getElementById("projectsGrid");
function renderProjects(){
 if(!projectsGrid)return;
 projectsGrid.innerHTML=portfolioProjects.map(project=>{
  const title=language==="ar"?project.ar:project.name;
  const description=language==="ar"?project.description:project.descriptionEn;
  const status=language==="ar"?project.status:project.statusEn;
  const live=project.live?'<a class="project-link primary-link" href="'+project.live+'" target="_blank" rel="noopener noreferrer">'+(language==="ar"?"معاينة الموقع ↗":"Live preview ↗")+'</a>':"";
  const code=project.code?'<a class="project-link" href="'+project.code+'" target="_blank" rel="noopener noreferrer">'+(language==="ar"?"عرض الكود ↗":"View code ↗")+'</a>':"";
  return '<article class="project-card"><div class="project-preview preview-'+project.kind+'"><div class="preview-window"><div class="preview-top"></div><div class="preview-title">'+title+'</div><div class="preview-lines"><i></i><i></i><i></i></div></div></div><div class="project-card-body"><div class="project-card-top"><h3>'+title+'</h3><span class="project-status">'+status+'</span></div><p>'+description+'</p><div class="project-links">'+live+code+'</div></div></article>';
 }).join("");
}
renderProjects();
