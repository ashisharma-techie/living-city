import Scene from "./Scene.jsx";

const level = (v) => (v >= 70 ? "high" : v >= 40 ? "medium" : "low");

export function Meter({ label, value }) {
  return (
    <div className="meter">
      <span>{label}</span>
      <strong>{value}</strong>
      <div className="track">
        <div className={level(value)} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export const eventName = (type) => (type === "TRAFFIC_JAM" ? "Traffic jam" : "Power outage");

export default function District({ district: d, busy, flash, onAction }) {
  const event = d.activeEvent;
  const seconds = event ? Math.max(0, Math.floor((Date.now() - event.startedAt) / 1000)) : 0;
  const classes = ["district", d.id, !d.powerOn && "off", event && "alerting", flash && "flash"];

  return (
    <article className={classes.filter(Boolean).join(" ")}>
      <Scene district={d} />
      <div className="body">
        <h2>{d.name}</h2>
        {!d.powerOn && <p className="note">Power is off</p>}
        {event && (
          <p className="tag">
            {eventName(event.type)} for {duration(seconds)}
          </p>
        )}
        <Meter label="Traffic" value={d.traffic} />
        <Meter label="Power" value={d.power} />
        <Meter label="Pollution" value={d.pollution} />
        <div className="actions">
          <button disabled={busy} onClick={() => onAction(d.id, "add_bus")}>Add bus route</button>
          <button disabled={busy || !d.powerOn} onClick={() => onAction(d.id, "plant_trees")}>Plant trees</button>
          <button disabled={busy} onClick={() => onAction(d.id, "toggle_power")}>
            {d.powerOn ? "Turn power off" : "Turn power on"}
          </button>
        </div>
      </div>
    </article>
  );
}

function duration(s) {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return h ? `${h}h ${m}m` : `${m}m ${s % 60}s`;
}