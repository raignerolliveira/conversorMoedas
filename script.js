const inputValor = document.getElementById("valor");
const selectMoeda = document.getElementById("moeda");
const botaoConverter = document.getElementById("converter");
const resultado = document.getElementById("resultado");

const taxas = {
  dolar: 5.02,
  euro: 5.85,
  libra: 6.78,
};

botaoConverter.addEventListener("click", function () {
  converterMoeda();
});

selectMoeda.addEventListener("change", function () {
  resultado.textContent = "Moeda alterada. Clique em converter novamente.";
  resultado.classList.remove("erro");
});

function converterMoeda() {
  const valorEmReais = Number(inputValor.value);
  const moedaEscolhida = selectMoeda.value;

  if (valorEmReais <= 0 || inputValor.value === "") {
    resultado.textContent = "Digite um valor válido em reais.";
    resultado.classList.add("erro");
    return;
  }

  resultado.classList.remove("erro");

  const valorConvertido = valorEmReais / taxas[moedaEscolhida];

  let nomeMoeda = "";

  if (moedaEscolhida === "dolar") {
    nomeMoeda = "dólares";
  } else if (moedaEscolhida === "euro") {
    nomeMoeda = "euros";
  } else {
    nomeMoeda = "libras";
  }

  resultado.textContent = `R$ ${valorEmReais.toFixed(2)} equivalem a ${valorConvertido.toFixed(2)} ${nomeMoeda}.`;
}
