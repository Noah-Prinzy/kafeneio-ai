"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { useCallback, useState } from "react";
import { useSession } from "@/components/app-shell";
import { Badge, Button, Card, ErrorList, Field, Input, Notice, PageTitle } from "@/components/ui";
import { useLoad } from "@/lib/hooks";
import { api, ApiError } from "@/lib/api";
import { db } from "@/lib/db";
import { fmtKg } from "@/lib/receipt";

interface LotRow { id: string; eudr_stream: "eudr_segregated" | "conventional"; input_weight_kg: string; status: string }
interface ReviewItem {
  plot: { id: string; plot_name: string | null; area_hectares: string; overlap_flag: boolean };
  farmer_name: string;
  checks: { provider: string; dataset_version: string | null; result: string; checked_at: string }[];
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <Card>
      <p className="text-muted-foreground">{label}</p>
      <p className="num font-display text-[40px] leading-[44px]">{value}</p>
      {sub && <p className="num text-sm text-muted-foreground">{sub}</p>}
    </Card>
  );
}

/** HQ overview: how much of the supply shed is mapped, what is in each stream, and what needs a decision. */
export default function DashboardPage() {
  const session = useSession();
  const canReview = session?.role === "org_admin" || session?.role === "exporter_manager";
  const local = useLiveQuery(async () => {
    const d = db();
    const [farmers, plots] = await Promise.all([d.farmers.count(), d.plots.toArray()]);
    const by = (s: string) => plots.filter((p) => p.riskStatus === s).length;
    return {
      farmers, plots: plots.length, mappedFarmers: new Set(plots.map((p) => p.farmerId)).size,
      low: by("low_risk"), review: by("needs_review"), high: by("high_risk"), unscreened: by("not_screened"),
    };
  }, []);
  const [lots, setLots] = useState<LotRow[] | null>(null);
  const [queue, setQueue] = useState<ReviewItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const [l, q] = await Promise.all([api<LotRow[]>("/v1/lots"), api<ReviewItem[]>("/v1/farmers/plots/review")]);
      setLots(l); setQueue(q); setError(null);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Could not load.");
    }
  }, []);
  useLoad(load);

  const kg = (s: string) => (lots ?? []).filter((l) => l.eudr_stream === s).reduce((t, l) => t + Number(l.input_weight_kg), 0);
  const pct = local && local.farmers ? Math.round((local.mappedFarmers / local.farmers) * 100) : 0;

  return (
    <div className="flex flex-col gap-6">
      <PageTitle>{session?.orgName ?? "Dashboard"}</PageTitle>
      {error && <Notice tone="caution">{error} Figures from this device are still shown.</Notice>}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Farmers registered" value={String(local?.farmers ?? 0)} sub={`${pct} % have a mapped plot`} />
        <Stat label="Plots mapped" value={String(local?.plots ?? 0)} sub={`${local?.low ?? 0} low risk, ${local?.unscreened ?? 0} not screened`} />
        <Stat label="In EU segregated lots" value={fmtKg(kg("eudr_segregated"))} />
        <Stat label="In conventional lots" value={fmtKg(kg("conventional"))} />
      </div>

      <Card>
        <h2 className="mb-1 text-2xl leading-8">Plots needing a decision</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          Screening is evidence, not a verdict. Look at each plot and record your decision and your reason. Coffee from these plots stays conventional until you do.
        </p>
        {queue === null && !error && <p className="text-muted-foreground">Loading</p>}
        {queue?.length === 0 && <p>Nothing to review.</p>}
        <ul className="divide-y divide-border">
          {queue?.map((item) => <ReviewRow key={item.plot.id} item={item} canReview={!!canReview} onDone={load} />)}
        </ul>
      </Card>
    </div>
  );
}

function ReviewRow({ item, canReview, onDone }: { item: ReviewItem; canReview: boolean; onDone: () => void }) {
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const last = item.checks[0];

  async function decide(decision: "low_risk" | "high_risk") {
    if (note.trim().length < 10) { setErrors(["Write your reason, at least a short sentence. It is kept with the plot."]); return; }
    setBusy(true); setErrors([]);
    try {
      await api(`/v1/farmers/plots/${item.plot.id}/risk-review`, { method: "POST", json: { decision, note: note.trim() } });
      onDone();
    } catch (e) {
      setErrors([e instanceof ApiError ? e.message : "Could not save."]);
    } finally { setBusy(false); }
  }

  return (
    <li className="flex flex-col gap-3 py-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-medium">{item.farmer_name}</span>
        <span className="num text-muted-foreground">{item.plot.plot_name ?? "Plot"}, {Number(item.plot.area_hectares).toFixed(2)} ha</span>
        <Badge tone="caution">Needs review</Badge>
        {item.plot.overlap_flag && <Badge tone="caution">Overlaps another plot</Badge>}
      </div>
      {last && (
        <p className="num text-sm text-muted-foreground">
          Screened by {last.provider}{last.dataset_version ? ` (${last.dataset_version})` : ""} on {new Date(last.checked_at).toLocaleDateString()}: {last.result.replace("_", " ")}
        </p>
      )}
      {canReview && (
        <>
          <Field label="Your reason" htmlFor={`note-${item.plot.id}`}>
            <Input id={`note-${item.plot.id}`} value={note} onChange={(e) => setNote(e.target.value)} placeholder="What you checked and what you saw" />
          </Field>
          <ErrorList errors={errors} />
          <div className="flex flex-wrap gap-3">
            <Button disabled={busy} onClick={() => void decide("low_risk")}>Accept as low risk</Button>
            <Button disabled={busy} onClick={() => void decide("high_risk")}>Mark high risk</Button>
          </div>
        </>
      )}
    </li>
  );
}
