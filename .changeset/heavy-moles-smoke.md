---
'@norges-domstoler/dds-components': minor
---

Utvider `<FooterLogo>`:

- Støtte for polymorfi med ny `as` prop
- Ny prop `logo`. Den brukes til å sette logo-varianter baser på språk via ferdige configs eksponert i Elsa, så slipper konsumenten å håndtere det selv. Detaljer i [teknisk dokumentasjon](https://domstolene.github.io/designsystem/?path=/docs/dds-components-components-footer--docs).
- Legger til støtte for Norges Høyesterett ut av boksen via config i `logo` prop.
