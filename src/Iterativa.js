function iterativa(z, n) {
  let acumuladorSoma = 0;
  let termoAtual = z / 2;

  for (let passo = 1; passo <= n; passo++) {
    acumuladorSoma += termoAtual;

    termoAtual *= -z / (passo + 2);
  }

  return acumuladorSoma;
}

module.exports = { iterativa };
