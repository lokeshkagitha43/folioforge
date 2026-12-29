"use client";
import { useState } from "react";
import Link from "next/link";
import { Spinner } from "@/components/spinner";
import { supabaseBrowser } from "@/lib/supabase/client";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function go(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    const { error } = await supabaseBrowser().auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      setMsg(error.message);
      setBusy(false);
    } else {
      location.href = "/dashboard";
    }
  }

  return (
    <main className="mx-auto max-w-md px-6 py-20">
      <Link href="/">← folioforge.</Link>
      <div className="card mt-8">
        <h1 className="text-3xl font-black">Sign in</h1>
        <form className="mt-6 space-y-4" onSubmit={go}>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="w-full" disabled={busy}>
            {busy && <Spinner />}
            <span>{busy ? "Signing in…" : "Sign in"}</span>
          </button>
        </form>
        {msg && <p className="mt-3 text-sm text-red-700">{msg}</p>}
        <p className="mt-5 text-sm">
          New?{" "}
          <Link className="text-moss" href="/signup">
            Create account
          </Link>
        </p>
      </div>
    </main>
  );
}
