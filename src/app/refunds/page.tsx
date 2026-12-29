export default function Refunds() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-4xl font-black">Cancellation &amp; Refund Policy</h1>
      <p className="muted mt-2 text-sm">Effective date: 29 December 2026</p>

      <div className="card mt-8 space-y-6 text-sm leading-7 text-[#39453e]">
        <section>
          <h2 className="text-lg font-bold text-[#17211d]">1. Digital purchases</h2>
          <p className="mt-1">
            FolioForge Plus (₹99) is a one-time digital feature purchase. Included features are displayed on the Pricing page before payment.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#17211d]">2. Requesting help or a refund</h2>
          <p className="mt-1">
            If you were charged more than once, paid without receiving your Plus entitlement, or believe a payment was made in error, email us with your registered email address, payment date, and Razorpay payment reference. Never share card credentials, OTPs, or UPI PINs.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#17211d]">3. Review &amp; processing</h2>
          <p className="mt-1">
            Refund requests are acknowledged within 2 business days. Approved refunds are initiated within 7–10 business days to the original payment method; bank processing times may vary.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#17211d]">4. Cancellation</h2>
          <p className="mt-1">
            There is no recurring subscription in the one-time purchase model. You can request account deletion at any time through support.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#17211d]">5. Contact</h2>
          <p className="mt-1">
            FolioForge (operated by Kagitha Lokesh) —{" "}
            <a href="mailto:kagithalokesh8@gmail.com" className="text-moss underline">
              kagithalokesh8@gmail.com
            </a>{" "}
            | +91 7032817065.
          </p>
        </section>
      </div>
    </main>
  );
}
