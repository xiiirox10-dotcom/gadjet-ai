# GADGET AI — starter website

A responsive bilingual (French/English) static web app prototype with:
- Premium dark purple design
- Responsive desktop/mobile layout
- Interactive chat demo with local sample responses
- Business/content/profitability prompt shortcuts
- FR/EN language toggle saved in localStorage
- PWA manifest and service worker
- Pricing presentation (payments intentionally not enabled)

## Run locally
You can open `index.html` directly in a browser. For service-worker/PWA testing, use a local web server:

```bash
python3 -m http.server 8080
```
Then open http://localhost:8080

## Deploy for free
### Cloudflare Pages (recommended)
1. Create a GitHub account and a new repository.
2. Upload all files and folders from this project to the repository root.
3. Sign in at https://pages.cloudflare.com/ and choose **Create a project** → **Connect to Git**.
4. Select your repository.
5. For this static site, leave the build command empty and set the output directory to `/` (or the repository root, depending on the dashboard prompt).
6. Deploy. Cloudflare gives you a `*.pages.dev` address.
7. Test on a phone. Use the browser's **Add to Home Screen** option to install the PWA.

Alternative: Netlify Drop (drag the project folder contents into https://app.netlify.com/drop).

## Connect a real AI model
The current chat is a local demo. It does NOT call an AI model and must not be marketed as a live AI service yet.

A minimal backend example is included in `server/`. To use it:
1. Install Node.js 20+.
2. In the project folder run `npm install`.
3. Copy `.env.example` to `.env`.
4. Add a valid API key and a supported model name to `.env`.
5. Run `npm start`.
6. Set `window.GADGET_AI_CONFIG = { apiEndpoint: "http://localhost:3000/api/chat" }` before `app.js` in `index.html`, or configure the endpoint for your hosted backend.
7. Deploy the backend to a serverless/hosting provider that supports Node. Keep the API key only in server environment variables. Never put it in `app.js` or any browser-visible file.

API usage may incur costs. Start with a strict spending limit and request quota. A zero-euro launch can host the demo, but real AI inference is not guaranteed to be free.

## Before accepting payments or launching commercially
- Set up a real business/legal status as required in your country.
- Add accurate legal notices, privacy policy, terms, cookie information if applicable, and a real contact address.
- Configure authentication and secure user data storage before adding accounts/history.
- Integrate a payment provider server-side; never trust a price or plan supplied by the browser.
- Add server-side usage limits, abuse protection, logging and deletion/export processes.
- Recheck pricing against AI/API costs, payment fees, taxes and support costs.
- The displayed prices are examples, not active subscriptions or an earnings guarantee.

## Files
- `index.html` — site structure
- `styles.css` — styling and responsive layout
- `app.js` — bilingual UI and demo chat behavior
- `manifest.webmanifest`, `sw.js` — PWA support
- `server/` — optional minimal AI API backend
