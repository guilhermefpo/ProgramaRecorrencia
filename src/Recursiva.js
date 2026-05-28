const dados = global.dadosCompartilhados;
let z = dados.z;
let n = dados.n;

let soma = 0;
let i = 1;
let k = n;

do {
  let sinal = i % 2 === 1 ? 1 : -1;

  let numerador = Math.pow(z, i);

  let denominador = 2;
  for (let j = 3; j <= i + 1; j++) {
    denominador *= j;
  }

  let termoAtual = sinal * (numerador / denominador);
  soma += termoAtual;

  i += 1;
} while (i <= k);

module.exports = { soma };
