// demo.ts — deterministic offline demo: a fixed fictional scenario
// (a registered launch that sheds debris while prospecting an
// asteroid), fixed reference date, no network.
import { avaliar, TRATADOS } from "./tratados.ts";
import type { Avaliacao, Flag, Lang } from "./tratados.ts";

export const DATA_REFERENCIA = "2026-12-18";

export const FLAGS_DEMO: Flag[] = ["launch", "debris", "asteroidMining", "objectRegistration"];

export interface Demo {
  referenceDate: string;
  scenario: { flags: Flag[] };
  instruments: { id: string; year: number; binding: boolean; name: string }[];
  assessment: Avaliacao;
}

export function executarDemo(lang: Lang = "en"): Demo {
  return {
    referenceDate: DATA_REFERENCIA,
    scenario: { flags: FLAGS_DEMO },
    instruments: TRATADOS.map((t) => ({ id: t.id, year: t.year, binding: t.binding, name: t.name[lang] })),
    assessment: avaliar({ flags: FLAGS_DEMO }, lang),
  };
}

const ROTULOS: Record<Lang, Record<string, string>> = {
  en: {
    title: "demo (fictional scenario)",
    scenario: "Scenario flags",
    instruments: "Instruments on the desk",
    binding: "binding treaty",
    nonBinding: "non-binding",
    findings: "Read these first (core) and next (related)",
    core: "core",
    related: "related",
    summary: "Summary",
    flags: "flags",
    notes: "notes",
    treaties: "instruments involved",
  },
  pt: {
    title: "demo (cenário fictício)",
    scenario: "Flags do cenário",
    instruments: "Instrumentos na mesa",
    binding: "tratado vinculante",
    nonBinding: "não vinculante",
    findings: "Leia estes primeiro (central) e depois (relacionado)",
    core: "central",
    related: "relacionado",
    summary: "Resumo",
    flags: "flags",
    notes: "notas",
    treaties: "instrumentos envolvidos",
  },
  es: {
    title: "demo (escenario ficticio)",
    scenario: "Indicadores del escenario",
    instruments: "Instrumentos en la mesa",
    binding: "tratado vinculante",
    nonBinding: "no vinculante",
    findings: "Lee estos primero (central) y luego (relacionado)",
    core: "central",
    related: "relacionado",
    summary: "Resumen",
    flags: "indicadores",
    notes: "notas",
    treaties: "instrumentos implicados",
  },
};

export function relatorioAvaliacao(a: Avaliacao, titulo?: string): string {
  const r = ROTULOS[a.lang];
  const lines: string[] = [
    `ARA 1465 Space Law Notebook — ${titulo ?? r.title} (${DATA_REFERENCIA})`,
    `${r.scenario}: ${a.flags.length ? a.flags.join(", ") : "—"}`,
    "",
    `${r.findings}:`,
  ];
  if (!a.findings.length) {
    lines.push("  —");
  }
  for (const f of a.findings) {
    lines.push(
      `  [${f.relevance === "core" ? r.core : r.related}] ${f.year} ${f.treaty} ${f.article} (${f.flag})`,
      `      ${f.note}`,
    );
  }
  const s = a.summary;
  lines.push(
    "",
    `${r.summary}: ${s.flagCount} ${r.flags} · ${s.findingCount} ${r.notes} (${s.coreCount} ${r.core}) · ` +
      `${s.treatiesInvolved.length} ${r.treaties} (${s.bindingInvolved} ${r.binding}, ${s.nonBindingInvolved} ${r.nonBinding})`,
    "",
    a.disclaimer,
  );
  return lines.join("\n") + "\n";
}

export function relatorioDemo(lang: Lang = "en"): string {
  const demo = executarDemo(lang);
  const r = ROTULOS[lang];
  const head = [
    `${r.instruments}:`,
    ...demo.instruments.map(
      (t) => `  ${t.year}  ${t.name} — ${t.binding ? r.binding : r.nonBinding}`,
    ),
    "",
  ].join("\n");
  const body = relatorioAvaliacao(demo.assessment);
  const [first, ...rest] = body.split("\n");
  return [first, head, ...rest].join("\n");
}
