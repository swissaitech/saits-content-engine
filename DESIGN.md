# SAITS Content Engine – Design Document

## Understanding Summary

**Was**: AI Content Engine für 3 Brands
- SAITS.ai (B2B Enterprise AI, Thought Leadership)
- theairob (persönlicher Creator-Content)
- Kunden (White-Label Service)

**Formate**: Video (HeyGen Avatar), Bilder, Text – plattformoptimiert für Instagram, TikTok, LinkedIn

**Workflow**:
- Täglicher Content-Drop via Telegram
- Dashboard mit Review-Pipeline (approve/reject) + Content-Kalender
- Auto-Posting wo möglich

**Content-Quellen**: Mix aus automatischem Trend-Scraping (AI-News, Social) + manuelle Topic-Inputs

**Style-DNA-System**:
- Link zu Video/Post einfügen → automatische Stilanalyse
- Extrahiert Design-Kit: Schnitt, Ton, Farbe, Musik, Text-Style, Form, Größe, Pacing
- Design-Kits als wiederverwendbare Templates speichern
- Bei Content-Erstellung: Design-Kit auswählen → Engine repliziert den Stil
- Preview/Beispiele vor dem Posten zum Testen

**Hosting**: Self-hosted auf VPS (robstarck.tech Subdomain)

**Tools**: Higgsfield MCP, HeyGen API, Telegram Bot, Social Media APIs

**Output**: Variabel, trendbasiert

---

## Architecture Decision

**Gewählt: Option A – Monolith + BullMQ Workers**

Next.js 15 Full-Stack als Single App, schwere Tasks (Video-Gen, Style-Analyse, Scraping) als BullMQ Background Jobs.

**Warum**:
- Ein Repo, einfaches Deployment
- Schnelle Iteration
- Keine lokale GPU-Last (alles über externe APIs)
- BullMQ orchestriert nur API-Calls und Scheduled Tasks
- Migration zu Microservices jederzeit möglich falls Scale es erfordert

**Alternativen verworfen**:
- Microservices: Overkill für MVP, 4x Deployment
- Hybrid Monolith: 2 Deployments unnötig komplex

---

## System Architecture

```
┌─────────────────────────────────────────────────┐
│              Next.js 15 (App Router)             │
│  ┌───────────┐  ┌──────────┐  ┌──────────────┐  │
│  │ Dashboard  │  │ API      │  │ Telegram Bot │  │
│  │ (React)    │  │ (Routes) │  │ (Webhook)    │  │
│  └───────────┘  └──────────┘  └──────────────┘  │
│                                                  │
│  ┌─────────────────────────────────────────────┐ │
│  │         BullMQ Job Queue (Redis)            │ │
│  │  • Content Generation Pipeline              │ │
│  │  • Trend Scraping (scheduled)               │ │
│  │  • Style DNA Analysis                       │ │
│  │  • Auto-Posting (scheduled)                 │ │
│  │  • Telegram Delivery                        │ │
│  └─────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────┘
         │              │              │
    ┌────▼────┐   ┌─────▼─────┐  ┌────▼─────┐
    │PostgreSQL│   │ Higgsfield│  │  HeyGen  │
    │(Drizzle) │   │   MCP     │  │   API    │
    └──────────┘   └───────────┘  └──────────┘
         │
    ┌────▼────────────────────────────┐
    │     Social Media APIs           │
    │  Instagram │ TikTok │ LinkedIn  │
    └─────────────────────────────────┘
```

---

## Data Model

