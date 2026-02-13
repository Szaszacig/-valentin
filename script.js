const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const state1 = document.getElementById("state1");
const state2 = document.getElementById("state2");

let noClicks = 0;

// alap + 3 növelés
const scales = [1.0, 1.7, 2.4, 3.0];

function setYesScale(scale){
yesBtn.classList.remove("pop");
void yesBtn.offsetWidth; // anim újraindítás
yesBtn.style.transform = `scale(${scale})`;
yesBtn.classList.add("pop");
}

noBtn.addEventListener("click", () => {
noClicks++;

const nextScale = scales[Math.min(noClicks, 3)];
setYesScale(nextScale);

if (noClicks >= 3) {
noBtn.style.opacity = "0";
noBtn.style.pointerEvents = "none";
setTimeout(() => {
noBtn.style.display = "none";
}, 180);
}
});

yesBtn.addEventListener("click", () => {
state1.style.display = "none";
state2.style.display = "block";
});