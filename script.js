// ===========================
// ELEMENT
// ===========================

const pages = document.querySelectorAll(".page");

const menuCards = document.querySelectorAll(".menuCard");

const nextBtns = document.querySelectorAll(".next");

const prevBtns = document.querySelectorAll(".prev");

const backHome = document.querySelectorAll(".backMenu");

const loading = document.getElementById("loading");

const pinPage = document.getElementById("pinPage");

const home = document.getElementById("home");

const menu = document.getElementById("menu");

const music = document.getElementById("music");

const pinBtn = document.getElementById("pinBtn");

const pin = document.getElementById("pin");

const startBtn = document.getElementById("startBtn");

const replay = document.getElementById("replay");

// ===========================
// LOADING
// ===========================

window.onload = () => {

setTimeout(()=>{

loading.style.display="none";

pinPage.classList.remove("hidden");

},1800);

};

// ===========================
// SHOW PAGE
// ===========================

function showPage(id){

pages.forEach(page=>{

page.classList.add("hidden");

});

document.getElementById(id).classList.remove("hidden");

window.scrollTo({

top:0,

behavior:"smooth"

});

}

// ===========================
// PIN
// ===========================

const PASSWORD="2706";

pinBtn.onclick=()=>{

if(pin.value===PASSWORD){

Swal.fire({

icon:"success",

title:"Selamat Datang 💙",

timer:1200,

showConfirmButton:false

});

showPage("home");

music.play();

}else{

Swal.fire({

icon:"error",

title:"PIN Salah"

});

pin.value="";

}

};

pin.addEventListener("keypress",(e)=>{

if(e.key==="Enter"){

pinBtn.click();

}

});

// ===========================
// HOME
// ===========================

startBtn.onclick=()=>{

showPage("menu");

confetti();

};

// ===========================
// MENU
// ===========================

menuCards.forEach(card=>{

card.onclick=()=>{

showPage(card.dataset.page);

if(card.dataset.page==="love"){

startLove();

}

}

});

// ===========================
// NEXT
// ===========================

nextBtns.forEach(btn=>{

btn.onclick=()=>{

showPage(btn.dataset.next);

if(btn.dataset.next==="love"){

startLove();

}

if(btn.dataset.next==="ending"){

confetti();

}

}

});

// ===========================
// PREV
// ===========================

prevBtns.forEach(btn=>{

btn.onclick=()=>{

showPage(btn.dataset.prev);

}

});

// ===========================
// BACK HOME
// ===========================

backHome.forEach(btn=>{

btn.onclick=()=>{

showPage("menu");

}

});

// ===========================
// REPLAY
// ===========================

replay.onclick=()=>{

showPage("home");

};
// ===========================
// LOVE METER
// ===========================

const percent = document.getElementById("lovePercent");
const progress = document.getElementById("progressCircle");

let loveStarted = false;

function startLove(){

if(loveStarted) return;

loveStarted = true;

let value = 0;

const radius = 90;
const keliling = 2 * Math.PI * radius;

progress.style.strokeDasharray = keliling;

const timer = setInterval(()=>{

value++;

percent.innerHTML = value + "%";

const offset = keliling - (value/100)*keliling;

progress.style.strokeDashoffset = offset;

if(value >= 100){

clearInterval(timer);

Swal.fire({

icon:"success",

title:"100% 💙",

text:"Forever Together",

timer:1800,

showConfirmButton:false

});

confetti();

}

},25);

}

// ===========================
// GALLERY
// ===========================

const images = document.querySelectorAll(".galleryImg");

const modal = document.getElementById("imageModal");

modal.classList.add("hidden");

const preview = document.getElementById("previewImage");

const closeImage = document.getElementById("closeImage");

images.forEach(img=>{

img.onclick=()=>{

modal.classList.add("show");

preview.src = img.src;

}

});

closeImage.onclick=()=>{

modal.classList.add("show");

}

modal.onclick=(e)=>{

if(e.target===modal){

modal.classList.add("show");
}

};

// ===========================
// CONFETTI
// ===========================

function confetti(){

for(let i=0;i<70;i++){

const item=document.createElement("div");

item.className="confetti";

item.style.left=Math.random()*100+"vw";

item.style.top="-20px";

item.style.background=`hsl(${180+Math.random()*40},100%,60%)`;

item.style.animationDuration=(2+Math.random()*3)+"s";

document.body.appendChild(item);

setTimeout(()=>{

item.remove();

},5000);

}

}

// ===========================
// MUSIC
// ===========================

document.addEventListener("click",()=>{

if(music.paused){

music.play().catch(()=>{});

}

});

// ===========================
// RIPPLE
// ===========================

document.querySelectorAll("button").forEach(btn=>{

btn.addEventListener("click",function(e){

const ripple=document.createElement("span");

ripple.className="ripple";

const rect=this.getBoundingClientRect();

ripple.style.left=(e.clientX-rect.left)+"px";

ripple.style.top=(e.clientY-rect.top)+"px";

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});

// ===========================
// END
// ===========================

console.log("Birthday Website Ready 💙");