import { test } from "node:test";
import assert from "node:assert/strict";
import { avaliar, DISCLAIMER, ErroTratados, FLAGS, TRATADOS } from "../src/tratados.ts";
import { executarDemo, relatorioDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("base holds the 5 UN space treaties plus non-binding Artemis Accords", () => {
  assert.equal(TRATADOS.length, 6);
  assert.deepEqual(TRATADOS.map((t) => t.year), [1967, 1968, 1972, 1975, 1979, 2020]);
  assert.deepEqual(TRATADOS.map((t) => t.binding), [true, true, true, true, true, false]);
  assert.equal(TRATADOS[5].id, "artemis-accords");
  for (const t of TRATADOS) {
    for (const lang of ["en", "pt", "es"] as const) {
      assert.ok(t.name[lang].length > 0, `${t.id} name ${lang}`);
      assert.ok(t.focus[lang].length > 0, `${t.id} focus ${lang}`);
      assert.ok(t.principles[lang].length >= 4, `${t.id} principles ${lang}`);
      assert.equal(t.principles[lang].length, t.principles.en.length, `${t.id} principle parity`);
    }
  }
});

test("each flag maps to at least one core article", () => {
  for (const flag of FLAGS) {
    const a = avaliar({ flags: [flag] });
    assert.ok(a.findings.length >= 2, `${flag} findings`);
    assert.ok(a.findings.some((f) => f.relevance === "core"), `${flag} has core`);
    assert.ok(a.findings.every((f) => f.flag === flag && f.note.length > 20));
  }
});

test("known mappings: crew, damage, claim, weapons", () => {
  const crew = avaliar({ flags: ["crewInDanger"] });
  assert.ok(crew.findings.some((f) => f.treatyId === "rescue-agreement" && f.relevance === "core"));
  const dmg = avaliar({ flags: ["thirdPartyDamage"] });
  assert.ok(dmg.findings.some((f) => f.treatyId === "liability-convention" && f.article.includes("II")));
  const claim = avaliar({ flags: ["celestialClaim"] });
  assert.ok(claim.findings.some((f) => f.treatyId === "outer-space-treaty" && f.article === "Art. II"));
  const weapons = avaliar({ flags: ["weaponsInOrbit"] });
  assert.ok(weapons.findings.some((f) => f.article === "Art. IV" && f.relevance === "core"));
  const reg = avaliar({ flags: ["objectRegistration"] });
  assert.ok(reg.findings.some((f) => f.treatyId === "registration-convention"));
});

test("flags are deduplicated into canonical order; activities object works", () => {
  const a = avaliar({ flags: ["debris", "launch", "debris"] });
  assert.deepEqual(a.flags, ["launch", "debris"]);
  const b = avaliar({ activities: { launch: true, debris: false, crewInDanger: true } });
  assert.deepEqual(b.flags, ["launch", "crewInDanger"]);
});

test("empty scenario yields no findings but keeps the disclaimer", () => {
  const a = avaliar({ flags: [] });
  assert.equal(a.summary.findingCount, 0);
  assert.equal(a.disclaimer, DISCLAIMER.en);
});

test("unknown flag, bad lang and bad input are rejected", () => {
  assert.throws(() => avaliar({ flags: ["warpDrive"] }), ErroTratados);
  assert.throws(() => avaliar({ flags: "launch" }), ErroTratados);
  assert.throws(() => avaliar(null), ErroTratados);
  assert.throws(() => avaliar({ flags: [] }, "fr"), ErroTratados);
});

test("assessment localizes notes and disclaimer in pt/es", () => {
  const pt = avaliar({ flags: ["launch"] }, "pt");
  assert.equal(pt.lang, "pt");
  assert.equal(pt.disclaimer, DISCLAIMER.pt);
  assert.ok(pt.findings[0].treaty.includes("Espaço"));
  const es = avaliar({ flags: ["launch"], lang: "es" });
  assert.ok(es.findings[0].note.includes("lanzamiento"));
  assert.match(DISCLAIMER.en, /NOT legal advice/);
  assert.match(DISCLAIMER.pt, /NÃO é aconselhamento jurídico/);
  assert.match(DISCLAIMER.es, /NO es asesoramiento jurídico/);
});

test("summary counts binding vs non-binding instruments", () => {
  const a = avaliar({ flags: ["launch", "debris", "asteroidMining", "objectRegistration"] });
  assert.equal(a.summary.flagCount, 4);
  assert.equal(a.summary.nonBindingInvolved, 1);
  assert.ok(a.summary.bindingInvolved >= 3);
  assert.equal(a.summary.coreCount, a.findings.filter((f) => f.relevance === "core").length);
});

test("demo is deterministic and carries the disclaimer", () => {
  const d1 = executarDemo();
  const d2 = executarDemo();
  assert.deepEqual(d1, d2);
  assert.equal(d1.referenceDate, "2026-12-18");
  assert.equal(d1.instruments.length, 6);
  assert.match(relatorioDemo("pt"), /NÃO é aconselhamento jurídico/);
  assert.match(relatorioDemo("es"), /NO es asesoramiento jurídico/);
});

test("grafico is deterministic and marks Artemis as non-binding", () => {
  const g1 = gerarGrafico();
  assert.equal(g1, gerarGrafico());
  for (const year of ["1967", "1968", "1972", "1975", "1979", "2020"]) {
    assert.ok(g1.includes(year), `grafico has ${year}`);
  }
  assert.ok(g1.includes("non-binding"));
  assert.ok(g1.includes("#d6c48f"));
  assert.ok(g1.includes("not legal advice"));
});
