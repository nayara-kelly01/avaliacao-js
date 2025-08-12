// 2) Escreva um programa em Javascript que calcule a área de um triângulo.
// Você pode fornecer os valores de cada lado em variáveis separadas ou em uma lista de valores.

const a = 5, b = 6, c = 7;
const s = (a + b + c) / 2;
const area = Math.sqrt(s * (s-a) * (s - b) * (s - c));
console.log(`A área do triangulo é ${area.toFixed(2)}`);
