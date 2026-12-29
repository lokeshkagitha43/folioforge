"use client";
import { useState } from "react";
import Link from "next/link";
import { Spinner } from "@/components/spinner";
import { supabaseBrowser } from "@/lib/supabase/client";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function go(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    const { data, error } = await supabaseBrowser().auth.signUp({
      email,
      password,
      options: { emailRedirectTo: location.origin + "/auth/callback" },
    });
    if (error) {
      setMsg(error.message);
      setBusy(false);
    } else if (data.session) {
      location.href = "/dashboard";
    } else {
      setMsg("Check your email to confirm your account.");
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-md px-6 py-20">
      <Link href="/">← folioforge.</Link>
      <div className="card mt-8">
        <h1 className="text-3xl font-black">Create account</h1>
        <form className="mt-6 space-y-4" onSubmit={go}>
          <input
            id="signup-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            id="signup-password"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
            placeholder="Password (8+ characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="w-full" disabled={busy}>
            {busy && <Spinner />}
            <span>{busy ? "Creating account…" : "Sign up"}</span>
          </button>
        </form>
        {msg && <p className="mt-3 text-sm">{msg}</p>}
        <p className="mt-5 text-sm">
          Already have an account?{" "}
          <Link className="text-moss" href="/login">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
