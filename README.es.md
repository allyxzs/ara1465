# ARA 1465 · Cuaderno de Derecho Espacial

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demo del ARA 1465 Cuaderno de Derecho Espacial](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo del ARA 1465" width="96" align="left">

**Los cinco tratados espaciales de la ONU y los Acuerdos Artemis,
desenrollados en una sola mesa de pergaminos — principios, artículos
y un verificador de escenario, calculados localmente.**

> ⚠️ **Material solo educativo — esto NO es asesoramiento jurídico y
> no sustituye a un abogado, un tribunal ni un organismo oficial.**
> Los resúmenes de tratados aquí son simplificados; lee siempre los
> textos oficiales y comprueba qué Estados son realmente partes.

El ARA 1465 es un cuaderno local y privado sobre los instrumentos que
enmarcan la actividad espacial: el Tratado del Espacio
Ultraterrestre (1967), el Acuerdo de Salvamento (1968), el Convenio
de Responsabilidad (1972), el Convenio de Registro (1975), el
Acuerdo sobre la Luna (1979) y los Acuerdos Artemis (2020,
explícitamente no vinculantes). Para cada uno enumera los principios
clave, y el verificador de escenario mapea indicadores de actividad
— lanzamiento, desechos orbitales, minería de asteroides,
tripulación en peligro, daño a terceros, registro de objeto, armas
en órbita, reivindicar un cuerpo celeste — a los instrumentos y
artículos para leer primero, con notas explicativas. Todo se ejecuta
en tu máquina: sin cuenta, sin telemetría, sin red externa, cero
dependencias (solo la biblioteca estándar de Node 22+).

<br clear="left">

![Mesa de pergaminos con el aviso, la línea de tiempo de sellos y los hallazgos del escenario](assets/print.png)

## Qué hace

- **Base de instrumentos** — los 5 tratados espaciales vinculantes de
  la ONU más los Acuerdos Artemis no vinculantes, cada uno con año,
  carácter vinculante o no, foco y principios clave, en inglés,
  portugués y español.
- **Verificador de escenario** — marca indicadores de actividad y
  recibe los instrumentos/artículos relevantes ordenados en centrales
  y relacionados, con una nota en lenguaje sencillo por artículo
  (p. ej.: tripulación en peligro → Acuerdo de Salvamento Art. 1–4 y
  Tratado del Espacio Ultraterrestre Art. V; daño en la superficie →
  responsabilidad absoluta según el Convenio de Responsabilidad
  Art. II).
- **Carácter honesto** — las pocas partes del Acuerdo sobre la Luna y
  el carácter no vinculante de los Acuerdos Artemis se dicen donde
  sea que aparezcan, nunca disfrazados de derecho asentado.
- **Mesa de pergaminos trilingüe** — interfaz completa en inglés
  (predeterminado), portugués y español, con selector EN/PT/ES
  visible y preferencia guardada en `localStorage`. El héroe es la
  línea de tiempo del pergamino con sellos (discontinuo para los
  Acuerdos no vinculantes); las tarjetas de tratados y las casillas
  del escenario consultan la API local.
- **Aviso visible** — la advertencia de que no es asesoramiento
  jurídico es un banner en la parte superior de la página, en cada
  informe de la CLI y en estos README.

![Línea de tiempo de los tratados 1967-2020, generada por el agente](assets/grafico.svg)

## Ejemplo real (demo determinista)

```console
$ ./bin/ara1465 demo --lang es
ARA 1465 Space Law Notebook — demo (escenario ficticio) (2026-12-18)
Instrumentos en la mesa:
  1967  Tratado del Espacio Ultraterrestre — tratado vinculante
  1968  Acuerdo de Salvamento — tratado vinculante
  1972  Convenio de Responsabilidad — tratado vinculante
  1975  Convenio de Registro — tratado vinculante
  1979  Acuerdo sobre la Luna — tratado vinculante
  2020  Acuerdos Artemis — no vinculante

Indicadores del escenario: launch, debris, asteroidMining, objectRegistration

Lee estos primero (central) y luego (relacionado):
  [central] 1967 Tratado del Espacio Ultraterrestre Art. VI–VII (launch)
      El Estado de lanzamiento responde por la actividad (aunque quien vuele sea una empresa) y por los daños que cause el objeto.
  [central] 1967 Tratado del Espacio Ultraterrestre Art. IX (debris)
      El debido respeto y la contaminación perjudicial son el gancho del tratado más citado para actividades que generan desechos; pueden pedirse consultas.
  [central] 1967 Tratado del Espacio Ultraterrestre Art. I–II (asteroidMining)
      El uso es libre, la apropiación está prohibida: si los recursos extraídos pueden tener dueño es la pregunta central, aún debatida.
  [central] 1967 Tratado del Espacio Ultraterrestre Art. VIII (objectRegistration)
      El registro conlleva jurisdicción y control sobre el objeto y el personal mientras estén en el espacio o en un cuerpo celeste.
  [relacionado] 1972 Convenio de Responsabilidad Art. I–II (launch)
      'Estado de lanzamiento' se define ampliamente — lanzar, encargar o ceder territorio/instalaciones, todo cuenta.
  [relacionado] 1972 Convenio de Responsabilidad Art. III (debris)
      Si los desechos dañan otro objeto en órbita, la responsabilidad es por culpa — el desecho solo no genera indemnización automática.
  [central] 1975 Convenio de Registro Art. II + IV (launch)
      Un lanzamiento activa el registro: registro nacional más la información enviada al registro de la ONU.
  [central] 1975 Convenio de Registro Art. II–V (objectRegistration)
      Registrar nacionalmente, enviar datos de lanzamiento/órbita/función a la ONU y avisar cuando el objeto salga de la órbita terrestre.
  [relacionado] 1979 Acuerdo sobre la Luna Art. 11 (asteroidMining)
      Para la Luna, los recursos son patrimonio común, sin propiedad en su sitio — pero pocos Estados son partes, y los asteroides no son su foco.
  [relacionado] 2020 Acuerdos Artemis §12 (debris)
      Los firmantes se comprometen (sin vínculo) con la mitigación de desechos y la eliminación segura y oportuna de naves.
  [relacionado] 2020 Acuerdos Artemis §10 (asteroidMining)
      Los firmantes afirman que la extracción/uso es compatible con el Tratado del Espacio Ultraterrestre y no es apropiación — otros discrepan.
  [relacionado] 2020 Acuerdos Artemis §7 (objectRegistration)
      Los firmantes afirman el registro según el Convenio de Registro como parte de operaciones seguras y transparentes.

Resumen: 4 indicadores · 12 notas (6 central) · 5 instrumentos implicados (4 tratado vinculante, 1 no vinculante)

Material solo educativo — esto NO es asesoramiento jurídico y no sustituye a un abogado, un tribunal ni un organismo oficial. Los resúmenes de tratados aquí son simplificados; lee siempre los textos oficiales y comprueba qué Estados son realmente partes.
```

## Cómo ejecutarlo

Requiere Node 22+ (type stripping nativo de TypeScript). Sin paso de
instalación, sin dependencias.

```console
./bin/ara1465 demo                              # demo sin conexión (escenario ficticio)
./bin/ara1465 demo --lang es                    # la misma demo en español (o pt)
./bin/ara1465 demo --json                       # demo como JSON
./bin/ara1465 assess exemplo/cenario.json       # verificar un archivo de escenario
./bin/ara1465 assess file.json --json --lang pt # evaluación como JSON, en portugués
./bin/ara1465 grafico                           # imprimir assets/grafico.svg
./bin/ara1465 grafico out.svg                   # escribir el gráfico en out.svg
./bin/ara1465 serve                             # cuaderno en http://127.0.0.1:14650/
./bin/ara1465 --version                         # versión
make check                                      # pruebas + diff del gráfico + demo + ejemplo
```

El comando principal es `assess` (no `check`, para no chocar con el
objetivo `check` del Makefile); `check` se acepta como alias. JSON de
entrada: `{"flags":["launch","debris"]}` o
`{"activities":{"launch":true,"debris":false}}`, opcionalmente con
`"lang": "en"|"pt"|"es"`. Indicadores válidos: `launch`, `debris`,
`asteroidMining`, `crewInDanger`, `thirdPartyDamage`,
`objectRegistration`, `weaponsInOrbit`, `celestialClaim`.

## API local

Servida solo en `127.0.0.1:14650`:

| Ruta | Qué devuelve |
|---|---|
| `GET /` | la página trilingüe de la mesa de pergaminos |
| `GET /api/health` | `{"ok":true,"agente":"ara1465","porta":14650}` |
| `GET /api/demo` | el escenario ficticio de la demo y su evaluación (`?lang=pt|es`) |
| `GET /api/tratados` | la base de instrumentos, localizada (`?lang=pt|es`) |
| `POST /api/assess` | cuerpo `{"flags":[...],"lang":"es"}` → artículos y notas |

## Pruebas

```console
make test    # node --test tests/*.test.ts
make check   # pruebas + diff del gráfico determinista + demo + ejemplo
```

Las pruebas cubren la base de instrumentos (años, carácter
vinculante, paridad de principios en los 3 idiomas), cada indicador
mapeando a artículos centrales, deduplicación, entrada inválida,
notas y avisos localizados, el contrato HTTP y la regla trilingüe
(conjuntos de claves i18n idénticos, selector, inglés
predeterminado, `localStorage`, los 3 README enlazándose y llevando
el aviso).

## Privacidad

Local-first: el servidor escucha solo en `127.0.0.1`, sin cuenta, sin
telemetría y sin llamadas de red externa. Tus escenarios nunca salen
de la máquina.

## Límites honestos

- **No es asesoramiento jurídico.** Este cuaderno explica el mapa del
  derecho espacial; no interpreta tu caso, no predice resultados ni
  sustituye a un abogado, un tribunal ni un organismo oficial.
- Los resúmenes son notas didácticas simplificadas, no los textos de
  los tratados. El estatus de parte, las reservas y las leyes
  nacionales de implementación cambian con el tiempo y no se siguen
  aquí.
- Las lecturas discutidas (propiedad de recursos extraídos, zonas de
  seguridad, armas convencionales en órbita) se marcan como
  discutidas, no asentadas.
- El escenario de la demo es ficticio y fijo (2026-12-18).

## Licencia

MIT — Copyright (c) 2026 allyxzs. Ver [LICENSE](LICENSE).
