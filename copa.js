var sigla = prompt("Digite a sigla da seleção (ex: BRA, ARG, FRA):");
sigla = sigla.toUpperCase();
if (sigla === "ARG") {
  console.log("🇦🇷 Argentina 2 x 0 Uruguai 🇺🇾");
} else if (sigla === "BRA") {
  console.log("🇧🇷 Brasil 1 x 1 Colômbia 🇨🇴");
} else if (sigla === "FRA") {
  console.log("🇫🇷 França 3 x 1 Alemanha 🇩🇪");
} else if (sigla === "ESP") {
  console.log("🇪🇸 Espanha 2 x 2 Itália 🇮🇹");
} else {
  console.log("Seleção não encontrada no sistema.");
}