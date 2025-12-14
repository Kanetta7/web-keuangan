document.getElementById("formRegister").addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  // cek username sudah ada atau belum
  const userExist = users.find(user => user.username === username);

  if (userExist) {
    alert("Username sudah terdaftar!");
    return;
  }

  users.push({
    username: username,
    password: password
  });

  localStorage.setItem("users", JSON.stringify(users));

  alert("Registrasi berhasil! Silakan login.");
  window.location.href = "login.html";
});
