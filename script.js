/* ==========================================
   SHRI CHARBHUJA MANDIR MAKRANA
   Premium Temple Website
========================================== */

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

    }, 1500);

});

/* ==========================================
   MOBILE MENU
========================================== */

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector("nav ul");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    if(navMenu.classList.contains("active")){

        menuBtn.innerHTML="✖";

    }else{

        menuBtn.innerHTML="☰";

    }

});

/* ==========================================
   CLOSE MENU AFTER CLICK
========================================== */

document.querySelectorAll("nav ul li a").forEach(link=>{

    link.addEventListener("click",()=>{

        navMenu.classList.remove("active");

        menuBtn.innerHTML="☰";

    });

});

/* ==========================================
   NAVBAR SHADOW
========================================== */

window.addEventListener("scroll",()=>{

    const header=document.querySelector("header");

    if(window.scrollY>80){

        header.style.boxShadow="0 8px 30px rgba(0,0,0,.12)";

    }else{

        header.style.boxShadow="none";

    }

});

/* ==========================================
   SCROLL REVEAL
========================================== */

const reveals=document.querySelectorAll("section");

function revealSection(){

    reveals.forEach(section=>{

        const top=section.getBoundingClientRect().top;

        const visible=window.innerHeight-120;

        if(top<visible){

            section.classList.add("active");

        }

    });

}

window.addEventListener("scroll",revealSection);

revealSection();

/* ==========================================
   GALLERY EFFECT
========================================== */

document.querySelectorAll(".gallery img").forEach(image=>{

    image.addEventListener("mouseenter",()=>{

        image.style.transform="scale(1.05) rotate(.5deg)";

    });

    image.addEventListener("mouseleave",()=>{

        image.style.transform="scale(1)";

    });

});

/* ==========================================
   FLOATING PARALLAX
========================================== */

window.addEventListener("mousemove",(e)=>{

    let x=e.clientX/50;

    let y=e.clientY/50;

    document.querySelectorAll(".floating-lotus").forEach(item=>{

        item.style.transform=`translate(${x}px,${y}px)`;

    });

});

/* ==========================================
   ACTIVE MENU
========================================== */

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-120;

        if(pageYOffset>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("current");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("current");

        }

    });

});

/* ==========================================
   BUTTON RIPPLE EFFECT
========================================== */

document.querySelectorAll(".btn,.btn2").forEach(button=>{

button.addEventListener("click",function(e){

const circle=document.createElement("span");

const x=e.clientX-this.offsetLeft;

const y=e.clientY-this.offsetTop;

circle.style.left=x+"px";
circle.style.top=y+"px";

circle.classList.add("ripple");

this.appendChild(circle);

setTimeout(()=>{

circle.remove();

},600);

});

});

/* ==========================================
   IMAGE FADE
========================================== */

const images=document.querySelectorAll("img");

const imageObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

images.forEach(img=>{

img.style.opacity="0";

img.style.transform="translateY(40px)";

img.style.transition="1s";

imageObserver.observe(img);

});

/* ==========================================
   CARD ANIMATION
========================================== */

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-12px) scale(1.03)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0)";

});

});

/* ==========================================
   BACK TO TOP BUTTON
========================================== */

const topBtn=document.createElement("div");

topBtn.innerHTML="▲";

topBtn.id="topButton";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.right="25px";
topBtn.style.bottom="25px";
topBtn.style.width="55px";
topBtn.style.height="55px";
topBtn.style.borderRadius="50%";
topBtn.style.background="#c79d1b";
topBtn.style.color="white";
topBtn.style.display="flex";
topBtn.style.alignItems="center";
topBtn.style.justifyContent="center";
topBtn.style.cursor="pointer";
topBtn.style.fontSize="22px";
topBtn.style.opacity="0";
topBtn.style.transition=".4s";
topBtn.style.zIndex="999";

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.opacity="1";

}else{

topBtn.style.opacity="0";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

/* ==========================================
   TEMPLE BELL SOUND (Optional)
========================================== */

const bell=document.querySelector(".logo");

bell.addEventListener("click",()=>{

navigator.vibrate?.(150);

});

/* ==========================================
   CONSOLE MESSAGE
========================================== */

console.log("%c🛕 Shri Charbhuja Mandir Makrana","font-size:24px;color:gold;font-weight:bold;");
console.log("Website Designed with ❤️");