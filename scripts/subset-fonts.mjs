// Fabrique une version allégée de la police japonaise (Zen Kaku Gothic New)
// qui ne contient que les caractères réellement écrits dans le site.
// Une police japonaise complète pèse plus de 2 Mo ; la version allégée quelques dizaines de Ko.
//
// Lancé automatiquement avant `npm run dev` et `npm run build` : rien à faire à la main.
// Pour toujours afficher correctement un texte nouveau, on garde en plus tous les caractères
// latins courants, la ponctuation japonaise, les hiragana et les katakana.
import { readFile, writeFile, readdir, mkdir } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SOURCES = ['src'];
const EXTENSIONS = new Set(['.astro', '.md', '.mdx', '.ts', '.js', '.json', '.yml', '.yaml']);
const OUT = join(ROOT, 'public', 'fonts');
const FONTS = [
  { file: 'ZenKakuGothicNew-Regular.ttf', out: 'zen-kaku-gothic-new-400.woff2' },
  { file: 'ZenKakuGothicNew-Bold.ttf', out: 'zen-kaku-gothic-new-700.woff2' },
  // Police des titres latins : on ne garde que les lettres latines,
  // et seulement la largeur 125 % et les graisses 300 à 700 utilisées.
  { file: 'Archivo[wdth,wght].ttf', out: 'archivo.woff2', latinOnly: true, axes: { wdth: 125, wght: { min: 300, max: 700 } } },
];

function range(from, to) {
  let s = '';
  for (let c = from; c <= to; c++) s += String.fromCodePoint(c);
  return s;
}

// Caractères toujours inclus
const BASE =
  range(0x20, 0x7e) + // latin de base
  range(0xa0, 0xff) + // accents français (é, è, à, ç…)
  '‘’“”–—…•€' +
  range(0x3000, 0x303f) + // ponctuation japonaise (、。「」…)
  range(0x3040, 0x309f) + // hiragana
  range(0x30a0, 0x30ff) + // katakana
  range(0xff01, 0xff5e); // caractères pleine chasse (！？（）…)

async function collect(dir, chars) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await collect(path, chars);
    else if (EXTENSIONS.has(extname(entry.name))) {
      for (const ch of await readFile(path, 'utf8')) chars.add(ch);
    }
  }
}

const chars = new Set(BASE);
for (const dir of SOURCES) await collect(join(ROOT, dir), chars);
const text = [...chars].filter((c) => c.codePointAt(0) >= 0x20).join('');
const latin = range(0x20, 0x7e) + range(0xa0, 0x17f) + '‘’“”–—…•€';

await mkdir(OUT, { recursive: true });
for (const font of FONTS) {
  const source = await readFile(join(ROOT, 'fonts-source', font.file));
  const subset = await subsetFont(source, font.latinOnly ? latin : text, {
    targetFormat: 'woff2',
    ...(font.axes ? { variationAxes: font.axes } : {}),
  });
  await writeFile(join(OUT, font.out), subset);
  console.log(`Police allégée : ${font.out} (${Math.round(subset.length / 1024)} Ko)`);
}
