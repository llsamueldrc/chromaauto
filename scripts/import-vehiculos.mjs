import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const RAW_BASE =
  "https://raw.githubusercontent.com/gor3a/vehicle-makes-models/main/data/json";

const MAKES = [
  "toyota",
  "ford",
  "chevrolet",
  "hyundai",
  "kia",
  "mitsubishi",
  "nissan",
  "jeep",
  "renault",
  "mazda",
  "suzuki",
  "honda",
  "volkswagen",
  "ram",
  "dodge",
  "chery",
  "jac",
  "mg",
  "volvo",
];

const CURRENT_YEAR = new Date().getFullYear();

const CATEGORY_FACTOR = {
  sedan: 1.55,
  coupe: 1.62,
  suv: 1.75,
  pickup: 2.0,
  camion: 2.15,
};

const POPULAR_MATCHES = [
  "corolla",
  "yaris",
  "fortuner",
  "hilux",
  "land cruiser",
  "rav4",
  "camry",
  "4runner",
  "f-150",
  "f150",
  "ranger",
  "explorer",
  "ecosport",
  "mustang",
  "bronco",
  "aveo",
  "cruze",
  "silverado",
  "tahoe",
  "tracker",
  "captiva",
  "equinox",
  "malibu",
  "colorado",
  "tucson",
  "elantra",
  "accent",
  "santa fe",
  "creta",
  "grand i10",
  "i10",
  "venue",
  "sportage",
  "rio",
  "picanto",
  "sorento",
  "seltos",
  "l200",
  "montero",
  "outlander",
  "eclipse cross",
  "asx",
  "sentra",
  "versa",
  "frontier",
  "x-trail",
  "kicks",
  "pathfinder",
  "patrol",
  "grand cherokee",
  "wrangler",
  "compass",
  "cherokee",
  "renegade",
  "logan",
  "duster",
  "sandero",
  "captur",
  "koleos",
  "kwid",
  "cx-5",
  "cx5",
  "cx-30",
  "cx30",
  "mazda 3",
  "mazda 2",
  "grand vitara",
  "swift",
  "jimny",
  "vitara",
  "s-cross",
  "civic",
  "cr-v",
  "crv",
  "accord",
  "hr-v",
  "hrv",
  "jetta",
  "tiguan",
  "golf",
  "polo",
  "t-cross",
  "taos",
  "1500",
  "2500",
  "700",
  "charger",
  "challenger",
  "durango",
  "tiggo",
  "arrizo",
  "jac s",
  "jac t",
  "mg3",
  "mg5",
  "mg zs",
  "mg hs",
  "rx5",
  "xc60",
  "xc90",
  "s60",
];

