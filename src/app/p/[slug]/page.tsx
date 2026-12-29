import { notFound } from "next/navigation";
import { getTheme } from "@/lib/themes";
import { supabaseServer } from "@/lib/supabase/server";

export default async function Public({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { data: p } = await (await supabaseServer())
    .from("portfolios")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();

  if (!p) notFound();

  const theme = getTheme(p.theme);

  return (
    <div className={`min-h-screen ${theme.pageClass}`}>
      <main className="mx-auto max-w-3xl px-6 py-16">
        <a className={`font-black ${theme.accentClass}`} href="/">
          folioforge.
        </a>
        {p.location && (
          <p className={`mt-16 text-xs font-bold uppercase tracking-widest ${theme.accentClass}`}>
            {p.location}
          </p>
        )}
        <h1 className="mt-4 text-5xl font-black sm:text-6xl">{p.name}</h1>
        {p.headline && (
          <h2 className={`mt-3 text-2xl ${theme.mutedClass}`}>{p.headline}</h2>
        )}
        {p.bio && (
          <p className={`mt-8 whitespace-pre-wrap text-lg leading-8 ${theme.mutedClass}`}>
            {p.bio}
          </p>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          {p.email && (
            <a className={`btn ${theme.btnClass}`} href={`mailto:${p.email}`}>
              Contact me
            </a>
          )}
          {p.website && (
            <a
              className={`btn ${theme.cardClass} !text-current`}
              href={p.website}
              target="_blank"
              rel="noreferrer"
            >
              Website ↗
            </a>
          )}
        </div>

        {(p.projects ?? []).length > 0 && (
          <>
            <h3 className="mt-16 text-2xl font-black">Selected projects</h3>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {(p.projects ?? []).map((x: any, i: number) => (
                <article className={`rounded-[20px] p-6 ${theme.cardClass}`} key={i}>
                  <h4 className="text-xl font-bold">{x.title}</h4>
                  <p className={`mt-2 text-sm ${theme.mutedClass}`}>{x.description}</p>
                  {x.url && (
                    <a
                      className={`mt-3 inline-block text-sm font-semibold underline ${theme.accentClass}`}
                      href={x.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View project ↗
                    </a>
                  )}
                </article>
              ))}
            </div>
          </>
        )}

        {(p.skills ?? []).length > 0 && (
          <>
            <h3 className="mt-12 font-bold">Skills</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {(p.skills ?? []).map((s: string) => (
                <span
                  className={`rounded-full px-4 py-2 text-sm font-medium ${theme.pillClass}`}
                  key={s}
                >
                  {s}
                </span>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
