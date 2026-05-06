#!/usr/bin/env node
// Generate brand-aligned imagery via Gemini 3 Flash Image. Reads
// GOOGLE_API_KEY from .env.local or .env (web/) and writes PNGs to
// web/public/images/.

import { writeFile, mkdir } from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const outDir = resolve(root, "public/images");

function readKey() {
  for (const f of [".env.local", ".env"]) {
    const p = resolve(root, f);
    if (!existsSync(p)) continue;
    const m = readFileSync(p, "utf8").match(/^GOOGLE_API_KEY\s*=\s*(.+)$/m);
    if (m) return m[1].trim().replace(/^["']|["']$/g, "");
  }
  throw new Error("GOOGLE_API_KEY not found in .env or .env.local");
}

const KEY = readKey();
const MODEL = "gemini-3.1-flash-image-preview";
const URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${KEY}`;

const STYLE = "Editorial pharmaceutical corporate photography, premium documentary style, " +
  "natural soft lighting, slightly desaturated palette with subtle indigo and lime undertones, " +
  "clean composition, photo-realistic, sharp 4K detail, no text, no watermarks, no logos.";

// Gemini 3 Flash Image accepts an aspectRatio hint via imageConfig.
// Supported: "1:1", "2:3", "3:2", "3:4", "4:3", "4:5", "5:4", "9:16", "16:9", "21:9".
const TARGETS = [
  { name: "hero",                 aspectRatio: "4:3",  prompt: "A pharmaceutical scientist in a pristine white lab coat carefully examining a row of clear glass vials in a modern research laboratory. Soft natural daylight from large windows behind. Cool clean equipment, white and stainless surfaces. Hands and equipment in focus, subject's face partially in profile, calm focused expression. Subtle indigo and lime tones in lab fixtures." },
  { name: "seg-pharma",           aspectRatio: "16:9", prompt: "Premium overhead product photography of pharmaceutical capsules and tablets neatly arranged on a clean matte-white surface. Mix of white, blue, and amber pills in organised rows. Soft directional studio lighting, gentle long shadows. Minimalist editorial composition." },
  { name: "seg-nutra",            aspectRatio: "16:9", prompt: "Premium overhead product photography of nutraceutical supplement softgels and capsules — amber omega-3, white vitamins, clear gel caps — arranged in elegant rows on a soft warm white surface. Soft natural light, gentle long shadows, editorial composition." },
  { name: "ind-innovator-pharma", aspectRatio: "3:4",  prompt: "A pharmaceutical research scientist using a high-end analytical instrument in a modern laboratory. White coat, focused expression in profile, hands manipulating equipment. Backlit by large windows, clean stainless steel and glass surfaces. Subtle blue light from instrument displays." },
  { name: "ind-generics-otc",     aspectRatio: "3:4",  prompt: "A pharmacist in a crisp white coat carefully reviewing medication bottles on organised pharmacy shelving. Soft warm professional lighting, focused expression in profile, hands holding a single bottle. Clean modern dispensary background, slightly out of focus." },
  { name: "ind-biopharma",        aspectRatio: "3:4",  prompt: "Close-up of a pharmaceutical scientist's gloved hands handling small biological sample vials inside a temperature-controlled cold-chain unit. Soft cool blue lighting, slight condensation visible on the unit. Premium clinical documentary style." },
  { name: "ind-medical-devices",  aspectRatio: "3:4",  prompt: "Overhead view of a pharmaceutical professional's hands inspecting modern medical diagnostic devices on a sterile white surface — stethoscope, blood-pressure monitor, glucose meter. Clean technical neutral palette, soft directional light." },
  { name: "ind-nutraceuticals",   aspectRatio: "3:4",  prompt: "A formulation scientist in a white coat examining clear glass jars of nutraceutical raw ingredients — coloured powders, herbal extracts, vitamins — on a clean lab bench. Soft natural light, focused expression in profile, gentle warm tones." },
  { name: "band-research-lab",    aspectRatio: "16:9", prompt: "Wide cinematic view of a state-of-the-art pharmaceutical research laboratory. Several scientists in white coats working at separate stations, tall lab equipment, glassware on shelves, diffuse natural light from large windows. Subtle indigo accents in machinery. Calm, clean, editorial." },
  { name: "band-cold-chain",      aspectRatio: "16:9", prompt: "Wide cinematic interior view of a pharmaceutical cold-chain warehouse — neat rows of temperature-controlled storage units with subtle blue glow, a worker in a coat with clipboard checking a digital temperature monitor. Cool blue and white lighting." },
  { name: "band-supply-chain",    aspectRatio: "16:9", prompt: "Wide cinematic view of a modern pharmaceutical distribution warehouse — neat pallets of plain branded boxes, a forklift in the background, workers in safety vests organising inventory. Bright industrial lighting, clean and organised, no readable text on boxes." },
  { name: "band-rd-meeting",      aspectRatio: "16:9", prompt: "Two pharmaceutical research scientists in white coats collaborating over a digital tablet showing abstract molecular structures, in a modern laboratory environment. Engaged focused expressions, both seen from behind or in profile (no eye contact with camera). Clean white background with subtle science equipment. Premium documentary style." },
];

async function generateOne({ name, aspectRatio, prompt }) {
  // Encode the desired aspect in the prompt itself as a robust hint —
  // Gemini 3 Flash Image will respect it most of the time.
  const fullPrompt = `${prompt}\n\nAspect ratio: ${aspectRatio} (the rendered image MUST be in this exact aspect ratio).\n\n${STYLE}`;
  const body = {
    contents: [{ parts: [{ text: fullPrompt }] }],
    generationConfig: {
      responseModalities: ["IMAGE"],
      imageConfig: { aspectRatio },
    },
  };

  const r = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!r.ok) {
    const txt = await r.text();
    throw new Error(`HTTP ${r.status} for ${name}: ${txt.slice(0, 280)}`);
  }
  const json = await r.json();
  const parts = json?.candidates?.[0]?.content?.parts || [];
  const inline = parts.find((p) => p.inlineData || p.inline_data);
  const data = inline?.inlineData?.data || inline?.inline_data?.data;
  if (!data) {
    throw new Error(`No image bytes for ${name}: ${JSON.stringify(json).slice(0, 280)}`);
  }
  const buf = Buffer.from(data, "base64");
  const path = resolve(outDir, `${name}.png`);
  await writeFile(path, buf);
  return { name, path, bytes: buf.length };
}

async function main() {
  await mkdir(outDir, { recursive: true });
  const only = process.argv.slice(2);
  const list = only.length ? TARGETS.filter((t) => only.includes(t.name)) : TARGETS;
  console.log(`Generating ${list.length} images via ${MODEL}...`);
  console.log(`Output: ${outDir}\n`);

  const results = [];
  for (const t of list) {
    process.stdout.write(`  ${t.name.padEnd(28)} (${t.aspectRatio}) ... `);
    try {
      const r = await generateOne(t);
      console.log(`${(r.bytes / 1024).toFixed(0)} KB`);
      results.push({ ...r, ok: true });
    } catch (e) {
      console.log(`FAILED — ${e.message.slice(0, 160)}`);
      results.push({ name: t.name, ok: false, error: e.message });
    }
  }

  const okCount = results.filter((r) => r.ok).length;
  console.log(`\nDone: ${okCount}/${list.length} ok`);
  if (okCount < list.length) {
    console.log("Failed:", results.filter((r) => !r.ok).map((r) => r.name).join(", "));
    process.exit(1);
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
