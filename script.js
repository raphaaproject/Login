// =====================
// Alternar Telas
// =====================
const loginBox = document.getElementById("login-container");
const registerBox = document.getElementById("register-container");

document.getElementById("go-register").onclick = () => {
  loginBox.classList.remove("active");
  registerBox.classList.add("active");
};

document.getElementById("go-login").onclick = () => {
  registerBox.classList.remove("active");
  loginBox.classList.add("active");
};


// =====================
// Login Normal (LOCAL)
// =====================
document.getElementById("btn-login").onclick = () => {
  const email = document.getElementById("login-email").value;
  const senha = document.getElementById("login-senha").value;

  if (!email || !senha) {
    alert("Preencha todos os campos");
    return;
  }

  alert("Login normal funcionando (falta seu backend)");
};


// =====================
// Registro Normal
// =====================
document.getElementById("btn-register").onclick = () => {
  const nome = document.getElementById("register-nome").value;
  const email = document.getElementById("register-email").value;
  const senha = document.getElementById("register-senha").value;

  if (!nome || !email || !senha) {
    alert("Preencha todos os campos");
    return;
  }

  alert("Cadastro normal funcionando (falta backend)");
};


// ==============================
// GOOGLE LOGIN (MODELO PRONTO)
// ==============================
// Você precisa ativar OAuth no Google Cloud
// E colocar seu Client ID abaixo

const GOOGLE_CLIENT_ID = "COLOQUE_AQUI_SEU_CLIENT_ID";

document.getElementById("google-login").onclick = () => {
  alert("Google Login é REAL, mas faltam suas credenciais do Google.");
};

document.getElementById("google-register").onclick = () => {
  alert("Google Registro é REAL, mas faltam credenciais.");
};


// ==============================
// FACEBOOK LOGIN (MODELO PRONTO)
// ==============================
// Você precisa criar app no Facebook Developers
// E colocar seu App ID

const FACEBOOK_APP_ID = "COLOQUE_AQUI_SEU_APP_ID";

document.getElementById("facebook-login").onclick = () => {
  alert("Facebook Login precisa do seu APP ID para funcionar.");
};

document.getElementById("facebook-register").onclick = () => {
  alert("Facebook Registro precisa do seu APP ID.");
};