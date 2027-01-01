# Living City Dashboard
A React dashboard to monitor and manage a simulated city with four districts.

## Features
- Animated district skylines, with cars and smog that follow live data
- City data refreshed every 2 seconds
- Green, yellow and red levels for traffic, power and pollution
- Actions: add bus route, plant trees, turn power on or off
- Event alerts with duration, and a colour-coded event log
- Happiness gauge, city averages and trend chart
- Loading state, success and error messages, automatic reconnection
- Filter for districts with active events, responsive layout

## Tech stack
React 18, Vite, CSS and SVG (no chart library).

## Setup
Requires Node.js 18 or newer.

1. `cd server`, `npm install`, `npm start` (API on port 4000)
2. In a second terminal: `cd client`, `npm install`, `npm run dev`
3. Open http://localhost:5173

To test error handling, use `npm run start:chaos` for the server.

## Project structure (`client/src`)
| File | Purpose |
|---|---|
| `api.js` | Server requests and errors |
| `useCity.js` | Polling, events and connection state |
| `App.jsx` | Page layout and actions |
| `District.jsx` | District card and meters |
| `Scene.jsx` | Animated skyline |
| `Chart.jsx` | Trend chart |
| `App.css` | Styling |
