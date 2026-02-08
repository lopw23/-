const input = document.getElementById("input");
const texto = document.getElementById("texto");
const opcoes = document.getElementById("opcoes");
const simbolo = document.getElementById("simbolo");

let etapa = 1;

/* MENSAGENS PARA QUEM INSPECIONA */
console.log("%cLIMIAR", "font-size:20px; font-weight:bold;");
console.log("Nem todos atravessam.");
console.log("Observe antes de responder.");
console.log("Quatro passaram.");
console.log("Nenhum voltou.");

input.addEventListener("keydown", e => {
  if (e.key === "Enter") {

    if (etapa === 1 && input.value.toLowerCase() === "limiar") {
      etapa = 2;
      texto.innerText = "Apenas um respondeu primeiro.";
      input.classList.add("hidden");
      opcoes.classList.remove("hidden");
    }

    if (etapa === 3 && input.value === "0") {
      revelar();
    }
  }
});

document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", () => {

    if (btn.dataset.correto === "true") {
      etapa = 3;
      texto.innerText = "Quatro passaram.\nQuantos ficaram para trás?";
      opcoes.classList.add("hidden");
      input.classList.remove("hidden");
      input.type = "number";
      input.value = "";
      input.focus();
    }

  });
});

function revelar() {
  document.body.innerHTML = "";
  document.body.appendChild(simbolo);
  simbolo.classList.remove("hidden");

  console.log("Registro concluído.");
}
