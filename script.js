const music = document.getElementById("bg-music");

function handleYes() {
  music.play();
  document.getElementById("page-ask").classList.add("hidden");
  document.getElementById("page-menu").classList.remove("hidden");
  setInterval(createHeart, 300);
}

function moveButton() {
  const btn = document.getElementById("no-btn");
  btn.style.position = "fixed";
  const x = Math.random() * (window.innerWidth - btn.offsetWidth);
  const y = Math.random() * (window.innerHeight - btn.offsetHeight);
  btn.style.left = x + "px";
  btn.style.top = y + "px";
}

function showGift(id) {
  document.getElementById("page-menu").classList.add("hidden");
  document.getElementById("gift-" + id).classList.remove("hidden");
}

function goHome() {
  document
    .querySelectorAll('[id^="gift-"]')
    .forEach((el) => el.classList.add("hidden"));
  document.getElementById("page-menu").classList.remove("hidden");
}

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 2 + 3 + "s";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}
