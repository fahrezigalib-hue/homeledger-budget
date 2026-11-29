// HomeLedger — make.fun hand-in program (Node 22, no dependencies).
// Copies the static site (app/) and its screenshots into the output directory,
// then writes the dossier the judges score from. The dossier is built from the
// OUTPUT copy with the kit's vendored library and the scorer's caps, so what
// lands on disk is byte for byte what the site's own build produces.
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-frontend.ts";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The site must be complete before anything is handed in: an index page to
// open, and at least the cover screenshot to judge it by.
for (const needed of ["app/index.html", "screenshots/1-overview.jpg"]) {
  if (!existsSync(join(root, needed))) {
    throw new Error(`entry is incomplete: ${needed} is missing`);
  }
}

mkdirSync(outDir, { recursive: true });
cpSync(join(root, "app"), join(outDir, "app"), { recursive: true });
cpSync(join(root, "screenshots"), join(outDir, "screenshots"), { recursive: true });

// The scorer's caps: 160 KiB of source text in the dossier, at most 4
// screenshots of at most 256 KiB each, at most 993 app entries and 16 MiB.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};
const dossierBytes = buildDossier(outDir, caps);
writeFileSync(join(outDir, "dossier.json"), dossierBytes);

// Read the dossier back: the hand-in is only done when what landed on disk
// parses and names the schema the scorer expects.
const landed = JSON.parse(readFileSync(join(outDir, "dossier.json"), "utf8"));
if (landed.schema !== "makefun/dossier/v1") {
  throw new Error(`unexpected dossier schema: ${landed.schema}`);
}
console.log(`dossier ok: ${landed.schema}, ${dossierBytes.length} bytes -> ${outDir}`);
