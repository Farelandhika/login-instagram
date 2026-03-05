// fungsi login
function login() {

const username = document.getElementById("username").value;
const password = document.getElementById("password").value;
const message = document.getElementById("message");

// validasi login
if (username === "admin" && password === "12345") {

message.style.color = "lightgreen";
message.textContent = "Login berhasil...";

// redirect setelah 1.5 detik
setTimeout(() => {
window.location.href = "https://www.instagram.com";
}, 1500);

} else {

message.style.color = "red";
message.textContent = "Username atau password salah!";
}

}
// fungsi untuk show / hide password
function togglePassword() {

const passwordInput = document.getElementById("password");

if (passwordInput.type === "password") {
passwordInput.type = "text";
} else {
passwordInput.type = "password";
}

}