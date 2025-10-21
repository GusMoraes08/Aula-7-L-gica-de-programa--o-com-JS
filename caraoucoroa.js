let numero = Math.random();
let primeiraCasa = Math.floor(numero * 10) % 10;
console.log("Número gerado:", numero.toFixed(2));
console.log("Primeira casa decimal:", primeiraCasa);
if (primeiraCasa % 2 === 0) {
  console.log("Resultado: 🪙 Cara!");
} else {
  console.log("Resultado: 🪙 Coroa!");
}