import { useEffect, useState } from "react";
import { request } from "./api.js";
import { useCity } from "./useCity.js";
import District, { Meter, eventName } from "./District.jsx";
import Chart from "./Chart.jsx";

export default function App() {
  const { city, events, lost, refresh } = useCity();
  const [busy, setBusy] = useState({});
  const [flash, setFlash] = useState({});
  const [message, setMessage] = useState(null);
  const [onlyEvents, setOnlyEvents] = useState(false);

  // Hide the pop-up message after 4 seconds.
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(null), 4000);
    return () => clearTimeout(timer);
  }, [message]);

  async function act(id, action) {
    setBusy((b) => ({ ...b, [id]: true }));
    try {
      const result = await request(`/api/districts/${id}/action`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      setMessage({ ok: true, text: result.message });
      setFlash((f) => ({ ...f, [id]: true }));
      setTimeout(() => setFlash((f) => ({ ...f, [id]: false })), 1500);
      refresh.current();
    } catch (err) {
      const text = err.status ? err.message : "Could not reach the server. Try again.";
      setMessage({ ok: false, text });
    } finally {
      setBusy((b) => ({ ...b, [id]: false }));
    }
  }

  const banner = lost && <p className="banner" role="alert">Connection lost. Retrying…</p>;

  if (!city) return <main>{banner}<p>Loading the city…</p></main>;

  const troubled = city.districts.filter((d) => d.activeEvent);
  const shown = onlyEvents ? troubled : city.districts;

  return (
    <main>
      {banner}
      <header>
        <h1>Living City</h1>
        <p className="gauge" style={{ "--value": city.summary.happiness }}>
          <strong>{city.summary.happiness}</strong>Happiness
        </p>
      </header>

      <section className="summary">
        <Meter label="Average traffic" value={city.summary.avgTraffic} />
        <Meter label="Average power" value={city.summary.avgPower} />
        <Meter label="Average pollution" value={city.summary.avgPollution} />
      </section>

      {troubled.length > 0 && (
        <p className="alert" role="alert">
          {troubled.map((d) => `${eventName(d.activeEvent.type)} in ${d.name}`).join(". ")}
        </p>
      )}
      {message && <p className={message.ok ? "message ok" : "message bad"} role="status">{message.text}</p>}

      <p>
        <label>
          <input type="checkbox" checked={onlyEvents} onChange={(e) => setOnlyEvents(e.target.checked)} />{" "}
          Show only districts with active events
        </label>
      </p>

      <div className="layout">
        <section className="map">
          {shown.length === 0 && <p>No active events right now.</p>}
          {shown.map((d) => (
            <District key={d.id} district={d} busy={busy[d.id] || lost} flash={flash[d.id]} onAction={act} />
          ))}
        </section>
        <aside className="panel">
          <h2>Event log</h2>
          <ol>
            {events.map((e) => (
              <li key={`${e.id}-${e.timestamp}`} className={e.type.toLowerCase()}>
                <time>{new Date(e.timestamp).toLocaleTimeString()}</time>
                {e.message}
              </li>
            ))}
          </ol>
        </aside>
      </div>
      <Chart tick={city.timestamp} />
    </main>
  );
}
