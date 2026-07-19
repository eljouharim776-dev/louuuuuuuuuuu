const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

// زر "لا" كيهرب
function moveButton() {

    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 80);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
}

noBtn.addEventListener("mouseover", moveButton);
noBtn.addEventListener("touchstart", moveButton);

// زر نعم
yesBtn.addEventListener("click", () => {

    window.location.href = "love.html";

});

// قلوب متحركة
const hearts = document.querySelector(".hearts");

setInterval(() => {

    const heart = document.createElement("div");

    heart.className = "floating-heart";

    heart.innerHTML = ["💖","💕","💗","💞","🌸","🎀"][Math.floor(Math.random()*6)];

    heart.style.left = Math.random()*100 + "%";

    heart.style.fontSize = (20 + Math.random()*25)+"px";

    hearts.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },8000);

},300);