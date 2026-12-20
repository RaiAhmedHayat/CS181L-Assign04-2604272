// Password Strength Checker - CS181L Assignment 04

function checkPassword() {
  // 1. Read inputs
  var name = document.getElementById("studentName").value;
  var password = document.getElementById("passwordInput").value;
  var result = document.getElementById("resultMessage");

  // 2. Empty check
  if (name === "" || password === "") {
    result.textContent = "Please enter both your name and a password.";
    result.style.color = "red";
  }
  // 3. Weak password check
  else if (password.length < 8) {
    result.textContent = "Weak Password: Use at least 8 characters.";
    result.style.color = "orange";
  }
  // 4. Strong password check
  else {
    result.textContent = "Strong Password! Good job, " + name + ".";
    result.style.color = "green";
  }
}

document.getElementById("checkBtn").addEventListener("click", checkPassword);
