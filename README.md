# Harazimiyya Forum

A multi-module community platform developed to support member engagement, communication and organisational activities for Daairatul Ushaq Harazimi.

The application is in active use by its intended community.

## Platform capabilities

- Account registration and authentication
- Google OAuth sign-in
- Email verification and password recovery flows
- Community and member-facing pages
- Announcements and organisational updates
- Events and location-related information
- Media gallery
- Member communication and chat modules
- Progressive Web App (PWA) support

## Technology

- **Frontend:** HTML, CSS and JavaScript
- **Backend services:** Supabase
- **Authentication:** Supabase Auth and Google OAuth
- **Media:** Cloudinary integration
- **Maps:** Google Maps integration
- **App delivery:** Progressive Web App; Capacitor-based mobile packaging has also been explored

## Project structure

- `index.html` — authentication entry point
- `html/` — application pages
- `css/` — page and component styles
- `js/` — authentication, navigation and feature modules
- `icons/` — application icons and PWA assets
- `manifest.json` — PWA metadata
- `sw.js` — service worker

## Engineering focus

The project demonstrates modular frontend development, third-party service integration, authentication flows, media handling and the delivery of a multi-page community application.

## Configuration and security

Service configuration must be managed carefully. Public client-side configuration must never contain service-role keys, private API secrets or other privileged credentials. Secrets belong in secure server-side configuration or managed function secrets.

Do not commit private keys, access tokens, production credentials or personal member data.

## Status

Built for a real community use case and actively used by its intended organisation. Features and integrations may evolve as operational needs change.