```typescript
Brand
├── id, name, slug (saits / theairob / kunden)
├── tone, voice, target_audience
├── social_accounts (JSON: insta, tiktok, linkedin)
└── design_kits[]

DesignKit
├── id, brand_id, name
├── source_url (inspirations-Link)
├── dna: {
│   cut_style, pacing, color_palette,
│   music_style, text_style, typography,
│   aspect_ratio, duration_range,
│   hook_pattern, transition_style
│ }
├── preview_examples[]
└── status (draft / active / archived)

Content
├── id, brand_id, design_kit_id?
├── type (video / image / text)
├── platform (instagram / tiktok / linkedin)
├── hook, body, cta
├── script (für Videos)
├── status (draft / pending / approved / rejected / posted)
├── scheduled_at, posted_at
├── media_url, thumbnail_url
└── topic_source (trend / manual / scraping)

TrendTopic
├── id, title, source_url
├── platform, category
├── relevance_score
├── used_in[] (→ Content)
└── discovered_at

PostJob
├── id, content_id
├── platform, status
├── scheduled_at, posted_at
├── platform_post_id
└── error_log
```

---

## Content Generation Pipeline

```
Trigger (Scheduled / Manuell / Trend)
         │
         ▼
┌─────────────────────┐
│  1. Topic Selection │  Trend-Radar oder manueller Input
└─────────┬───────────┘
          ▼
┌─────────────────────┐
│  2. Brand Context   │  Tone, Voice, Zielgruppe laden
│     + Design Kit    │  Stil-DNA laden (falls gewählt)
└─────────┬───────────┘
          ▼
┌─────────────────────┐
│  3. LLM Orchestrierung │
│  • Hook generieren  │  ← Wichtigster Teil!
│  • Script/Body      │
│  • CTA              │
│  • Caption + Hashtags│
└─────────┬───────────┘
          ▼
┌─────────────────────┐
│  4. Media Creation  │
│  • Video → HeyGen   │  Avatar + Script
│  • Bild → Higgsfield│  Style aus Design Kit
│  • Text → direkt    │
└─────────┬───────────┘
          ▼
┌─────────────────────┐
│  5. Review Queue    │  → Dashboard + Telegram Drop
│  approve / reject   │
└─────────┬───────────┘
          ▼
┌─────────────────────┐
│  6. Distribution    │  Sofort oder Scheduled
│  Instagram / TikTok │
│  LinkedIn / Telegram│
└─────────────────────┘
```

**Key Decision**: Claude LLM ist der Orchestrator. Er entscheidet basierend auf Brand-Context + Design Kit welche Hooks funktionieren, welchen Ton der Text hat, und gibt dann die Media-Creation an Higgsfield/HeyGen weiter.

---

## Style DNA Lab

```
User Input: Video/Post URL
         │
         ▼
┌─────────────────────┐
│  1. Media Fetch     │  Download + Frame-Extraktion
└─────────┬───────────┘
          ▼
┌─────────────────────┐
│  2. Multi-Modal     │
│     Analyse (LLM)   │
│                     │
│  • Cut/Pacing       │  Schnitthäufigkeit, Übergänge
│  • Color Palette    │  Dominante Farben, Grading
│  • Typography       │  Fonts, Text-Animationen
│  • Music/Sound      │  Genre, BPM, Mood
│  • Hook Pattern     │  Erste 3 Sekunden
│  • Aspect Ratio     │  9:16, 1:1, 16:9
│  • Duration         │  Länge
│  • Text Overlays    │  Position, Style
└─────────┬───────────┘
          ▼
┌─────────────────────┐
│  3. DNA Template    │  Strukturiertes Design Kit
│     speichern       │  → Datenbank
└─────────┬───────────┘
          ▼
┌─────────────────────┐
│  4. Preview Test    │  2-3 Beispiel-Contents
│     generieren      │  mit diesem Kit
└─────────┬───────────┘
          ▼
┌─────────────────────┐
│  5. User Review     │  Gefällt dir der Stil?
│                     │  → Aktivieren / Anpassen
└─────────────────────┘
```

**Dashboard UI**:
- Galerie aller Design Kits mit Thumbnails
- Filter: Plattform, Format, Mood
- "Neues Kit von URL" – Button prominent
- Side-by-Side Preview: Original vs. Nachbau

---

## Tech Stack

