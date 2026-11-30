"use client";

import { useCallback, useState } from "react";
import { useSession } from "@/components/app-shell";
import { Badge, Button, Card, ErrorList, Field, Input, Notice, PageTitle, Select, STREAM_BADGE } from "@/components/ui";
import { useLoad } from "@/lib/hooks";
import { api, API_URL, ApiError } from "@/lib/api";
import { FORM_LABEL, GRADE_LABEL, fmtKg } from "@/lib/receipt";
import type { CoffeeForm, Grade, Stream } from "@/lib/types";

type Stage = "collection_batch" | "washing_lot" | "dry_mill_lot" | "export_container";
const STAGE_LABEL: Record<Stage, string> = {
  collection_batch: "Collection batch", washing_lot: "Washing lot", dry_mill_lot: "Dry mill lot", export_container: "Export lot",
};

interface Lot {
  id: string; lot_code: string; stage: Stage; coffee_form: CoffeeForm; eudr_stream: Stream;
  input_weight_kg: string; output_weight_kg: string | null; status: "open" | "closed" | "shipped";
  outturn?: { flagged: boolean; reasons: string[] } | null;
}
interface ReceiptRow {
  id: string; receipt_code: string; coffee_form: CoffeeForm; net_weight_kg: string; allocated_kg: string;
  eudr_stream: Stream; clerk_grade: Grade; ai_disagreement: boolean;
}
interface Pack { id: string; plot_count: number; total_weight_kg: string; manifest_sha256: string; issued_at: string; share_expires_at: string | null }

const errText = (e: unknown) => (e instanceof ApiError ? e.message : "Something went wrong. Try again.");

/**
 * Segregated lot tracking. This screen is online only: lots are built at the station or
 * mill, where there is network, and the server must check every allocation under lock.
 * The server refuses to put conventional coffee into a segregated lot. The refusal
 * reason is shown as it comes back.
 */
