const dados = global.dadosCompartilhados;
let z = dados.z;
let n = dados.n;

let soma = 0;
let termoAtual = z / 2;

let i = 1;
do {
  soma += termoAtual;

  termoAtual = termoAtual * (-z / (i + 2));

  i += 1;
} while (i <= n);

module.exports = { soma };
