import { database } from "./firebaseConfig.js";
import {
  ref,
  push,
  set,
  child,
  remove,
  onValue
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-database.js";

const pessoa = ref(database, "usuarios");

export async function salvar(usuario, idade) {
  try {
    const referencia = await push(pessoa);
    await set(referencia, {
      usuario: usuario,
      idade: idade,
    });
  } catch (erro) {
    console.error("Erro ao salvar: ", erro);
  }
}

export async function deletar(id) {
  try {
    const referencia = child(pessoa, id);
    await remove(referencia);
  } catch (erro) {
    console.error("Erro ao deletar:", erro);
  }
}

export async function manterLista(callback) {
  onValue(pessoa, (snapshot) => {
    const dados = snapshot.exists() ? snapshot.val() : {};
    callback(dados);
  });
}