export default function LotsPage() {
  const session = useSession();
  const canExport = session?.role === "org_admin" || session?.role === "exporter_manager";
  const [lots, setLots] = useState<Lot[] | null>(null);
  const [open, setOpen] = useState<Lot | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try { setLots(await api<Lot[]>("/v1/lots")); setError(null); }
    catch (e) { setError(errText(e)); }
  }, []);
  useLoad(load);

  if (open) return <LotDetail lotId={open.id} canExport={!!canExport} onBack={() => { setOpen(null); void load(); }} />;

  return (
    <div className="flex flex-col gap-6">
      <PageTitle>Lots</PageTitle>
      {error && <Notice tone="stop">{error}</Notice>}
      <NewLot onCreated={load} />
      {lots === null && !error && <p className="text-muted-foreground">Loading</p>}
      {lots?.length === 0 && <Card><p className="text-muted-foreground">No lots yet. Create a collection batch to group today&apos;s receipts.</p></Card>}
      {lots && lots.length > 0 && (
        <Card className="overflow-x-auto p-0">
          <table className="w-full min-w-[560px]">
            <thead>
              <tr className="border-b border-border text-left text-sm text-muted-foreground">
                <th scope="col" className="px-4 py-3 font-medium">Lot</th>
                <th scope="col" className="px-4 py-3 font-medium">Stage</th>
                <th scope="col" className="px-4 py-3 font-medium">Stream</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">In</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">Out</th>
                <th scope="col" className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {lots.map((l) => (
                <tr key={l.id} className="hover:bg-accent">
                  <th scope="row" className="px-4 py-3 text-left">
                    <button className="min-h-10 font-mono font-medium text-brand-text underline underline-offset-2 hover:no-underline" onClick={() => setOpen(l)}>{l.lot_code}</button>
                  </th>
                  <td className="px-4 py-3">{STAGE_LABEL[l.stage]}<span className="block text-sm text-muted-foreground">{FORM_LABEL[l.coffee_form]}</span></td>
                  <td className="px-4 py-3"><Badge tone={STREAM_BADGE[l.eudr_stream].tone}>{STREAM_BADGE[l.eudr_stream].label}</Badge></td>
                  <td className="num px-4 py-3 text-right font-mono">{fmtKg(Number(l.input_weight_kg))}</td>
                  <td className="num px-4 py-3 text-right font-mono">{l.output_weight_kg ? fmtKg(Number(l.output_weight_kg)) : ""}</td>
                  <td className="px-4 py-3 capitalize">{l.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}

function NewLot({ onCreated }: { onCreated: () => void }) {
  const [stage, setStage] = useState<Stage>("collection_batch");
  const [form, setForm] = useState<CoffeeForm>("red_cherry");
  const [stream, setStream] = useState<Stream>("eudr_segregated");
  const [errors, setErrors] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  return (
    <Card>
      <h2 className="mb-3 text-2xl leading-8">New lot</h2>
      <form
        className="grid gap-3 sm:grid-cols-4 sm:items-end"
        onSubmit={async (e) => {
          e.preventDefault(); setBusy(true); setErrors([]);
          try { await api("/v1/lots", { method: "POST", json: { stage, coffee_form: form, eudr_stream: stream } }); onCreated(); }
          catch (err) { setErrors([errText(err)]); }
          finally { setBusy(false); }
        }}
      >
        <Field label="Stage" htmlFor="stage">
          <Select id="stage" value={stage} onChange={(e) => setStage(e.target.value as Stage)}>
            {Object.entries(STAGE_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </Select>
        </Field>
        <Field label="Coffee form" htmlFor="lform">
          <Select id="lform" value={form} onChange={(e) => setForm(e.target.value as CoffeeForm)}>
            {Object.entries(FORM_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </Select>
        </Field>
        <Field label="Stream" htmlFor="stream">
          <Select id="stream" value={stream} onChange={(e) => setStream(e.target.value as Stream)}>
            <option value="eudr_segregated">EU segregated</option>
            <option value="conventional">Conventional</option>
          </Select>
        </Field>
        <Button type="submit" disabled={busy}>Create lot</Button>
        <div className="sm:col-span-4"><ErrorList errors={errors} /></div>
      </form>
      <p className="mt-3 text-sm text-muted-foreground">
        A segregated lot accepts only deliveries from mapped, low-risk plots with consent, or other segregated lots. A lot cannot be changed to segregated later.
      </p>
    </Card>
  );
}

function LotDetail({ lotId, canExport, onBack }: { lotId: string; canExport: boolean; onBack: () => void }) {
  const [lot, setLot] = useState<Lot | null>(null);
  const [receipts, setReceipts] = useState<ReceiptRow[]>([]);
  const [packs, setPacks] = useState<Pack[]>([]);
  const [refused, setRefused] = useState<string | null>(null);
  const [output, setOutput] = useState("");
  const [share, setShare] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const [l, r, p] = await Promise.all([
        api<Lot>(`/v1/lots/${lotId}`),
        api<ReceiptRow[]>("/v1/intake?unallocated=true&limit=100"),
        api<Pack[]>(`/v1/lots/${lotId}/evidence-packs`),
      ]);
      setLot(l); setReceipts(r); setPacks(p);
    } catch (e) { setRefused(errText(e)); }
  }, [lotId]);
  useLoad(load);

  async function act(fn: () => Promise<unknown>) {
    setBusy(true); setRefused(null);
    try { await fn(); await load(); }
    catch (e) { setRefused(errText(e)); }
    finally { setBusy(false); }
  }

  async function download(pack: Pack) {
    // fetched with the session token, then handed to the browser as a file
    const token = JSON.parse(localStorage.getItem("kafeneio.session") ?? "{}").token as string | undefined;
    const res = await fetch(`${API_URL}/v1/lots/packs/${pack.id}/download`, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) { setRefused("The pack could not be downloaded."); return; }
    const url = URL.createObjectURL(await res.blob());
    const a = document.createElement("a");
    a.href = url; a.download = `${lot?.lot_code ?? "lot"}-evidence-pack.zip`; a.click();
    URL.revokeObjectURL(url);
  }

  if (!lot) return <div className="flex flex-col gap-4"><Button variant="ghost" className="self-start" onClick={onBack}>Back to lots</Button>{refused ? <Notice tone="stop">{refused}</Notice> : <p className="text-muted-foreground">Loading</p>}</div>;

  const segregated = lot.eudr_stream === "eudr_segregated";
  return (
    <div className="flex flex-col gap-6">
      <Button variant="ghost" className="self-start" onClick={onBack}>Back to lots</Button>
      <PageTitle>
        <span className="font-mono">{lot.lot_code}</span>
      </PageTitle>
      <div className="flex flex-wrap items-center gap-3">
        <Badge tone={STREAM_BADGE[lot.eudr_stream].tone}>{STREAM_BADGE[lot.eudr_stream].label}</Badge>
        <span>{STAGE_LABEL[lot.stage]}, {FORM_LABEL[lot.coffee_form]}</span>
        <span className="num font-mono">in {fmtKg(Number(lot.input_weight_kg))}{lot.output_weight_kg ? `, out ${fmtKg(Number(lot.output_weight_kg))}` : ""}</span>
        <span className="capitalize text-muted-foreground">{lot.status}</span>
      </div>
      {lot.outturn?.flagged && <Notice tone="caution">Out-turn is outside the expected range. {lot.outturn.reasons.join(" ")}</Notice>}
      {refused && <Notice tone="stop">{refused}</Notice>}

      {lot.status === "open" && (
        <Card>
          <h2 className="mb-1 text-2xl leading-8">Add deliveries</h2>
          <p className="mb-3 text-sm text-muted-foreground">Receipts with weight not yet in a lot.</p>
          {receipts.length === 0 ? <p className="text-muted-foreground">Nothing waiting.</p> : (
            <ul className="divide-y divide-border">
              {receipts.map((r) => {
                const left = Number(r.net_weight_kg) - Number(r.allocated_kg);
                return (
                  <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 py-2">
                    <span className="font-mono">{r.receipt_code}</span>
                    <span>{FORM_LABEL[r.coffee_form]}, {GRADE_LABEL[r.clerk_grade]}</span>
                    <Badge tone={STREAM_BADGE[r.eudr_stream].tone}>{STREAM_BADGE[r.eudr_stream].label}</Badge>
                    {r.ai_disagreement && <Badge tone="caution">AI estimate differs from grade</Badge>}
                    <span className="num font-mono">{fmtKg(left)}</span>
                    <Button disabled={busy} onClick={() => act(() => api(`/v1/lots/${lot.id}/allocations`, { method: "POST", json: { source_receipt_id: r.id, weight_kg: left.toFixed(2) } }))}>
                      Add
                    </Button>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      )}

      {lot.status === "open" && (
        <Card>
          <h2 className="mb-3 text-2xl leading-8">Close the lot</h2>
          <form className="flex flex-wrap items-end gap-3" onSubmit={(e) => { e.preventDefault(); void act(() => api(`/v1/lots/${lot.id}/close`, { method: "POST", json: { output_weight_kg: Number(output).toFixed(2) } })); }}>
            <Field label="Weight after processing, kg" htmlFor="out" hint="Cannot be more than what went in.">
              <Input id="out" inputMode="decimal" className="num font-mono" value={output} onChange={(e) => setOutput(e.target.value)} />
            </Field>
            <Button type="submit" disabled={busy || !(Number(output) > 0)}>Close lot</Button>
          </form>
        </Card>
      )}

      <Card>
        <h2 className="mb-1 text-2xl leading-8">Evidence pack</h2>
        {!segregated ? (
          <p className="text-muted-foreground">Evidence packs are issued only for EU segregated lots.</p>
        ) : (
          <>
            <p className="mb-3 text-sm text-muted-foreground">
              Plot geolocation, chain of custody, screening report and legality answers, with checksums. Your EU buyer files the due diligence statement. This pack is the evidence they need for it.
            </p>
            {canExport ? (
              <Button variant="primary" disabled={busy} onClick={() => act(() => api(`/v1/lots/${lot.id}/evidence-pack`, { method: "POST" }))}>Issue evidence pack</Button>
            ) : <p className="text-muted-foreground">An exporter manager or admin issues the pack.</p>}
            {packs.length > 0 && (
              <ul className="mt-4 divide-y divide-border">
                {packs.map((p) => (
                  <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                    <span className="num">{new Date(p.issued_at).toLocaleString()}, {p.plot_count} plots, <span className="font-mono">{fmtKg(Number(p.total_weight_kg))}</span></span>
                    <span className="font-mono text-sm text-muted-foreground" title={p.manifest_sha256}>sha256 {p.manifest_sha256.slice(0, 12)}</span>
                    <span className="flex gap-2">
                      <Button onClick={() => void download(p)}>Download</Button>
                      {canExport && (
                        <Button disabled={busy} onClick={() => act(async () => {
                          const s = await api<{ token: string }>(`/v1/lots/packs/${p.id}/share`, { method: "POST", json: { expires_in_days: 14 } });
                          setShare(`${window.location.origin}/share/${s.token}`);
                        })}>Create buyer link</Button>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {share && (
              <Notice tone="good">
                Buyer link, valid 14 days. It is shown once, so copy it now: <span className="break-all font-mono">{share}</span>
              </Notice>
            )}
          </>
        )}
      </Card>
    </div>
  );
}
