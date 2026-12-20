# DailyCards (web)

Next.js site with a built-in API. Frontend and backend both deploy to Vercel.

## Deploy
1. Push this folder to GitHub and import it in Vercel.
2. In Vercel, Storage / Marketplace, add Upstash Redis and connect it to the project. This adds KV_REST_API_URL and KV_REST_API_TOKEN.
3. In Project Settings, Environment Variables, add ADMIN_PASSWORD.
4. Redeploy.

## Daily use
Open /admin, enter the password, fill in the card and pick a publish date. Future dates stay hidden until that day.

## API
- GET /api/cards: published cards
- POST /api/cards (header x-admin-password): create or update a card
- DELETE /api/cards?id=... (header x-admin-password)

Without Redis, cards live in memory and reset on restart. That is fine for local development only.
