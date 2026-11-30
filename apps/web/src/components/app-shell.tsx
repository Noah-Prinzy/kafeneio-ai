"use client";

import { useLiveQuery } from "dexie-react-hooks";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import clsx from "clsx";
import { db, requestPersistence } from "@/lib/db";
import { t, type StringKey } from "@/lib/i18n";
import { checkPin, clearSession, getSession, isFieldRole, isLocked, navFor } from "@/lib/session";
import { isRejected, startAutoSync, syncNow } from "@/lib/sync";
import type { Session } from "@/lib/types";
import { Button, Input } from "./ui";

function subscribeSession(cb: () => void) {
  window.addEventListener("kafeneio:session", cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener("kafeneio:session", cb);
    window.removeEventListener("storage", cb);
  };
}
let cached: { raw: string | null; value: Session | null } = { raw: null, value: null };
function readSession(): Session | null {
  const raw = localStorage.getItem("kafeneio.session");
  if (raw !== cached.raw) cached = { raw, value: getSession() };
  return cached.value;
}
export function useSession(): Session | null | undefined {
  // undefined on the server and during hydration, so nothing role-specific is rendered too early
  return useSyncExternalStore(subscribeSession, readSession, () => undefined as unknown as Session | null);
}

function useOnline(): boolean {
  return useSyncExternalStore(
    (cb) => {
      window.addEventListener("online", cb);
      window.addEventListener("offline", cb);
      return () => { window.removeEventListener("online", cb); window.removeEventListener("offline", cb); };
    },
    () => navigator.onLine,
    () => true,
  );
}

/** Always visible: how many records are still on this phone only. */
function SyncStatus() {
  const online = useOnline();
  const ops = useLiveQuery(() => db().outbox.toArray(), []);
  const [busy, setBusy] = useState(false);
  const rejected = ops?.filter(isRejected).length ?? 0;
  const waiting = (ops?.length ?? 0) - rejected;

  let text: string;
  let tone: string;
  if (!online) { text = waiting ? `${waiting} ${t("sync.waiting")}. ${t("sync.offline")}` : t("sync.offline"); tone = "bg-warning-subtle text-warning-on-subtle"; }
  else if (rejected) { text = `${rejected} ${t("sync.rejected")}`; tone = "bg-danger-subtle text-danger-on-subtle"; }
  else if (waiting) { text = `${waiting} ${t("sync.waiting")}`; tone = "bg-warning-subtle text-warning-on-subtle"; }
  else { text = t("sync.allSent"); tone = "bg-success-subtle text-success-on-subtle"; }

  return (
    <div className={clsx("flex min-h-10 items-center justify-between gap-3 px-4 text-sm font-medium", tone)} aria-live="polite">
      <span className="num">{text}</span>
      {online && waiting > 0 && (
        <button
          className="min-h-10 underline underline-offset-2 hover:no-underline"
          disabled={busy}
          onClick={async () => { setBusy(true); await syncNow(); setBusy(false); }}
        >
          {busy ? "Sending" : t("sync.now")}
        </button>
      )}
    </div>
  );
}

function PinGate({ session, onUnlock }: { session: Session; onUnlock: () => void }) {
  const [pin, setPin] = useState("");
  const [bad, setBad] = useState(false);
  return (
    <form
      className="mx-auto flex w-full max-w-sm flex-col gap-4 p-6 pt-16"
      onSubmit={async (e) => {
        e.preventDefault();
        if (await checkPin(pin, session.userId)) onUnlock();
        else { setBad(true); setPin(""); }
      }}
    >
      <h1 className="text-[32px] leading-10">Enter your PIN</h1>
      <p className="text-muted-foreground">{session.fullName}, {session.orgName}</p>
      <Input
        autoFocus inputMode="numeric" pattern="[0-9]*" type="password" maxLength={6} aria-label="PIN"
        aria-invalid={bad} value={pin} onChange={(e) => { setPin(e.target.value); setBad(false); }}
      />
      {bad && <p role="alert" className="text-destructive">That PIN is not right.</p>}
      <Button variant="primary" type="submit">Unlock</Button>
      <Button variant="ghost" type="button" onClick={() => clearSession()}>Sign out</Button>
    </form>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const session = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    if (session === null) router.replace("/login");
  }, [session, router]);

  useEffect(() => {
    if (!session) return;
    void requestPersistence();
    let onMsg: ((e: MessageEvent) => void) | null = null;
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => { /* the app still works online without it */ });
      onMsg = (e: MessageEvent) => { if (e.data?.type === "sync-outbox") void syncNow(); };
      navigator.serviceWorker.addEventListener("message", onMsg);
    }
    const stop = startAutoSync(() => {});
    return () => {
      stop();
      if (onMsg) navigator.serviceWorker.removeEventListener("message", onMsg);
    };
  }, [session]);

  if (!session) return <div className="p-6 text-muted-foreground">Loading</div>;
  if (!unlocked && isLocked()) return <PinGate session={session} onUnlock={() => setUnlocked(true)} />;

  const nav = navFor(session.role);
  const field = isFieldRole(session.role);
  const link = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className={clsx("flex min-h-dvh flex-1", field ? "flex-col" : "flex-col lg:flex-row")}>
      {/* HQ: sidebar on desktop */}
      {!field && (
        <aside className="hidden w-60 shrink-0 flex-col bg-chrome p-4 text-chrome-foreground lg:flex">
          <Image src="/lockup-compact-dark.svg" alt="Kafeneio Ai" width={176} height={36} priority className="mb-8 h-9 w-auto self-start" />
          <nav aria-label="Main" className="flex flex-col gap-1">
            {nav.map((n) => (
              <Link
                key={n.href} href={n.href} aria-current={link(n.href) ? "page" : undefined}
                className={clsx(
                  "flex min-h-11 items-center rounded-md px-3 font-medium hover:bg-white/10",
                  link(n.href) && "bg-white/15",
                )}
              >
                {t(`nav.${n.key}` as StringKey)}
              </Link>
            ))}
          </nav>
          <div className="mt-auto pt-6 text-sm">
            <p>{session.fullName}</p>
            <p className="opacity-70">{session.orgName}</p>
            <button className="mt-2 min-h-10 underline underline-offset-2 hover:no-underline" onClick={() => clearSession()}>Sign out</button>
          </div>
        </aside>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className={clsx("flex min-h-14 items-center justify-between bg-chrome px-4 text-chrome-foreground", !field && "lg:hidden")}>
          <Image src="/lockup-compact-dark.svg" alt="Kafeneio Ai" width={156} height={32} priority className="h-8 w-auto" />
          <button className="min-h-11 px-2 text-sm underline underline-offset-2 hover:no-underline" onClick={() => clearSession()}>Sign out</button>
        </header>
        <SyncStatus />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 pb-28 lg:px-8 lg:pb-8">{children}</main>
      </div>

      {/* Phones: bottom bar within thumb reach */}
      <nav
        aria-label="Main"
        className={clsx(
          "fixed inset-x-0 bottom-0 flex border-t border-border bg-card pb-[env(safe-area-inset-bottom)]",
          !field && "lg:hidden",
        )}
      >
        {nav.map((n) => (
          <Link
            key={n.href} href={n.href} aria-current={link(n.href) ? "page" : undefined}
            className={clsx(
              "flex min-h-14 flex-1 items-center justify-center px-1 text-center text-sm font-medium hover:bg-accent",
              link(n.href) ? "border-t-2 border-primary text-brand-text" : "border-t-2 border-transparent text-muted-foreground",
            )}
          >
            {t(`nav.${n.key}` as StringKey)}
          </Link>
        ))}
      </nav>
    </div>
  );
}
