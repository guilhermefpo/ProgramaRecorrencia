const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout,
});

readline.question("Qual o número para o valor z? ", (respostaZ) => {
  const z = Number(respostaZ);

  readline.question("Qual o valor para n? ", (respostaN) => {
    const n = Number(respostaN);

    global.dadosCompartilhados = { z, n };
    const { iterativa } = require("./src/Iterativa");

    console.log("Iterativa");
    console.log(iterativa(z, n));

    readline.close();
  });
});
