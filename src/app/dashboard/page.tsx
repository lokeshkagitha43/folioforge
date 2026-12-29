import Link from "next/link";
import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";

export default async function Dashboard() {
  const sb = await supabaseServer();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) redirect("/login");

  const [{ data }, { data: entitlements }] = await Promise.all([
    sb
      .from("portfolios")
      .select("id,name,slug,is_published,theme")
      .eq("user_id", user.id),
    sb.from("entitlements").select("product_key").eq("user_id", user.id),
  ]);

  const keys = new Set((entitlements ?? []).map((e: any) => e.product_key));
  const isPlus = keys.has("plus_lifetime");
  const count = (data ?? []).length;
  const canCreateNew = isPlus || count < 1;

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-4xl font-black">Your portfolios</h1>
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                isPlus
                  ? "bg-lime text-[#17211d]"
                  : "bg-stone-200 text-[#17211d]"
              }`}
            >
              {isPlus ? "PLUS" : "STARTER"}
            </span>
          </div>
          <p className="muted mt-1 text-sm">
            {isPlus
              ? "Plus active: unlimited portfolios, publishing included, and all themes unlocked."
              : "Starter plan: 1 portfolio free to build (₹49 one-time to publish, or ₹99 for Plus)."}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {!isPlus && (
            <Link
              className="btn bg-lime !text-[#17211d] text-sm"
              href="/pricing"
            >
              Upgrade to Plus (₹99)
            </Link>
          )}
          {canCreateNew ? (
            <Link className="btn text-sm" href="/dashboard/new">
              ＋ New portfolio
            </Link>
          ) : (
            <Link
              className="btn bg-stone-200 !text-[#17211d] text-sm"
              href="/pricing"
            >
              Unlock more portfolios →
            </Link>
          )}
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {(data ?? []).map((p: any) => (
          <div className="card flex flex-col justify-between" key={p.id}>
            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                    p.is_published
                      ? "bg-lime text-[#17211d]"
                      : "bg-stone-100 text-[#59645c]"
                  }`}
                >
                  {p.is_published ? "PUBLISHED" : "DRAFT"}
                </span>
                <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-[#59645c]">
                  {p.theme || "moss"}
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-bold">{p.name}</h2>
              <p className="muted text-sm">/p/{p.slug}</p>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <Link className="btn text-sm" href={`/dashboard/${p.id}`}>
                Edit
              </Link>
              {p.is_published && (
                <Link
                  className="text-sm font-semibold text-moss underline"
                  href={`/p/${p.slug}`}
                  target="_blank"
                >
                  Open live ↗
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>

      {!data?.length && (
        <div className="card mt-8 text-center">
          <p className="muted">You haven&apos;t created a portfolio yet.</p>
          <Link className="btn mt-4" href="/dashboard/new">
            Create your first portfolio
          </Link>
        </div>
      )}
    </main>
  );
}
