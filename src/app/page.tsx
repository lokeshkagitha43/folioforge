import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <section className="grid gap-10 py-14 md:grid-cols-2 md:items-center">
        <div>
          <span className="rounded-full bg-lime px-4 py-2 text-xs font-bold text-[#17211d]">
            YOUR WORK, BEAUTIFULLY PRESENTED
          </span>
          <h1 className="mt-8 text-5xl font-black leading-tight sm:text-6xl">
            A portfolio that feels <span className="text-moss">like you.</span>
          </h1>
          <p className="muted mt-6 text-lg leading-8">
            Showcase your projects, skills and story in one simple, shareable page. No design experience required.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn" href="/signup">
              Create your portfolio →
            </Link>
            <Link
              className="btn bg-white !text-[#17211d] border border-[#d8ddd5]"
              href="/pricing"
            >
              View pricing
            </Link>
          </div>
        </div>

        <div className="card rotate-1 shadow-xl">
          <p className="text-xs font-bold text-moss">PORTFOLIO PREVIEW</p>
          <div className="my-6 h-16 w-16 rounded-2xl bg-lime" />
          <h2 className="text-4xl font-black">Alex Morgan</h2>
          <p className="muted mt-2">
            Designer &amp; creator building thoughtful digital experiences.
          </p>
          <div className="mt-7 grid grid-cols-2 gap-3">
            <div className="h-24 rounded-xl bg-stone-100 p-3 text-xs font-bold">
              01 / BRAND
            </div>
            <div className="h-24 rounded-xl bg-green-100 p-3 text-xs font-bold">
              02 / WEB
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          "Create your account",
          "Add your story and projects",
          "Publish and share your link",
        ].map((x, i) => (
          <div className="card" key={x}>
            <b className="text-moss">0{i + 1}</b>
            <h3 className="mt-4 text-xl font-bold">{x}</h3>
          </div>
        ))}
      </section>
    </main>
  );
}
