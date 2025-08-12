// 7) Escreva um programa que receba uma frase.
// Se a palavra tiver menos que 5 caracteres → maiúsculo.
// Se tiver mais que 5 caracteres → minúsculo.

const frase = "javascript é legal";
const modificada = frase.split("").map(palavra =>
    palavra.length < 5 ? palavra.toUpperCase() : palavra.toLowerCase()
).join("");

console.log(modificada);

