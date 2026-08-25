# Commit Confession

> Turn your git sins into a 3-minute audio judgment.

A CLI that reads your last 14 days of commits, branches, and PR comments, then generates a private audio confession where a monk identifies your worst merge habits. If you push during the scheduled confession window, the monk’s tone changes and your guilt score spikes. It exports a weekly penance checklist to your terminal or Notion.

## Features
- Parse git log, branch churn, and PR comments into a guilt profile
- Generate a 3-minute TTS confession with escalating monk tone
- Trigger live judgment audio if a new push is detected during confession window
- Export penance tasks like squash commits, delete branch, or write a code note

## Stack
- Node.js
- GitHub API
- OpenAI
- ElevenLabs

## Getting started
```
npm install, set GITHUB_TOKEN, OPENAI_API_KEY, ELEVENLABS_API_KEY, and optional NOTION_TOKEN, then run npm run confess -- --days=14 to generate the audio confession and penance checklist, or npm run watch to monitor pushes during the confession window.
```

---
*Farmed 🚜 by [Appshaker](https://github.com/buberlo) — shaken into existence.*
