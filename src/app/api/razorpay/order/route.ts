import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { createClient } from "@supabase/supabase-js";
import { supabaseServer } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (process.env.NEXT_PUBLIC_COMMERCE_ENABLED !== "true") {
    return NextResponse.json({ error: "Payments are disabled." }, { status: 403 });
  }

  const sb = await supabaseServer();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const plan = body?.plan === "publish" ? "publish" : "plus";
  const portfolioId = typeof body?.portfolioId === "string" ? body.portfolioId : "";

  if (plan === "publish") {
    if (!portfolioId) {
      return NextResponse.json({ error: "Portfolio ID is required." }, { status: 400 });
    }
    const { data: owned } = await sb
      .from("portfolios")
      .select("id")
      .eq("id", portfolioId)
      .eq("user_id", user.id)
      .single();
    if (!owned) {
      return NextResponse.json({ error: "Portfolio not found." }, { status: 404 });
    }
  }

  const key_id = process.env.RAZORPAY_KEY_ID!;
  const key_secret = process.env.RAZORPAY_KEY_SECRET!;
  if (!key_id || !key_secret || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json({ error: "Payment configuration missing." }, { status: 503 });
  }

  const amount = plan === "publish" ? 4900 : 9900;
  const productKey = plan === "publish" ? `publish:${portfolioId}` : "plus_lifetime";
  const description =
    plan === "publish"
      ? "FolioForge — One-time Portfolio Publish (₹49)"
      : "FolioForge Plus — One-time Upgrade (₹99)";

  const rz = new Razorpay({ key_id, key_secret });
  const order = await rz.orders.create({
    amount,
    currency: "INR",
    receipt: `${plan}_${user.id.slice(0, 8)}_${Date.now()}`,
    notes: {
      user_id: user.id,
      product_key: productKey,
      portfolio_id: portfolioId,
    },
  });

  const admin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );
  const { error } = await admin.from("payment_orders").insert({
    user_id: user.id,
    razorpay_order_id: order.id,
    amount: order.amount,
    currency: order.currency,
    status: "created",
  });

  if (error) {
    return NextResponse.json({ error: "Order record failed." }, { status: 500 });
  }

  return NextResponse.json({
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    keyId: key_id,
    description,
    productKey,
  });
}
