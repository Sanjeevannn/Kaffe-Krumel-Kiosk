# Kaffee Krümel Self-Service Kiosk

Browser-based self-service kiosk for **portrait Chrome displays** (reference **1080 × 1920**, 9:16).  
Built with Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui, Zustand, Axios, and Lucide React.

## Requirements

- Node.js 20+
- Google Chrome (production target)
- Portrait touchscreen monitor

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run build
npm run start
```

### Chrome Kiosk Mode

Fullscreen is provided by Chrome / the OS launcher, not by website JavaScript.

Example Windows launch:

```bat
chrome.exe --kiosk --app=https://your-kiosk-host.example --no-first-run --disable-session-crashed-bubble
```

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js (App Router) |
| UI | Tailwind CSS + shadcn/ui + Lucide |
| State | Zustand |
| HTTP | Axios |
| Language | TypeScript |

## Project structure

See comments under `src/` — screens are placeholders until Figma UI is implemented.
