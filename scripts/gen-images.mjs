// Generates AI images for each page via OpenAI Images API.
// Usage: node scripts/gen-images.mjs
import fs from "node:fs";
import path from "node:path";

const env = fs.readFileSync(new URL("../.env", import.meta.url), "utf8");
const KEY = (env.match(/OPENAI_API_KEY=(.+)/) || [])[1]?.trim();
if (!KEY) { console.error("No OPENAI_API_KEY in .env"); process.exit(1); }

const OUT = new URL("../public/images/gen/", import.meta.url);
fs.mkdirSync(OUT, { recursive: true });

const STYLE =
  "Ultra-realistic DSLR photograph, shot on a 50mm prime lens, true-to-life skin tones and textures, " +
  "natural daylight, authentic candid corporate life-sciences photography in the style of Barentz/IMCD ingredient distributors. " +
  "Real people, realistic depth of field and bokeh, photojournalistic, not illustrated, not 3D render, not AI-looking, " +
  "clean modern environments, hopeful and human, professional but approachable. No text, no logos, no watermarks, no posters.";

const JOBS = [
  ["who-we-are", "A diverse team of happy pharmaceutical professionals collaborating around a bright modern laboratory bench, smiling, shaking hands, partnership and trust."],
  ["our-values", "Close-up of diverse hands joining together over a clean lab table with vials and a notebook, integrity and teamwork, warm light."],
  ["why-choose-us", "A confident smiling pharmaceutical supply-chain professional with a tablet in a spotless modern distribution warehouse, dependable and organized."],
  ["regulatory-quality", "A focused quality-assurance scientist in a clean room inspecting a tray of pharmaceutical vials against the light, precise and trustworthy."],
  ["supply-chain", "A bright organized pharmaceutical distribution warehouse with neat shelves and a worker in safety vest scanning boxes, cold-chain, efficient."],
  ["pharmaceutical", "Macro of clean white and colored pharmaceutical capsules and tablets on a soft neutral surface with a blurred modern lab behind, premium and clinical-yet-warm."],
  ["nutraceutical", "A happy healthy family in a sunlit kitchen with fresh fruit, vitamins and wellness supplements on the counter, vibrant and joyful."],
  ["contact", "A friendly professional pharmaceutical account manager smiling warmly in a bright modern office, welcoming, ready to help."],
];

async function gen(model, prompt, size) {
  const r = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${KEY}` },
    body: JSON.stringify({
      model, prompt, size, n: 1,
      ...(model.startsWith("gpt-image") ? { quality: "high" } : { quality: "hd" }),
    }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(JSON.stringify(j.error || j));
  const d = j.data[0];
  if (d.b64_json) return Buffer.from(d.b64_json, "base64");
  const img = await fetch(d.url);
  return Buffer.from(await img.arrayBuffer());
}

for (const [name, scene] of JOBS) {
  const prompt = `${scene} ${STYLE}`;
  let buf;
  try {
    buf = await gen("gpt-image-2", prompt, "1536x1024");
    console.log(`✓ ${name} (gpt-image-2)`);
  } catch (e) {
    console.warn(`gpt-image-2 failed for ${name}: ${e.message}. Trying gpt-image-1...`);
    try {
      buf = await gen("gpt-image-1", prompt, "1536x1024");
      console.log(`✓ ${name} (gpt-image-1)`);
    } catch (e2) {
      console.warn(`gpt-image-1 failed for ${name}: ${e2.message}. Trying dall-e-3...`);
      buf = await gen("dall-e-3", prompt, "1792x1024");
      console.log(`✓ ${name} (dall-e-3)`);
    }
  }
  fs.writeFileSync(path.join(OUT.pathname, `${name}.png`), buf);
}
console.log("Done.");
