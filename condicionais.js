//* ==================== NÍVEL BÁSICO ====================

//* 1. Verificar maioridade
// let idade = Number(prompt("Digite sua idade:"));
//
// if (idade >= 18) {
//   console.log("Você é maior de idade");
// } else {
//   console.log("Você é menor de idade");
// }

//* 2. Positivo ou negativo (0 conta como negativo)
// let numero = Number(prompt("Digite um número:"));
//
// if (numero > 0) {
//   console.log("O número é positivo");
// } else {
//   console.log("O número é negativo");
// }

//* 3. Aprovação em uma prova
// let nota = Number(prompt("Digite a nota do aluno (0 a 100):"));
//
// if (nota >= 60) {
//   console.log("Aprovado");
// } else {
//   console.log("Reprovado");
// }

//* 4. Positivo, negativo ou zero
// let numero = Number(prompt("Digite um número:"));
//
// if (numero > 0) {
//   console.log("O número é positivo");
// } else if (numero < 0) {
//   console.log("O número é negativo");
// } else {
//   console.log("O número é zero");
// }

//* 5. Classificação de idade
// let idade = Number(prompt("Digite sua idade:"));
//
// if (idade >= 0 && idade < 13) {
//   console.log("Você é uma Criança");
// } else if (idade >= 13 && idade < 18) {
//   console.log("Você é um Adolescente");
// } else if (idade >= 18) {
//   console.log("Você é um Adulto");
// } else {
//   console.log("Idade inválida, insira um número positivo.");
// }

//* 6. Par ou ímpar
// let numero = Number(prompt("Digite um número:"));
//
// if (numero % 2 === 0) {
//   console.log("O número é par");
// } else {
//   console.log("O número é ímpar");
// }


//* ==================== NÍVEL INTERMEDIÁRIO ====================

//* 1. Calculadora simples
// let num1 = Number(prompt("Digite o primeiro número:"));
// let num2 = Number(prompt("Digite o segundo número:"));
// let operacao = prompt("Digite a operação (+, -, *, /):");
//
// if (operacao === "+") {
//   console.log(`Resultado: ${num1 + num2}`);
// } else if (operacao === "-") {
//   console.log(`Resultado: ${num1 - num2}`);
// } else if (operacao === "*") {
//   console.log(`Resultado: ${num1 * num2}`);
// } else if (operacao === "/") {
//   if (num2 === 0) {
//     console.log("Não é possível dividir por zero");
//   } else {
//     console.log(`Resultado: ${num1 / num2}`);
//   }
// } else {
//   console.log("Operação inválida");
// }

//* 2. Maior entre três números
// let a = Number(prompt("Digite o primeiro número:"));
// let b = Number(prompt("Digite o segundo número:"));
// let c = Number(prompt("Digite o terceiro número:"));
//
// if (a >= b && a >= c) {
//   console.log(`O maior número é ${a}`);
// } else if (b >= c) {
//   console.log(`O maior número é ${b}`);
// } else {
//   console.log(`O maior número é ${c}`);
// }

//* 3. Desconto em compras
// let valor = Number(prompt("Digite o valor da compra:"));
//
// if (valor > 100) {
//   console.log(`Valor com 10% de desconto: R$ ${(valor * 0.9).toFixed(2)}`);
// } else {
//   console.log(`Valor normal: R$ ${valor.toFixed(2)}`);
// }

//* 4. Sistema de login simples
// let usuario = prompt("Usuário:");
// let senha = prompt("Senha:");
//
// if (usuario == "admin" && senha == "1234") {
//   console.log("Login bem-sucedido");
// } else {
//   console.log("Acesso negado");
// }


//* ==================== NÍVEL AVANÇADO ====================

//* 1. Frete de pedido
// let valorCompra = 75;
//
// if (valorCompra >= 100) {
//   console.log("Frete grátis");
// } else if (valorCompra >= 50) {
//   console.log("Frete: R$ 10,00");
// } else {
//   console.log("Frete: R$ 20,00");
// }

//* 2. Acesso por idade e convite
// let idade = 16;
// let temConvite = true;
//
// if (idade >= 18 || temConvite) {
//   console.log("Pode entrar");
// } else {
//   console.log("Barrado");
// }

//* 3. Conversão de notas para conceitos
// let nota = Number(prompt("Digite a nota (0 a 100):"));
//
// if (isNaN(nota) || nota < 0 || nota > 100) {
//   console.log("Nota inválida");
// } else if (nota >= 90) {
//   console.log("Conceito A");
// } else if (nota >= 80) {
//   console.log("Conceito B");
// } else if (nota >= 70) {
//   console.log("Conceito C");
// } else if (nota >= 60) {
//   console.log("Conceito D");
// } else {
//   console.log("Conceito F");
// }

//* 4. Cálculo de IMC
// let peso = Number(prompt("Digite seu peso em kg (ex: 70):").replace(",", "."));
// let altura = Number(prompt("Digite sua altura em metros (ex: 1.75):").replace(",", "."));
//
// if (!(peso > 0) || !(altura > 0)) {
//   console.log("Peso ou altura inválidos");
// } else {
//   let imc = peso / (altura * altura);
//   let classificacao;
//
//   if (imc < 18.5) {
//     classificacao = "Abaixo do peso";
//   } else if (imc < 25) {
//     classificacao = "Peso normal";
//   } else if (imc < 30) {
//     classificacao = "Sobrepeso";
//   } else {
//     classificacao = "Obesidade";
//   }
//
//   console.log(`IMC: ${imc.toFixed(2)} - ${classificacao}`);
// }

//* 5. Verificação de estoque
let estoque = 5;

if (estoque >= 10) {
  console.log("Produto disponível");
} else if (estoque >= 1) {
  console.log("Últimas unidades");
} else if (estoque === 0) {
  console.log("Esgotado");
} else {
  console.log("Estoque inválido");
}
