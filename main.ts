import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The entry is two sentences: the fill-in template, then one filled example.
// They are assembled separately so each half can be checked on its own.
const templatePart: string =
  "Template: Commercial studio photo of [PRODUCT], [CAMERA ANGLE], shot on [LENS] with razor-sharp focus, set on [BACKGROUND], lit by [LIGHTING], [STYLE] aesthetic, crisp micro-textures, soft natural contact shadow, 8k e-commerce hero shot.";
const examplePart: string =
  "Example: Commercial studio photo of matte black wireless earbuds in an open charging case, 3/4 eye-level angle, shot on an 85mm f/4 macro lens with razor-sharp focus, set on a seamless matte-gray cyclorama, lit by a diffused overhead softbox with crisp rim highlights, minimalist luxury tech aesthetic, crisp micro-textures, soft natural contact shadow, 8k e-commerce hero shot.";
const entryText: string = `${templatePart} ${examplePart}`;

// Gate: the bounty accepts at most 780 characters.
if (entryText.length > 780) {
  throw new Error(`entry text is ${entryText.length} chars, over the 780 gate`);
}

const outputDir: string = process.env.OUTPUT_DIR ?? "/output";
const outputPath: string = join(outputDir, "entry.txt");

// Write directly to the final path (no temp file + rename), then force
// mode 0644 so the file stays world-readable even under a strict umask.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, entryText, "utf8");
chmodSync(outputPath, 0o644);
