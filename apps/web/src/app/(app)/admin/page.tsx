"use client";

import { useCallback, useState } from "react";
import { useSession } from "@/components/app-shell";
import { Badge, Button, Card, ErrorList, Field, Input, Notice, PageTitle, Select } from "@/components/ui";
import { useLoad } from "@/lib/hooks";
import { api, ApiError } from "@/lib/api";
import { normalizeUgPhone } from "@/lib/phone";
import type { Role } from "@/lib/types";

interface User { id: string; full_name: string; phone_e164?: string; role: Role; is_active: boolean }
interface Center { id: string; name: string; district: string; buying_days: string[]; scale_verified_on: string | null }

const ROLE_LABEL: Record<Role, string> = {
  org_admin: "Admin", exporter_manager: "Exporter manager", mill_manager: "Mill or station manager",
  buying_agent: "Buying agent", agronomist: "Agronomist",
};
const errText = (e: unknown) => (e instanceof ApiError ? e.message : "Something went wrong. Try again.");

/** Organization setup: who can sign in, and the indicative prices on the public board. */
export default function AdminPage() {
  const session = useSession();
  const [users, setUsers] = useState<User[] | null>(null);
  const [centers, setCenters] = useState<Center[]>([]);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const [u, c] = await Promise.all([api<User[]>("/v1/admin/users"), api<Center[]>("/v1/admin/centers")]);
      setUsers(u); setCenters(c); setError(null);
    } catch (e) { setError(errText(e)); }
  }, []);
  useLoad(load);

  if (session && session.role !== "org_admin") return <Notice tone="stop">Only an organization admin can open this screen.</Notice>;

  return (
    <div className="flex flex-col gap-6">
      <PageTitle>Admin</PageTitle>
      {error && <Notice tone="stop">{error}</Notice>}

      <Card>
        <h2 className="mb-3 text-2xl leading-8">People</h2>
        <InviteUser onDone={load} />
        <ul className="mt-4 divide-y divide-border">
          {users?.map((u) => (
            <li key={u.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <span>
                <span className="font-medium">{u.full_name}</span>
                <span className="num block text-sm text-muted-foreground">{u.phone_e164}</span>
              </span>
              <span className="flex flex-wrap items-center gap-3">
                <span>{ROLE_LABEL[u.role]}</span>
                {u.is_active ? <Badge tone="good">Active</Badge> : <Badge>Deactivated</Badge>}
                {u.id !== session?.userId && (
                  <Button onClick={async () => {
                    try { await api(`/v1/admin/users/${u.id}`, { method: "PATCH", json: { is_active: !u.is_active } }); await load(); }
                    catch (e) { setError(errText(e)); }
                  }}>
                    {u.is_active ? "Deactivate" : "Reactivate"}
                  </Button>
                )}
              </span>
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <h2 className="mb-3 text-2xl leading-8">Collection centers</h2>
        {centers.length === 0 ? <p className="text-muted-foreground">None yet. Centers are added through the API in this build.</p> : (
          <ul className="divide-y divide-border">
            {centers.map((c) => (
              <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <span><span className="font-medium">{c.name}</span>, {c.district}</span>
                <span className="text-sm text-muted-foreground">{c.buying_days.join(", ")}</span>
                {c.scale_verified_on ? <Badge tone="good">Scale verified {c.scale_verified_on}</Badge> : <Badge tone="caution">Scale not verified</Badge>}
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card>
        <h2 className="mb-1 text-2xl leading-8">Public price board</h2>
        <p className="mb-3 text-sm text-muted-foreground">Enter the published indicative figures and name the source. Farmers see this without signing in.</p>
        <PriceEntry />
      </Card>
    </div>
  );
}

function InviteUser({ onDone }: { onDone: () => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<Role>("buying_agent");
  const [errors, setErrors] = useState<string[]>([]);
  return (
    <form
      className="grid gap-3 sm:grid-cols-4 sm:items-end"
      onSubmit={async (e) => {
        e.preventDefault();
        const p = normalizeUgPhone(phone);
        const errs = [name.trim().length < 3 ? "Enter the person's full name." : "", p ? "" : "Enter a Ugandan mobile number."].filter(Boolean);
        if (errs.length) { setErrors(errs); return; }
        try {
          await api("/v1/admin/users", { method: "POST", json: { full_name: name.trim(), phone_e164: p, role } });
          setName(""); setPhone(""); setErrors([]); onDone();
        } catch (err) { setErrors([errText(err)]); }
      }}
    >
      <Field label="Full name" htmlFor="uname"><Input id="uname" value={name} onChange={(e) => setName(e.target.value)} /></Field>
      <Field label="Mobile number" htmlFor="uphone"><Input id="uphone" type="tel" className="num" value={phone} onChange={(e) => setPhone(e.target.value)} /></Field>
      <Field label="Role" htmlFor="urole">
        <Select id="urole" value={role} onChange={(e) => setRole(e.target.value as Role)}>
          {Object.entries(ROLE_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </Select>
      </Field>
      <Button type="submit">Add person</Button>
      <div className="sm:col-span-4"><ErrorList errors={errors} /></div>
    </form>
  );
}

function PriceEntry() {
  const [type, setType] = useState("kiboko");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [source, setSource] = useState("MAAIF");
  const [errors, setErrors] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);
  return (
    <form
      className="grid gap-3 sm:grid-cols-5 sm:items-end"
      onSubmit={async (e) => {
        e.preventDefault(); setSaved(false);
        const lo = Number(min), hi = Number(max);
        if (!(lo > 0) || !(hi >= lo)) { setErrors(["Enter a lower and an upper price. The upper price cannot be below the lower."]); return; }
        try {
          await api("/v1/admin/price-board", { method: "POST", json: { coffee_type: type, price_min_ugx_per_kg: lo, price_max_ugx_per_kg: hi, source: source.trim() || "MAAIF" } });
          setErrors([]); setSaved(true); setMin(""); setMax("");
        } catch (err) { setErrors([errText(err)]); }
      }}
    >
      <Field label="Coffee" htmlFor="ptype">
        <Select id="ptype" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="kiboko">Kiboko</option><option value="faq">FAQ</option><option value="arabica_parchment">Arabica parchment</option>
        </Select>
      </Field>
      <Field label="From, UGX per kg" htmlFor="pmin"><Input id="pmin" inputMode="numeric" className="num font-mono" value={min} onChange={(e) => setMin(e.target.value)} /></Field>
      <Field label="To, UGX per kg" htmlFor="pmax"><Input id="pmax" inputMode="numeric" className="num font-mono" value={max} onChange={(e) => setMax(e.target.value)} /></Field>
      <Field label="Source" htmlFor="psrc"><Input id="psrc" value={source} onChange={(e) => setSource(e.target.value)} /></Field>
      <Button type="submit">Publish for today</Button>
      <div className="sm:col-span-5">
        <ErrorList errors={errors} />
        {saved && <Notice tone="good">Published.</Notice>}
      </div>
    </form>
  );
}
