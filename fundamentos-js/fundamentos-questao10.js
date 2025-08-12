// 10) Escreva um programa que converta o nome e sobrenome no formato “T. M. Alan” a partir de “Alan Mathison Turing”.

const nomeCompleto = "Alan Mathison Turing".split(" ");
const resultadoNome = `${nomeCompleto[1][0]}. ${nomeCompleto[2][0]}. ${nomeCompleto[0]}`;

console.log(resultadoNome);

