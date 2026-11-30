"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { PlotCapture, type CapturedPlot } from "@/components/plot-capture";
import { Badge, Button, Card, ErrorList, Field, Input, Notice, PageTitle, Select } from "@/components/ui";
import { saveManyAndQueue } from "@/lib/db";
import { checkPlot } from "@/lib/geo";
import { FARMER_LANGUAGES, t } from "@/lib/i18n";
import { normalizeUgPhone } from "@/lib/phone";
import { syncNow } from "@/lib/sync";
import type { Consent, Farmer, Lang, LandTenure, Plot } from "@/lib/types";
import { uuidv7 } from "@/lib/uuid";

type Step = "consent" | "details" | "plot";

/**
 * Register a farmer: consent first, then details, then the plot.
 * Nothing is stored until consent is given. All of it works offline.
 */
export default function NewFarmerPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("consent");
  const [refused, setRefused] = useState(false);
  const [method, setMethod] = useState<Consent["method"]>("read_aloud");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [lang, setLang] = useState<Lang>("lg");
  const [maaif, setMaaif] = useState("");
  const [tenure, setTenure] = useState<LandTenure | "">("");
  const [labour, setLabour] = useState(false);

  const [plotName, setPlotName] = useState("");
  const [variety, setVariety] = useState<Plot["coffeeVariety"]>("robusta");
  const [captured, setCaptured] = useState<CapturedPlot | null>(null);
  const [declaredHa, setDeclaredHa] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  function checkDetails() {
    const e: string[] = [];
    if (name.trim().length < 3) e.push("Enter the farmer's full name.");
    if (phone.trim() && !normalizeUgPhone(phone)) e.push("That phone number does not look right. Leave it empty if the farmer has no phone.");
    if (!tenure) e.push("Choose how the farmer holds the land.");
    if (!labour) e.push("Confirm the labour declaration with the farmer.");
    setErrors(e);
    if (e.length === 0) setStep("plot");
  }

  async function save(withPlot: boolean) {
    const now = new Date().toISOString();
    const farmer: Farmer = {
      id: uuidv7(), fullName: name.trim(), phone: phone.trim() ? normalizeUgPhone(phone) : null, preferredLang: lang,
      maaifRegistrationNo: maaif.trim() || null, landTenure: tenure || null, labourDeclaration: labour, recordedOfflineAt: now,
    };
    const consent: Consent = {
      id: uuidv7(), farmerId: farmer.id, textVersion: t("consent.version"), language: "en",
      granted: true, method, recordedOfflineAt: now,
    };
    const items: Parameters<typeof saveManyAndQueue>[0] = [
      { type: "farmer", record: farmer }, { type: "consent", record: consent },
    ];
    if (withPlot && captured) {
      const area = captured.areaHa ?? Number(declaredHa);
      const check = checkPlot(captured.geom, captured.method === "single_point" ? Number(declaredHa) || null : null, captured.accuracyM);
      if (!check.ok) { setErrors(check.errors); return; }
      const plot: Plot = {
        id: uuidv7(), farmerId: farmer.id, plotName: plotName.trim() || "Plot 1", coffeeVariety: variety,
        areaHectares: Math.round(area * 10000) / 10000, geom: captured.geom, captureMethod: captured.method,
        captureAccuracyM: Math.round(captured.accuracyM * 100) / 100, riskStatus: "not_screened", recordedOfflineAt: now,
      };
      items.push({ type: "plot", record: plot });
    }
    await saveManyAndQueue(items);
    void syncNow();
    router.replace("/farmers");
  }

  if (step === "consent") {
    return (
      <div className="mx-auto flex max-w-md flex-col gap-4">
        <PageTitle>Ask for consent</PageTitle>
        <p className="text-muted-foreground">Read this to the farmer in a language they understand. Do not go on without a clear yes.</p>
        <Card><p className="text-lg leading-7">{t("consent.text")}</p></Card>
        <Notice tone="caution">This wording is a draft. It must be reviewed by a lawyer and translated before the first real registration.</Notice>
        <Field label="How was it given?" htmlFor="method">
          <Select id="method" value={method} onChange={(e) => setMethod(e.target.value as Consent["method"])}>
            <option value="read_aloud">I read it aloud and the farmer agreed</option>
            <option value="self_read">The farmer read it and agreed</option>
            <option value="paper">The farmer signed a paper form</option>
          </Select>
        </Field>
        {refused && <Notice tone="stop">No consent, no record. Nothing has been saved. You can still buy from this farmer as conventional coffee.</Notice>}
        <Button variant="primary" onClick={() => { setRefused(false); setStep("details"); }}>The farmer agrees</Button>
        <Button onClick={() => setRefused(true)}>The farmer does not agree</Button>
      </div>
    );
  }

  if (step === "details") {
    return (
      <form className="mx-auto flex max-w-md flex-col gap-4" onSubmit={(e) => { e.preventDefault(); checkDetails(); }}>
        <PageTitle>Farmer details</PageTitle>
        <Field label="Full name" htmlFor="name"><Input id="name" autoFocus autoComplete="off" value={name} onChange={(e) => setName(e.target.value)} /></Field>
        <Field label="Phone (optional)" htmlFor="phone" hint="For SMS receipts. It may be a shared family phone.">
          <Input id="phone" type="tel" inputMode="tel" className="num" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </Field>
        <Field label="Receipt language" htmlFor="lang" hint="Receipts are sent in English until this language's wording has been checked by a native speaker.">
          <Select id="lang" value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
            {FARMER_LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.name}</option>)}
          </Select>
        </Field>
        <Field label="MAAIF registration number (optional)" htmlFor="maaif"><Input id="maaif" autoComplete="off" value={maaif} onChange={(e) => setMaaif(e.target.value)} /></Field>
        <Field label="How does the farmer hold this land?" htmlFor="tenure">
          <Select id="tenure" value={tenure} onChange={(e) => setTenure(e.target.value as LandTenure)}>
            <option value="">Choose</option>
            <option value="owned">Owns it, with title</option>
            <option value="customary">Customary ownership</option>
            <option value="family">Family land</option>
            <option value="leased">Rents or leases it</option>
            <option value="other">Other</option>
          </Select>
        </Field>
        <label className="flex min-h-12 items-start gap-3">
          <input type="checkbox" className="mt-1 size-6 accent-[var(--primary)]" checked={labour} onChange={(e) => setLabour(e.target.checked)} />
          <span>The farmer declares that no forced labour is used on this farm and that children are not kept from school to work on it.</span>
        </label>
        <ErrorList errors={errors} />
        <Button variant="primary" type="submit">Next: map the plot</Button>
      </form>
    );
  }

  return (
    <div className="mx-auto flex max-w-md flex-col gap-4">
      <PageTitle>Map the plot</PageTitle>
      <p className="text-muted-foreground">{name}</p>
      <Field label="Plot name" htmlFor="plotName"><Input id="plotName" value={plotName} onChange={(e) => setPlotName(e.target.value)} placeholder="Home plot" /></Field>
      <Field label="Coffee" htmlFor="variety">
        <Select id="variety" value={variety} onChange={(e) => setVariety(e.target.value as Plot["coffeeVariety"])}>
          <option value="robusta">Robusta</option><option value="arabica">Arabica</option><option value="mixed">Mixed</option>
        </Select>
      </Field>

      {!captured ? (
        <PlotCapture onCaptured={(p) => { setCaptured(p); setErrors([]); }} />
      ) : (
        <Card className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="good">{captured.method === "walked_polygon" ? "Boundary recorded" : "Point recorded"}</Badge>
            <span className="num text-sm text-muted-foreground">accuracy {captured.accuracyM.toFixed(0)} m</span>
          </div>
          {captured.areaHa != null ? (
            <p className="text-lg">Area: <span className="num font-mono font-medium">{captured.areaHa.toFixed(2)} ha</span></p>
          ) : (
            <Field label="Plot area in hectares" htmlFor="ha" hint="Under 4 ha. Larger plots must be walked.">
              <Input id="ha" inputMode="decimal" className="num font-mono" value={declaredHa} onChange={(e) => setDeclaredHa(e.target.value)} />
            </Field>
          )}
          <Button type="button" onClick={() => setCaptured(null)}>Capture again</Button>
        </Card>
      )}

      <ErrorList errors={errors} />
      <Button variant="primary" disabled={!captured} onClick={() => void save(true)}>Save farmer and plot</Button>
      <Button variant="ghost" onClick={() => void save(false)}>Save farmer only, map later</Button>
    </div>
  );
}
