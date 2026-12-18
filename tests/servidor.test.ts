import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1465", porta: 14650 });
});

test("GET /api/demo returns the fictional scenario assessment", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.instruments.length, 6);
  assert.ok(d.assessment.findings.length > 0);
  assert.match(d.assessment.disclaimer, /NOT legal advice/);
});

test("GET /api/tratados localizes the base", async () => {
  const r = await fetch(`${baseUrl}/api/tratados?lang=pt`);
  const d = await r.json();
  assert.equal(d.treaties.length, 6);
  assert.ok(d.treaties[0].name.includes("Espaço"));
  assert.equal(d.treaties[5].binding, false);
});

test("POST /api/assess maps scenario flags to articles", async () => {
  const r = await fetch(`${baseUrl}/api/assess`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ flags: ["crewInDanger", "thirdPartyDamage"], lang: "es" }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.ok(d.findings.some((f: { treatyId: string }) => f.treatyId === "rescue-agreement"));
  assert.ok(d.findings.some((f: { treatyId: string }) => f.treatyId === "liability-convention"));
  assert.match(d.disclaimer, /NO es asesoramiento jurídico/);
});

test("POST /api/assess rejects invalid JSON and unknown flags", async () => {
  const bad = await fetch(`${baseUrl}/api/assess`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/assess`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ flags: ["timeTravel"] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual desk with visible disclaimer; 404 elsewhere", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1465"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  assert.ok(html.includes("NOT legal advice"));
  assert.ok(html.includes("#d6c48f"));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
