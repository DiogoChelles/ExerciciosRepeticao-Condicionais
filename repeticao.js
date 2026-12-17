//* ==================== NÍVEL BÁSICO ====================

//* 1. Contagem de 1 a 10
// for (let i = 1; i <= 10; i++) {
//   console.log(i);
// }

//* 2. Tabuada de um número
// let numero = Number(prompt("Digite um número:"));
//
// for (let i = 1; i <= 10; i++) {
//   console.log(`${numero} x ${i} = ${numero * i}`);
// }

//* 3. Soma dos primeiros N números naturais
// let n = Number(prompt("Digite um número N:"));
// let soma = 0;
// let conta = "";
//
// for (let i = 1; i <= n; i++) {
//   soma += i;
//   conta += i === 1 ? i : ` + ${i}`;
// }
//
// console.log(`${conta} = ${soma}`);


//* ================= NÍVEL INTERMEDIÁRIO =================

//* 1. Números pares de 1 a 50
// for (let i = 2; i <= 50; i += 2) {
//   console.log(i);
// }

//* 2. Jogo de adivinhação
// let secreto = Math.floor(Math.random() * 100) + 1;
// let acertou = false;
//
// while (!acertou) {
//   let entrada = prompt("Adivinhe o número (1 a 100):");
//
//   if (entrada === null) {
//     console.log("Jogo cancelado.");
//     break;
//   }
//
//   let palpite = Number(entrada);
//
//   if (!Number.isInteger(palpite) || palpite < 1 || palpite > 100) {
//     console.log("Digite um número inteiro de 1 a 100.");
//   } else if (palpite > secreto) {
//     console.log(`${palpite} é maior que o número correto.`);
//   } else if (palpite < secreto) {
//     console.log(`${palpite} é menor que o número correto.`);
//   } else {
//     console.log(`Parabéns, você acertou! O número era ${secreto}.`);
//     acertou = true;
//   }
// }

//* 3. Contagem regressiva
// let numero = parseInt(prompt("Digite um número:"));
//
// if (isNaN(numero) || numero < 0) {
//   console.log("Digite um número maior ou igual a 0.");
// } else {
//   while (numero >= 0) {
//     console.log(numero);
//     numero--;
//   }
// }

//* 4. Validação de senha
// const senhaCorreta = "1234";
// let tentativa = prompt("Digite a senha:");
//
// while (tentativa !== null && tentativa !== senhaCorreta) {
//   console.log("Senha incorreta, tente novamente.");
//   tentativa = prompt("Digite a senha:");
// }
//
// console.log(tentativa === null ? "Operação cancelada." : "Acesso liberado!");

//* 5. Soma até parar
// let total = 0;
//
// while (true) {
//   let entrada = prompt("Digite um número (0 para parar):");
//   if (entrada === null) break;
//
//   let numero = Number(entrada);
//
//   if (entrada.trim() === "" || isNaN(numero)) {
//     console.log("Valor inválido, digite um número.");
//     continue;
//   }
//
//   if (numero === 0) break;
//   total += numero;
// }
//
// console.log(`Total: ${total}`);

//* 6. Média de valores
// let soma = 0;
// const quantidade = 3;
//
// for (let i = 1; i <= quantidade; i++) {
//   let numero = Number(prompt(`Digite o ${i}º número:`));
//   soma += numero;
// }
//
// console.log(`Média: ${(soma / quantidade).toFixed(2)}`);


//* =================== NÍVEL AVANÇADO ===================

//* 1. Soma dos dígitos de um número
// let numero = Number(prompt("Digite um número inteiro positivo:"));
//
// if (!Number.isInteger(numero) || numero <= 0) {
//   console.log("Número inválido.");
// } else {
//   let resto = numero;
//   let soma = 0;
//
//   while (resto > 0) {
//     soma += resto % 10;              // pega o último dígito
//     resto = Math.floor(resto / 10);  // remove o último dígito
//   }
//
//   console.log(`A soma dos dígitos de ${numero} é ${soma}`);
// }

//* 2. Tabuada dinâmica
// let numero = Number(prompt("De qual número você quer a tabuada?"));
// let i = 1;
//
// console.log(`--- Tabuada do ${numero} ---`);
// while (i <= 10) {
//   console.log(`${numero} x ${i} = ${numero * i}`);
//   i++;
// }

//* 3. Inverter um número
// let numero = Number(prompt("Digite um número inteiro positivo:"));
//
// if (!Number.isInteger(numero) || numero < 0) {
//   console.log("Número inválido.");
// } else {
//   let resto = numero;
//   let invertido = 0;
//
//   while (resto > 0) {
//     invertido = invertido * 10 + (resto % 10);
//     resto = Math.floor(resto / 10);
//   }
//
  // Obs.: zeros à direita somem (120 vira 21)
//   console.log(`${numero} → ${invertido}`);
// }

//* 4. Maior número digitado
// let maior = -Infinity;
//
// for (let i = 1; i <= 5; i++) {
//   let numero = Number(prompt(`Digite o ${i}º número:`));
//
//   if (numero > maior) {
//     maior = numero;
//   }
// }
//
// console.log(`O maior número digitado foi: ${maior}`);

//* 5. Lista de nomes (forEach)
const nomes = ["Ana", "Bruno", "Carla", "Diego", "Eduarda"];

nomes.forEach((nome) => {
  console.log(nome);
});