// Las reglas manuales mandan sobre la heurística. Se evalúan de la más
// específica a la más general.
const CATEGORY_OVERRIDES = [
  { make: "toyota", match: "corolla cross", category: "suv" },
  { make: "toyota", match: "yaris cross", category: "suv" },
  { make: "toyota", match: "urban cruiser", category: "suv" },
  { make: "toyota", match: "land cruiser", category: "suv" },
  { make: "toyota", match: "fortuner", category: "suv" },
  { make: "toyota", match: "rav4", category: "suv" },
  { make: "toyota", match: "hilux", category: "pickup" },
  { make: "toyota", match: "tundra", category: "pickup" },
  { make: "toyota", match: "tacoma", category: "pickup" },
  { make: "toyota", match: "corolla", category: "sedan" },
  { make: "toyota", match: "camry", category: "sedan" },
  { make: "toyota", match: "yaris", category: "sedan" },
  { make: "ford", match: "f-150", category: "pickup" },
  { make: "ford", match: "f150", category: "pickup" },
  { make: "ford", match: "ranger", category: "pickup" },
  { make: "ford", match: "maverick", category: "pickup" },
  { make: "ford", match: "explorer", category: "suv" },
  { make: "ford", match: "expedition", category: "suv" },
  { make: "ford", match: "ecosport", category: "suv" },
  { make: "ford", match: "escape", category: "suv" },
  { make: "ford", match: "edge", category: "suv" },
  { make: "ford", match: "bronco", category: "suv" },
  { make: "ford", match: "mustang", category: "coupe" },
  { make: "chevrolet", match: "silverado", category: "pickup" },
  { make: "chevrolet", match: "colorado", category: "pickup" },
  { make: "chevrolet", match: "s10", category: "pickup" },
  { make: "chevrolet", match: "tahoe", category: "suv" },
  { make: "chevrolet", match: "suburban", category: "suv" },
  { make: "chevrolet", match: "traverse", category: "suv" },
  { make: "chevrolet", match: "equinox", category: "suv" },
  { make: "chevrolet", match: "tracker", category: "suv" },
  { make: "chevrolet", match: "captiva", category: "suv" },
  { make: "chevrolet", match: "trax", category: "suv" },
  { make: "chevrolet", match: "camaro", category: "coupe" },
  { make: "hyundai", match: "tucson", category: "suv" },
  { make: "hyundai", match: "santa fe", category: "suv" },
  { make: "hyundai", match: "creta", category: "suv" },
  { make: "hyundai", match: "venue", category: "suv" },
  { make: "hyundai", match: "palisade", category: "suv" },
  { make: "hyundai", match: "elantra", category: "sedan" },
  { make: "hyundai", match: "accent", category: "sedan" },
  { make: "kia", match: "sportage", category: "suv" },
  { make: "kia", match: "sorento", category: "suv" },
  { make: "kia", match: "seltos", category: "suv" },
  { make: "kia", match: "telluride", category: "suv" },
  { make: "kia", match: "carnival", category: "suv" },
  { make: "kia", match: "stinger", category: "sedan" },
  { make: "mitsubishi", match: "l200", category: "pickup" },
  { make: "mitsubishi", match: "montero", category: "suv" },
  { make: "mitsubishi", match: "outlander", category: "suv" },
  { make: "mitsubishi", match: "eclipse cross", category: "suv" },
  { make: "mitsubishi", match: "asx", category: "suv" },
  { make: "nissan", match: "frontier", category: "pickup" },
  { make: "nissan", match: "np300", category: "pickup" },
  { make: "nissan", match: "x-trail", category: "suv" },
  { make: "nissan", match: "xtrail", category: "suv" },
  { make: "nissan", match: "kicks", category: "suv" },
  { make: "nissan", match: "pathfinder", category: "suv" },
  { make: "nissan", match: "patrol", category: "suv" },
  { make: "nissan", match: "murano", category: "suv" },
  { make: "nissan", match: "sentra", category: "sedan" },
  { make: "nissan", match: "versa", category: "sedan" },
  { make: "jeep", match: "grand cherokee", category: "suv" },
  { make: "jeep", match: "wrangler", category: "suv" },
  { make: "jeep", match: "compass", category: "suv" },
  { make: "jeep", match: "cherokee", category: "suv" },
  { make: "jeep", match: "renegade", category: "suv" },
  { make: "jeep", match: "gladiator", category: "pickup" },
  { make: "renault", match: "duster", category: "suv" },
  { make: "renault", match: "captur", category: "suv" },
  { make: "renault", match: "koleos", category: "suv" },
  { make: "renault", match: "logan", category: "sedan" },
  { make: "renault", match: "sandero", category: "sedan" },
  { make: "mazda", match: "cx-5", category: "suv" },
  { make: "mazda", match: "cx5", category: "suv" },
  { make: "mazda", match: "cx-30", category: "suv" },
  { make: "mazda", match: "cx30", category: "suv" },
  { make: "mazda", match: "cx-9", category: "suv" },
  { make: "mazda", match: "cx9", category: "suv" },
  { make: "suzuki", match: "grand vitara", category: "suv" },
  { make: "suzuki", match: "vitara", category: "suv" },
  { make: "suzuki", match: "jimny", category: "suv" },
  { make: "suzuki", match: "s-cross", category: "suv" },
  { make: "honda", match: "cr-v", category: "suv" },
  { make: "honda", match: "crv", category: "suv" },
  { make: "honda", match: "hr-v", category: "suv" },
  { make: "honda", match: "hrv", category: "suv" },
  { make: "volkswagen", match: "tiguan", category: "suv" },
  { make: "volkswagen", match: "touareg", category: "suv" },
  { make: "volkswagen", match: "t-cross", category: "suv" },
  { make: "volkswagen", match: "tcross", category: "suv" },
  { make: "volkswagen", match: "taos", category: "suv" },
  { make: "volkswagen", match: "jetta", category: "sedan" },
  { make: "ram", match: "1500", category: "pickup" },
  { make: "ram", match: "2500", category: "pickup" },
  { make: "ram", match: "3500", category: "pickup" },
  { make: "ram", match: "700", category: "pickup" },
  { make: "dodge", match: "charger", category: "sedan" },
  { make: "dodge", match: "challenger", category: "coupe" },
  { make: "dodge", match: "durango", category: "suv" },
  { make: "dodge", match: "journey", category: "suv" },
  { make: "chery", match: "tiggo", category: "suv" },
  { make: "chery", match: "arrizo", category: "sedan" },
  { make: "jac", match: "t6", category: "pickup" },
  { make: "jac", match: "t8", category: "pickup" },
  { make: "jac", match: "s2", category: "suv" },
  { make: "jac", match: "s3", category: "suv" },
  { make: "jac", match: "s4", category: "suv" },
  { make: "mg", match: "zs", category: "suv" },
  { make: "mg", match: "hs", category: "suv" },
  { make: "mg", match: "rx5", category: "suv" },
  { make: "volvo", match: "xc60", category: "suv" },
  { make: "volvo", match: "xc90", category: "suv" },
];

