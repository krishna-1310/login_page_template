document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("signupForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const passError = document.getElementById("passError");
    const cpassError = document.getElementById("cpassError");

    nameError.textContent = "";
    emailError.textContent = "";
    passError.textContent = "";
    cpassError.textContent = "";

    let isValid = true;

    if (name === "") {
      nameError.textContent = "Name is required";
      isValid = false;
    } else if (name.length < 3) {
      nameError.textContent = "Name must be at least 3 characters";
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
      emailError.textContent = "Email is required";
      isValid = false;
    } else if (!emailPattern.test(email)) {
      emailError.textContent = "Enter a valid email";
      isValid = false;
    }

    const passPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (password === "") {
      passError.textContent = "Password is required";
      isValid = false;
    } else if (!passPattern.test(password)) {
      passError.textContent =
        "Password must be 8+ chars with uppercase, lowercase and number";
      isValid = false;
    }
    if (confirmPassword === "") {
      cpassError.textContent = "Confirm password is required";
      isValid = false;
    } else if (password !== confirmPassword) {
      cpassError.textContent = "Passwords do not match";
      isValid = false;
    }

    if (isValid) {
      alert("Signup Successful");
      document.getElementById("signupForm").reset();
      window.location.href = "login.html";
    }
  });
});
