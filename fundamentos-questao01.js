// 1) Escreva um programa em Javascript que exiba propriedades de data e hora no seguinte formato:
// ◦ Hoje é: [dia da semana].
// ◦ A hora atual é: [hora atual no formato de HH:MM:SS].

const hoje = new Date();
const diasSemana = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

console.log(`hoje é ${diasSemana[hoje.getDay()]}.`);

const hora = String(hoje.getHours()).padStart(2, "0");
const minutos = String(hoje.getMinutes()).padStart(2, "0");
const segundos = String(hoje.getSeconds()).padStart(2, "0");

console.log(`A hora atual é ${hora}:${minutos}:${segundos}.`);
