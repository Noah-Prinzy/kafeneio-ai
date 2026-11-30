"use client";

import { useLiveQuery } from "dexie-react-hooks";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useSession } from "@/components/app-shell";
import { Badge, Button, Card, ErrorList, Field, Input, Notice, PageTitle, Select, STREAM_BADGE } from "@/components/ui";
import { db, saveAndQueue, storePhoto } from "@/lib/db";
import { FORM_LABEL, GRADE_LABEL, fmtKg, fmtUgx, likelyStream, receiptCode, totalUgx, validateIntake } from "@/lib/receipt";
import { syncNow } from "@/lib/sync";
import type { CoffeeForm, Grade, Receipt } from "@/lib/types";
import { uuidv7 } from "@/lib/uuid";

const num = (s: string) => (s.trim() === "" ? NaN : Number(s));

/**
 * First-mile buying. Everything on this screen works with no network.
 * The clerk's grade sets the price and is the record. The SMS receipt and the AI defect
 * scan happen on the server after this record syncs. This screen does not animate:
 * it is used hundreds of times a day.
 */
export default function IntakePage() {
  const session = useSession();
  const [query, setQuery] = useState("");
  const [farmerId, setFarmerId] = useState<string | null>(null);
  const [plotId, setPlotId] = useState("");
  const [form, setForm] = useState<CoffeeForm>("red_cherry");
  const [gross, setGross] = useState("");
  const [net, setNet] = useState("");
  const [reason, setReason] = useState("");
  const [moisture, setMoisture] = useState("");
  const [grade, setGrade] = useState<Grade>("faq");
  const [price, setPrice] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [saved, setSaved] = useState<Receipt | null>(null);

  const matches = useLiveQuery(async () => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return (await db().farmers.toArray())
      .filter((f) => f.fullName.toLowerCase().includes(q) || (f.phone ?? "").includes(q))
      .slice(0, 8);
  }, [query]);
  const farmer = useLiveQuery(() => (farmerId ? db().farmers.get(farmerId) : undefined), [farmerId]);
  const plots = useLiveQuery(() => (farmerId ? db().plots.where("farmerId").equals(farmerId).toArray() : []), [farmerId]);
  const consent = useLiveQuery(async () => {
    if (!farmerId) return false;
    return (await db().consents.where("farmerId").equals(farmerId).toArray()).some((c) => c.granted);
  }, [farmerId]);
  const today = useLiveQuery(async () => {
    const start = new Date(); start.setHours(0, 0, 0, 0);
    return (await db().receipts.where("recordedOfflineAt").aboveOrEqual(start.toISOString()).toArray()).reverse();
  }, []);

  const plot = plots?.find((p) => p.id === plotId) ?? null;
  const stream = likelyStream(plot, !!consent);
  const netKg = num(net), unit = num(price);
  const total = useMemo(() => (netKg > 0 && unit >= 0 ? totalUgx(netKg, unit) : null), [netKg, unit]);

  async function save() {
    const errs = validateIntake({
      grossKg: num(gross), netKg, moisturePct: moisture.trim() ? num(moisture) : null,
      deductionReason: reason, unitPriceUgx: price.trim() ? unit : null,
    });
    if (!farmerId) errs.unshift("Choose the farmer.");
    if (errs.length) { setErrors(errs); return; }
    const id = uuidv7();
    let photoBlobId: string | null = null;
    if (photo) { photoBlobId = id; await storePhoto(id, photo); }
    const r: Receipt = {
      id, receiptCode: receiptCode(session?.orgPrefix ?? "MWA"), farmerId: farmerId!, plotId: plotId || null,
      coffeeForm: form, grossWeightKg: num(gross), netWeightKg: netKg,
      deductionReason: reason.trim() || null, moisturePct: moisture.trim() ? num(moisture) : null,
      clerkGrade: grade, unitPriceUgx: price.trim() ? unit : null, totalPaidUgx: total,
      streamHint: stream, photoBlobId, recordedOfflineAt: new Date().toISOString(),
    };
    await saveAndQueue("receipt", r);
    setSaved(r); setErrors([]);
    void syncNow();
  }

  function next() {
    setSaved(null); setFarmerId(null); setQuery(""); setPlotId(""); setGross(""); setNet("");
    setReason(""); setMoisture(""); setPrice(""); setPhoto(null);
  }

  if (saved) {
    return (
      <div className="mx-auto flex max-w-md flex-col gap-4">
        <PageTitle>Receipt</PageTitle>
        <Card className="flex flex-col gap-3">
          <p className="text-muted-foreground">Show this to the farmer. They can copy the code.</p>
          <p className="font-mono text-[40px] leading-[44px] tracking-wider">{saved.receiptCode}</p>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2">
            <dt className="text-muted-foreground">Farmer</dt><dd>{farmer?.fullName}</dd>
            <dt className="text-muted-foreground">Coffee</dt><dd>{FORM_LABEL[saved.coffeeForm]}</dd>
            <dt className="text-muted-foreground">Net weight</dt><dd className="num font-mono">{fmtKg(saved.netWeightKg)}</dd>
            {saved.deductionReason && (<><dt className="text-muted-foreground">Deducted for</dt><dd>{saved.deductionReason}</dd></>)}
            <dt className="text-muted-foreground">Grade</dt><dd>{GRADE_LABEL[saved.clerkGrade]}</dd>
            {saved.totalPaidUgx != null && (<><dt className="text-muted-foreground">Amount</dt><dd className="num font-mono font-medium">{fmtUgx(saved.totalPaidUgx)}</dd></>)}
          </dl>
          <p className="text-sm text-muted-foreground">
            {farmer?.phone ? "An SMS receipt is sent when this phone has network." : "This farmer has no phone number, so no SMS will be sent."}
          </p>
        </Card>
        <Button variant="primary" onClick={next} autoFocus>Next farmer</Button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-md flex-col gap-4">
      <PageTitle>Buy</PageTitle>

      {!farmerId ? (
        <>
          <Field label="Farmer" htmlFor="farmer" hint="Type a name or phone number.">
            <Input id="farmer" value={query} onChange={(e) => setQuery(e.target.value)} autoComplete="off" />
          </Field>
          {matches && matches.length > 0 && (
            <ul className="flex flex-col divide-y divide-border rounded-md border border-border bg-card">
              {matches.map((f) => (
                <li key={f.id}>
                  <button type="button" className="flex min-h-12 w-full items-center justify-between px-3 text-left hover:bg-accent" onClick={() => setFarmerId(f.id)}>
                    <span>{f.fullName}</span><span className="num text-sm text-muted-foreground">{f.phone ?? "no phone"}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {query.trim().length >= 2 && matches?.length === 0 && <p className="text-muted-foreground">No farmer found on this phone.</p>}
          <Link href="/farmers/new" className="inline-flex min-h-12 items-center justify-center rounded-md border border-input bg-card px-4 font-medium hover:bg-accent">
            Register a new farmer
          </Link>
        </>
      ) : (
        <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); void save(); }}>
          <div className="flex items-center justify-between gap-3">
            <p className="text-lg font-semibold">{farmer?.fullName}</p>
            <Button variant="ghost" type="button" onClick={() => setFarmerId(null)}>Change</Button>
          </div>

          <Field label="Plot" htmlFor="plot">
            <Select id="plot" value={plotId} onChange={(e) => setPlotId(e.target.value)}>
              <option value="">Plot not known</option>
              {plots?.map((p) => <option key={p.id} value={p.id}>{p.plotName || "Plot"} ({p.areaHectares.toFixed(2)} ha)</option>)}
            </Select>
          </Field>
          <div className="flex flex-wrap items-center gap-2">
            <span>This delivery:</span><Badge tone={STREAM_BADGE[stream].tone}>{STREAM_BADGE[stream].label}</Badge>
          </div>
          {stream === "conventional" && (
            <p className="text-sm text-muted-foreground">
              {!plot ? "No mapped plot is chosen." : !consent ? "The farmer's consent is not recorded." : "The plot is not screened as low risk yet."}{" "}
              You can still buy. Keep this coffee apart from EU lots.
            </p>
          )}

          <Field label="Coffee form" htmlFor="form">
            <Select id="form" value={form} onChange={(e) => setForm(e.target.value as CoffeeForm)}>
              {Object.entries(FORM_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </Select>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Gross kg" htmlFor="gross"><Input id="gross" inputMode="decimal" className="num font-mono" value={gross} onChange={(e) => { setGross(e.target.value); if (!net) setNet(""); }} /></Field>
            <Field label="Net kg" htmlFor="net"><Input id="net" inputMode="decimal" className="num font-mono" value={net} onChange={(e) => setNet(e.target.value)} /></Field>
          </div>
          {num(net) < num(gross) && (
            <Field label="Why was weight deducted?" htmlFor="reason" hint="Shown on the farmer's receipt.">
              <Input id="reason" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Wet, sack weight, foreign matter" />
            </Field>
          )}
          <div className="grid grid-cols-2 gap-3">
            <Field label="Moisture %" htmlFor="moisture"><Input id="moisture" inputMode="decimal" className="num font-mono" value={moisture} onChange={(e) => setMoisture(e.target.value)} /></Field>
            <Field label="Grade" htmlFor="grade">
              <Select id="grade" value={grade} onChange={(e) => setGrade(e.target.value as Grade)}>
                {Object.entries(GRADE_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </Select>
            </Field>
          </div>
          <Field label="Price per kg, UGX" htmlFor="price">
            <Input id="price" inputMode="numeric" className="num font-mono" value={price} onChange={(e) => setPrice(e.target.value)} />
          </Field>
          {total != null && <p className="text-lg">To pay: <span className="num font-mono font-medium">{fmtUgx(total)}</span></p>}

          <Field label="Sample photo (optional)" htmlFor="photo" hint="Used for an AI defect estimate after sync. Your grade stays the record.">
            <input id="photo" type="file" accept="image/*" capture="environment" className="min-h-12 text-sm file:mr-3 file:min-h-12 file:rounded-md file:border file:border-input file:bg-card file:px-4 file:font-medium"
              onChange={(e) => setPhoto(e.target.files?.[0] ?? null)} />
          </Field>

          <ErrorList errors={errors} />
          <Button variant="primary" type="submit">Save receipt</Button>
        </form>
      )}

      {today && today.length > 0 && !farmerId && (
        <Card>
          <h2 className="mb-2 text-2xl leading-8">Today</h2>
          <p className="num mb-3 text-muted-foreground">{today.length} receipts, {fmtKg(today.reduce((s, r) => s + r.netWeightKg, 0))}</p>
          <ul className="divide-y divide-border">
            {today.slice(0, 10).map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-3 py-2">
                <span className="font-mono text-sm">{r.receiptCode}</span>
                <span className="num font-mono">{fmtKg(r.netWeightKg)}</span>
                <Badge tone={STREAM_BADGE[r.streamHint].tone}>{STREAM_BADGE[r.streamHint].label}</Badge>
              </li>
            ))}
          </ul>
        </Card>
      )}
      {!session && <Notice tone="caution">Sign in to send records.</Notice>}
    </div>
  );
}
