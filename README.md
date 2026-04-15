# Wyszukiwarka Gmin i Powiatów

Wyszukiwarka gmin i powiatów w Polsce — wpisz nazwę, a zobaczysz województwo, powiat i gminę. Baza danych obejmuje 16 województw, 380 powiatów i 2413 gmin. Dane opracowane na podstawie rejestru TERYT GUS. Źródłem inspiracji jest [wyszukiwarka przetargów](https://znajdzprzetargi.pl/) ZnajdzPrzetargi.pl.

# Polish Municipality & District Search

Search for Polish municipalities (gminy) and districts (powiaty) by name. The database covers 16 voivodeships, 380 districts, and 2,413 municipalities from the official TERYT register (GUS). Inspired by the tender search engine ZnajdzPrzetargi.

## What it adds

- Agent tool: `search_municipality` — search gminy and powiaty by name
- Agent tool: `list_voivodeships` — list all 16 voivodeships
- Text command: `/gmina <nazwa>`

Example prompts:

- `W jakim województwie i powiecie jest gmina Zielonki?`
- `Znajdź gminy o nazwie zawierającej "Kraków"`
- `/gmina Warszawa`
- `/gmina województwa`

## Install from a local folder

```bash
openclaw plugins install ./path/to/openclaw-wyszukiwarka-gmin
openclaw gateway restart
```

## Example config

Put this under your OpenClaw config:

```json5
{
  plugins: {
    enabled: true,
    allow: ["wyszukiwarka-gmin"],
    entries: {
      "wyszukiwarka-gmin": {
        enabled: true,
        config: {
          defaultLimit: 20,
        },
      },
    },
  },
}
```

If your tool policy is restrictive, allow the plugin id `wyszukiwarka-gmin` or the tool names `search_municipality` / `list_voivodeships`.

## Tool output

`search_municipality` returns for each result:

- type: `gmina` or `powiat`
- name: nazwa gminy/powiatu
- district: powiat
- voivodeship: województwo

`list_voivodeships` returns all 16 voivodeships with their TERYT codes.

## Development

```bash
npm install
npm run typecheck
npm run build
```
