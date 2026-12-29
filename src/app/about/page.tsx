import Link from "next/link";

export default function About() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-4xl font-black sm:text-5xl">About FolioForge</h1>
      <p className="muted mt-4 text-lg leading-8">
        FolioForge is a portfolio publishing tool designed to help developers, designers, and creators present their skills, projects, and professional story in a clean, shareable format.
      </p>

      <section className="card mt-8 space-y-3 text-sm leading-6 text-[#39453e]">
        <h2 className="text-xl font-bold text-[#17211d]">Business details</h2>
        <p><strong>Service:</strong> FolioForge Portfolio Builder</p>
        <p><strong>Operated by:</strong> Kagitha Lokesh</p>
        <p><strong>Location:</strong> Hyderabad, Telangana, India</p>
        <p>
          <strong>Support Email:</strong>{" "}
          <a href="mailto:kagithalokesh8@gmail.com" className="text-moss underline">
            kagithalokesh8@gmail.com
          </a>
        </p>
        <p className="pt-2">
          Have questions? <Link href="/contact" className="text-moss font-semibold underline">Contact support</Link> or view <Link href="/pricing" className="text-moss font-semibold underline">Pricing</Link>.
        </p>
      </section>
    </main>
  );
}
