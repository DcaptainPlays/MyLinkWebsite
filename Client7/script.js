// ===== DITO KA LANG MAG-EDIT =====
// pwede GIF link (https://...) o file sa folder (images/cat.gif)
const gifs = {
  time: "https://media1.tenor.com/m/0Ym9uQRAIoEAAAAC/sad.gif",
  forgive: "https://media1.tenor.com/m/1W0yh-tTjNIAAAAC/do-bronx.gif",
  yes: "https://media.tenor.com/DpJdyKQKgYkAAAAj/cat-jump.gif",
  promise: "https://media1.tenor.com/m/nisaHYy8yAYAAAAC/besito-catlove.gif",
};

// pictures sa letter page
const photos = ["images/pic1.jpg", "images/pic2.jpg", "images/pic3.jpg"];

// =================================

document.querySelectorAll("[data-img]").forEach(img => img.src = gifs[img.dataset.img]);

photos.forEach(src => {
  const img = document.createElement("img");
  img.src = src;
  img.alt = "";
  img.onerror = () => img.remove();
  document.getElementById("photos").appendChild(img);
});

const visited = [];
let current = "start";

function show(id) {
  document.getElementById(current).classList.remove("active");
  document.getElementById(id).classList.add("active");
  current = id;
  window.scrollTo(0, 0);
}

document.querySelectorAll("[data-go]").forEach(btn => {
  btn.onclick = () => { visited.push(current); show(btn.dataset.go); };
});
document.querySelectorAll("[data-back]").forEach(btn => {
  btn.onclick = () => show(visited.pop());
});

// music card
const song = document.getElementById("song");
const card = document.getElementById("card");
const play = () => song.play().catch(() => alert("Hindi ma-play, check song.mp3"));
card.onclick = () => song.paused ? play() : song.pause();
song.onplay = () => card.classList.add("playing");
song.onpause = () => card.classList.remove("playing");
document.querySelector('[data-go="letter"]').addEventListener("click", () => song.play().catch(() => {}));

// lumulutang na hearts sa yes at promise page
setInterval(() => {
  if (current !== "yes" && current !== "promise") return;
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = "♥";
  heart.style.left = Math.random() * 95 + "vw";
  heart.style.fontSize = 16 + Math.random() * 28 + "px";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}, 250);