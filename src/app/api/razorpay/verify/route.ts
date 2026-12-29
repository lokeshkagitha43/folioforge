import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { supabaseServer } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const sb = await supabaseServer();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }

  const b = await req.json();
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, portfolioId } = b;
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return NextResponse.json({ error: "Missing payment fields." }, { status: 400 });
  }

  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json({ error: "Payment configuration missing." }, { status: 503 });
  }

  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");
  const a = Buffer.from(expected);
  const c = Buffer.from(String(razorpay_signature));
  if (a.length !== c.length || !crypto.timingSafeEqual(a, c)) {
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  const admin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );
  const { data: order } = await admin
    .from("payment_orders")
    .select("*")
    .eq("razorpay_order_id", razorpay_order_id)
    .eq("user_id", user.id)
    .single();
  if (!order) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }

  const { error } = await admin
    .from("payment_orders")
    .update({ razorpay_payment_id, status: "paid" })
    .eq("id", order.id);
  if (error) {
    return NextResponse.json({ error: "Order update failed." }, { status: 500 });
  }

  const isPublishOrder = order.amount === 4900 && typeof portfolioId === "string" && portfolioId;
  const productKey = isPublishOrder ? `publish:${portfolioId}` : "plus_lifetime";

  await admin.from("entitlements").upsert(
    {
      user_id: user.id,
      product_key: productKey,
      source_order_id: order.id,
    },
    { onConflict: "user_id,product_key" }
  );

  if (isPublishOrder) {
    await admin
      .from("portfolios")
      .update({ is_published: true, updated_at: new Date().toISOString() })
      .eq("id", portfolioId)
      .eq("user_id", user.id);
  }

  return NextResponse.json({
    ok: true,
    productKey,
    message: isPublishOrder
      ? "Payment verified! Your portfolio is now published."
      : "Payment verified! FolioForge Plus is now unlocked.",
  });
}
