# Eduriam Frontend

> Součástí diplomové práce Bc. Jana Jeníčka jsou všechny git commits provedené mezi daty 14. srpna 2025 a 7. května 2026.

## Prerekvizity

Ke spuštění projektu lokálně je třeba mít nainstalovaný `npm` a `yarn`. Dále je třeba mít nainstalovanou aplikaci [Mockoon](https://mockoon.com/).

Projekt je přizpůsoben pro vývoj ve Visual Studio Code.

## Instalace

Před spuštěním projektu je třeba spustit příkaz `yarn install`. Pro spuštění tohoto příkazu je třeba mít zadefinovanou proměnnou prostředí `NPM_AUTH_TOKEN`, která umožňuje stažení balíčků `@eduriam/ui-core` a `@eduriam/ui-x`:

```bash
set -a; . ./.env; set +a    # Načtení lokálních proměnných .env
yarn install
```

> Klíč `NPM_AUTH_TOKEN` mohu poskytnout na vyžádání. V případě zájmu mě kontaktujte na `jenicja2@fit.cvut.cz`.

## Lint

Kontrolu kódu pomocí ESLint lze provést příkazem `yarn lint`.

## Sestavení projektu

Projekt lze následně sestavit pomocí příkazu `yarn build`. Vite vytvoří statické soubory v adresáři `dist/`. Sestavenou aplikaci lze lokálně spustit příkazem `yarn start`.

## Spuštění E2E testů

Spuštění e2e testů lze provést pomocí `yarn test:e2e`. Při použití vlastního Mockoon serveru nastavte proměnnou `MOCKOON_ADMIN_API_TOKEN` podle jeho konfigurace.

## Spuštění projektu

Před spuštěním projektu lokálně je třeba spustit v aplikaci Mockoon mock backendového API. Mock je uložen v souboru `mock/netlify/functions/datafile.json`.

Projekt lze následně spustit lokálně pomocí `yarn dev`. Vývojový server Vite běží ve výchozím nastavení na portu 3000. Proměnné prostředí pro klienta používají předponu `VITE_`. Při migraci lokálního souboru `.env` změňte předponu `NEXT_PUBLIC_` na `VITE_`.
