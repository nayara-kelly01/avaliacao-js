// 5) Escreva uma função que receba uma frase
// e determine qual a maior palavra encontrada.

function maiorPalavra(frase) {
    let palavras = frase.split(" ");
    let maior = palavras[0];

    for (let palavra of palavras) {
        if (palavra.length > maior.length) {
            maior = palavra;
        }
    }

    return maior;
}

console.log(maiorPalavra("O desenvolvimento da programação é maravilhosa"));
