"use client";
import { useEffect, useState } from "react";
import { Spinner } from "@/components/spinner";
import { UpgradeButton } from "@/components/upgrade-button";
import { supabaseBrowser } from "@/lib/supabase/client";

export default function New() {
  const [name, setName] = useState("");
  const [headline, setHeadline] = useState("");
  const [bio, setBio] = useState("");
  const [locationValue, setLocationValue] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [skillsText, setSkillsText] = useState("");
  const [projectTitle, setProjectTitle] = useState("");
  const [projectDesc, setProjectDesc] = useState("");
  const [projectUrl, setProjectUrl] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [checking, setChecking] = useState(true);
  const [limitReached, setLimitReached] = useState(false);

  async function checkEligibility() {
    setChecking(true);
    const sb = supabaseBrowser();
    const {
      data: { user },
    } = await sb.auth.getUser();
    if (!user) {
      window.location.href = "/login";
      return;
    }
    const [{ count }, { data: ents }] = await Promise.all([
      sb
        .from("portfolios")
        .select("id", { count: "exact", head: true })
        .eq("user_id", user.id),
      sb
        .from("entitlements")
        .select("product_key")
        .eq("user_id", user.id)
        .eq("product_key", "plus_lifetime"),
    ]);
    const isPlus = Boolean(ents && ents.length > 0);
    setLimitReached(!isPlus && (count ?? 0) >= 1);
    setChecking(false);
  }

  useEffect(() => {
    checkEligibility();
  }, []);

  async function go(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    const sb = supabaseBrowser();
    const {
      data: { user },
    } = await sb.auth.getUser();
    if (!user) {
      window.location.href = "/login";
      return;
    }

    const slug =
      name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") +
      "-" +
      Math.random().toString(36).slice(2, 6);

    const skills = skillsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const projects =
      projectTitle.trim() || projectDesc.trim() || projectUrl.trim()
        ? [
            {
              title: projectTitle.trim(),
              description: projectDesc.trim(),
              url: projectUrl.trim(),
            },
          ]
        : [];

    const { data, error } = await sb
      .from("portfolios")
      .insert({
        user_id: user.id,
        name: name.trim(),
        headline: headline.trim(),
        bio: bio.trim(),
        location: locationValue.trim(),
        email: email.trim() || user.email || "",
        website: website.trim(),
        slug,
        skills,
        projects,
        is_published: false,
      })
      .select("id")
      .single();

    if (error) {
      setMsg(error.message);
      setBusy(false);
    } else {
      window.location.href = "/dashboard/" + data.id;
    }
  }

  if (checking) {
    return (
      <main className="mx-auto flex max-w-2xl items-center gap-2 px-6 py-16 text-sm">
        <Spinner />
        <span>Checking your plan…</span>
      </main>
    );
  }

  if (limitReached) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-12">
        <a href="/dashboard">← Dashboard</a>
        <div className="card mt-6 space-y-4">
          <span className="inline-block rounded-full bg-stone-100 px-3 py-1 text-xs font-bold text-[#17211d]">
            STARTER LIMIT REACHED
          </span>
          <h1 className="text-3xl font-black">Upgrade to create more portfolios</h1>
          <p className="muted text-sm">
            Starter accounts include 1 portfolio. Upgrade once to <strong>FolioForge Plus (₹99)</strong> to create unlimited portfolios, publish all of them for free, and unlock all 4 themes.
          </p>
          <UpgradeButton
            plan="plus"
            label="Upgrade to Plus — ₹99"
            onSuccess={() => checkEligibility()}
          />
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <a href="/dashboard">← Dashboard</a>
      <div className="card mt-6">
        <h1 className="text-3xl font-black">New portfolio</h1>
        <p className="muted mt-2 text-sm">
          Fill in your details below to generate a rich portfolio page. You can edit or add more projects anytime.
        </p>
        <form onSubmit={go} className="mt-6 space-y-4">
          <label className="block text-sm font-bold">
            NAME / PORTFOLIO TITLE *
            <input
              id="new-name"
              name="name"
              className="mt-1.5"
              required
              placeholder="e.g. Kagitha Lokesh"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="block text-sm font-bold">
            HEADLINE / ROLE
            <input
              id="new-headline"
              name="headline"
              className="mt-1.5"
              placeholder="e.g. Full-Stack Developer & UI Builder"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
            />
          </label>

          <label className="block text-sm font-bold">
            BIO / ABOUT YOU
            <textarea
              id="new-bio"
              name="bio"
              className="mt-1.5"
              rows={3}
              placeholder="Briefly describe your experience, focus areas, and what you build..."
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-bold">
              LOCATION
              <input
                id="new-location"
                name="location"
                className="mt-1.5"
                placeholder="e.g. Hyderabad, India"
                value={locationValue}
                onChange={(e) => setLocationValue(e.target.value)}
              />
            </label>

            <label className="block text-sm font-bold">
              CONTACT EMAIL
              <input
                id="new-email"
                name="email"
                type="email"
                className="mt-1.5"
                placeholder="Defaults to your account email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-bold">
              WEBSITE / GITHUB
              <input
                id="new-website"
                name="website"
                className="mt-1.5"
                placeholder="https://github.com/username"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </label>

            <label className="block text-sm font-bold">
              SKILLS (comma separated)
              <input
                id="new-skills"
                name="skills"
                className="mt-1.5"
                placeholder="Next.js, React, TypeScript, Supabase"
                value={skillsText}
                onChange={(e) => setSkillsText(e.target.value)}
              />
            </label>
          </div>

          <div className="border-t pt-4">
            <p className="text-sm font-bold">FEATURED PROJECT (optional)</p>
            <div className="mt-2 space-y-3">
              <input
                id="new-project-title"
                name="projectTitle"
                placeholder="Project title"
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
              />
              <textarea
                id="new-project-desc"
                name="projectDesc"
                rows={2}
                placeholder="Short project description"
                value={projectDesc}
                onChange={(e) => setProjectDesc(e.target.value)}
              />
              <input
                id="new-project-url"
                name="projectUrl"
                placeholder="Project URL (https://...)"
                value={projectUrl}
                onChange={(e) => setProjectUrl(e.target.value)}
              />
            </div>
          </div>

          <button className="w-full" disabled={busy}>
            {busy && <Spinner />}
            <span>{busy ? "Creating portfolio…" : "Create portfolio"}</span>
          </button>
        </form>
        {msg && (
          <p className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
            {msg}
          </p>
        )}
      </div>
    </main>
  );
}
