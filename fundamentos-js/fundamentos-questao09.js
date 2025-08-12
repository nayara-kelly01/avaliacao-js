// 9) Escreva um programa que calcule a soma dos tamanhos de todas as palavras em uma frase.

const frase3 = "eu gosto de programar";
const somaTam = frase3.split("").reduce((acc, palavra)=> acc + palavra.length, 0);

console.log(`Soma dos tamanhos: ${somaTam}`);
