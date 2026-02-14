function login() {
    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;
    const msg = document.getElementById("mensagem");

    const userCerto = "admin";
    const senhaCerta = "1234";

    if (usuario === userCerto && senha === senhaCerta) {
        msg.style.color = "#00ffcc";
        msg.textContent = "Login realizado!";
         window.location.href = "alunos.html"; 
    } else {
        msg.style.color = "#ff0066";
        msg.textContent = "Usuário ou senha incorretos!";
    }
}

