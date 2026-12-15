import opentype from 'opentype.js';
import fs from 'fs';
const [fontPath, outDir, tsOut] = process.argv.slice(2);
const font = opentype.loadSync(fontPath);
const size = 100, scale = size / font.unitsPerEm, B = 100; // baseline y
const tracking = -1.2;
const text = 'fundacion';
const glyphs = font.stringToGlyphs(text);
let x = 0; const parts = []; let oBox = null; let full = '';
for (let i = 0; i < glyphs.length; i++) {
  const g = glyphs[i];
  const p = g.getPath(x, B, size);
  const d = p.toPathData(2);
  full += d;
  if (i === 7) { const bb = g.getBoundingBox(); oBox = { x1: x + bb.x1*scale, x2: x + bb.x2*scale, top: B - bb.y2*scale, bottom: B - bb.y1*scale, d, x }; }
  x += g.advanceWidth*scale + tracking;
  if (i < glyphs.length-1) x += font.getKerningValue(g, glyphs[i+1])*scale;
}
// leaf accent (acute direction) over the o
const cx = (oBox.x1 + oBox.x2)/2;
const P1 = [cx - 5, oBox.top - 7];      // bottom-left
const P2 = [cx + 13, oBox.top - 31];    // top-right
const L = Math.hypot(P2[0]-P1[0], P2[1]-P1[1]);
const r = +(L*0.74).toFixed(2);
const leaf = `M${P1[0].toFixed(2)} ${P1[1].toFixed(2)}A${r} ${r} 0 0 1 ${P2[0].toFixed(2)} ${P2[1].toFixed(2)}A${r} ${r} 0 0 1 ${P1[0].toFixed(2)} ${P1[1].toFixed(2)}Z`;
// bbox of whole mark
const tp = font.getPath(text, 0, B, size); // approx for vertical bounds
const bb = tp.getBoundingBox();
const minX = 0, maxX = x - tracking + 1, minY = Math.min(bb.y1, P2[1]) - 1, maxY = bb.y2 + 1;
const pad = 0;
const vb = `${(minX-pad).toFixed(2)} ${(minY-pad).toFixed(2)} ${(maxX-minX+2*pad).toFixed(2)} ${(maxY-minY+2*pad).toFixed(2)}`;
console.log({ vb, L, r, oBox: { x1: oBox.x1, x2: oBox.x2, top: oBox.top } });
const variants = {
  'logo-color': ['#0C1A13', '#1E7A4C'],
  'logo-sobre-bosque': ['#F5F3EC', '#D5F35B'],
  'logo-negro': ['#0C1A13', '#0C1A13'],
  'logo-blanco': ['#FFFFFF', '#FFFFFF'],
};
for (const [name, [ink, leafC]] of Object.entries(variants)) {
  fs.writeFileSync(`${outDir}/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="fundación"><path fill="${ink}" d="${full}"/><path fill="${leafC}" d="${leaf}"/></svg>\n`);
}
// isotipo: the ó alone centered in square
const oW = oBox.x2 - oBox.x1, oH = oBox.bottom - P2[1];
const isoCx = (oBox.x1 + Math.max(oBox.x2, P2[0]+3))/2, isoCy = (P2[1] + oBox.bottom)/2;
const S = 130; const tx = S/2 - isoCx, ty = S/2 - isoCy + 2;
const isoInner = (ink, leafC) => `<g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)})"><path fill="${ink}" d="${oBox.d}"/><path fill="${leafC}" d="${leaf}"/></g>`;
fs.writeFileSync(`${outDir}/isotipo-color.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" role="img" aria-label="fundación isotipo"><rect width="${S}" height="${S}" rx="30" fill="#0E3B2B"/>${isoInner('#F5F3EC','#D5F35B')}</svg>\n`);
fs.writeFileSync(`${outDir}/isotipo-claro.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" role="img" aria-label="fundación isotipo"><rect width="${S}" height="${S}" rx="30" fill="#D5F35B"/>${isoInner('#0E3B2B','#1E7A4C')}</svg>\n`);
fs.writeFileSync(`${outDir}/isotipo-solo.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" role="img" aria-label="fundación isotipo">${isoInner('#0C1A13','#1E7A4C')}</svg>\n`);
fs.writeFileSync(tsOut, `// Generado por scripts/gen-logo.mjs a partir de Bricolage Grotesque Bold (opsz 96). No editar a mano.
export const LOGO_VIEWBOX = "${vb}";
export const WORDMARK_PATH = "${full}";
export const LEAF_PATH = "${leaf}";
export const O_PATH = "${oBox.d}";
export const ISO_VIEWBOX = "0 0 ${S} ${S}";
export const ISO_TRANSFORM = "translate(${tx.toFixed(2)} ${ty.toFixed(2)})";
`);
