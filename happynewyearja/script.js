// ===== PALITAN MO DITO ANG TEXT AT SONGS =====
const TEXT = {
  ask: "are you ready to welcome the new year with me, love?",
  letter: "happy new year, baby ja, mahal ko! ♡\n\nnirush ko 'to, opo huhu, so please bear with me ja, and sorry sa wait. wala naman akong need sabihin sa'yo, pero thank you. thank you kasi naayos natin at nalagpasan natin yung dark days natin. kahit nasa verge na tayo, we still fixed our relationship. thank you so much, ja, huhuhu.\n\nthank you for staying, for listening, and for choosing us kahit ang hirap. hindi man perfect yung year natin, sobrang grateful ako na ikaw pa rin yung kasama ko pagpasok ng bago. this year, sana mas maging gentle tayo sa isa't isa, mas mag-usap, mas magtawanan, at mas maraming memories pa together.\n\ni miss you so much, mahal. i love you, baby ja. happy new year sa atin ♡",
  memories: "every picture here is a day i’d happily live again. let’s make even more this year, ja! thank you ja dahil nakipagmeet ka kanina huhuhu ♡",
  playlist: "songs that remind me of you, of us, and of home. thank you, mahal!",
  last: "thank you for being my favorite part of the year. here’s to more love and less distance. i love you always, JA! ♡"
};
const SONGS = [ // [title, file sa music folder]
  ["Kyle Raphael – Libu-Libong Buwan", "music/song1.mp3"],
  ["APO Hiking Society - Panalangin", "music/song2.mp3"],
  ["Green Day - Last Night On Earth ", "music/song3.mp3"]
];
const TARGET = new Date(2027, 0, 1); // Jan 1, 2027, 12:00 AM
// =============================================
const $ = s => document.querySelector(s), pages = [...document.querySelectorAll(".page")];
const audio = $("#audio"), timer = $("#timer");
let cur = 0, song = 0, typing, done = false;

// missing picture = nakatago lang
document.querySelectorAll("img").forEach(i => i.onerror = () => i.style.visibility = "hidden");
for (let n = 1; n <= 8; n++) {
  const i = new Image(); i.src = `images/collage${n}.png`; i.alt = "";
  i.style.animationDelay = n * .15 + "s"; i.onerror = () => i.remove();
  $(".collage").append(i);
}

function type(el) {
  clearInterval(typing);
  if (!el) return;
  const t = [...TEXT[el.dataset.key]]; let n = 0; el.textContent = "";
  typing = setInterval(() => { el.textContent += t[n++]; if (n >= t.length) clearInterval(typing); }, 35);
}
function show(n) {
  pages[cur].classList.remove("on");
  cur = n % pages.length; pages[cur].classList.add("on");
  scrollTo(0, 0); type(pages[cur].querySelector(".type"));
}
function load(n, play) {
  song = (n + SONGS.length) % SONGS.length; audio.src = SONGS[song][1];
  [...$("#list").children].forEach((li, i) => li.classList.toggle("sel", i === song));
  if (play) audio.play().catch(() => {});
}
SONGS.forEach((s, i) => { const li = document.createElement("li"); li.textContent = s[0]; li.onclick = () => load(i, true); $("#list").append(li); });
load(0);
document.querySelectorAll(".go").forEach(b => b.onclick = () => {
  if (cur === 0 && audio.paused) audio.play().catch(() => {});
  show(cur + 1);
});
$("#play").onclick = () => audio.paused ? audio.play().catch(() => alert("Lagyan muna ng .mp3 ang music folder")) : audio.pause();
$("#prev").onclick = () => load(song - 1, true);
$("#next").onclick = () => load(song + 1, true);
audio.onplay = () => { $("#disc").classList.add("spin"); $("#play").textContent = "⏸"; };
audio.onpause = () => { $("#disc").classList.remove("spin"); $("#play").textContent = "▶"; };
audio.onended = () => load(song + 1, true);
audio.ontimeupdate = () => $("#seek").value = audio.currentTime / audio.duration * 100 || 0;
$("#seek").oninput = e => { if (audio.duration) audio.currentTime = e.target.value / 100 * audio.duration; };

const units = ["days", "hours", "minutes", "seconds"];
timer.innerHTML = units.map(u => `<div><b></b>${u}</div>`).join("");
function tick() {
  const s = Math.max(0, Math.ceil((TARGET - Date.now()) / 1000));
  [s / 86400, s / 3600 % 24, s / 60 % 60, s % 60].forEach((v, i) => {
    const b = timer.children[i].firstChild, t = String(Math.floor(v)).padStart(2, "0");
    if (b.textContent !== t) { b.textContent = t; b.classList.remove("tick"); void b.offsetWidth; b.classList.add("tick"); }
  });
  if (!s && !done) { done = true; $("h1").textContent = "happy new year!"; for (let i = 0; i < 80; i++) setTimeout(drop, i * 50, "🎉"); }
}
function drop(c) {
  const e = document.createElement("span"); e.className = "fall"; e.textContent = c || "♥✿✦"[Math.random() * 3 | 0];
  e.style.cssText = `left:${Math.random() * 100}vw;font-size:${12 + Math.random() * 24}px;animation-duration:${4 + Math.random() * 5}s`;
  $("#fx").append(e); setTimeout(() => e.remove(), 9000);
}
setInterval(tick, 250); setInterval(drop, 350); tick(); type(pages[0].querySelector(".type"));
