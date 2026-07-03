// crie um progama que lê a nota de um aluno e exibe "aprovado" ou "reprovado". a média tem que ser maior ou igual.

let nota = Number(prompt("Digite sua nota"));
if (nota >= 7 && nota < 11) {
    alert('Aluno Aprovado');
} else if(nota < 0 || nota > 10) {
    alert("Nota inválida");
} else {
    alert("Aluno Reprovado.");
} 