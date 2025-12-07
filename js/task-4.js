const form = document.querySelector(".login-form");
form.addEventListener("submit", handleForm);
function handleForm(event) {
  event.preventDefault();
  const form = event.target;

  const email = form.elements.email.value;
  const pass = form.elements.password.value;
  if (email.trim() === "" || pass.trim() === "") {
    alert("All form fields must be filled in");
  } else {
    const user = {};
    user.email = email;
    user.password = pass;
    console.log(user);
    event.target.reset();
  }
}
