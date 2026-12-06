# Connect and verify your own database

## Goal
Use the project details you already provided when running AutoEvent AI locally, then verify the app’s main workflows without changing the editor’s managed backend.

## Plan
1. Add an ignored local settings file with the supplied project URL, project ID, and public key under the exact variable names this app reads. Keep the existing managed `.env` unchanged so the Lovable preview remains connected to its current backend.
2. Start the local app with those settings and confirm sign-in and the dashboard connect to your own project.
3. Test event creation, media upload and display, post/reel history, and the AI-storytelling reel flow using a temporary test event; remove only test data created for this check.
4. Check whether your own project has the required tables, storage buckets, and AI function available. If a workflow depends on missing setup or private AI credentials, report that clearly rather than claiming it passed or changing privileged backend settings.
5. Report which workflows passed and any remaining setup needed. Do not expose keys in chat or commit local settings.

## Technical details
- The app reads both `VITE_SUPABASE_*` browser settings and server-side `SUPABASE_*` settings. The public key you provided can be used for those settings; no private service-role key will be added to the app.
- The existing `.env` is managed by the Lovable workspace. A local-only override keeps your own backend connection separate from the editor preview.
- The public key alone cannot create database tables or configure private AI-function secrets. Those requirements will be checked before declaring the AI workflow fully verified.
