"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [isPlus, setIsPlus] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sb = supabaseBrowser();
    async function syncUser() {
      const { data } = await sb.auth.getUser();
      const user = data.user;
      setSignedIn(Boolean(user));
      if (user) {
        const { data: ents } = await sb
          .from("entitlements")
          .select("product_key")
          .eq("user_id", user.id)
          .eq("product_key", "plus_lifetime");
        setIsPlus(Boolean(ents && ents.length > 0));
      } else {
        setIsPlus(false);
      }
    }
    syncUser();
    const {
      data: { subscription },
    } = sb.auth.onAuthStateChange(() => {
      syncUser();
    });
    return () => subscription.unsubscribe();
  }, []);

  if (pathname?.startsWith("/p/")) return null;

  return (
    <header className="sticky top-0 z-40 border-b border-[#e5e8df] bg-[#f7f7f1]/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
        <div className="flex items-center gap-2">
          <Link href="/" className="text-2xl font-black tracking-tight text-[#17211d]">
            folioforge<span className="text-moss">.</span>
          </Link>
          {isPlus && (
            <span className="rounded-full bg-lime px-2.5 py-0.5 text-[11px] font-extrabold text-[#17211d]">
              PLUS
            </span>
          )}
        </div>

        <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors ${
                  active ? "text-moss underline underline-offset-4" : "text-[#546159] hover:text-[#17211d]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          {signedIn && (
            <Link
              href="/dashboard"
              className={`transition-colors ${
                pathname?.startsWith("/dashboard")
                  ? "text-moss underline underline-offset-4"
                  : "text-[#546159] hover:text-[#17211d]"
              }`}
            >
              Dashboard
            </Link>
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {signedIn ? (
            <>
              <Link
                href="/dashboard/new"
                className="rounded-full bg-lime px-4 py-2 text-xs font-bold text-[#17211d] hover:opacity-90"
              >
                + New portfolio
              </Link>
              <form action="/auth/signout" method="post">
                <button
                  type="submit"
                  className="bg-stone-200 px-4 py-2 text-xs !text-[#17211d]"
                >
                  Sign out
                </button>
              </form>
            </>
          ) : signedIn === false ? (
            <>
              <Link
                href="/login"
                className="px-3 py-2 text-sm font-semibold text-[#17211d] hover:text-moss"
              >
                Sign in
              </Link>
              <Link href="/signup" className="btn px-4 py-2 text-xs">
                Get started
              </Link>
            </>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="bg-stone-200 px-3.5 py-2 text-xs !text-[#17211d] md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#e5e8df] bg-[#f7f7f1] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-semibold">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={pathname === item.href ? "text-moss" : "text-[#17211d]"}
              >
                {item.label}
              </Link>
            ))}
            {signedIn ? (
              <>
                <Link href="/dashboard" onClick={() => setMenuOpen(false)}>
                  Dashboard
                </Link>
                <Link href="/dashboard/new" onClick={() => setMenuOpen(false)}>
                  + New portfolio
                </Link>
                <form action="/auth/signout" method="post">
                  <button type="submit" className="mt-1 w-full bg-stone-200 !text-[#17211d] text-xs">
                    Sign out
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setMenuOpen(false)}>
                  Sign in
                </Link>
                <Link href="/signup" onClick={() => setMenuOpen(false)} className="btn w-full text-xs">
                  Get started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
