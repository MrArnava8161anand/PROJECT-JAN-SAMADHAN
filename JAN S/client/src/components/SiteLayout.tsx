import { Link, useLocation } from "wouter";
import { Bell, CircleHelp, Globe2, LogIn, Menu, Search, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";

const mainLinks = [
  { href: "/", labelKey: "home" }, { href: "/report", labelKey: "report" }, { href: "/problems", labelKey: "challenges" },
  { href: "/schemes", labelKey: "schemes" }, { href: "/solutions", labelKey: "solutions" }, { href: "/institutions", labelKey: "research" },
  { href: "/startups", labelKey: "industry" }, { href: "/map", labelKey: "map" }, { href: "/projects", labelKey: "projects" }, { href: "/impact", labelKey: "impact" },
];

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const [location, navigate] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { user, isAuthenticated, logout } = useAuth();
  const { t, language, setLanguage } = useLanguage();
  const notifications = trpc.notifications.list.useQuery(undefined, { enabled: isAuthenticated });
  const unread = notifications.data?.filter(n => !n.isRead).length ?? 0;

  const runSearch = (event: React.FormEvent) => {
    event.preventDefault();
    if (query.trim()) navigate(`/search?query=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="min-h-screen bg-[#f6f7f3] text-[#17352b]">
      <div className="bg-[#123d2f] px-4 py-2 text-center text-xs font-medium tracking-wide text-[#dfeadf]">
        <span>JAN-SAMADHAN</span><span className="mx-2 text-[#86b792]">•</span><span>{t("fromProblems")}</span>
      </div>
      <header className="sticky top-0 z-40 border-b border-[#dfe7dc] bg-[#f6f7f3]/95 backdrop-blur">
        <div className="container flex min-h-[74px] items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
            <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-[#d8ead2] text-[#123d2f] shadow-sm">
              <span className="text-2xl font-black">ज</span><span className="absolute bottom-1 right-1 h-2 w-2 rounded-full bg-[#e0a13b]" />
            </div>
            <div className="hidden sm:block"><div className="text-sm font-black tracking-[0.22em] text-[#123d2f]">JAN-SAMADHAN</div><div className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#6d8176]">Jharkhand civic innovation network</div></div>
          </Link>
          <nav className="hidden items-center gap-5 xl:flex">
            {mainLinks.slice(0, 7).map(link => <Link key={link.href} href={link.href} className={cn("text-sm font-semibold transition-colors hover:text-[#c66a32]", location === link.href ? "text-[#c66a32]" : "text-[#456356]")}>{t(link.labelKey)}</Link>)}
          </nav>
          <div className="flex items-center gap-2">
            <form onSubmit={runSearch} className="hidden items-center rounded-full border border-[#d8e2d7] bg-white px-3 py-2 lg:flex">
              <Search className="mr-2 h-4 w-4 text-[#81988a]" /><input value={query} onChange={e => setQuery(e.target.value)} placeholder={t("search")} className="w-44 bg-transparent text-sm outline-none placeholder:text-[#9aa99f]" />
            </form>
            {isAuthenticated ? <>
              <Link href="/notifications" aria-label={t("notifications")} className="relative hidden rounded-full p-2 text-[#456356] hover:bg-white md:block"><Bell className="h-5 w-5" />{unread > 0 && <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#c66a32] px-1 text-[9px] font-bold text-white">{unread}</span>}</Link>
              <Link href="/my-dashboard" className="hidden items-center gap-2 rounded-full border border-[#d8e2d7] bg-white py-1.5 pl-1.5 pr-3 text-sm font-bold text-[#234c3b] sm:flex"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#d8ead2] text-xs">{(user?.name || "J").slice(0, 1).toUpperCase()}</span><span className="max-w-24 truncate">{user?.name || "My dashboard"}</span></Link>
              <button onClick={() => void logout()} className="hidden text-xs font-semibold text-[#6d8176] hover:text-[#c66a32] md:block">{t("signOut")}</button>
            </> : <Button onClick={() => startLogin()} size="sm" className="hidden rounded-full bg-[#123d2f] px-4 text-white hover:bg-[#1c5842] sm:inline-flex"><LogIn className="mr-2 h-4 w-4" />{t("signIn")}</Button>}
            <button aria-label="Switch language" onClick={() => setLanguage(language === "en" ? "hi" : "en")} className="hidden items-center gap-1 rounded-full border border-[#d8e2d7] bg-white px-2.5 py-1.5 text-xs font-bold text-[#456356] transition hover:border-[#b8ccb9] sm:flex"><Globe2 className="h-4 w-4" />{language === "en" ? "हिन्दी" : "English"}</button>
            <button aria-label="Toggle navigation" onClick={() => setMenuOpen(v => !v)} className="rounded-full p-2 text-[#315846] hover:bg-white xl:hidden">{menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
          </div>
        </div>
        {menuOpen && <div className="border-t border-[#dfe7dc] bg-[#f6f7f3] px-4 py-4 xl:hidden"><div className="container grid gap-2 sm:grid-cols-2">{mainLinks.map(link => <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className={cn("rounded-xl px-3 py-3 text-sm font-semibold", location === link.href ? "bg-[#d8ead2] text-[#123d2f]" : "text-[#456356] hover:bg-white")}>{t(link.labelKey)}</Link>)}{isAuthenticated ? <><Link href="/my-dashboard" onClick={() => setMenuOpen(false)} className="rounded-xl bg-[#d8ead2] px-3 py-3 text-sm font-semibold text-[#123d2f]">My dashboard</Link><Link href="/notifications" onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-3 text-sm font-semibold text-[#456356]">{t("notifications")} {unread > 0 && <Badge className="ml-2 bg-[#c66a32]">{unread}</Badge>}</Link></> : <button onClick={() => startLogin()} className="rounded-xl px-3 py-3 text-left text-sm font-semibold text-[#c66a32]">{t("signIn")} {t("report")}</button>}<button onClick={() => setLanguage(language === "en" ? "hi" : "en")} className="rounded-xl px-3 py-3 text-left text-sm font-semibold text-[#315846]"><Globe2 className="mr-2 inline h-4 w-4" />{language === "en" ? "हिन्दी" : "English"}</button>{user?.role === "admin" && <Link href="/admin" onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-3 text-sm font-semibold text-[#c66a32]">{t("admin")} {t("dashboard")}</Link>}</div></div>}
      </header>
      <main>{children}</main>
      <footer className="mt-20 border-t border-[#dfe7dc] bg-[#edf2e9]">
        <div className="container grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div><div className="mb-3 flex items-center gap-2"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#123d2f] text-lg font-black text-[#d8ead2]">ज</div><span className="font-black tracking-[0.16em] text-[#123d2f]">JAN-SAMADHAN</span></div><p className="max-w-sm text-sm leading-6 text-[#5e7668]">A trusted bridge between community evidence, public institutions, research, implementation partners and measurable impact.</p><div className="mt-4 flex flex-wrap gap-2"><Badge variant="outline" className="border-[#bed2bc] text-[#557261]">Jharkhand-first</Badge><Badge variant="outline" className="border-[#bed2bc] text-[#557261]">Human-validated</Badge><Badge variant="outline" className="border-[#bed2bc] text-[#557261]">Open evidence</Badge></div></div>
          <div><h3 className="mb-4 text-sm font-black uppercase tracking-[0.14em] text-[#315846]">Explore</h3><div className="grid gap-3 text-sm text-[#5e7668]"><Link href="/report" className="hover:text-[#c66a32]">Report a problem</Link><Link href="/schemes" className="hover:text-[#c66a32]">Government schemes</Link><Link href="/solutions" className="hover:text-[#c66a32]">Existing solutions</Link><Link href="/map" className="hover:text-[#c66a32]">Community challenge map</Link></div></div>
          <div><h3 className="mb-4 text-sm font-black uppercase tracking-[0.14em] text-[#315846]">Participate</h3><div className="grid gap-3 text-sm text-[#5e7668]"><Link href="/institutions" className="hover:text-[#c66a32]">Research institutions</Link><Link href="/startups" className="hover:text-[#c66a32]">Startups & industry</Link><Link href="/projects" className="hover:text-[#c66a32]">Active projects</Link><Link href="/recognition" className="hover:text-[#c66a32]">Recognition centre</Link><Link href="/certificates/verify" className="hover:text-[#c66a32]">Verify a certificate</Link><Link href="/impact" className="hover:text-[#c66a32]">Impact dashboard</Link></div></div>
          <div><h3 className="mb-4 flex items-center gap-2 text-sm font-black uppercase tracking-[0.14em] text-[#315846]"><CircleHelp className="h-4 w-4" /> {t("help")}</h3><div className="grid gap-3 text-sm text-[#5e7668]"><p>{t("report")}?</p><Link href="/help" className="font-bold text-[#c66a32] hover:underline">Read the guide →</Link><p className="pt-2 text-xs leading-5">Official contacts are admin-managed and should be verified before use. Scheme recommendations are advisory.</p></div></div>
        </div>
        <div className="border-t border-[#d7e2d5] py-4"><div className="container flex flex-col justify-between gap-2 text-xs text-[#809286] sm:flex-row"><span>© 2026 JAN-SAMADHAN • Public-interest innovation infrastructure</span><span>Built for citizens, Panchayats, universities, NGOs and implementation partners</span></div></div>
      </footer>
    </div>
  );
}

export function PageTitle({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: React.ReactNode }) {
  return <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><div className="mb-3 flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-[#c66a32]"><Sparkles className="h-4 w-4" />{eyebrow}</div><h1 className="max-w-3xl text-3xl font-black tracking-tight text-[#17352b] sm:text-4xl">{title}</h1><p className="mt-3 max-w-2xl text-base leading-7 text-[#5e7668]">{description}</p></div>{action}</div>;
}

export function SectionKicker({ children }: { children: React.ReactNode }) { return <div className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-[#c66a32]"><span className="h-2 w-2 rounded-full bg-[#e0a13b]" />{children}</div>; }
