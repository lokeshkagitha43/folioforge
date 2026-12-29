export default function Privacy() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-4xl font-black">Privacy Policy</h1>
      <p className="muted mt-2 text-sm">Effective date: 29 December 2026</p>

      <div className="card mt-8 space-y-6 text-sm leading-7 text-[#39453e]">
        <section>
          <h2 className="text-lg font-bold text-[#17211d]">1. Data collected</h2>
          <p className="mt-1">
            We collect your account email, portfolio content you submit (name, bio, skills, projects, and contact details), and service or payment records needed to operate your account.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#17211d]">2. Use and sharing</h2>
          <p className="mt-1">
            We use data to provide portfolio hosting, account support, payment processing, security, and legal compliance. Supabase provides authentication and database infrastructure, and Razorpay processes payments under their applicable terms. We do not sell your personal information.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#17211d]">3. Public portfolios</h2>
          <p className="mt-1">
            When you publish a portfolio, the details you include on that portfolio page become publicly accessible at your shareable URL. Please do not publish sensitive personal documents.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#17211d]">4. Retention and rights</h2>
          <p className="mt-1">
            Data is retained as needed for service delivery and legal obligations. You may contact us to request access, correction, or deletion of your account data.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#17211d]">5. Contact</h2>
          <p className="mt-1">
            FolioForge (operated by Kagitha Lokesh, Hyderabad, Telangana, India) —{" "}
            <a href="mailto:kagithalokesh8@gmail.com" className="text-moss underline">
              kagithalokesh8@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
