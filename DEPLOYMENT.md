# 1. Postiz lokal installieren (dein Mac)

```bash
# Postiz klonen
git clone https://github.com/gitroomhq/postiz-app.git
cd postiz-app

# Dependencies installieren
npm install

# Environment kopieren
cp .env.example .env.local

# .env.local bearbeiten:
# - DATABASE_URL=postgresql://postgres:postgres@localhost:5432/postiz
# - JWT_SECRET=<random-string>
# - BACKEND_URL=http://localhost:3001

# Postgres starten (Docker)
docker run -d --name postiz-postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=postiz \
  -p 5433:5432 \
  postgres:16-alpine

# Database pushen
npx prisma db push

# Postiz starten
npm run dev
```

# 2. Social Media Apps registrieren (einmalig)

## Meta (Instagram)
1. https://developers.facebook.com/apps/
2. App erstellen → "Business" Type
3. Instagram Graph API hinzufügen
4. OAuth Redirect URI: http://localhost:3001/api/auth/callback/instagram
5. App ID + Secret in Postiz .env.local eintragen

## TikTok
1. https://developers.tiktok.com/
2. App erstellen
3. Content Posting API aktivieren
4. OAuth Redirect URI: http://localhost:3001/api/auth/callback/tiktok
5. Client Key + Secret in Postiz .env.local eintragen

## LinkedIn
1. https://www.linkedin.com/developers/
2. App erstellen
3. Community Management API aktivieren
4. OAuth Redirect URI: http://localhost:3001/api/auth/callback/linkedin
5. Client ID + Secret in Postiz .env.local eintragen

# 3. OAuth durchklicken (einmalig)

1. Postiz öffnen: http://localhost:3001
2. Settings → Social Accounts
3. Pro Plattform: "Connect" klicken → OAuth Flow durchlaufen
4. Fertig! Postiz hat jetzt Tokens für alle Plattformen

# 4. Postiz API Key generieren

1. Postiz Dashboard → Settings → API
2. API Key generieren
3. Key in Content Engine .env.local eintragen:
   POSTIZ_API_KEY=<your-key>
   POSTIZ_API_URL=http://localhost:3001

# 5. Content Engine auf VPS deployen

```bash
# Lokal: Build erstellen
cd ~/projects/saits-content-engine
bun run build

# Docker Image bauen
docker build -t saits-content-engine .

# Image auf VPS pushen (via SSH)
docker save saits-content-engine | ssh user@robstarck.tech docker load

# Auf VPS:
ssh user@robstarck.tech

# Docker Compose starten
cd /opt/saits-content-engine
docker compose -f docker-compose.prod.yml up -d

# Caddy Config aktivieren
sudo cp Caddyfile /etc/caddy/
sudo systemctl reload caddy
```

# 6. Fertig!

Content Engine läuft auf: https://content.saits.robstarck.tech
Postiz läuft lokal auf: http://localhost:3001

Flow:
1. Content Engine generiert Content (DeepSeek + Higgsfield/HeyGen)
2. Content Engine sendet an Postiz API (lokal)
3. Postiz published zu Social Media (Residential IP)
4. Posts erscheinen als "via SAITS" (dein Brand)
