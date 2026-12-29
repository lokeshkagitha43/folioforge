"use client";
import { useCallback, useEffect, useState } from "react";
import { Spinner } from "@/components/spinner";
import { UpgradeButton } from "@/components/upgrade-button";
import { THEMES, type ThemeKey } from "@/lib/themes";
import { supabaseBrowser } from "@/lib/supabase/client";

export default function Edit({ params }: { params: Promise<{ id: string }> }) {
  const [id, setId] = useState("");
  const [p, setP] = useState<any>(null);
  const [isPlus, setIsPlus] = useState(false);
  const [canPublish, setCanPublish] = useState(false);
  const [showPublishPaywall, setShowPublishPaywall] = useState(false);
  const [msg, setMsg] = useState<{ text: string; isError?: boolean } | null>(null);
  const [savingMode, setSavingMode] = useState<"save" | "publish" | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    params.then((x) => setId(x.id));
  }, [params]);

  const loadPortfolio = useCallback(async (portfolioId: string) => {
    const sb = supabaseBrowser();
    const [{ data, error }, { data: ents }] = await Promise.all([
      sb.from("portfolios").select("*").eq("id", portfolioId).single(),
      sb.from("entitlements").select("product_key"),
    ]);

    if (error) {
      setMsg({ text: error.message, isError: true });
      return;
    }

    const keys = new Set((ents ?? []).map((e: any) => e.product_key));
    const plus = keys.has("plus_lifetime");
    const paidPublish = keys.has(`publish:${portfolioId}`);

    setP(data);
    setIsPlus(plus);
    setCanPublish(plus || paidPublish || Boolean(data?.is_published));
  }, []);

  useEffect(() => {
    if (id) loadPortfolio(id);
  }, [id, loadPortfolio]);

  async function save(publish = false) {
    if (savingMode || !p) return;

    if (publish && !canPublish) {
      setShowPublishPaywall(true);
      return;
    }

    setSavingMode(publish ? "publish" : "save");
    setMsg(null);

    const safeTheme =
      !isPlus && THEMES[(p.theme as ThemeKey) || "moss"]?.plusOnly
        ? "moss"
        : p.theme || "moss";

    const nextPublished = publish || Boolean(p.is_published);
    const { data, error } = await supabaseBrowser()
      .from("portfolios")
      .update({
        ...p,
        theme: safeTheme,
        is_published: nextPublished,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .select("*")
      .single();

    if (error) {
      setMsg({ text: error.message, isError: true });
    } else {
      if (data) setP(data);
      setShowPublishPaywall(false);
      setMsg({ text: publish ? "Portfolio published!" : "Changes saved." });
    }
    setSavingMode(null);
  }

  function copyPublishedUrl() {
    if (!p?.slug) return;
    const url = `${window.location.origin}/p/${p.slug}`;
    navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (!p) {
    return (
      <main className="mx-auto flex max-w-3xl items-center gap-2 px-6 py-12 text-sm">
        {!msg && <Spinner />}
        <span>{msg?.text || "Loading portfolio…"}</span>
      </main>
    );
  }

  const publicPath = `/p/${p.slug}`;

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <a href="/dashboard">← Dashboard</a>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h1 className="text-4xl font-black">Edit portfolio</h1>
          {isPlus && (
            <span className="rounded-full bg-lime px-3 py-1 text-xs font-extrabold text-[#17211d]">
              PLUS ACTIVE
            </span>
          )}
        </div>
        <div className="flex gap-2">
          <button disabled={savingMode !== null} onClick={() => save(false)}>
            {savingMode === "save" && <Spinner />}
            <span>{savingMode === "save" ? "Saving…" : "Save"}</span>
          </button>
          <button
            className="bg-lime !text-[#17211d]"
            disabled={savingMode !== null}
            onClick={() => save(true)}
          >
            {savingMode === "publish" && <Spinner />}
            <span>
              {savingMode === "publish"
                ? "Publishing…"
                : p.is_published
                  ? "Update & Publish"
                  : canPublish
                    ? "Publish"
                    : "Publish (₹49)"}
            </span>
          </button>
        </div>
      </div>

      {msg && (
        <div
          className={`mt-4 rounded-xl border px-4 py-3 text-sm font-medium ${
            msg.isError
              ? "border-red-200 bg-red-50 text-red-800"
              : "border-emerald-200 bg-emerald-50 text-emerald-900"
          }`}
        >
          {msg.text}
        </div>
      )}

      {showPublishPaywall && !canPublish && (
        <div className="card mt-4 border-moss space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-block rounded-full bg-lime px-3 py-1 text-xs font-bold text-[#17211d]">
                PUBLISH PORTFOLIO
              </span>
              <h2 className="mt-2 text-xl font-bold">
                Choose how you&apos;d like to publish
              </h2>
              <p className="muted mt-1 text-sm">
                On the Starter plan, publishing this portfolio to a live URL is a one-time <strong>₹49</strong> fee — or upgrade to <strong>Plus (₹99)</strong> for unlimited portfolios, free publishing, and all 4 themes.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <UpgradeButton
              plan="publish"
              portfolioId={id}
              label="Pay ₹49 & Publish"
              onSuccess={() => loadPortfolio(id)}
            />
            <UpgradeButton
              plan="plus"
              label="Upgrade to Plus — ₹99"
              className="bg-lime !text-[#17211d]"
              onSuccess={() => loadPortfolio(id)}
            />
          </div>
        </div>
      )}

      {p.is_published && p.slug && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-white p-4">
          <div className="text-sm">
            <span className="font-bold text-emerald-800">Published link: </span>
            <a
              href={publicPath}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-moss underline break-all"
            >
              {publicPath}
            </a>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={copyPublishedUrl}
              className="bg-stone-200 !text-[#17211d] px-4 py-2 text-xs"
            >
              {copied ? "Copied!" : "Copy link"}
            </button>
            <a
              href={publicPath}
              target="_blank"
              rel="noreferrer"
              className="btn px-4 py-2 text-xs"
            >
              Open live ↗
            </a>
          </div>
        </div>
      )}

      <div className="card mt-7">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold">Theme</h2>
            <p className="muted text-xs">
              {isPlus
                ? "All Plus themes unlocked."
                : "Moss is free. Upgrade to Plus (₹99) to use Slate, Midnight, or Warm Sand."}
            </p>
          </div>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {Object.values(THEMES).map((t) => {
            const locked = t.plusOnly && !isPlus;
            const selected = (p.theme || "moss") === t.key;
            return (
              <button
                key={t.key}
                type="button"
                disabled={locked}
                onClick={() => setP({ ...p, theme: t.key })}
                className={`flex flex-col items-start justify-start rounded-2xl border p-4 text-left font-normal ${
                  selected
                    ? "border-2 border-moss bg-[#f4f7f4] !text-[#17211d]"
                    : "border-[#e5e8df] bg-white !text-[#17211d]"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-bold">{t.name}</span>
                  {locked ? (
                    <span className="rounded-full bg-lime px-2.5 py-0.5 text-[11px] font-bold text-[#17211d]">
                      PLUS
                    </span>
                  ) : selected ? (
                    <span className="text-xs font-bold text-moss">Active</span>
                  ) : null}
                </div>
                <span className="muted mt-1 text-xs">{t.description}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="card mt-5 space-y-4">
        {(["name", "headline", "bio", "location", "email", "website", "slug"] as const).map(
          (k) => (
            <label className="block text-sm font-bold" key={k}>
              {k.toUpperCase()}
              {k === "bio" ? (
                <textarea
                  className="mt-2"
                  value={p[k] ?? ""}
                  onChange={(e) => setP({ ...p, [k]: e.target.value })}
                />
              ) : (
                <input
                  className="mt-2"
                  value={p[k] ?? ""}
                  onChange={(e) => setP({ ...p, [k]: e.target.value })}
                />
              )}
            </label>
          )
        )}
        <label className="block text-sm font-bold">
          SKILLS (comma separated)
          <input
            className="mt-2"
            value={(p.skills ?? []).join(", ")}
            onChange={(e) =>
              setP({
                ...p,
                skills: e.target.value
                  .split(",")
                  .map((x: string) => x.trim())
                  .filter(Boolean),
              })
            }
          />
        </label>
      </div>

      <div className="card mt-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Projects</h2>
          <button
            type="button"
            onClick={() =>
              setP({
                ...p,
                projects: [...(p.projects ?? []), { title: "", description: "", url: "" }],
              })
            }
          >
            Add project
          </button>
        </div>
        {(p.projects ?? []).map((x: any, i: number) => (
          <div className="mt-4 border-t pt-4" key={i}>
            <input
              placeholder="Project title"
              value={x.title}
              onChange={(e) =>
                setP({
                  ...p,
                  projects: p.projects.map((z: any, j: number) =>
                    i === j ? { ...z, title: e.target.value } : z
                  ),
                })
              }
            />
            <textarea
              className="mt-2"
              placeholder="Description"
              value={x.description}
              onChange={(e) =>
                setP({
                  ...p,
                  projects: p.projects.map((z: any, j: number) =>
                    i === j ? { ...z, description: e.target.value } : z
                  ),
                })
              }
            />
            <input
              className="mt-2"
              placeholder="Project URL"
              value={x.url}
              onChange={(e) =>
                setP({
                  ...p,
                  projects: p.projects.map((z: any, j: number) =>
                    i === j ? { ...z, url: e.target.value } : z
                  ),
                })
              }
            />
            <button
              type="button"
              className="mt-2 bg-stone-300 !text-[#17211d]"
              onClick={() =>
                setP({
                  ...p,
                  projects: p.projects.filter((_: any, j: number) => j !== i),
                })
              }
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
