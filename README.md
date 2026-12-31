## Portfolio Monorepo

- frontend: Vite + React + TS + Tailwind
- backend: Express + TS (tsx for dev)
- shared: współdzielone typy i i18n (PL/EN) z helperem `t()`

### Wymagania
- Node >= 18
- npm 8+

### Start (dev)
1. Instalacja paczek:

```bash
npm install
```

2. Uruchomienie trybu developerskiego (frontend + backend równolegle):

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:4000`

### Budowanie

```bash
npm run build
```

### Struktura
- `frontend/` – aplikacja React. Style poprzez Tailwind (preferowane), layout okna w komponentach `*.styled.tsx`.
- `backend/` – REST API (Express). Endpointy testowe: `/api/health`, `/api/hello`.
- `shared/` – tłumaczenia PL/EN i helper `t()`; używaj `t()` zamiast wpisywać teksty na sztywno.

### i18n
- Tłumaczenia: `shared/locales/{pl,en}/common.json`
- Import w frontendzie: `import { t, setLanguage, getLanguage } from '@shared/i18n'`

### Skrypty
- `npm run dev` – uruchamia jednocześnie frontend i backend
- `npm run build` – buduje `shared`, potem `backend`, na końcu `frontend`
- `npm run typecheck` – sprawdza typy we wszystkich pakietach

Powodzenia z portfolio! 🎉



### Hosting (Vercel)
- Zaimportuj repozytorium, jako Root Directory zostaw katalog główny. Ustawienia builda są w `vercel.json`.
- Backend nie jest wdrażany: strona go nie potrzebuje.
