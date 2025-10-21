let nome1 = prompt("Digite o nome do primeiro amigo:");
let altura1 = parseFloat(prompt("Digite a altura alcançada por " + nome1 + ":"));
let nome2 = prompt("Digite o nome do segundo amigo:");
let altura2 = parseFloat(prompt("Digite a altura alcançada por " + nome2 + ":"));
let nome3 = prompt("Digite o nome do terceiro amigo:");
let altura3 = parseFloat(prompt("Digite a altura alcançada por " + nome3 + ":"));
let nomeMaisAlto;
let maiorAltura;
if (altura1 > altura2 && altura1 > altura3) {
  nomeMaisAlto = nome1;
  maiorAltura = altura1;
} else if (altura2 > altura1 && altura2 > altura3) {
  nomeMaisAlto = nome2;
  maiorAltura = altura2;
} else {
  nomeMaisAlto = nome3;
  maiorAltura = altura3;
}
console.log("🏆 O amigo que arremessou mais alto foi " + nomeMaisAlto + " com " + maiorAltura + " metros!");