"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui";
import { api } from "@/lib/api";
import { db } from "@/lib/db";
import { fmtUgx } from "@/lib/receipt";
import { priceFromWire } from "@/lib/sync";
import type { PriceRow } from "@/lib/types";

const TYPE_LABEL: Record<PriceRow["coffeeType"], string> = {
  kiboko: "Kiboko (dry cherry)",
  faq: "FAQ (hulled Robusta)",
  arabica_parchment: "Arabica parchment",
};

/**
 * Public price board. No sign-in, no buyer names: a farmer sees indicative national
 * prices with their source and date, and nothing about which organization buys where.
 * The last prices seen are kept on the device so the page still opens offline.
 */
export default function MarketBoardPage() {
  const [rows, setRows] = useState<PriceRow[] | null>(null);
  const [stale, setStale] = useState(false);

  useEffect(() => {
    let live = true;
    (async () => {
      try {
        const res = await api<Parameters<typeof priceFromWire>[0][]>("/v1/market/prices", { auth: false });
        const prices = res.map(priceFromWire);
        await db().prices.clear();
        await db().prices.bulkPut(prices);
        if (live) setRows(prices);
      } catch {
        const cachedRows = await db().prices.toArray();
        if (live) { setRows(cachedRows); setStale(true); }
      }
    })();
    return () => { live = false; };
  }, []);

  const latest = rows?.reduce((m, r) => (r.validDate > m ? r.validDate : m), "") ?? "";
  const shown = (rows ?? []).filter((r) => r.validDate === latest);

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-4 py-8">
      <Image src="/lockup-compact-light.svg" alt="Kafeneio Ai" width={200} height={41} priority className="h-10 w-auto self-start" />
      <div>
        <h1 className="text-[32px] leading-10">Coffee prices today</h1>
        <p className="mt-2 text-muted-foreground">
          Indicative farmgate prices per kilogram. Your buyer&apos;s price depends on quality and moisture and may be different.
        </p>
      </div>

      {rows === null && <p className="text-muted-foreground">Loading</p>}
      {rows !== null && shown.length === 0 && <Card><p>No prices have been published yet.</p></Card>}
      {shown.length > 0 && (
        <Card className="p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left text-sm text-muted-foreground">
                <th scope="col" className="px-4 py-3 font-medium">Coffee</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">From</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">To</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {shown.map((r) => (
                <tr key={r.id}>
                  <th scope="row" className="px-4 py-3 text-left font-medium">
                    {TYPE_LABEL[r.coffeeType]}
                    {r.district && <span className="block text-sm font-normal text-muted-foreground">{r.district}</span>}
                  </th>
                  <td className="num px-4 py-3 text-right font-mono">{fmtUgx(r.priceMinUgxPerKg)}</td>
                  <td className="num px-4 py-3 text-right font-mono">{fmtUgx(r.priceMaxUgxPerKg)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
      {shown.length > 0 && (
        <p className="text-sm text-muted-foreground">
          Source: {shown[0].source}. Published <span className="num">{latest}</span>.
          {stale && " You are offline, so this may not be the newest price."}
        </p>
      )}
    </main>
  );
}
