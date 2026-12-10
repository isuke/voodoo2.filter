# Voodoo2.filter

A personal item filter for Path of Exile 2, written in Advanced Filter format.

## Files

- `Voodoo2.advancedfilter` - filter source
- `colors.json` - color definitions
- `variables.json` - equipment class groups
- `properties.json` - per-script (T1/T2/T3) Show/Hide values
- `.apm/instructions/filter-rule.md` - style rules

## Compile

```sh
mise install
pnpm install
mise run compile
```

Filters are written to `dist/`. The command fails if a filter exceeds the 2 MiB limit of PoE.

## Notes

- Custom sounds (`./Sounds/`) are not tracked in this repository; they are added to release assets manually.

## Sound Effect

- [ザ・マッチメイカァズ](http://osabisi.sakura.ne.jp/m2/)
- [魔王魂](https://maoudamashii.jokersounds.com/)
