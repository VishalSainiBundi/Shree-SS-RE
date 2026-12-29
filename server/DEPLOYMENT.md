# Vercel and Render deployment

## Vercel frontend

Set `NEXT_PUBLIC_APIBASE_URL` to the Render API origin, for example `https://your-api.onrender.com`. Set it for Production and Preview as needed, then redeploy because Next.js embeds `NEXT_PUBLIC_*` values during the build.

## Render backend

Deploy the `server` directory as a Render web service with build command `npm install` and start command `npm start`. Render supplies `PORT` automatically.

Set `CORS_ORIGINS` to the exact comma-separated Vercel production and custom domains that serve the frontend. Include `http://localhost:3000` only if local development also needs the production API.

## Email delivery

For a Render Free web service, set `RESEND_API_KEY` and `EMAIL_FROM` in Render's Environment settings. `EMAIL_FROM` must be an address/domain verified with Resend. The backend sends through Resend's HTTPS API when `RESEND_API_KEY` is present.

Gmail SMTP is supported with `EMAIL_USER`, `EMAIL_PASS`, `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, and `SMTP_SECURE=true`. Render Free blocks outbound SMTP ports, so Gmail SMTP needs a Render paid web service. `EMAIL_PASS` must be a Gmail App Password.

Keep SMTP credentials and API keys in Render's Environment settings. Do not put them in the frontend or in any `NEXT_PUBLIC_*` variable.
