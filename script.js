/* ===================================

THE HIDDEN CHRIST

Bradley Hobbs

=================================== */

document.addEventListener("DOMContentLoaded",()=>{

const header=document.querySelector(".site-header");

const sections=document.querySelectorAll("section");

const navigation=document.querySelectorAll(".navigation-links a");

const hero=document.querySelector(".hero");

/* ===================================

HEADER

=================================== */

function updateHeader(){

header.classList.toggle(

"scrolled",

window.scrollY>80

);

}

/* ===================================

ACTIVE NAVIGATION

=================================== */

function updateNavigation(){

let current="";

sections.forEach(section=>{

if(

window.scrollY>=section.offsetTop-180

){

current=section.id;

}

});

navigation.forEach(link=>{

link.classList.toggle(

"active",

link.getAttribute("href")==="#" + current

);

});

}

/* ===================================

SCROLL EVENTS

=================================== */

function handleScroll(){

updateHeader();

updateNavigation();

if(hero){

hero.style.backgroundPositionY=

window.pageYOffset*.35+"px";

}

}

handleScroll();

window.addEventListener(

"scroll",

handleScroll,

{

passive:true

}

);

/* ===================================

SCROLL REVEAL

=================================== */

const observer=new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("visible");

observer.unobserve(entry.target);

}

});

},

{

threshold:.18,

rootMargin:"0px 0px -80px 0px"

}

);

document

.querySelectorAll(

".section-heading,.chapter,.book-layout,.author-layout"

)

.forEach(item=>observer.observe(item));

/* ===================================

SMOOTH INTERNAL LINKS

=================================== */

document

.querySelectorAll('a[href^="#"]')

.forEach(link=>{

link.addEventListener(

"click",

event=>{

const target=document.querySelector(

link.getAttribute("href")

);

if(target){

event.preventDefault();

target.scrollIntoView({

behavior:"smooth",

block:"start"

});

}

}

);

});

/* ===================================

REDUCED MOTION

=================================== */

if(

window.matchMedia(

"(prefers-reduced-motion: reduce)"

).matches

){

document.documentElement.style.scrollBehavior="auto";

observer.disconnect();

}


/* Shared reading footer navigation */
const footer=document.querySelector("footer");
if(footer&&!footer.querySelector(".hidden-christ-footer-nav")){
  const prefix=location.pathname.includes("/chapters/")?"../":"";
  const nav=document.createElement("nav");
  nav.className="hidden-christ-footer-nav";
  nav.setAttribute("aria-label","Book navigation");
  const items=[
    ["Home","index.html"],["The Book","book.html"],["Prologue","chapters/prologue.html"],
    ["Conceived","chapters/conceived.html"],["The Cry","chapters/cry.html"],
    ["Opened Heart","chapters/opened-heart.html"],["Revealed","chapters/revealed.html"],
    ["The Weight","chapters/weight.html"],["Contact","contact.html"]
  ];
  const current=location.pathname.split("/").pop()||"index.html";
  items.forEach(([label,path])=>{
    const a=document.createElement("a");
    a.href=prefix+path;
    a.textContent=label;
    if(current===path.split("/").pop())a.setAttribute("aria-current","page");
    nav.appendChild(a);
  });
  footer.appendChild(nav);
  const style=document.createElement("style");
  style.textContent=`
    .hidden-christ-footer-nav{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:12px 24px;width:min(100%,1000px);margin:24px auto 0;padding-top:22px;border-top:1px solid rgba(255,255,255,.22)}
    .hidden-christ-footer-nav a{color:inherit;text-decoration:none;font:500 .95rem/1.5 Georgia,serif;opacity:.9}
    .hidden-christ-footer-nav a:hover,.hidden-christ-footer-nav a:focus-visible{opacity:1;text-decoration:underline;text-underline-offset:4px}
    .hidden-christ-footer-nav a[aria-current="page"]{font-weight:700;text-decoration:underline}
    @media(max-width:600px){.hidden-christ-footer-nav{gap:10px 16px}.hidden-christ-footer-nav a{font-size:.9rem}}
  `;
  document.head.appendChild(style);
}

});