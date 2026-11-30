"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { getSession, homeFor } from "@/lib/session";

/** Send people to the screen for their role, or to sign in. */
export default function Home() {
  const router = useRouter();
  useEffect(() => {
    const s = getSession();
    router.replace(s ? homeFor(s.role) : "/login");
  }, [router]);
  return <main className="p-6 text-muted-foreground">Loading</main>;
}
