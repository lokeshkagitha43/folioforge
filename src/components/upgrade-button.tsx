"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Spinner } from "@/components/spinner";

declare global {
  interface Window {
    Razorpay?: any;
  }
}

interface UpgradeButtonProps {
  plan?: "plus" | "publish";
  portfolioId?: string;
  label?: string;
  className?: string;
  onSuccess?: () => void;
}

export function UpgradeButton({
  plan = "plus",
  portfolioId,
  label,
  className = "",
  onSuccess,
}: UpgradeButtonProps) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ text: string; isError?: boolean } | null>(null);

  const defaultLabel =
    plan === "publish" ? "Pay ₹49 & Publish" : "Upgrade to Plus — ₹99";

  async function pay() {
    setBusy(true);
    setMsg(null);
    try {
      if (!window.Razorpay) {
        await new Promise<void>((resolve, reject) => {
          const s = document.createElement("script");
          s.src = "https://checkout.razorpay.com/v1/checkout.js";
          s.onload = () => resolve();
          s.onerror = () => reject(new Error("Could not load Razorpay Checkout"));
          document.body.appendChild(s);
        });
      }
      const response = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan, portfolioId }),
      });
      const order = await response.json();
      if (!response.ok) throw new Error(order.error || "Could not create order");

      const checkout = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "FolioForge",
        description: order.description || "FolioForge",
        order_id: order.orderId,
        handler: async (result: any) => {
          const verified = await fetch("/api/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...result, portfolioId }),
          });
          const data = await verified.json();
          setMsg({
            text: verified.ok
              ? data.message || "Payment verified!"
              : data.error || "Verification failed.",
            isError: !verified.ok,
          });
          if (verified.ok) {
            router.refresh();
            if (onSuccess) onSuccess();
          }
        },
        modal: { ondismiss: () => setMsg({ text: "Checkout closed." }) },
      });
      checkout.on("payment.failed", (r: any) =>
        setMsg({ text: r.error?.description || "Payment failed.", isError: true })
      );
      checkout.open();
    } catch (e) {
      setMsg({
        text: e instanceof Error ? e.message : "Unable to start checkout.",
        isError: true,
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <button disabled={busy} onClick={pay} className={className}>
        {busy && <Spinner />}
        <span>{busy ? "Starting checkout…" : label || defaultLabel}</span>
      </button>
      {msg && (
        <p
          className={`mt-3 rounded-xl border px-3 py-2 text-sm font-medium ${
            msg.isError
              ? "border-red-200 bg-red-50 text-red-800"
              : "border-emerald-200 bg-emerald-50 text-emerald-900"
          }`}
        >
          {msg.text}
        </p>
      )}
    </div>
  );
}
