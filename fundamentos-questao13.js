// 13) Escreva um programa que eleve cada número a 3 e depois some o total.

const lista3 = [1,2,3,4];
const somaCubos = lista3.map(num => num ** 3).reduce((a, b) => a + b, 0);
console.log(somaCubos);
