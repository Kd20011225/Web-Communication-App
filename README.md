# Web Communication App

A full-stack **web communication app** featuring real-time chat, friend/group messaging, and session-based authentication.

## Tech Stack
- **Frontend:** HTML, CSS, vanilla JS (`client/`), responsive UI
- **Backend:** Node.js + Express (`server.js`)
- **Database:** MongoDB (`Database.js`)
- **Real-time:** `ws` WebSocket server (default port 8000)
- **Session/Auth:** custom session logic in `SessionManager.js`

## Features
- Login/session handling
- Real-time chat (1:1 & group)
- Conversation list with presence indicators
- Simple tester (`cpen322-tester.js`) & seed script (`initUsers.mongo`)

## Prerequisites
- Node.js 18+
- MongoDB (local or hosted)
- Git

## Setup
```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
npm install
```

Create a **.env** file (optional but recommended):
```bash
PORT=3000
MONGODB_URI=mongodb://localhost:27017
SESSION_SECRET=change_this_secret
WS_PORT=8000
```

> Defaults are defined in the source (port 3000 for HTTP, 8000 for WebSocket).

## Run
```bash
npm start   # or: node server.js
```
App will start at **http://localhost:3000** and WebSocket broker on **ws://localhost:8000**.

## Project Structure
```
client/             # HTML/CSS/JS front-end
server.js           # Express app & endpoints
Database.js         # MongoDB wrapper
SessionManager.js   # session handling
cpen322-tester.js   # testing helper
initUsers.mongo     # seed data
package.json
```

## Scripts
- `start`: node server.js

## Deployment
- Set `MONGODB_URI`, `PORT`, `SESSION_SECRET`, and `WS_PORT` as env vars on your host.
- If behind a proxy, configure trust proxy and secure cookies appropriately.

---

**Author:** Kaiwen Deng
