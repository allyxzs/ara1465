# Changelog

## 1.0.0 — 2026-12-18

- First release: ARA 1465 Space Law Notebook, family 14xx Space, Sky &
  Frontiers.
- Educational notebook over the five UN space treaties (Outer Space
  1967, Rescue 1968, Liability 1972, Registration 1975, Moon 1979)
  plus the non-binding Artemis Accords (2020): key principles per
  instrument and a scenario checker mapping activity flags (launch,
  debris, asteroid mining, crew in danger, third-party damage, object
  registration, weapons in orbit, celestial claim) to the instruments
  and articles worth reading.
- Explicit not-legal-advice disclaimer in the UI banner, CLI output
  and all three READMEs.
- CLI: `demo`, `assess <cenario.json>` (`check` alias), `grafico`,
  `serve`, `--version`, with `--lang en|pt|es` on demo/assess.
- Local API on 127.0.0.1:14650 (`/api/health`, `/api/demo`,
  `/api/tratados`, `POST /api/assess`) and a trilingual treaty-scroll
  desk page (EN default, PT, ES) with a saved language preference.
- Deterministic demo (fictional scenario, 2026-12-18) and chart.
