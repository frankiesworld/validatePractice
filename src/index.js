import "./styles.css";

const form = document.querySelector("form");

const email = document.querySelector("#mail");
const emailError = document.querySelector("#mail + span.error");

function validateEmail() {
  if (email.validity.valid) {
    emailError.textContent = "";
    emailError.className = "error";
  } else {
    showMailError();
  }
}

email.addEventListener("input", validateEmail);
email.addEventListener("blur", validateEmail);

const country = document.querySelector("#country");
const countryError = document.querySelector("#country + span.error");

function validateCountry() {
  if (country.validity.valid) {
    countryError.textContent = "";
    countryError.className = "error";
  } else {
    showCountryError();
  }
}

country.addEventListener("input", validateCountry);
country.addEventListener("blur", validateCountry);

const postal = document.querySelector("#postal");
const postalError = document.querySelector("#postal + span.error");

function validatePostal() {
  if (postal.validity.valid) {
    postalError.textContent = "";
    postalError.className = "error";
  } else {
    showPostalError();
  }
}

postal.addEventListener("input", validatePostal);
postal.addEventListener("blur", validatePostal);

const password = document.querySelector("#password");
const passwordError = document.querySelector("#password + span.error");

function validatePassword() {
  if (password.validity.valid) {
    passwordError.textContent = "";
    passwordError.className = "error";
  } else {
    showPasswordError();
  }
  if (confirmPass.value !== "") {
    validateConfirmPass();
  }
}
password.addEventListener("input", validatePassword);
password.addEventListener("blur", validatePassword);

const confirmPass = document.querySelector("#confirmPass");
const confirmPassError = document.querySelector("#confirmPass + span.error");

function validateConfirmPass() {
  if (confirmPass.value !== password.value) {
    confirmPass.setCustomValidity("Password does not match");
  } else {
    confirmPass.setCustomValidity("");
  }
  if (confirmPass.validity.valid && confirmPass.value === password.value) {
    confirmPassError.textContent = "";
    confirmPassError.className = "error";
  } else {
    showConfirmPassError();
  }
}

confirmPass.addEventListener("input", validateConfirmPass);
confirmPass.addEventListener("blur", validateConfirmPass);

function showCountryError() {
  if (country.validity.valueMissing) {
    countryError.textContent = "Enter Country";
  }
  countryError.className = "error active";
}

function showPostalError() {
  if (postal.validity.valueMissing) {
    postalError.textContent = "Enter Postal Code";
  } else if (postal.validity.tooShort) {
    postalError.textContent = `Postal Code should be at least ${postal.minLength} characters; you entered ${postal.value.length}.`;
  }
  postalError.className = "error active";
}

function showPasswordError() {
  if (password.validity.valueMissing) {
    passwordError.textContent = "Enter Password";
  } else if (password.validity.tooShort) {
    passwordError.textContent = `Password should be at least ${password.minLength} characters; you entered ${password.value.length}.`;
  }
  passwordError.className = "error active";
}

function showConfirmPassError() {
  if (confirmPass.validity.valueMissing) {
    confirmPassError.textContent = "Confirm Password";
  } else if (confirmPass.value !== password.value) {
    confirmPassError.textContent = "Passwords do not match";
  }
  confirmPassError.className = "error active";
}

function showMailError() {
  if (email.validity.valueMissing) {
    emailError.textContent = "Enter Email";
  } else if (email.validity.tooShort) {
    emailError.textContent = `Email should be at least ${email.minLength} characters; you entered ${email.value.length}.`;
  } else if (email.validity.typeMismatch) {
    emailError.textContent = "Needs to be an email format (example@abc.com).";
  }
  emailError.className = "error active";
}

form.addEventListener("submit", (event) => {
  if (!email.validity.valid) {
    showMailError();
  } else if (!country.validity.valid) {
    showCountryError();
  } else if (!postal.validity.valid) {
    showPostalError();
  } else if (!password.validity.valid) {
    showPasswordError();
  } else if (
    !confirmPass.validity.valid ||
    confirmPass.value !== password.value
  ) {
    showConfirmPassError();
  } else {
    alert("i guess you smart 🙌");
  }
  event.preventDefault();
});
