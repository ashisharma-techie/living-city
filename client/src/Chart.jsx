import { useEffect, useState } from "react";
import { request } from "./api.js";

const LINES = { happiness: "Happiness", avgPollution: "Pollution", avgTraffic: "Traffic" };

export default function Chart({ tick }) {
  const [history, setHistory] = useState([]);

  // Reload whenever a new city reading arrives.
  useEffect(() => {
    request("/api/city/history?limit=30").then(setHistory).catch(() => {});
  }, [tick]);

  // Turn values (0 to 100) into SVG coordinates.
  const points = (key) =>
    history.map((h, i) => `${(i / Math.max(history.length - 1, 1)) * 600},${150 - h[key] * 1.5}`).join(" ");

  return (
    <section className="panel chart">
      <h2>City trends</h2>
      <p>
        {Object.entries(LINES).map(([key, name]) => (
          <span key={key} className={key}>{name}: {history.at(-1)?.[key] ?? "–"}</span>
        ))}
      </p>
      <svg viewBox="0 -5 600 160" preserveAspectRatio="none">
        {[0, 75, 150].map((y) => <line key={y} x1="0" x2="600" y1={y} y2={y} />)}
        {Object.keys(LINES).map((key) => <polyline key={key} className={key} points={points(key)} />)}
      </svg>
    </section>
  );
}
