# SAITS Content Engine

## Überblick
AI Content Engine für 3 Brands (SAITS.ai, theairob, Kunden). Erstellt Video/Bild/Text Content via Higgsfield MCP + HeyGen, liefert daily via Telegram, Dashboard mit Review-Pipeline + Content-Kalender. Style-DNA-System repliziert Stile von Inspiration-URLs.

## Stack
- Next.js 15 (App Router) + React 19 + TypeScript
- TailwindCSS 4 + Shadcn/ui
- PostgreSQL 16 + Drizzle ORM
- BullMQ + Redis (Job Queue)
- Claude API (Orchestrator)
- Higgsfield MCP (Image/Video Gen)
- HeyGen API (Avatar Videos)
- Telegram Bot API (Content Drop)
- Docker + Caddy (Self-hosted auf VPS)

## Architektur
Monolith mit BullMQ Workers. Keine lokale GPU-Last – alles über externe APIs.

### Kern-Module
1. **Dashboard** – Review-Pipeline, Kalender, Style-DNA Manager
2. **Content Engine** – LLM-orchestrierte Erstellung (Hooks, Scripts, Captions)
3. **Style DNA Lab** – Video/Post Analyse → Design-Kit Extraktion
4. **Distribution** – Telegram Drop + Auto-Posting
5. **Trend Radar** – Automatisches Scraping + manuelle Inputs

## Entscheidungen
- Monolith statt Microservices – einfacher Start, schnelle Iteration
- PostgreSQL statt SurrealDB – bewährt für CRUD, besseres Tooling
- Claude als Orchestrator – bestes Reasoning für Content-Strategie
- Self-hosted VPS – volle Kontrolle, GDPR, keine SaaS-Kosten

## Dev Setup
```bash
# Repo klonen
git clone ...
cd saits-content-engine

# Dependencies
bun install

# ENV kopieren
cp .env.example .env.local

# DB starten
docker compose up -d postgres redis

# Migrations
bun run db:push

# Dev Server
bun run dev
```

## TODOs / Nächste Session
- [ ] Git Repo initialisieren
- [ ] Next.js 15 + Drizzle + BullMQ Setup
- [ ] Database Schema + Migrations
- [ ] Basic Dashboard Shell
- [ ] Telegram Bot Integration
- [ ] Higgsfield MCP Integration
- [ ] HeyGen API Integration
- [ ] Style DNA Lab MVP
- [ ] Content Generation Pipeline
- [ ] Social Media Posting
- [ ] Trend Scraping
- [ ] Production Deployment
