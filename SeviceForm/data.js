const carModelsByYear = {};

for (let year = 1998; year <= 2025; year++) {
  carModelsByYear[year] = [];
}


const commonModels = ["Corolla", "Camry", "RAV4", "Hilux", "Land Cruiser"];

for (let year = 1998; year <= 2025; year++) {

  carModelsByYear[year].push(...commonModels);


  if (year >= 2010 && year < 2020) {
    carModelsByYear[year].push("Prius", "Yaris");
  }
  if (year >= 2020) {
    carModelsByYear[year].push("C-HR", "Corolla Cross");
  }
  if (year < 2005) {
    carModelsByYear[year].push("Supra", "Sienna");
  }
}

const centersByCity = {
  "Riyadh": ["Riyadh Center 1", "Riyadh Center 2"],
  "Jeddah": ["Jeddah Center 1", "Jeddah Center 2"],
  "Dammam": ["Dammam Center 1", "Dammam Center 2"],
  "Mecca": ["Mecca Center 1"],
  "Medina": ["Medina Center 1", "Medina Center 2"]
};
