const openButton = document.getElementById("openButton");
const moreButton = document.getElementById("moreButton");

openButton.addEventListener("click", () => {
  document.getElementById("welcome").classList.add("hidden");
  document.getElementById("surprise").classList.remove("hidden");
  createHearts();
});

moreButton.addEventListener("click", () => {
  document.getElementById("extra").textContent =
    "Boby ❤️ তুমি আমার জীবনের একটি সুন্দর উপহার। নতুন বছরেও তোমার মুখে হাসি দেখতে চাই। Happy New Year! 💖🎆";
  createHearts();
});

function createHearts() {
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (16 + Math.random() * 18) + "px";
    heart.style.animationDelay = (Math.random() * 1.5) + "s";
    document.body.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove(), { once: true });
  }
}