const SUV_KEYWORDS = [
  "suv",
  "crossover",
  "tucson",
  "sportage",
  "explorer",
  "cherokee",
  "prado",
  "fortuner",
  "x-trail",
  "xtrail",
  "duster",
  "cr-v",
  "crv",
  "santa fe",
  "sorento",
  "montero",
  "rav4",
  "highlander",
  "4runner",
  "sequoia",
  "patrol",
  "pathfinder",
  "murano",
  "qashqai",
  "kicks",
  "captur",
  "koleos",
  "kadjar",
  "cx-5",
  "cx5",
  "cx-7",
  "cx7",
  "cx-9",
  "cx9",
  "cx30",
  "cx-30",
  "cx-3",
  "cx3",
  "tiguan",
  "touareg",
  "teramont",
  "taos",
  "wrangler",
  "compass",
  "renegade",
  "liberty",
  "escape",
  "edge",
  "expedition",
  "ecosport",
  "bronco",
  "blazer",
  "traverse",
  "tahoe",
  "suburban",
  "equinox",
  "trax",
  "tracker",
  "captiva",
  "spin",
  "orlando",
  "mohave",
  "telluride",
  "carnival",
  "sedona",
  "palisade",
  "venue",
  "creta",
  "alcazar",
  "t-roc",
  "t-cross",
  "niva",
  "jimny",
  "vitara",
  "s-cross",
  "xl7",
  "forester",
  "outback",
  "xv",
  "asx",
  "outlander",
  "eclipse cross",
  "endeavor",
  "pajero",
  "montero sport",
  "tiggo",
  "rx5",
  "zs",
  "hs",
  "xc60",
  "xc90",
];

const PICKUP_KEYWORDS = [
  "pickup",
  "pick-up",
  "hilux",
  "ranger",
  "f-150",
  "f150",
  "silverado",
  "l200",
  "frontier",
  "np300",
  "amarok",
  "tundra",
  "tacoma",
  "colorado",
  "s10",
  "navara",
  "d-max",
  "dmax",
  "bt-50",
  "bt50",
  "gladiator",
  "ridgeline",
  "titan",
  "sierra",
  "canyon",
  "dakota",
  "avalanche",
  "saveiro",
  "strada",
  "toro",
  "oroch",
  "1500",
  "2500",
  "3500",
  "t6",
  "t8",
  "maverick",
];

const COUPE_KEYWORDS = [
  "coupe",
  "coupé",
  "mustang",
  "camaro",
  "challenger",
  "supra",
  "gt86",
  "brz",
  "corvette",
  "viper",
  "rx-8",
  "rx8",
  "370z",
  "350z",
  "genesis coupe",
  "elantra coupe",
  "civic coupe",
  "accord coupe",
  "4 series",
  "a5",
  "tt",
  "c-class coupe",
];

const TRUCK_KEYWORDS = [
  "truck",
  "cab over",
  "cascadia",
  "granite",
  "tector",
  "r450",
  "actros",
  "axor",
  "atego",
  "fh",
  "fm",
  "fmx",
  "kenworth",
  "peterbilt",
  "western star",
  "freightliner",
  "international",
  "dump",
  "volqueta",
  "chuto",
  "gandola",
  "camion",
  "camión",
  "npr",
  "nqr",
  "fuso",
  "canter",
  "dyna",
  "elf",
  "hino",
  "iveco",
  "scania",
  "mack",
];

