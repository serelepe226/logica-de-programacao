
//while (i <= 10) {
// console.log(1);
//}
// Cria um menu, opção: 1 Saudação; 2 Data; 0 Encerra.
// let opcao = -1;
// while (opcao !== 0) {
//     opcao = Number(prompt(`Digite uma opção: \n 1-Saudação \n 2-Data de Hoje \n 0-Encerrar`));

//     if (opcao === 1) {
//         console.log("Olá Mundo");
//     } else if (opcao === 2) {
//         console.log(new Date().toLocaleDateString('pt-BR'));
//     } else if (opcao !== 0) {
//         console.log("Opção Inválida!");
//     }
// }

// fim

// faca um programa que informe o saldo inicial e realize saques critério de parada é saldo menor ou igual a zero

// let saldo = 1000; 

// while (saldo > 0) {
//     let saque = Number(prompt(`Saldo: R$ ${saldo.toFixed(2)} \n Digite um valor para saque`));

//     if (saque <= 0) {

//         console.log("Saque inválido.");
//         alert("Saque inválido.");

//     } else if (saque > saldo) {

//         console.log("Saldo insuficiente.");
//         alert("Saldo Insuficiente.");

//     } else {

//         saldo =- saque;
//         console.log(`Saldo atual: R$ ${saldo.toFixed(2)}`);
//         alert("Saldo atual: R$" + saldo.toFixed(2));

//     }
// }

// console.log("Saldo zerado. Conta encerrada.");
// alert("Saldo zerado. Conta encerrada.");

// fim

//programa pra adivinhar um npumero secreto

// const numeroSecreto = Math.floor(Math.random() * 100 + 1);

// let chute = 0;
// let tentativas = 0;

// while (numeroSecreto !== chute) {
//     chute = Number(prompt("Adivinhe um número de 1 até 100"));
//     tentativas++;

//     if (chute < numeroSecreto) {

//         console.log("Número muito baixo.");
//         alert("Número muito baixooo TwT");
    
//     } else if (chute > numeroSecreto) {

//         console.log("Número muito alto.");
//         alert("Número muito altooo!!!!")
//     }
// }

// console.log(`O Número Secreto é ${numeroSecreto} \n Acertou em: ${tentativas} tentativas`)
// alert("pabens vose acerto \n O número secreto é " + numeroSecreto + " \n Você acertou em " + tentativas + " tentativas :3");

// fim

// sistema de depósito: saldo 0, pedir depositos enqanto o saldo for menor que 5000. exiba o saldo final e o valor depósitos foram feitos.

// let saldo = 0;
// let depositos = 0;

// while (saldo < 5000) {

//     let deposito = Number(prompt(`Seu saldo é: R$${saldo.toFixed(2)} ok? \n Digite um valor pra deposito ok?`));

//     if (deposito <= 0) {

//         console.log("Valor de depósito invaliddoooo!!!! >:(");
//         alert("Valor de depósito invaliddoooo!!!! >:(");
    
//     } else if (deposito >= 20000) {

//         console.log("Roubou um banco? 😥😥😥😥😢😢😦😦😦😦");
//         alert("Roubou um banco? 😥😥😥😥😢😢😦😦😦😦");

//     } else {

//         saldo = saldo + deposito;
//         console.log(`seu saldo é de R$${saldo.toFixed(2)} ok?`);
//         alert("seu saldo é de R$" + saldo.toFixed(2) + " ok?");
//         depositos++;

//     }

// }

// console.log(`Pabéns voce atingiu a meta de R$5.000,00 ok? \n vose atimgiu essa meta com ${depositos} depositos ok?`);
// alert("Pabéns voce atingiu a meta de R$5.000,00 ok? \n vose atimgiu essa meta com " + depositos + " depositos ok?");

// fim

////programa pra adivinhar um npumero secreto com limite de 7 tentativas.

// const numeroSecreto = Math.floor(Math.random() * 100 + 1);

// let chute = 0;
// let tentativas = 7;

// while (numeroSecreto !== chute && tentativas > 0) {

//     chute = Number(prompt(`Adivinhe um número de 1 até 100, \n Você tem  ${tentativas} tentativas!`));
//     tentativas--;

//     if (chute < numeroSecreto) {

//         console.log("Número muito baixo.");
//         alert("Número muito baixooo TwT");
    
//     } else if (chute > numeroSecreto) {

//         console.log("Número muito alto.");
//         alert("Número muito altooo!!!!");


//     } 
    
// }

//     if (tentativas = 0) {

//      console.log(`Game Over!! Acabaram as tentativas! o Número Secreto era ${numeroSecreto}!! >:3`)
//     } else {

//         console.log(`O Número Secreto é ${numeroSecreto} \n Acertou em: ${tentativas} tentativas`)
//         alert("pabens vose acerto \n O número secreto é " + numeroSecreto + " \n Você acertou em " + tentativas + " tentativas :3");

//     }

// fim

// crie um menu comwhile: 

// let opcao = -1;

// while (opcao !== 0) {
//     let temperaturaAtual;
//     let temperatura = parseFloat(prompt("Digite a temperatura"));
//     opcao = parseInt(prompt(`Digite a opção para conversão: \n 1- De Celsius para Fahrenheit \n 2- De Fahrenheit para Celsius \n 0- para Sair`));
    
//     if (opcao === 1) {

//         temperaturaAtual = temperatura * 1.8 + 32;

//     } else if (opcao === 2) {

//         temperaturaAtual = (temperatura - 32) / 1.8;

//     } else if (opcao !== 0) {

//         temperaturaAtual = "Opção inválida";
    
//     }

// }

// console.log("A temperatura atual é ", temperaturaAtual);
// alert(`A temperatura atual é ${temperaturaAtual}`);
