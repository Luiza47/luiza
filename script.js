/* =========================
   MENU MOBILE
   ========================= */

const menuButton = document.getElementById("menuButton");
const menu = document.getElementById("menu");

menuButton.addEventListener("click", function () {

    menu.classList.toggle("ativo");

    const aberto = menu.classList.contains("ativo");

    menuButton.setAttribute("aria-expanded", aberto);

    menuButton.textContent = aberto ? "✕" : "☰";

});


/* Fecha o menu ao clicar em um link */

const links = document.querySelectorAll("#menu a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        menu.classList.remove("ativo");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.textContent = "☰";

    });

});


/* =========================
   TEMA CLARO / ESCURO
   ========================= */

const temaButton = document.getElementById("temaButton");


function atualizarTema() {

    const escuro =
        document.body.classList.contains("escuro");

    if (escuro) {

        temaButton.textContent = "☀️";

        temaButton.setAttribute(
            "aria-label",
            "Ativar tema claro"
        );

    } else {

        temaButton.textContent = "🌙";

        temaButton.setAttribute(
            "aria-label",
            "Ativar tema escuro"
        );

    }

}


/* Recupera o tema salvo */

const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "escuro") {

    document.body.classList.add("escuro");

}

atualizarTema();


/* Troca o tema */

temaButton.addEventListener("click", function () {

    document.body.classList.toggle("escuro");

    const escuro =
        document.body.classList.contains("escuro");

    localStorage.setItem(
        "tema",
        escuro ? "escuro" : "claro"
    );

    atualizarTema();

});


/* =========================
   FORMULÁRIO
   ========================= */

const formulario =
    document.getElementById("formulario");

const mensagemSucesso =
    document.getElementById("mensagemSucesso");


formulario.addEventListener("submit", function (event) {

    event.preventDefault();


    const nome =
        document.getElementById("nome").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const mensagem =
        document.getElementById("mensagem").value.trim();


    const erroNome =
        document.getElementById("erroNome");

    const erroEmail =
        document.getElementById("erroEmail");

    const erroMensagem =
        document.getElementById("erroMensagem");


    /* Limpa mensagens anteriores */

    erroNome.textContent = "";
    erroEmail.textContent = "";
    erroMensagem.textContent = "";
    mensagemSucesso.textContent = "";


    let valido = true;


    /* =========================
       VALIDAÇÃO DO NOME
       ========================= */

    if (nome === "") {

        erroNome.textContent =
            "Digite seu nome.";

        valido = false;

    } else if (nome.length < 3) {

        erroNome.textContent =
            "O nome deve ter pelo menos 3 caracteres.";

        valido = false;

    }


    /* =========================
       VALIDAÇÃO DO E-MAIL
       ========================= */

    const formatoEmail =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (email === "") {

        erroEmail.textContent =
            "Digite seu e-mail.";

        valido = false;

    } else if (!formatoEmail.test(email)) {

        erroEmail.textContent =
            "Digite um e-mail válido.";

        valido = false;

    }


    /* =========================
       VALIDAÇÃO DA MENSAGEM
       ========================= */

    if (mensagem === "") {

        erroMensagem.textContent =
            "Digite sua mensagem.";

        valido = false;

    } else if (mensagem.length < 10) {

        erroMensagem.textContent =
            "A mensagem deve ter pelo menos 10 caracteres.";

        valido = false;

    }


    /* =========================
       ENVIO
       ========================= */

    if (valido) {

        mensagemSucesso.textContent =
            "Mensagem enviada com sucesso!";

        formulario.reset();

    }

});


/* =========================
   ANO AUTOMÁTICO
   ========================= */

const ano = document.getElementById("ano");

ano.textContent = new Date().getFullYear();
