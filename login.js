document.getElementById("formLogin").addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const validUser = users.find(
    user => user.username === username && user.password === password
  );

  if (validUser) {
    localStorage.setItem("isLogin", "true");
    localStorage.setItem("loginUser", username);
    window.location.href = "index.html";
  } else {
    alert("Username atau password salah!");
  }
});
