"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/p/")) return null;

  return (
    <footer className="mt-20 border-t border-[#e5e8df] bg-[#f2f2ea] py-10 text-sm text-[#59645c]">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="text-lg font-black text-[#17211d]">
            folioforge<span className="text-moss">.</span>
          </Link>
          <div className="flex flex-wrap gap-5 font-medium">
            <Link href="/" className="hover:text-[#17211d]">Home</Link>
            <Link href="/pricing" className="hover:text-[#17211d]">Pricing</Link>
            <Link href="/about" className="hover:text-[#17211d]">About</Link>
            <Link href="/contact" className="hover:text-[#17211d]">Contact</Link>
            <Link href="/dashboard" className="hover:text-[#17211d]">Dashboard</Link>
            <Link href="/privacy" className="hover:text-[#17211d]">Privacy</Link>
            <Link href="/terms" className="hover:text-[#17211d]">Terms</Link>
            <Link href="/refunds" className="hover:text-[#17211d]">Refunds</Link>
          </div>
        </div>
        <p className="mt-6 text-xs text-[#66736a]">
          © {new Date().getFullYear()} FolioForge · Operated by Kagitha Lokesh · Hyderabad, Telangana, India.
        </p>
      </div>
    </footer>
  );
}
