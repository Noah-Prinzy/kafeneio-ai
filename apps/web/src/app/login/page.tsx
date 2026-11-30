"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, ErrorList, Field, Input } from "@/components/ui";
import { api, ApiError } from "@/lib/api";
import { normalizeUgPhone } from "@/lib/phone";
import { homeFor, setPin, setSession } from "@/lib/session";
import type { Session } from "@/lib/types";

type Step = "phone" | "code" | "pin";

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [pin, setPinValue] = useState("");
  const [session, setPending] = useState<Session | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  async function run(fn: () => Promise<void>) {
    setBusy(true); setErrors([]);
    try { await fn(); }
    catch (e) { setErrors([e instanceof ApiError ? e.message : "Something went wrong. Try again."]); }
    finally { setBusy(false); }
  }

  const requestCode = () => run(async () => {
    const e164 = normalizeUgPhone(phone);
    if (!e164) { setErrors(["Enter a Ugandan mobile number, for example 0772 123 456."]); return; }
    await api("/v1/auth/otp/request", { method: "POST", auth: false, json: { phone_e164: e164 } });
    setPhone(e164); setStep("code");
  });

  const verify = () => run(async () => {
    const r = await api<{ access_token: string; expires_in_days: number }>(
      "/v1/auth/otp/verify", { method: "POST", auth: false, json: { phone_e164: phone, code } });
    const me = await api<{
      id: string; org_id: string; org_name: string; receipt_prefix: string; full_name: string;
      role: Session["role"]; preferred_lang: string;
    }>("/v1/auth/me", { auth: false, headers: { Authorization: `Bearer ${r.access_token}` } });
    setPending({
      token: r.access_token, expiresAt: new Date(Date.now() + r.expires_in_days * 86_400_000).toISOString(),
      userId: me.id, orgId: me.org_id, orgName: me.org_name, orgPrefix: me.receipt_prefix, fullName: me.full_name,
      role: me.role, lang: me.preferred_lang === "lg" ? "lg" : "en",
    });
    setStep("pin");
  });

  const finish = () => run(async () => {
    if (!session) return;
    if (!/^\d{4,6}$/.test(pin)) { setErrors(["Choose a PIN of 4 to 6 digits."]); return; }
    await setPin(pin, session.userId);
    setSession(session);
    router.replace(homeFor(session.role));
  });

  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col gap-6 px-6 py-12">
      <Image src="/lockup-light.svg" alt="Kafeneio Ai" width={300} height={87} priority className="h-auto w-64" />
      <form
        className="flex flex-col gap-4"
        onSubmit={(e) => { e.preventDefault(); void (step === "phone" ? requestCode() : step === "code" ? verify() : finish()); }}
      >
        {step === "phone" && (
          <>
            <h1 className="text-[32px] leading-10">Sign in</h1>
            <Field label="Mobile number" htmlFor="phone" hint="We send a 6-digit code by SMS.">
              <Input id="phone" type="tel" inputMode="tel" autoComplete="tel" autoFocus value={phone} onChange={(e) => setPhone(e.target.value)} />
            </Field>
            <ErrorList errors={errors} />
            <Button variant="primary" type="submit" disabled={busy}>{busy ? "Sending code" : "Send code"}</Button>
          </>
        )}
        {step === "code" && (
          <>
            <h1 className="text-[32px] leading-10">Enter the code</h1>
            <p className="text-muted-foreground">Sent to <span className="num">{phone}</span>. It lasts 5 minutes.</p>
            <Field label="6-digit code" htmlFor="code">
              <Input id="code" inputMode="numeric" pattern="[0-9]*" autoComplete="one-time-code" maxLength={6} autoFocus
                className="num tracking-widest" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} />
            </Field>
            <ErrorList errors={errors} />
            <Button variant="primary" type="submit" disabled={busy || code.length !== 6}>{busy ? "Checking" : "Continue"}</Button>
            <Button variant="ghost" type="button" onClick={() => { setStep("phone"); setCode(""); setErrors([]); }}>Use a different number</Button>
          </>
        )}
        {step === "pin" && (
          <>
            <h1 className="text-[32px] leading-10">Choose a PIN</h1>
            <p className="text-muted-foreground">You will use it to open the app when there is no network. You stay signed in on this phone for 30 days.</p>
            <Field label="PIN, 4 to 6 digits" htmlFor="pin">
              <Input id="pin" type="password" inputMode="numeric" pattern="[0-9]*" maxLength={6} autoFocus value={pin}
                onChange={(e) => setPinValue(e.target.value.replace(/\D/g, ""))} />
            </Field>
            <ErrorList errors={errors} />
            <Button variant="primary" type="submit" disabled={busy}>Finish</Button>
          </>
        )}
      </form>
    </main>
  );
}
