# Node.js Render Aiven Lab

This repository contains a simple Node.js web application that connects to an Aiven MySQL database and can be deployed on Render.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Set the Aiven database environment variables locally or in Render:
   - `DB_HOST`
   - `DB_USER`
   - `DB_PASSWORD`
   - `DB_NAME`
   - `DB_PORT`
   - `PORT` (optional)

3. Start locally:
   ```bash
   npm start
   ```

## Render deployment

- Build command: `npm install`
- Start command: `npm start`
- Add the database variables under Render's Environment section.

## Notes

- Do not commit secrets to source control.
- Use your Aiven credentials to connect to the database.
