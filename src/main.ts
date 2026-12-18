// main.ts — CLI of ARA 1465 Space Law Notebook.
//
//   bin/ara1465 demo [--json] [--lang en|pt|es]
//   bin/ara1465 assess exemplo/cenario.json [--json] [--lang en|pt|es]
//   bin/ara1465 grafico [file.svg]
//   bin/ara1465 serve [--porta 14650]
//   bin/ara1465 --version
//
// The main command is "assess" (not "check", to avoid clashing with
// the Makefile "check" target); "check" is accepted as an alias.
// Educational material only — NOT legal advice.

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { avaliar, ErroTratados, FLAGS, normalizarLang } from "./tratados.ts";
import type { Lang } from "./tratados.ts";
import { relatorioAvaliacao, relatorioDemo, executarDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1465 · Space Law Notebook ${VERSAO}
The five UN space treaties and the Artemis Accords on one desk —
local and private. Educational material only: NOT legal advice, and
not a substitute for a lawyer or an official body.

Usage:
  ./bin/ara1465 demo                          offline demo (fictional scenario)
  ./bin/ara1465 demo --json                   the same demo as JSON
  ./bin/ara1465 assess exemplo/cenario.json   check a scenario file
  ./bin/ara1465 assess file.json --json       full assessment as JSON
  ./bin/ara1465 grafico                       print assets/grafico.svg
  ./bin/ara1465 grafico out.svg               write the chart to out.svg
  ./bin/ara1465 serve                         notebook at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1465 --version                     version
  ./bin/ara1465 help                          this help

Add --lang en|pt|es to demo/assess for Portuguese or Spanish output
(English is the default). "check" is accepted as an alias of "assess".

Input JSON: {"flags":[...]} or {"activities":{"launch":true,...}},
optionally with "lang". Valid flags:
  ${FLAGS.join(", ")}
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

function langDe(args: string[]): Lang {
  const bruto = opcao(args, "--lang");
  if (args.includes("--lang") && bruto === undefined) {
    throw new ErroTratados("--lang needs a value: en, pt or es");
  }
  return normalizarLang(bruto);
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1465 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const lang = langDe(rest);
      console.log(rest.includes("--json")
        ? JSON.stringify(executarDemo(lang), null, 2)
        : relatorioDemo(lang).trimEnd());
    } else if (cmd === "assess" || cmd === "check" || cmd === "avaliar") {
      const lang = langDe(rest);
      const file = rest.find((a) => !a.startsWith("--") && a !== opcao(rest, "--lang"));
      if (!file) throw new ErroTratados("usage: ara1465 assess <cenario.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroTratados(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const avaliacao = avaliar(parsed, rest.includes("--lang") ? lang : undefined);
      console.log(rest.includes("--json")
        ? JSON.stringify(avaliacao, null, 2)
        : relatorioAvaliacao(avaliacao, `assessment of ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroTratados("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
