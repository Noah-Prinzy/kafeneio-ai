"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { useState } from "react";
import { Badge, Button, Card, Field, Notice, PageTitle } from "@/components/ui";
import { db, saveAndQueue, storePhoto } from "@/lib/db";
import { syncNow } from "@/lib/sync";
import type { PlantingSession } from "@/lib/types";
import { uuidv7 } from "@/lib/uuid";

const SEVERITY = {
  none: { tone: "good", label: "No problem seen" },
  low: { tone: "neutral", label: "Low" },
  moderate: { tone: "caution", label: "Moderate" },
  high: { tone: "stop", label: "High" },
} as const;

/**
 * Plant and Cherry Doctor (P1). The photo is taken offline and analysed after sync.
 * The answer is an AI estimate for the agronomist, never an instruction to spray.
 */
export default function PlantingPage() {
  const [photo, setPhoto] = useState<File | null>(null);
  const [justSaved, setJustSaved] = useState(false);
  const sessions = useLiveQuery(() => db().plantingSessions.orderBy("recordedOfflineAt").reverse().limit(20).toArray(), []);

  async function save() {
    if (!photo) return;
    const id = uuidv7();
    await storePhoto(id, photo);
    const s: PlantingSession = {
      id, farmerId: null, plotId: null, featureType: "disease_pest_scan", photoBlobId: id,
      language: "en", recordedOfflineAt: new Date().toISOString(),
    };
    await saveAndQueue("planting_session", s);
    setPhoto(null); setJustSaved(true);
    void syncNow();
  }

  return (
    <div className="mx-auto flex max-w-md flex-col gap-4">
      <PageTitle>Check a plant</PageTitle>
      <p className="text-muted-foreground">
        Photograph one leaf, a cluster of berries or a twig, close up and in focus. Screens for coffee leaf rust, coffee berry disease and black coffee twig borer.
      </p>
      <Field label="Photo" htmlFor="photo">
        <input id="photo" type="file" accept="image/*" capture="environment"
          className="min-h-12 text-sm file:mr-3 file:min-h-12 file:rounded-md file:border file:border-input file:bg-card file:px-4 file:font-medium"
          onChange={(e) => { setPhoto(e.target.files?.[0] ?? null); setJustSaved(false); }} />
      </Field>
      <Button variant="primary" disabled={!photo} onClick={() => void save()}>Send for checking</Button>
      {justSaved && <Notice tone="good">Saved. The answer appears below when this phone has network.</Notice>}

      <h2 className="mt-4 text-2xl leading-8">Recent checks</h2>
      {sessions?.length === 0 && <p className="text-muted-foreground">None yet.</p>}
      {sessions?.map((s) => (
        <Card key={s.id} className="flex flex-col gap-2">
          <p className="num text-sm text-muted-foreground">{new Date(s.recordedOfflineAt).toLocaleString()}</p>
          {s.aiRecommendation ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold">{s.detectedCondition ?? "Not sure"}</span>
                {s.severityLevel && <Badge tone={SEVERITY[s.severityLevel].tone}>{SEVERITY[s.severityLevel].label}</Badge>}
                {s.confidence != null && <span className="num text-sm text-muted-foreground">AI estimate, {Math.round(s.confidence * 100)} % sure</span>}
              </div>
              <p>{s.aiRecommendation}</p>
            </>
          ) : (
            <Badge tone="caution">Waiting for an answer</Badge>
          )}
        </Card>
      ))}
    </div>
  );
}
