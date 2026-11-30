"use client";

import { useLiveQuery } from "dexie-react-hooks";
import Link from "next/link";
import { useState } from "react";
import { Badge, Card, Field, Input, PageTitle, RISK_BADGE } from "@/components/ui";
import { db } from "@/lib/db";

export default function FarmersPage() {
  const [q, setQ] = useState("");
  const data = useLiveQuery(async () => {
    const d = db();
    const [farmers, plots, pending] = await Promise.all([d.farmers.toArray(), d.plots.toArray(), d.outbox.toArray()]);
    const unsent = new Set(pending.map((o) => o.id));
    return { farmers, plots, unsent };
  }, []);

  const needle = q.trim().toLowerCase();
  const farmers = (data?.farmers ?? [])
    .filter((f) => !needle || f.fullName.toLowerCase().includes(needle) || (f.phone ?? "").includes(needle))
    .sort((a, b) => a.fullName.localeCompare(b.fullName));
  const mapped = new Set(data?.plots.map((p) => p.farmerId));

  return (
    <div className="flex flex-col gap-4">
      <PageTitle
        action={
          <Link href="/farmers/new" className="inline-flex min-h-12 items-center rounded-md bg-primary px-4 font-medium text-primary-foreground hover:bg-primary-hover active:bg-primary-pressed">
            Register farmer
          </Link>
        }
      >
        Farmers
      </PageTitle>

      <p className="num text-muted-foreground">
        {data?.farmers.length ?? 0} farmers on this device, {mapped.size} with a mapped plot
      </p>
      <Field label="Search" htmlFor="q"><Input id="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name or phone" /></Field>

      {farmers.length === 0 ? (
        <Card><p className="text-muted-foreground">{data ? "No farmers yet. Register the first one." : "Loading"}</p></Card>
      ) : (
        <ul className="divide-y divide-border rounded-lg border border-border bg-card">
          {farmers.slice(0, 200).map((f) => {
            const plots = data!.plots.filter((p) => p.farmerId === f.id);
            return (
              <li key={f.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3">
                <div>
                  <p className="font-medium">{f.fullName}</p>
                  <p className="num text-sm text-muted-foreground">{f.phone ?? "no phone"}{f.maaifRegistrationNo ? `, MAAIF ${f.maaifRegistrationNo}` : ""}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {data!.unsent.has(f.id) && <Badge tone="caution">Not sent yet</Badge>}
                  {plots.length === 0 ? <Badge>No plot mapped</Badge> : plots.map((p) => (
                    <Badge key={p.id} tone={RISK_BADGE[p.riskStatus].tone}>
                      <span className="num">{p.areaHectares.toFixed(2)} ha</span>, {RISK_BADGE[p.riskStatus].label}
                    </Badge>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
