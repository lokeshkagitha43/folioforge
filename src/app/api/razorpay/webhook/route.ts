import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const raw = await req.text();
  const sig = req.headers.get("x-razorpay-signature") ?? "";
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "Webhook secret missing" }, { status: 503 });
  }

  const digest = crypto.createHmac("sha256", secret).update(raw).digest("hex");
  const a = Buffer.from(digest);
  const b = Buffer.from(sig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return NextResponse.json({ error: "Bad signature" }, { status: 400 });
  }

  const event = JSON.parse(raw);
  if (event.event === "payment.captured") {
    const pay = event.payload.payment.entity;
    const admin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );
    const { data: order } = await admin
      .from("payment_orders")
      .select("*")
      .eq("razorpay_order_id", pay.order_id)
      .single();

    if (order) {
      await admin
        .from("payment_orders")
        .update({ status: "paid", razorpay_payment_id: pay.id })
        .eq("id", order.id);

      const noteKey = typeof pay.notes?.product_key === "string" ? pay.notes.product_key : "";
      const productKey =
        noteKey || (order.amount === 4900 ? "" : "plus_lifetime");

      if (productKey) {
        await admin.from("entitlements").upsert(
          {
            user_id: order.user_id,
            product_key: productKey,
            source_order_id: order.id,
          },
          { onConflict: "user_id,product_key" }
        );
      }
    }
  }

  return NextResponse.json({ received: true });
}
