document.addEventListener("DOMContentLoaded", () => {
  const grid = document.querySelector(".grid");
  const img = ["vida.png", "vida1.jpg", "vida2.jpg",];
  const veces = 1000;
  const imagenes = Array(veces).fill(img).flat();

  imagenes.forEach(imagen => {
    const img = document.createElement("img");
    img.src = `imagenes/${imagen}`;
    grid.appendChild(img);
  });
});

function playAudio() {
    document.getElementById("miAudio").play();
  }
