//Dois números; Operações Matemáticas
const numero1 = Number(prompt("Digite o primeiro número"));
const operador = prompt("Digite o operador aritmético");
const numero2 = Number(prompt("Digite o segundo número"));
let resultado;

switch (operador) {
    case "+" :
        resultado = numero1 + numero2;
    break;
    case "-" :
        resultado = numero1 - numero2;
    break;
    case "/" :
        resultado = (numero2 = 0) 
        ? "Erro: não exist divisão por zero."
        : numero1 / numero2;
    break;
    case "%" :
        resultado = (numero2 = 0) 
        ? "Erro: não exist divisão por zero."
        : numero1 % numero2;
    break;
    case "*" :
        resultado = numero1 * numero2;
    break;
    case "**" :
    case "^":
        resultado = numero1 ** numero2;
    break;
    case"raiz" :
        resultado = numero1 ** (1/numero2);
    break;
}

    alert("O resultado é: " + resultado);
    console.log("O resultado é:", resultado);