const MANUAL_TRUCKS = [
  {
    id: "mack-granite",
    marca: "Mack",
    modelo: "Granite",
    anio: 2024,
    dimensiones: { largo: 7.5, ancho: 2.5, alto: 3.3, distanciaEjes: 4.5 },
  },
  {
    id: "freightliner-cascadia",
    marca: "Freightliner",
    modelo: "Cascadia",
    anio: 2024,
    dimensiones: { largo: 7.2, ancho: 2.5, alto: 3.6, distanciaEjes: 4.2 },
  },
  {
    id: "volvo-fh",
    marca: "Volvo Trucks",
    modelo: "FH",
    anio: 2024,
    dimensiones: { largo: 6.8, ancho: 2.5, alto: 3.7, distanciaEjes: 4.0 },
  },
  {
    id: "hino-500",
    marca: "Hino",
    modelo: "500",
    anio: 2024,
    dimensiones: { largo: 7.0, ancho: 2.3, alto: 2.8, distanciaEjes: 4.1 },
  },
  {
    id: "iveco-tector",
    marca: "Iveco",
    modelo: "Tector",
    anio: 2024,
    dimensiones: { largo: 6.5, ancho: 2.3, alto: 3.0, distanciaEjes: 3.8 },
  },
  {
    id: "scania-r450",
    marca: "Scania",
    modelo: "R450",
    anio: 2024,
    dimensiones: { largo: 6.9, ancho: 2.5, alto: 3.6, distanciaEjes: 4.1 },
  },
];

const STANDARD_MODELS = [
  {
    id: "estandar-sedan",
    categoria: "sedan",
    dimensiones: { largo: 4.65, ancho: 1.8, alto: 1.45, distanciaEjes: 2.7 },
  },
  {
    id: "estandar-coupe",
    categoria: "coupe",
    dimensiones: { largo: 4.6, ancho: 1.85, alto: 1.35, distanciaEjes: 2.75 },
  },
  {
    id: "estandar-suv",
    categoria: "suv",
    dimensiones: { largo: 4.7, ancho: 1.88, alto: 1.75, distanciaEjes: 2.75 },
  },
  {
    id: "estandar-pickup",
    categoria: "pickup",
    dimensiones: { largo: 5.3, ancho: 1.9, alto: 1.85, distanciaEjes: 3.1 },
  },
  {
    id: "estandar-camion",
    categoria: "camion",
    dimensiones: { largo: 7.0, ancho: 2.45, alto: 3.0, distanciaEjes: 4.2 },
  },
];

