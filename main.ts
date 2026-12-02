// Golden Egg-Coated Fried Rice — make.fun entry writer.
//
// Writes the recipe (single template literal, byte-identical to the spec)
// to entry.txt with no trailing newline. Output path resolution, in order:
//   1. MAKEFUN_OUTPUT_DIR env var  -> <dir>/entry.txt
//   2. OUTPUT_PATH env var         -> used as-is
//   3. argv[2]                     -> directory ? <dir>/entry.txt : file path as-is
//   4. default                     -> /output/entry.txt
// Stdlib only; no reads, no network, never writes into the repo dir.
import { mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const RECIPE = `GOLDEN EGG-COATED FRIED RICE. Sauce: 1 tbsp kecap manis, 1 tbsp soy, 1 tsp fish sauce, 1 tsp Shaoxing wine, 1/2 tsp sesame oil, white pepper. Protein: 150 g chicken thigh, 1 lap cheong, diced. Veg: 80 g peas, 1 diced carrot. Egg: 2, beaten. Aromatics: 3 garlic, 1 tsp ginger, 3 spring onions. Coat 400 g cold day-old rice in half the egg till golden. Heat 2 tbsp oil till smoking; fry garlic, ginger, onion whites 30 seconds. Fry chicken and sausage 3 minutes on high. Push aside; scramble the rest 40 seconds. Add rice, press flat, leave 90 seconds for a crust, then toss. Drizzle sauce round the hot wok edge, not on the rice; toss 1 minute till glistening. Fold in peas, carrot, onion greens; cook 1 minute. Rest 1 minute; serve with chilli crisp. Variations: prawns and kimchi, not chicken; smoked tofu and mushrooms, vegetarian. Tips: cold day-old rice only — warm rice steams and clumps. Keep the wok screaming hot, never crowd it. Sauce on the edge turns to smoke, not sogginess.`;

function resolveOutputPath(): string {
  const makefunDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (makefunDir) return join(makefunDir, "entry.txt");

  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath) return outputPath;

  const arg = process.argv[2];
  if (arg) {
    try {
      if (statSync(arg).isDirectory()) return join(arg, "entry.txt");
    } catch {
      // Path does not exist yet; treat it as a file path.
    }
    return arg;
  }

  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");
process.exit(0);
