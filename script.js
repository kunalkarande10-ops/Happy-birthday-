// Page Navigation

let currentPage = 1;
const totalPages = 8;

function nextPage(){

document
.getElementById("page"+currentPage)
.classList.remove("active");

currentPage++;

if(currentPage <= totalPages){

document
.getElementById("page"+currentPage)
.classList.add("active");

}

}

// Gift Reveal

function openGift(element,message){

element.innerHTML = `
<div style="
padding:10px;
font-size:16px;
font-weight:600;
line-height:1.4;
">
${message}
</div>
`;

element.style.fontSize = "16px";
element.style.background = "#fff";

}

// Floating Balloons

const balloonContainer =
document.getElementById("balloons");

const balloons = [
"🎈",
"🎈",
"🎈",
"🎀",
"🌸"
];

for(let i=0;i<20;i++){

let balloon =
document.createElement("div");

balloon.classList.add("balloon");

balloon.innerHTML =
balloons[
Math.floor(
Math.random()*balloons.length
)
];

balloon.style.left =
Math.random()*100+"vw";

balloon.style.animationDuration =
(Math.random()*8+8)+"s";

balloon.style.animationDelay =
Math.random()*5+"s";

balloonContainer.appendChild(balloon);

}

// Cute Rabbits

const rabbitContainer =
document.getElementById("rabbits");

for(let i=0;i<5;i++){

let rabbit =
document.createElement("div");

rabbit.classList.add("rabbit");

rabbit.innerHTML = "🐰";

rabbit.style.top =
(20 + Math.random()*60)+"vh";

rabbit.style.animationDelay =
(i*2)+"s";

rabbitContainer.appendChild(rabbit);

}

// Music Button

const musicBtn =
document.getElementById("musicBtn");

const audio =
document.querySelector("audio");

if(audio){

musicBtn.addEventListener(
"click",
function(){

if(audio.paused){

audio.play();
musicBtn.innerHTML =
"⏸ Pause";

}else{

audio.pause();
musicBtn.innerHTML =
"🎵 Aarzu";

}

}
);

}

// Reason Cards Animation

const cards =
document.querySelectorAll(".reason-card");

cards.forEach(card=>{

card.addEventListener(
"click",
function(){

card.style.transform =
"scale(1.08)";

setTimeout(()=>{

card.style.transform =
"scale(1)";

},300);

}
);

});

// Finale Sparkles

function createSparkle(){

const sparkle =
document.createElement("div");

sparkle.innerHTML = "✨";

sparkle.style.position = "fixed";
sparkle.style.left =
Math.random()*100+"vw";

sparkle.style.top =
Math.random()*100+"vh";

sparkle.style.fontSize = "20px";

sparkle.style.pointerEvents =
"none";

document.body.appendChild(
sparkle
);

setTimeout(()=>{

sparkle.remove();

},2000);

}

setInterval(
createSparkle,
500
);