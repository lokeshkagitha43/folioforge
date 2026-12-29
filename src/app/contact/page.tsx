export default function Contact() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-4xl font-black sm:text-5xl">Contact &amp; support</h1>
      <p className="muted mt-4">
        For account, portfolio, payment, or refund support, reach out using the details below.
      </p>

      <div className="card mt-8 space-y-4 text-sm text-[#39453e]">
        <p>
          <b>Operated by:</b> Kagitha Lokesh
        </p>
        <p>
          <b>Email:</b>{" "}
          <a href="mailto:kagithalokesh8@gmail.com" className="text-moss underline">
            kagithalokesh8@gmail.com
          </a>
        </p>
        <p>
          <b>Phone:</b>{" "}
          <a href="tel:+917032817065" className="text-moss underline">
            +91 7032817065
          </a>
        </p>
        <p>
          <b>Location:</b> Hyderabad, Telangana, India
        </p>
        <p className="muted pt-2">
          Support hours: Monday – Saturday, 10:00 AM – 7:00 PM IST (typical response within 1 business day).
        </p>
      </div>
    </main>
  );
}
