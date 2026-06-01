import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { getSession } from "@/lib/auth";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  useEffect(() => {
    const s = typeof window !== "undefined" ? getSession() : null;
    window.location.href = s ? "/dashboard" : "/login";
  }, []);
  return <div className="flex min-h-screen items-center justify-center text-muted-foreground">Redirecting…</div>;
}
