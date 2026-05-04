/*
  Autor: Gabriel Alves Oliveira
  Data: 2026-05-04
  Propósito: JavaScript básico do portfólio acadêmico.

  Regras didáticas:
  - funções pequenas com nomes claros
  - validação simples (sem backend)
  - comentários explicando a lógica passo a passo
*/

"use strict";

/**
 * Mostra uma mensagem dinâmica quando o usuário clica no botão.
 * Requisito acadêmico: evento onclick que altera texto/exibe mensagem.
 */
function configurarBotaoMensagem() {
  const botao = document.getElementById("btn-mensagem");
  const saida = document.getElementById("mensagem-dinamica");

  if (!botao || !saida) return;

  botao.addEventListener("click", function () {
    saida.textContent = "Olá! Obrigado por visitar meu portfólio acadêmico.";
    botao.textContent = "Mensagem exibida";
  });
}

/**
 * Mostra/oculta o bloco de detalhes da seção "Sobre mim".
 * Requisito acadêmico: pelo menos uma interação de mostrar/ocultar.
 */
function configurarToggleSobre() {
  const botao = document.getElementById("btn-toggle-sobre");
  const detalhes = document.getElementById("sobre-detalhes");

  if (!botao || !detalhes) return;

  botao.addEventListener("click", function () {
    const estaOculto = detalhes.classList.toggle("d-none");
    botao.textContent = estaOculto ? "Mostrar detalhes" : "Ocultar detalhes";
  });
}

/**
 * Valida o formulário usando as regras do HTML5 (required, type="email").
 * Também aplica a classe "was-validated" para exibir mensagens de erro do Bootstrap.
 */
function formularioEstaValido(formulario) {
  formulario.classList.add("was-validated");
  return formulario.checkValidity();
}

/**
 * Captura os dados dos campos e retorna um objeto simples.
 * Isso demonstra "captura de dados" sem precisar de backend.
 */
function capturarDadosFormulario() {
  const nomeInput = document.getElementById("nome");
  const emailInput = document.getElementById("email");
  const mensagemInput = document.getElementById("mensagem");

  const nome = nomeInput ? nomeInput.value.trim() : "";
  const email = emailInput ? emailInput.value.trim() : "";
  const mensagem = mensagemInput ? mensagemInput.value.trim() : "";

  return { nome: nome, email: email, mensagem: mensagem };
}

/**
 * Exibe um resumo dos dados capturados na própria página (sem backend).
 */
function mostrarResultadoFormulario(dados) {
  const caixa = document.getElementById("resultado-formulario");
  const texto = document.getElementById("resultado-texto");
  if (!caixa || !texto) return;

  texto.textContent = "Nome: " + dados.nome + " | Email: " + dados.email + " | Mensagem: " + dados.mensagem;
  caixa.classList.remove("d-none");
}

/**
 * Configura o envio do formulário:
 * 1) impede o reload (preventDefault)
 * 2) valida campos obrigatórios
 * 3) usa alert() com mensagem personalizada
 * 4) mostra resumo na página
 */
function configurarFormulario() {
  const formulario = document.getElementById("formulario-form");
  if (!formulario) return;

  formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!formularioEstaValido(formulario)) {
      alert("Por favor, preencha corretamente os campos obrigatórios.");
      return;
    }

    const dados = capturarDadosFormulario();
    alert("Obrigado, " + dados.nome + "! Sua mensagem foi registrada (sem backend).");
    mostrarResultadoFormulario(dados);

    formulario.classList.add("is-sent");
    window.setTimeout(function () {
      formulario.classList.remove("is-sent");
    }, 450);

    formulario.reset();
    formulario.classList.remove("was-validated");
  });

  const botaoOcultar = document.getElementById("btn-ocultar-resultado");
  const caixa = document.getElementById("resultado-formulario");
  if (botaoOcultar && caixa) {
    botaoOcultar.addEventListener("click", function () {
      caixa.classList.add("d-none");
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  configurarBotaoMensagem();
  configurarToggleSobre();
  configurarFormulario();
});
