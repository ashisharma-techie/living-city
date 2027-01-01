import { useEffect, useRef, useState } from "react";
import { request } from "./api.js";

export function useCity() {
  const [city, setCity] = useState(null);
  const [events, setEvents] = useState([]); // newest first
  const [lost, setLost] = useState(false);
  const newest = useRef(0);
  const refresh = useRef(() => {});

  useEffect(() => {
    let timer;
    let stopped = false;
    let run = 0; // only the latest poll may update the screen

    async function poll() {
      clearTimeout(timer);
      const mine = ++run;
      try {
        const since = newest.current ? `?since=${newest.current}` : "";
        const [nextCity, fresh] = await Promise.all([
          request("/api/city"),
          request(`/api/events${since}`),
        ]);
        if (stopped || mine !== run) return;
        setCity(nextCity);
        setLost(false);
        if (fresh.length) {
          newest.current = fresh[fresh.length - 1].timestamp;
          setEvents((old) => [...fresh].reverse().concat(old).slice(0, 100));
        }
      } catch (err) {
        if (stopped || mine !== run) return;
        if (!err.status) setLost(true); // a chaos-mode 500 is retried quietly
      }
      timer = setTimeout(poll, 2000);
    }

    refresh.current = poll;
    poll();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, []);

  return { city, events, lost, refresh };
}
