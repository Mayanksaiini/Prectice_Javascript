// accessing html & Css

let email = document.querySelector("#email");
let password = document.querySelector("#password");
let confirmInput = document.querySelector("#confirm");
let form = document.querySelector("form");
let emailField = document.querySelector("#emailField");
let passwordField = document.querySelector("#passwordField");
let confirmField = document.querySelector("#confirmField");

// Regex to set
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&^])[A-Za-z\d@$!%*?#&^]{8,}$/;

// Rules used for the live checklist and strength meter
const rules = {
  length: /.{8,}/,
  upper: /[A-Z]/,
  lower: /[a-z]/,
  number: /\d/,
  special: /[@$!%*?#&^]/,
};

// Show / hide password
document.querySelector("#togglePassword").addEventListener("click", function () {
  let isHidden = password.type === "password";
  password.type = isHidden ? "text" : "password";
  confirmInput.type = isHidden ? "text" : "password";
  this.textContent = isHidden ? "Hide" : "Show";
  this.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
});

// Live checklist + strength meter while typing the password
password.addEventListener("input", function () {
  let passed = 0;

  Object.keys(rules).forEach(function (key) {
    let met = rules[key].test(password.value);
    document
      .querySelector('[data-rule="' + key + '"]')
      .classList.toggle("met", met);
    if (met) passed++;
  });

  let bar = document.querySelector("#strengthBar");
  let text = document.querySelector("#strengthText");
  bar.className = "strength-bar";

  if (password.value === "") {
    text.textContent = "";
  } else if (passed <= 2) {
    bar.classList.add("weak");
    text.textContent = "Weak";
  } else if (passed <= 4) {
    bar.classList.add("medium");
    text.textContent = "Medium";
  } else {
    bar.classList.add("strong");
    text.textContent = "Strong";
  }
});

form.addEventListener("submit", function (dets) {
  dets.preventDefault();

  document.querySelector("#emailError").textContent = "";
  document.querySelector("#passwordError").textContent = "";
  document.querySelector("#confirmMessage").textContent = "";
  document.querySelector("#resultMessage").textContent = "";
  document.querySelector("#resultMessage").className = "form-status";

  let emailans = emailRegex.test(email.value);
  let passwordans = passwordRegex.test(password.value);
  let confirmans =
    confirmInput.value !== "" && confirmInput.value === password.value;

  let isValid = true;

  if (!emailans) {
    document.querySelector("#emailError").textContent = "Email is incorrect";
    document.querySelector("#emailError").style.display = "initial";
    isValid = false;
  }
  emailField.classList.toggle("invalid", !emailans);
  emailField.classList.toggle("valid", emailans);

  if (!passwordans) {
    document.querySelector("#passwordError").textContent =
      "Password is incorrect";
    document.querySelector("#passwordError").style.display = "initial";
    isValid = false;
  }
  passwordField.classList.toggle("invalid", !passwordans);
  passwordField.classList.toggle("valid", passwordans);

  if (!confirmans) {
    document.querySelector("#confirmMessage").textContent =
      "Passwords do not match";
    isValid = false;
  }
  confirmField.classList.toggle("invalid", !confirmans);
  confirmField.classList.toggle("valid", confirmans);

  if (isValid) {
    document.querySelector("#resultMessage").textContent =
      "Everything is correct";
    document.querySelector("#resultMessage").classList.add("success");
  }
});