| Layer | Technologie |
|-------|------------|
| Framework | Next.js 15 (App Router) |
| React | React 19 |
| Styling | TailwindCSS 4 + Shadcn/ui |
| Database | PostgreSQL 16 + Drizzle ORM |
| Queue | BullMQ + Redis |
| LLM | Claude API (Anthropic) |
| Video Gen | HeyGen API |
| Image Gen | Higgsfield MCP |
| Telegram | Telegram Bot API |
| Social APIs | Instagram Graph API, TikTok API, LinkedIn API |
| Hosting | Docker + Caddy (VPS) |
| Domain | content.saits.robstarck.tech |

---

## Dashboard Features

### 1. Overview
- Content-Kalender (Monat/Woche)
- Status-Übersicht (Draft/Pending/Approved/Posted)
- Quick Actions: Neuer Content, Style Kit erstellen

### 2. Review Pipeline
- Content-Queue mit Preview
- Approve/Reject mit Kommentaren
- Bulk-Actions für High-Volume Days

### 3. Style DNA Manager
- Design-Kit Galerie
- "Von URL erstellen" Workflow
- Preview-Generator
- Kit-Editor (DNA-Parameter manuell anpassen)

### 4. Brand Management
- 3 Brands verwalten
- Tone/Voice Settings
- Social Account Connections

### 5. Trend Radar
- Aktuelle Trends (auto-gescraped)
- Manuelle Topic-Inputs
- Relevance-Scores
- "Content erstellen" direkt aus Trend

### 6. Analytics (Phase 2)
- Post-Performance
- Best-Performing Styles
- Engagement-Metriken

---

## Non-Functional Requirements

**Performance**:
- Dashboard: <2s Load Time
- Content Generation: <5min für Video, <1min für Text/Bild
- Telegram Drop: <30s nach Generation

**Scale**:
- 3 Brands × variabel Output/Tag
- ~50-100 Content Pieces/Monat
- ~20 Design Kits

**Security**:
- API-Keys in ENV, nie im Code
- GDPR-compliant (Swiss Hosting)
- Auth für Dashboard (Better Auth)

**Reliability**:
- Job Retries bei API-Failures
- Error Logging für alle External Calls
- Graceful Degradation wenn Service down

---

## Decision Log

| Decision | Alternatives | Why |
|----------|-------------|-----|
| Monolith + BullMQ | Microservices, Hybrid | Einfacher Start, schnelle Iteration, keine lokale GPU-Last |
| PostgreSQL + Drizzle | SurrealDB | Bewährt, bessere Tooling-Support für CRUD |
| Claude als Orchestrator | GPT-4, Gemini | Bestes Reasoning für komplexe Content-Strategie |
| Self-hosted VPS | Vercel | Volle Kontrolle, keine SaaS-Kosten, GDPR |
| BullMQ | Inngest, Temporal | Simpler, perfekt für API-Orchestrierung |

---

## Next Steps

1. Git Repo initialisieren
2. Next.js 15 + Drizzle + BullMQ Setup
3. Database Schema + Migrations
4. Basic Dashboard Shell
5. Telegram Bot Integration
6. Higgsfield MCP Integration
7. HeyGen API Integration
8. Style DNA Lab MVP
9. Content Generation Pipeline
10. Social Media Posting
11. Trend Scraping
12. Production Deployment

---

## Assumptions

- Alle API-Keys (Higgsfield, HeyGen, Telegram, Social) sind vorhanden und funktional
- VPS auf robstarck.tech verfügbar für Deployment
- HeyGen Avatar bereits erstellt für SAITS/theairob
- Instagram/TikTok/LinkedIn Business Accounts vorhanden
- Higgsfield MCP Server läuft und ist erreichbar

---

## Risks

- **API Rate Limits**: Social Media APIs haben strikte Limits → Queue mit Backoff
- **Content Quality**: AI-generierter Content kann generisch sein → Human Review + Style DNA
- **Platform Changes**: Social APIs ändern sich häufig → Abstraktion Layer
- **Cost**: HeyGen/Higgsfield bei hohem Volume teuer → Monitoring + Budget Alerts

---

*Document Version: 1.0*
*Created: 2026-07-07*
*Status: Approved for Implementation*
