// 1) Escreva uma função que receba um número e retorne o número invertido.
// Exemplo: 12356 retornará 65321.
// O uso de switch/case é necessário.

function inverterNum(num) {
    let strNum = String(num);
    let invertido = "";
    for (let i = strNum.length - 1; i >= 0; i--) {
        switch (strNum[i]) {
            default:
                invertido += strNum[i];
                break;
        }
    }
    return Number(invertido);
}

console.log(inverterNum(12356));
