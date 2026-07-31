# AGENTS.md — KI-Agenten Anweisung & Systemarchitektur

Willkommen im Repository **Elektrotechnik Rüschenbaum** (`maexftw/r-schenbaum`). Diese Datei dient als primäre Wissensbasis und Anweisung für alle KI-Agenten (Antigravity, Cursor, Replit Agent, Copilot etc.), die in diesem Repository arbeiten.

---

## 1. Systemarchitektur & Mermaid-Graph

Das Repository ist als **pnpm Monorepo** strukturiert:

```mermaid
graph TD
    Dev[Developer / KI-Agent] -->|git push main| GH[GitHub: maexftw/r-schenbaum]
    
    subgraph CI_CD ["Deployment Pipeline"]
        GH -->|Webhook Trigger| CFB[Cloudflare Pages Build Engine]
        CFB -->|Run Build: pnpm --filter @workspace/elektro-rueschenbaum run build| Output[dist/public]
        Output -->|Deploy to Edge CDN| CF[Cloudflare Pages Global CDN]
    end

    subgraph Monorepo ["Monorepo Structure (pnpm)"]
        subgraph Frontends ["Frontends / SPAs"]
            App["artifacts/elektro-rueschenbaum (React 19 + Vite 7 + Tailwind 4)"]
            Sandbox["artifacts/mockup-sandbox (Vite Sandbox)"]
        end
        
        subgraph Backend ["Backend & Shared Libraries"]
            API["artifacts/api-server (Express 5)"]
            DB["lib/db (Drizzle ORM + Postgres Schema)"]
            Spec["lib/api-spec (OpenAPI & Zod)"]
        end
    end

    App -->|Produces| Output
    User[Web-Besucher / Endnutzer] -->|HTTPS Requests| CF
```

---

## 2. Tech-Stack Übersicht

| Komponente | Technologie / Library | Details |
| :--- | :--- | :--- |
| **Frontend App** | React 19, Vite 7, TypeScript 5.9 | In `artifacts/elektro-rueschenbaum` |
| **Styling & UI** | Tailwind CSS v4, Lucide React, Framer Motion, Radix UI | Dark/Light Modern 3D Design |
| **Routing** | Wouter | Client-side Router |
| **Package Manager** | pnpm workspaces (v10/v11) | Monorepo Setup |
| **Hosting & CI/CD**| Cloudflare Pages | Automatisiertes Git-Deployment |

---

## 3. Befehle für Agenten

### 🚀 Entwicklung & Start
```bash
# Frontend dev server starten (Port 5173)
pnpm --filter @workspace/elektro-rueschenbaum dev

# API Server dev (optional, Port 5000)
pnpm --filter @workspace/api-server dev
```

### 🛠️ Build & Typecheck
```bash
# Frontend für Production bauen (Build Output: artifacts/elektro-rueschenbaum/dist/public)
pnpm --filter @workspace/elektro-rueschenbaum run build

# Gesamtes Monorepo typechecken & bauen
pnpm run build
```

---

## 4. Cloudflare Pages Deployment Konfiguration

Für die automatische Anbindung in **Cloudflare Pages**:
- **Build command**: `pnpm --filter @workspace/elektro-rueschenbaum run build`
- **Build output directory**: `artifacts/elektro-rueschenbaum/dist/public`
- **Root directory**: `/`
- **Node.js Version**: `20.x` oder höher (Environment Variable `NODE_VERSION = 20` bei Bedarf)

---

## 5. Wichtige Regeln für KI-Agenten

1. **Keep it simple (80/20 & YAGNI)**: Die Hauptanwendung ist die leistungsfähige React SPA für Rüschenbaum Elektrotechnik. Füge keine unbegründete Server-Komplexität hinzu.
2. **Plattformunabhängigkeit bewahren**: Keinesfalls OS-spezifische Preinstall-Hooks (z.B. `sh -c`) in `package.json` oder strikte Pflicht-Umgebungsvariablen (wie hartes `process.env.PORT` ohne Fallback) in `vite.config.ts` einbauen.
3. **Assets**: Sämtliche Bilder und Assets befinden sich in `attached_assets/` bzw. `artifacts/elektro-rueschenbaum/public/`.
