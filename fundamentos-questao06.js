// 6) Escreva um programa que encontre o número com maior quantidade de ocorrência em um array de números.

const numeros = [1,3,2,4,3,5,2,2];
let contador = {};
let maisFrequente = numeros[0];
let maxContagem = 0;

for (let num of numeros) {
    contador[num] = (contador[num] || 0) + 1;
    if (contador[num] > maxContagem) {
        maxContagem = contador[num];
        maisFrequente = num;

    }
}

console.log(`Numero mais frequente : ${maisFrequente} (aparece ${maxContagem} vezes)`);