function slug(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function round(value, decimals = 2) {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

function areaFor(categoria, dimensiones) {
  return round(
    dimensiones.largo * dimensiones.ancho * CATEGORY_FACTOR[categoria],
    1,
  );
}

function inferCategory(make, model) {
  const makeKey = make.toLowerCase();
  const modelKey = model.toLowerCase();

  const override = CATEGORY_OVERRIDES.find(
    (rule) => rule.make === makeKey && modelKey.includes(rule.match),
  );
  if (override) return override.category;

  if (TRUCK_KEYWORDS.some((keyword) => modelKey.includes(keyword))) {
    return "camion";
  }
  if (PICKUP_KEYWORDS.some((keyword) => modelKey.includes(keyword))) {
    return "pickup";
  }
  if (COUPE_KEYWORDS.some((keyword) => modelKey.includes(keyword))) {
    return "coupe";
  }
  if (SUV_KEYWORDS.some((keyword) => modelKey.includes(keyword))) {
    return "suv";
  }
  return "sedan";
}

function isPopular(model) {
  const key = model.toLowerCase();
  return POPULAR_MATCHES.some((match) => key.includes(match));
}

function dimensionCandidate(model) {
  const generations = [...(model.generations ?? [])].sort(
    (a, b) => (b.yearStart ?? 0) - (a.yearStart ?? 0),
  );

  for (const generation of generations) {
    const engines = generation.engines ?? [];
    const engine = engines.find(
      (item) =>
        typeof item.lengthMm === "number" &&
        typeof item.widthMm === "number" &&
        typeof item.heightMm === "number",
    );
    if (!engine) continue;

    const year = generation.yearStart ?? model.yearStart ?? 0;
    if (year && year < 2000) continue;

    return { generation, engine, year: year || CURRENT_YEAR };
  }

  return null;
}

async function fetchMake(make) {
  const url = `${RAW_BASE}/${make}.json`;
  const response = await fetch(url, {
    headers: { "user-agent": "ChromaAuto/1.0 (vehicle data importer)" },
  });
  if (!response.ok) {
    throw new Error(`${make}: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

function normalizeMakeFile(payload, makeSlug) {
  const records = [];
  const makes = payload.makes ?? [];

  for (const make of makes) {
    const makeName = make.name || makeSlug;
    for (const model of make.models ?? []) {
      const candidate = dimensionCandidate(model);
      if (!candidate) continue;

      const categoria = inferCategory(makeName, model.name);
      const dimensiones = {
        largo: round(candidate.engine.lengthMm / 1000, 3),
        ancho: round(candidate.engine.widthMm / 1000, 3),
        alto: round(candidate.engine.heightMm / 1000, 3),
        distanciaEjes:
          typeof candidate.engine.wheelbaseMm === "number"
            ? round(candidate.engine.wheelbaseMm / 1000, 3)
            : round(dimensionesFallback(categoria).distanciaEjes, 3),
      };

      records.push({
        id: `${makeSlug}-${slug(model.name)}-${candidate.year}`,
        marca: makeName,
        modelo: model.name,
        anio: candidate.year,
        categoria,
        dimensiones,
        areaPintable: areaFor(categoria, dimensiones),
        silueta: categoria,
        popular: isPopular(model.name),
        generacion: candidate.generation.name,
        fuente: "gor3a/vehicle-makes-models",
      });
    }
  }

  return records;
}

function dimensionesFallback(categoria) {
  return (
    STANDARD_MODELS.find((item) => item.categoria === categoria)?.dimensiones ?? {
      largo: 4.65,
      ancho: 1.8,
      alto: 1.45,
      distanciaEjes: 2.7,
    }
  );
}

async function main() {
  const all = [];
  const errors = [];

  for (let index = 0; index < MAKES.length; index += 4) {
    const batch = MAKES.slice(index, index + 4);
    const results = await Promise.allSettled(
      batch.map(async (make) => normalizeMakeFile(await fetchMake(make), make)),
    );
    results.forEach((result, batchIndex) => {
      if (result.status === "fulfilled") {
        all.push(...result.value);
      } else {
        errors.push({ make: batch[batchIndex], error: String(result.reason) });
      }
    });
    process.stdout.write(`Importadas ${Math.min(index + 4, MAKES.length)}/${MAKES.length} marcas\n`);
  }

  const unique = new Map();
  for (const record of all) {
    const key = `${record.marca}|${record.modelo}`.toLowerCase();
    const previous = unique.get(key);
    if (!previous || record.anio > previous.anio) {
      unique.set(key, record);
    }
  }

  const vehiculos = [...unique.values()];

  for (const standard of STANDARD_MODELS) {
    vehiculos.push({
      id: standard.id,
      marca: "Genérico",
      modelo: "Modelo Estándar",
      anio: CURRENT_YEAR,
      categoria: standard.categoria,
      dimensiones: standard.dimensiones,
      areaPintable: areaFor(standard.categoria, standard.dimensiones),
      silueta: standard.categoria,
      popular: true,
      generacion: "Medidas de referencia",
      fuente: "ChromaAuto",
      dimensionesReferenciales: true,
    });
  }

  for (const truck of MANUAL_TRUCKS) {
    vehiculos.push({
      ...truck,
      categoria: "camion",
      areaPintable: areaFor("camion", truck.dimensiones),
      silueta: "camion",
      popular: false,
      generacion: "Ficha de fabricante (referencial)",
      fuente: "Fabricante",
      dimensionesReferenciales: true,
    });
  }

  vehiculos.sort((a, b) => {
    if (a.popular !== b.popular) return a.popular ? -1 : 1;
    if (a.marca !== b.marca) return a.marca.localeCompare(b.marca);
    return a.modelo.localeCompare(b.modelo);
  });

  const byCategory = vehiculos.reduce((acc, item) => {
    acc[item.categoria] = (acc[item.categoria] ?? 0) + 1;
    return acc;
  }, {});

  const output = {
    meta: {
      version: "1.0.0",
      generado: new Date().toISOString().slice(0, 10),
      moneda: "USD",
      fuente: "gor3a/vehicle-makes-models",
      fuenteUrl: "https://github.com/gor3a/vehicle-makes-models",
      licenciaDatos: "ODbL 1.0",
      notaArea:
        "Área pintable estimada = largo x ancho x factor de carrocería. Valores referenciales para cotización.",
      total: vehiculos.length,
      porCategoria: byCategory,
      errores: errors,
    },
    vehiculos,
  };

  const outputPath = path.join(process.cwd(), "data", "vehiculos.json");
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, JSON.stringify(output, null, 2), "utf8");

  console.log(`\nGenerado ${outputPath}`);
  console.log(`Vehículos: ${vehiculos.length}`);
  console.log(`Categorías: ${JSON.stringify(byCategory)}`);
  if (errors.length) {
    console.warn(`Marcas con error: ${errors.map((item) => item.make).join(", ")}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
