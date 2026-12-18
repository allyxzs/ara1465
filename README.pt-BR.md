# ARA 1465 · Caderno de Direito Espacial

[English](README.md) · **Português** · [Español](README.es.md)

![Demo do ARA 1465 Caderno de Direito Espacial](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1465" width="96" align="left">

**Os cinco tratados espaciais da ONU e os Acordos Artemis,
desenrolados numa mesa de pergaminhos só — princípios, artigos e um
verificador de cenário, computados localmente.**

> ⚠️ **Material apenas educacional — isto NÃO é aconselhamento
> jurídico e não substitui um advogado, um tribunal ou um órgão
> oficial.** Os resumos de tratados aqui são simplificados; leia
> sempre os textos oficiais e confira quais Estados são de fato
> partes.

O ARA 1465 é um caderno local e privado sobre os instrumentos que
enquadram a atividade espacial: o Tratado do Espaço Exterior (1967),
o Acordo de Salvamento (1968), a Convenção de Responsabilidade
(1972), a Convenção de Registro (1975), o Acordo da Lua (1979) e os
Acordos Artemis (2020, explicitamente não vinculantes). Para cada um,
lista os princípios-chave, e o verificador de cenário mapeia flags de
atividade — lançamento, detritos orbitais, mineração de asteroide,
tripulação em perigo, dano a terceiros, registro de objeto, armas em
órbita, reivindicar um corpo celeste — para os instrumentos e artigos
para ler primeiro, com notas explicativas. Tudo roda na sua máquina:
sem conta, sem telemetria, sem rede externa, zero dependências (só a
biblioteca padrão do Node 22+).

<br clear="left">

![Mesa de pergaminhos com o aviso, a linha do tempo de selos e os achados do cenário](assets/print.png)

## O que ele faz

- **Base de instrumentos** — os 5 tratados espaciais vinculantes da
  ONU mais os Acordos Artemis não vinculantes, cada um com ano,
  natureza vinculante ou não, foco e princípios-chave, em inglês,
  português e espanhol.
- **Verificador de cenário** — marque flags de atividade e receba os
  instrumentos/artigos relevantes ordenados em centrais e
  relacionados, com uma nota em linguagem simples por artigo (ex.:
  tripulação em perigo → Acordo de Salvamento Art. 1–4 e Tratado do
  Espaço Exterior Art. V; dano na superfície → responsabilidade
  absoluta pela Convenção de Responsabilidade Art. II).
- **Natureza honesta** — as poucas partes do Acordo da Lua e o caráter
  não vinculante dos Acordos Artemis são ditos onde quer que apareçam,
  nunca disfarçados de direito assentado.
- **Mesa de pergaminhos trilíngue** — interface completa em inglês
  (padrão), português e espanhol, com seletor EN/PT/ES visível e
  preferência salva em `localStorage`. O herói é a linha do tempo do
  pergaminho com selos de pergaminho (tracejado para os Acordos não
  vinculantes); os cartões de tratados e as caixas do cenário
  consultam a API local.
- **Aviso visível** — o alerta de que não é aconselhamento jurídico é
  um banner no topo da página, em todo relatório da CLI e nestes
  READMEs.

![Linha do tempo dos tratados 1967-2020, gerada pelo agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1465 demo --lang pt
ARA 1465 Space Law Notebook — demo (cenário fictício) (2026-12-18)
Instrumentos na mesa:
  1967  Tratado do Espaço Exterior — tratado vinculante
  1968  Acordo de Salvamento — tratado vinculante
  1972  Convenção de Responsabilidade — tratado vinculante
  1975  Convenção de Registro — tratado vinculante
  1979  Acordo da Lua — tratado vinculante
  2020  Acordos Artemis — não vinculante

Flags do cenário: launch, debris, asteroidMining, objectRegistration

Leia estes primeiro (central) e depois (relacionado):
  [central] 1967 Tratado do Espaço Exterior Art. VI–VII (launch)
      O Estado lançador responde pela atividade (mesmo se quem voa é uma empresa) e pelos danos que o objeto causar.
  [central] 1967 Tratado do Espaço Exterior Art. IX (debris)
      O devido respeito e a contaminação prejudicial são o gancho do tratado mais citado para atividades que geram detritos; consultas podem ser pedidas.
  [central] 1967 Tratado do Espaço Exterior Art. I–II (asteroidMining)
      O uso é livre, a apropriação é proibida: se recursos extraídos podem ter dono é a pergunta central, ainda debatida.
  [central] 1967 Tratado do Espaço Exterior Art. VIII (objectRegistration)
      O registro carrega jurisdição e controle sobre o objeto e o pessoal enquanto no espaço ou num corpo celeste.
  [relacionado] 1972 Convenção de Responsabilidade Art. I–II (launch)
      'Estado lançador' é definido de forma ampla — lançar, encomendar ou ceder território/instalações, tudo conta.
  [relacionado] 1972 Convenção de Responsabilidade Art. III (debris)
      Se detritos danificarem outro objeto em órbita, a responsabilidade é por culpa — detrito sozinho não gera indenização automática.
  [central] 1975 Convenção de Registro Art. II + IV (launch)
      Um lançamento dispara o registro: registro nacional mais as informações enviadas ao registro da ONU.
  [central] 1975 Convenção de Registro Art. II–V (objectRegistration)
      Registrar nacionalmente, enviar dados de lançamento/órbita/função à ONU e avisar quando o objeto sair da órbita da Terra.
  [relacionado] 1979 Acordo da Lua Art. 11 (asteroidMining)
      Para a Lua, os recursos são patrimônio comum, sem propriedade no local — mas poucos Estados são partes, e asteroides não são o foco.
  [relacionado] 2020 Acordos Artemis §12 (debris)
      Signatários se comprometem (sem vínculo) com mitigação de detritos e descarte seguro e oportuno de espaçonaves.
  [relacionado] 2020 Acordos Artemis §10 (asteroidMining)
      Signatários afirmam que extração/uso é compatível com o Tratado do Espaço Exterior e não é apropriação — outros discordam.
  [relacionado] 2020 Acordos Artemis §7 (objectRegistration)
      Signatários afirmam o registro pela Convenção de Registro como parte de operações seguras e transparentes.

Resumo: 4 flags · 12 notas (6 central) · 5 instrumentos envolvidos (4 tratado vinculante, 1 não vinculante)

Material apenas educacional — isto NÃO é aconselhamento jurídico e não substitui um advogado, um tribunal ou um órgão oficial. Os resumos de tratados aqui são simplificados; leia sempre os textos oficiais e confira quais Estados são de fato partes.
```

## Como rodar

Requer Node 22+ (type stripping nativo de TypeScript). Sem etapa de
instalação, sem dependências.

```console
./bin/ara1465 demo                              # demo offline (cenário fictício)
./bin/ara1465 demo --lang pt                    # a mesma demo em português (ou es)
./bin/ara1465 demo --json                       # demo como JSON
./bin/ara1465 assess exemplo/cenario.json       # verificar um arquivo de cenário
./bin/ara1465 assess file.json --json --lang es # avaliação como JSON, em espanhol
./bin/ara1465 grafico                           # imprimir assets/grafico.svg
./bin/ara1465 grafico out.svg                   # escrever o gráfico em out.svg
./bin/ara1465 serve                             # caderno em http://127.0.0.1:14650/
./bin/ara1465 --version                         # versão
make check                                      # testes + diff do gráfico + demo + exemplo
```

O comando principal é `assess` (não `check`, para não conflitar com o
alvo `check` do Makefile); `check` é aceito como apelido. JSON de
entrada: `{"flags":["launch","debris"]}` ou
`{"activities":{"launch":true,"debris":false}}`, opcionalmente com
`"lang": "en"|"pt"|"es"`. Flags válidas: `launch`, `debris`,
`asteroidMining`, `crewInDanger`, `thirdPartyDamage`,
`objectRegistration`, `weaponsInOrbit`, `celestialClaim`.

## API local

Servida só em `127.0.0.1:14650`:

| Rota | O que devolve |
|---|---|
| `GET /` | a página trilíngue da mesa de pergaminhos |
| `GET /api/health` | `{"ok":true,"agente":"ara1465","porta":14650}` |
| `GET /api/demo` | o cenário fictício da demo e sua avaliação (`?lang=pt|es`) |
| `GET /api/tratados` | a base de instrumentos, localizada (`?lang=pt|es`) |
| `POST /api/assess` | corpo `{"flags":[...],"lang":"pt"}` → artigos e notas |

## Testes

```console
make test    # node --test tests/*.test.ts
make check   # testes + diff do gráfico determinístico + demo + exemplo
```

Os testes cobrem a base de instrumentos (anos, natureza vinculante,
paridade de princípios nos 3 idiomas), cada flag mapeando para
artigos centrais, deduplicação, entrada inválida, notas e avisos
localizados, o contrato HTTP e a regra trilíngue (conjuntos de chaves
i18n idênticos, seletor, inglês padrão, `localStorage`, os 3 READMEs
se linkando e carregando o aviso).

## Privacidade

Local-first: o servidor escuta só em `127.0.0.1`, sem conta, sem
telemetria e sem chamada de rede externa. Seus cenários nunca saem da
máquina.

## Limites honestos

- **Não é aconselhamento jurídico.** Este caderno explica o mapa do
  direito espacial; não interpreta o seu caso, não prevê desfechos
  nem substitui um advogado, um tribunal ou um órgão oficial.
- Os resumos são notas didáticas simplificadas, não os textos dos
  tratados. Status de parte, reservas e leis nacionais de
  implementação mudam com o tempo e não são acompanhados aqui.
- Leituras contestadas (propriedade de recursos extraídos, zonas de
  segurança, armas convencionais em órbita) são marcadas como
  contestadas, não assentadas.
- O cenário da demo é fictício e fixo (2026-12-18).

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
