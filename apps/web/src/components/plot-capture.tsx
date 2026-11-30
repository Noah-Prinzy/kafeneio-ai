"use client";

import { useEffect, useRef, useState } from "react";
import {
  ACCURACY_REFUSE_M, ACCURACY_WARN_M, areaHectares, averageFixes, checkPlot, distanceM, gradeAccuracy,
  pointFrom, polygonFromRing, type Fix, type LngLat, type PlotGeometry,
} from "@/lib/geo";
import { Badge, Button, ErrorList, Notice } from "./ui";

export interface CapturedPlot {
  geom: PlotGeometry;
  method: "walked_polygon" | "single_point";
  accuracyM: number;
  areaHa: number | null; // measured for polygons, null for points (the agent declares it)
}

/**
 * Plot capture with no map tiles. The agent walks the boundary and the screen draws the
 * trace, the live GPS accuracy and the area. A map is not needed to walk a field, and
 * tiles are exactly what is missing where plots are.
 */
export function PlotCapture({ onCaptured }: { onCaptured: (p: CapturedPlot) => void }) {
  const [mode, setMode] = useState<"idle" | "walking" | "point">("idle");
  const [fix, setFix] = useState<Fix | null>(null);
  const [ring, setRing] = useState<LngLat[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [geoError, setGeoError] = useState<string | null>(null);
  const recent = useRef<Fix[]>([]);
  const worst = useRef(0);
  const watch = useRef<number | null>(null);
  const modeRef = useRef(mode);

  useEffect(() => {
    modeRef.current = mode;
    if (mode === "idle" || !("geolocation" in navigator)) return;
    recent.current = [];
    watch.current = navigator.geolocation.watchPosition(
      (pos) => {
        const f: Fix = { lng: pos.coords.longitude, lat: pos.coords.latitude, accuracy: pos.coords.accuracy, at: pos.timestamp };
        setFix(f);
        setGeoError(null);
        recent.current = [...recent.current.slice(-9), f];
        if (modeRef.current === "walking" && f.accuracy <= ACCURACY_REFUSE_M) {
          worst.current = Math.max(worst.current, f.accuracy);
          setRing((r) => {
            const p: LngLat = [f.lng, f.lat];
            // a new corner every 3 m of real movement, ignoring jitter while standing still
            return r.length === 0 || distanceM(r[r.length - 1], p) >= 3 ? [...r, p] : r;
          });
        }
      },
      (err) => setGeoError(err.code === err.PERMISSION_DENIED ? "Location permission is off. Turn it on for this site in the browser settings." : "Waiting for GPS. Stand under open sky."),
      { enableHighAccuracy: true, maximumAge: 0, timeout: 30_000 },
    );
    return () => { if (watch.current != null) navigator.geolocation.clearWatch(watch.current); };
  }, [mode]);

  function start(next: "walking" | "point") {
    setErrors([]);
    if (!("geolocation" in navigator)) { setGeoError("This phone does not share its location with the browser."); return; }
    if (next === "walking") { setRing([]); worst.current = 0; }
    setMode(next);
  }

  const area = ring.length >= 3 ? areaHectares(ring) : 0;
  const grade = fix ? gradeAccuracy(fix.accuracy) : null;

  function finishWalk() {
    const geom = polygonFromRing(ring);
    const check = checkPlot(geom, null, worst.current || null);
    if (!check.ok) { setErrors(check.errors); return; }
    setMode("idle");
    onCaptured({ geom, method: "walked_polygon", accuracyM: worst.current, areaHa: check.areaHa });
  }

  function savePoint() {
    const avg = averageFixes(recent.current);
    if (!avg) { setErrors([`GPS accuracy must be ${ACCURACY_REFUSE_M} m or better. Move to open sky and wait.`]); return; }
    setMode("idle");
    onCaptured({ geom: pointFrom(avg), method: "single_point", accuracyM: avg.accuracy, areaHa: null });
  }

  if (mode === "idle") {
    return (
      <div className="flex flex-col gap-3">
        <Button variant="primary" type="button" onClick={() => start("walking")}>
          Start walking the boundary
        </Button>
        <Button type="button" onClick={() => start("point")}>
          Save one point instead (plots under 4 ha only)
        </Button>
        <ErrorList errors={errors} />
        {geoError && <Notice tone="caution">{geoError}</Notice>}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-medium">GPS accuracy</span>
        {fix ? (
          <Badge tone={grade === "good" ? "good" : grade === "warn" ? "caution" : "stop"}>
            <span className="num">{fix.accuracy.toFixed(0)} m</span>
          </Badge>
        ) : <Badge>Waiting</Badge>}
        {grade === "warn" && <span className="text-sm text-muted-foreground">Under {ACCURACY_WARN_M} m is better.</span>}
        {grade === "refuse" && <span className="text-sm text-destructive">Too weak to record. Move to open sky.</span>}
      </div>
      {geoError && <Notice tone="caution">{geoError}</Notice>}

      {mode === "walking" && (
        <>
          <Trace ring={ring} />
          <p className="num">
            <span className="font-medium">{ring.length}</span> corners,{" "}
            <span className="font-medium">{area.toFixed(2)} ha</span>
          </p>
          <ErrorList errors={errors} />
          <Button variant="primary" type="button" disabled={ring.length < 3} onClick={finishWalk}>
            I am back at the start. Finish.
          </Button>
          <Button type="button" onClick={() => { setRing([]); setErrors([]); worst.current = 0; }}>Start again</Button>
        </>
      )}

      {mode === "point" && (
        <>
          <p className="text-muted-foreground">Stand in the middle of the plot and hold still for a few seconds.</p>
          <ErrorList errors={errors} />
          <Button variant="primary" type="button" disabled={!fix || grade === "refuse"} onClick={savePoint}>Save this point</Button>
        </>
      )}
      <Button variant="ghost" type="button" onClick={() => setMode("idle")}>Cancel</Button>
    </div>
  );
}

/** The walked line, fitted to a square. North is up. */
function Trace({ ring }: { ring: LngLat[] }) {
  const size = 280, pad = 16;
  if (ring.length < 2) {
    return <div className="flex aspect-square w-full max-w-[280px] items-center justify-center rounded-md border border-border bg-card text-muted-foreground">Start walking</div>;
  }
  const lat0 = ring[0][1];
  const kx = Math.cos((lat0 * Math.PI) / 180);
  const xs = ring.map((p) => p[0] * kx), ys = ring.map((p) => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const span = Math.max(maxX - minX, maxY - minY) || 1e-6;
  const s = (size - 2 * pad) / span;
  const pts = ring.map((_, i) => `${(pad + (xs[i] - minX) * s).toFixed(1)},${(size - pad - (ys[i] - minY) * s).toFixed(1)}`);
  const last = pts[pts.length - 1].split(",");
  return (
    <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Walked boundary" className="aspect-square w-full max-w-[280px] rounded-md border border-border bg-card">
      <polygon points={pts.join(" ")} fill="var(--accent)" stroke="none" />
      <polyline points={pts.join(" ")} fill="none" stroke="var(--foreground)" strokeWidth="2.5" strokeLinejoin="miter" />
      <rect x={Number(pts[0].split(",")[0]) - 5} y={Number(pts[0].split(",")[1]) - 5} width="10" height="10" fill="var(--foreground)" />
      <circle cx={last[0]} cy={last[1]} r="6" fill="var(--primary)" />
    </svg>
  );
}
