const body = document.body;
const imageContainer = document.querySelector(".image-container");
const responseImg = document.getElementById("response-img");

function createEmoji(type) {
  const emoji = document.createElement("div");
  emoji.classList.add("emoji");

  if (type === "yes") {
    emoji.textContent = "❤️";
  } else {
    emoji.textContent = "💧";
    emoji.classList.add("tear");
  }

  emoji.style.left = Math.random() * 100 + "vw";
  emoji.style.fontSize = Math.random() * 24 + 16 + "px";
  body.appendChild(emoji);

  setTimeout(() => emoji.remove(), 2500);
}

function showImage(type) {
  // скрыть, если уже есть фото
  imageContainer.classList.remove("visible");
  imageContainer.classList.add("hidden");

  setTimeout(() => {
    responseImg.src = type === "yes" ? "img/happy.jpg" : "img/sad.jpg";
    imageContainer.classList.remove("hidden");
    imageContainer.classList.add("visible");
  }, 200);
}

document.querySelector(".yes").addEventListener("click", () => {
  for (let i = 0; i < 20; i++) {
    setTimeout(() => createEmoji("yes"), i * 80);
  }
  showImage("yes");
});

document.querySelector(".no").addEventListener("click", () => {
  for (let i = 0; i < 20; i++) {
    setTimeout(() => createEmoji("no"), i * 80);
  }
  showImage("no");
});
