const readline = require('readline-sync');

let matriz = [];

for (let i = 0; i < 3; i++) {
    matriz[i] = [];
    for (let j = 0; j < 3; j++) {
        matriz[i][j] = parseInt(readline.question(`Digite o valor para a posição [${i}][${j}]: `));
    }
}

console.log("\nMatriz informada: ");
for (let i = 0; i < 3; i++) {
    console.log(matriz[i].join(" "));
}

let opcao = 0;

while (opcao !== 4) {
    opcao = parseInt(readline.question(
        "\nEscolha uma opção:\n1 - Somar todos os elementos\n2 - Somar os elementos da diagonal principal\n3 - Somar os elementos da diagonal secundária\n4 - Sair\nOpção: "));

    switch (opcao) {
        case 1:
            let somaLinha1 = matriz[0].reduce((acc, val) => acc + val, 0);
            console.log("Somatório da linha 1: ", somaLinha1);
            break;

        case 2:
            let multDiagonal = matriz[0][0] * matriz[1][1] * matriz [2][2];
            console.log("Multiplicação da diagonal principal: ", multDiagonal);
            break;

        case 3:
            let pares = 0;
            for (let i = 0; i < 3; i++) {
                for (let j = 0; j < 3; j++) {
                    if (matriz[i][j] % 2 === 0) pares++;
                }
            }
            console.log("Quantidade de números pares na matriz: ", pares);
            break;
        
        default:
            console.log("Opção inválida ou saída do programa. Tente novamente.");
    }
}