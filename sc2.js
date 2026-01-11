document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("loginForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    const emailError = document.getElementById("emailError");
    const passError = document.getElementById("passError");

    emailError.textContent = "";
    passError.textContent = "";

    let isValid = true;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
      emailError.textContent = "Email is required";
      isValid = false;
    } else if (!emailPattern.test(email)) {
      emailError.textContent = "Enter a valid email";
      isValid = false;
    }

    if (password === "") {
      passError.textContent = "Password is required";
      isValid = false;
    } else if (password.length < 8) {
      passError.textContent = "Password must be at least 8 characters";
      isValid = false;
    }

    if (isValid) {
      alert("Login Successful ");
      form.reset();
    }
  });
});
