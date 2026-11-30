import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `DONAT EMPUK 1 KG — TANGZHONG LEMBUT
Bahan: 1 kg tepung protein tinggi, 11 g ragi instan, 120 g gula, 16 g garam, 2 telur, 480 ml susu hangat 38°C, 80 g mentega, 1 sdt vanila.
Tangzhong: masak 50 g tepung + 250 ml susu (dari takaran) sampai kental, dinginkan.
1. Campur tepung, ragi, gula, garam; tuang telur, susu, tangzhong; uleni 8 menit.
2. Masukkan mentega, uleni 10 menit sampai kalis elastis.
3. Proofing 1: 60 menit suhu ruang sampai mengembang 2x lipat.
4. Kempiskan, bagi 24, bulatkan, lubangi, proofing 2: 30-40 menit.
5. Goreng 170-175°C, 60-90 detik per sisi sampai keemasan; tiriskan tegak.
Topping: 1) Glaze gula: 150 g gula halus + 3 sdm susu + vanila, celup selagi hangat. 2) Cokelat: 150 g cokelat leleh + 1 sdm mentega, tabur meses.
Tips: 1) Jangan over-proof: tekan adonan, bila kembali pelan siap goreng. 2) Jaga minyak 170-175°C, goreng 3-4 donat sekali agar suhu stabil dan tidak berminyak. 3) Tiriskan tegak di rak kawat, jangan di tisu, supaya tetap renyah dan lembut.`;

if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`Recipe must be 1-1000 characters, got ${recipe.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} characters)`);
