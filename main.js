import { salvar, deletar, manterLista } from "./crud.js";

const usuarioInput = document.getElementById("usuario");
const idadeInput = document.getElementById("idade");
const botao = document.getElementById("botao-salvar");
const lista = document.getElementById("lista");

function criarItem(id, nome, idade) {
  const li = document.createElement("li");

  li.innerHTML = `
  <div class="usuarios">
    <span>Nome: <strong>${nome}</strong> — Idade: <strong>${idade}</strong></span>
    <button class="btn-excluir">Excluir</button>
  </div>
  `;

  li.querySelector(".btn-excluir").addEventListener("click", () => {
    deletar(id);
  });

  return li;
}

function carregarLista() {
  manterLista((dados) => {
    lista.innerHTML = "";

    for (const id in dados) {
      const item = dados[id];
      const li = criarItem(id, item.usuario, item.idade);
      lista.appendChild(li);
    }
  });
}

// Salvar
botao.addEventListener("click", async () => {
  const nome = usuarioInput.value;
  const idade = idadeInput.value;

  if (!nome || !idade) {
    alert("Preencha tudo!");
    return;
  }

  await salvar(nome, idade);

  carregarLista()

  usuarioInput.value = "";
  idadeInput.value = "";
});

window.addEventListener("load", () => carregarLista());
