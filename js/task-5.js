function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}
const paper = document.querySelector(".change-color");
paper.addEventListener("click", handleChangeColor);
function handleChangeColor(event) {
  const color = getRandomHexColor();
  document.body.style.backgroundColor = color;
  const colorDefen = document.querySelector(".color");
  colorDefen.textContent = color;
}
