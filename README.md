# SAITS Content Engine

AI-powered content creation platform for SAITS.ai, theairob, and white-label clients.

## Features

- **Multi-Brand Support**: Manage content for SAITS.ai, theairob, and clients
- **Style DNA System**: Analyze inspiration URLs and replicate styles
- **AI Content Generation**: Video (HeyGen), Images (Higgsfield), Text (Claude)
- **Review Pipeline**: Approve/reject content before posting
- **Content Calendar**: Schedule and track content across platforms
- **Trend Radar**: Automatic scraping + manual topic inputs
- **Telegram Integration**: Daily content drops
- **Auto-Posting**: Instagram, TikTok, LinkedIn

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- TailwindCSS 4 + Shadcn/ui
- PostgreSQL 16 + Drizzle ORM
- BullMQ + Redis (Job Queue)
- Claude API (Orchestrator)
- Higgsfield MCP (Image/Video Gen)
- HeyGen API (Avatar Videos)
- Telegram Bot API
- Docker + Caddy (Self-hosted)

## Getting Started

### Prerequisites

- Bun (or npm/yarn)
- Docker & Docker Compose
- API Keys (see .env.example)

### Installation

```bash
# Clone repository
git clone <repo-url>
cd saits-content-engine

# Install dependencies
bun install

# Copy environment file
cp .env.example .env.local
# Edit .env.local with your API keys

# Start PostgreSQL and Redis
docker compose up -d

# Push database schema
bun run db:push

# Start development server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the dashboard.

### Database Commands

```bash
# Push schema changes
bun run db:push

# Generate migrations
bun run db:generate

# Run migrations
bun run db:migrate

# Open Drizzle Studio
bun run db:studio
```

## Project Structure

```
saits-content-engine/
├── app/                    # Next.js App Router
│   └── dashboard/         # Dashboard pages
├── src/
│   ├── db/               # Database schema & connection
│   └── queues/           # BullMQ job queues
├── DESIGN.md             # Architecture documentation
└── CLAUDE.md            # Project memory
```

## Configuration

### Environment Variables

See `.env.example` for all required environment variables:

- `DATABASE_URL` - PostgreSQL connection string
- `REDIS_URL` - Redis connection string
- `ANTHROPIC_API_KEY` - Claude API
- `HEYGEN_API_KEY` - HeyGen Avatar Videos
- `HIGGSFIELD_MCP_URL` - Higgsfield Image/Video Gen
- `TELEGRAM_BOT_TOKEN` - Telegram Bot
- Social Media API tokens

### Brands

Configure brands in the dashboard Settings page:
- SAITS.ai (B2B Enterprise AI)
- theairob (Personal AI Content)
- Client brands (White-label)

## Development

### Adding New Features

1. Create feature branch
2. Implement with TypeScript strict mode
3. Test locally
4. Submit PR

### Code Style

- TypeScript strict mode
- Tailwind CSS for styling
- Lucide React for icons
- date-fns for dates
- Zod for validation

## Deployment

Self-hosted on VPS with Docker + Caddy:

```bash
# Build production image
docker build -t saits-content-engine .

# Run with docker compose
docker compose -f docker-compose.prod.yml up -d
```

Domain: `content.saits.robstarck.tech`

## License

Proprietary - SAITS.ai

## Support

Contact: hello@saits.ai
