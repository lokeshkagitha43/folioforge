import Link from "next/link";
import { UpgradeButton } from "@/components/upgrade-button";
import { supabaseServer } from "@/lib/supabase/server";

export default async function Pricing() {
  const sb = await supabaseServer();
  const {
    data: { user },
  } = await sb.auth.getUser();

  let isPlus = false;
  if (user) {
    const { data: ents } = await sb
      .from("entitlements")
      .select("product_key")
      .eq("user_id", user.id)
      .eq("product_key", "plus_lifetime");
    isPlus = Boolean(ents && ents.length > 0);
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-14">
      <h1 className="text-5xl font-black">Simple pricing</h1>
      <p className="muted mt-3">
        Build and edit your first portfolio for free. Pay ₹49 once to publish it, or unlock everything with Plus for ₹99.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="card flex flex-col justify-between">
          <div>
            <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-bold text-[#17211d]">
              STARTER
            </span>
            <p className="my-5 text-4xl font-black">
              Free <span className="text-base font-medium text-[#66736a]">to build</span>
            </p>
            <p className="muted text-sm">
              Create and edit 1 portfolio for free. Publishing your portfolio to a live URL costs a one-time ₹49 fee.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-[#39453e]">
              <li>✓ 1 portfolio in your dashboard</li>
              <li>✓ Full editor (bio, skills &amp; projects)</li>
              <li>✓ Default Moss theme</li>
              <li>• Publishing live URL: <strong>₹49 one-time</strong></li>
            </ul>
          </div>
          {!user ? (
            <Link className="btn mt-6 w-fit" href="/signup">
              Start free
            </Link>
          ) : (
            <Link className="btn mt-6 w-fit bg-stone-200 !text-[#17211d]" href="/dashboard">
              Go to Dashboard
            </Link>
          )}
        </div>

        <div className="card border-moss flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-lime px-3 py-1 text-xs font-bold text-[#17211d]">
                PLUS · ONE-TIME
              </span>
              {isPlus && (
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-900">
                  ACTIVE PLAN
                </span>
              )}
            </div>
            <p className="my-5 text-4xl font-black">
              ₹99 <span className="text-base font-medium text-[#66736a]">one-time</span>
            </p>
            <p className="muted text-sm">
              Everything unlocked forever with a single payment in INR. No recurring subscription.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-[#39453e]">
              <li>✓ Unlimited portfolios</li>
              <li>✓ Free publishing for all portfolios (no ₹49 fee)</li>
              <li>✓ 4 themes: Moss, Slate, Midnight &amp; Warm Sand</li>
              <li>✓ Priority email support</li>
            </ul>
          </div>
          <div className="mt-6">
            {isPlus ? (
              <div className="space-y-3">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
                  ✓ You&apos;re on FolioForge Plus — all features unlocked.
                </div>
                <Link className="btn w-fit text-sm" href="/dashboard">
                  Manage portfolios →
                </Link>
              </div>
            ) : (
              <UpgradeButton plan="plus" label="Upgrade to Plus — ₹99" />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
