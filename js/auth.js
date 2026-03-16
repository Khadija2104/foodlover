window.onload = function () {
  const isLoggedIn = localStorage.getItem("loggedIn");

  const loginLink = document.querySelector('a[href="login.html"]');
  const signupLink = document.querySelector('a[href="signup.html"]');
  const logoutLink = document.querySelector('a[onclick="logout()"]');

  if (isLoggedIn === "true") {
    loginLink && (loginLink.style.display = "none");
    signupLink && (signupLink.style.display = "none");
  } else {
    logoutLink && (logoutLink.style.display = "none");
  }
};

window.onload = function () {
  const isLoggedIn = localStorage.getItem("loggedIn");

  if (isLoggedIn === "true") {
    document.querySelector('a[href="login.html"]').style.display = "none";
    document.querySelector('a[href="signup.html"]').style.display = "none";
  }
};

function signup() {
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  if (!name || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  const user = {
    name,
    email,
    password
  };

  localStorage.setItem("user", JSON.stringify(user));
  alert("Signup successful! Please login.");
  window.location.href = "login.html";
}

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const user = JSON.parse(localStorage.getItem("user"));

  if (user && user.email === email && user.password === password) {
    localStorage.setItem("loggedIn", "true");
    alert("Login successful!");
    window.location.href = "index.html";
  } else {
    alert("Invalid email or password");
  }
}

function logout() {
  localStorage.removeItem("loggedIn");
  alert("Logged out successfully!");
  window.location.href = "login.html";
}
