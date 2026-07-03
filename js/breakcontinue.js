// processador de listas de compras com cancelamento

// let produto = 0, total = 0, precoDoProduto = 0;

// while (true) {
//     let entradaCompra = prompt(`Produto: ${produto+1} - Digite o preço do produto ou fim para finalizar`);

//     if (entradaCompra.toLowerCase() === 'fim') {

//         break;

//     }

//     precoDoProduto = parseFloat(entradaCompra);

//     if (isNaN(precoDoProduto) || precoDoProduto < 0) {

//         console.log("Preço Inváido");
//         alert("Preço Inválido");
//         continue;

//     }

//     total = total + precoDoProduto;
//     produto++;
//     console.log(`Subtotal ${produto} produtos: R$${total.toFixed(2)}`);



// console.log(`Total dinal da compra : R$${total.toFixed(2)} foram comprados ${produto} produtos`);

//}

 // fim

 //1. Exiba os números de 1 a 100, pulando múltiplos de 4 (continue) e parando no promeiro múltiplo de 17 maior que 50 (break).

// let numero1;

// for (numero1 = 1; numero1 <= 100; numero1++){
//     if (numero1 % 4 === 0) {
//         continue;

//     } else if (numero1 % 17 === 0 && numero1 > 50) {
//         break;

//     }
//     console.log(numero1);
// }

// fim

//2. Filtro de notas: leia 10 notas com for. Use continue para ignorar notas inválidas (< 0 ou > 10)
// e calcule a média apenas das válidas.

// let n, soma = 0, contadorDeNotasValidas = 0, media = 0;
// for (n = 1; n <= 10; n++){
//     let nota = Number(prompt("Digite uma nota"));
//     if (nota < 0 || nota > 10){
//         console.log("Nota Inválida");
//         continue;
//     }
//     soma = soma + nota;
//     contadorDeNotasValidas++
// }
// media = soma / contadorDeNotasValidas;
// console.log(`Média é ${media.toFixed(2)}`);

//fim

