// 4) Faça um programa que verifique dois números.
// O retorno deverá ser true se um dos números é 30 ou se a soma dos dois é 30.
// Ou ainda será true se os dois números forem 12.

const n1 = 12;
const n2= 12;
const resultado = (n1 === 30 || n2 === 30 || (n1 + n2 === 30) || (n1 === 12 & n2 === 12));

console.log(resultado);