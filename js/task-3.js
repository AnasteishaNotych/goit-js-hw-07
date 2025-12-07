const username = document.querySelector("#name-input");
username.addEventListener("input", handleInput);
let welcomeName;
function handleInput(event) {
  const element = event.target.value.trim();
  if (element === "") {
    welcomeName = "Anonymous";
  } else {
    welcomeName = element;
  }
  const insert = document.querySelector("#name-output");
  insert.textContent = welcomeName;
}
