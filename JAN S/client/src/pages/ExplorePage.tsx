import { useMemo, useState } from "react";
import { Bookmark, BookmarkCheck, ExternalLink, Filter, Search, ShieldCheck, Sparkles, UsersRound, X } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import { trpc } from "@/lib/trpc";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PageTitle } from "@/components/SiteLayout";

export type ExploreMode = "schemes" | "solutions" | "institutions" | "startups";
const meta: Record<ExploreMode, { eyebrow: string; title: string; description: string; singular: string }> = {
  schemes: { eyebrow: "Government discovery", title: "My Schemes", description: "Find government programmes relevant to community challenges in Jharkhand. Search by programme, beneficiary, category or source, then save useful schemes to your personal dashboard.", singular: "scheme" },
  solutions: { eyebrow: "Knowledge repository", title: "Existing Solutions", description: "See approaches that communities, institutions and implementation partners have documented so new teams can learn before reinventing.", singular: "solution" },
  institutions: { eyebrow: "Research ecosystem", title: "Research Institutions", description: "Explore publicly sourced institutions and research areas that can support validated community challenges. Filter by city, institution type, verification state or research keyword.", singular: "institution" },
  startups: { eyebrow: "Implementation ecosystem", title: "Startups & Industry", description: "Discover potential technology, prototyping, testing and field deployment capabilities. Public profiles are shown with their source status.", singular: "partner" },
};

type RecordLike = Record<string, unknown> & { id: number; name: string; verificationStatus: string };

export default function ExplorePage({ mode }: { mode: ExploreMode }) {
  const { data, isLoading, error } = trpc.repositories.data.useQuery();
  const { isAuthenticated } = useAuth();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [location, setLocation] = useState("all");
  const [verification, setVerification] = useState("all");
  const [sort, setSort] = useState("name");
  const m = meta[mode];
  const bookmarks = trpc.account.bookmarks.useQuery(undefined, { enabled: isAuthenticated && mode === "schemes" });
  const addBookmark = trpc.account.addBookmark.useMutation();
  const removeBookmark = trpc.account.removeBookmark.useMutation();
  const utils = trpc.useUtils();
  const source: RecordLike[] = useMemo(() => {
    if (!data) return [];
    if (mode === "schemes") return data.schemes as unknown as RecordLike[];
    if (mode === "solutions") return data.solutions as unknown as RecordLike[];
    if (mode === "institutions") return data.institutions as unknown as RecordLike[];
    return data.startups as unknown as RecordLike[];
  }, [data, mode]);
  const categories = useMemo(() => Array.from(new Set(source.map(item => String(item.category ?? item.sector ?? item.type ?? "")).filter(Boolean))).sort(), [source]);
  const locations = useMemo(() => Array.from(new Set(source.map(item => String(item.city ?? item.state ?? "")).filter(value => value && value !== "null"))).sort(), [source]);
  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return source.filter(item => {
      const itemCategory = String(item.category ?? item.sector ?? item.type ?? "");
      const itemLocation = String(item.city ?? item.state ?? "");
      const text = Object.values(item).filter(value => typeof value === "string" || typeof value === "number").join(" ").toLowerCase();
      return (!q || text.includes(q)) && (category === "all" || itemCategory === category) && (location === "all" || itemLocation === location) && (verification === "all" || item.verificationStatus === verification);
    }).sort((a, b) => sort === "name" ? a.name.localeCompare(b.name) : String(b.lastVerifiedAt ?? b.updatedAt ?? "").localeCompare(String(a.lastVerifiedAt ?? a.updatedAt ?? "")));
  }, [source, query, category, location, verification, sort]);
  const bookmarkIds = useMemo(() => new Set((bookmarks.data ?? []).map(item => item.scheme.id)), [bookmarks.data]);
  const activeFilterCount = [query, category !== "all" ? category : "", location !== "all" ? location : "", verification !== "all" ? verification : "", sort !== "name" ? sort : ""].filter(Boolean).length;
  const clearFilters = () => { setQuery(""); setCategory("all"); setLocation("all"); setVerification("all"); setSort("name"); };
  const toggleBookmark = (schemeId: number) => {
    if (!isAuthenticated) { startLogin(); return; }
    const mutation = bookmarkIds.has(schemeId) ? removeBookmark.mutateAsync({ schemeId }) : addBookmark.mutateAsync({ schemeId });
    void mutation.then(() => { void bookmarks.refetch(); void utils.account.dashboard.invalidate(); });
  };

  return <div className="container py-10 sm:py-14">
    <PageTitle eyebrow={m.eyebrow} title={m.title} description={m.description} action={<Badge variant="outline" className="border-[#c7dac5] bg-[#f2f8ef] px-3 py-2 text-[#557261]"><ShieldCheck className="mr-2 h-4 w-4" />Source-aware records</Badge>} />
    <div className="mb-8 rounded-2xl border border-[#dfe7dc] bg-white p-4 sm:p-5"><div className="flex flex-col gap-4 lg:flex-row lg:items-center"><div className="relative flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#91a196]" /><Input value={query} onChange={e => setQuery(e.target.value)} placeholder={`Search ${m.singular}s by name, category, beneficiary, research area or location…`} className="h-11 border-[#d4e0d3] bg-[#fbfcfa] pl-10" /></div><div className="flex items-center gap-2"><Filter className="h-4 w-4 text-[#81988a]" /><select value={category} onChange={e => setCategory(e.target.value)} className="h-11 min-w-40 rounded-lg border border-[#d4e0d3] bg-[#fbfcfa] px-3 text-sm text-[#315846] outline-none"><option value="all">All categories</option>{categories.map(item => <option key={item} value={item}>{item}</option>)}</select></div></div><div className="mt-3 grid gap-3 sm:grid-cols-3"><select value={location} onChange={e => setLocation(e.target.value)} className="h-10 rounded-lg border border-[#d4e0d3] bg-[#fbfcfa] px-3 text-sm text-[#315846] outline-none"><option value="all">All cities / locations</option>{locations.map(item => <option key={item} value={item}>{item}</option>)}</select><select value={verification} onChange={e => setVerification(e.target.value)} className="h-10 rounded-lg border border-[#d4e0d3] bg-[#fbfcfa] px-3 text-sm text-[#315846] outline-none"><option value="all">All verification states</option><option value="verified">Verified source</option><option value="pending">Pending verification</option><option value="outdated">Outdated</option></select><select value={sort} onChange={e => setSort(e.target.value)} className="h-10 rounded-lg border border-[#d4e0d3] bg-[#fbfcfa] px-3 text-sm text-[#315846] outline-none"><option value="name">Sort: name A–Z</option><option value="updated">Sort: recently verified</option></select></div><div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#91a196]"><span>{isLoading ? "Loading records…" : `${items.length} ${m.singular}${items.length === 1 ? "" : "s"} found`}{activeFilterCount > 0 ? ` · ${activeFilterCount} filter${activeFilterCount === 1 ? "" : "s"} active` : ""}</span><div className="flex items-center gap-3"><span className="hidden sm:inline">Search covers all published record fields.</span>{activeFilterCount > 0 && <button onClick={clearFilters} className="inline-flex items-center font-bold text-[#c66a32] hover:underline">Clear filters <X className="ml-1 h-3 w-3" /></button>}</div></div></div>
    {error && <div className="rounded-2xl bg-[#fff0ed] p-5 text-sm text-[#b54b3a]">We could not load the repository right now. Please refresh and try again.</div>}
    {isLoading ? <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="h-56 animate-pulse rounded-2xl bg-[#e6ede3]" />)}</div> : <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{items.map(item => { const title = item.name; const itemCategory = String(item.category ?? item.sector ?? item.type ?? "Jharkhand ecosystem"); const sourceName = String(item.sourceName ?? "Platform record"); const sourceUrl = String(item.sourceUrl ?? "#"); const saved = mode === "schemes" && bookmarkIds.has(item.id); return <Card key={item.id} className="group border-[#dfe7dc] bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"><CardContent className="flex h-full flex-col p-5"><div className="flex items-start justify-between gap-3"><Badge className="bg-[#edf4e9] text-[#557261] hover:bg-[#edf4e9]">{itemCategory}</Badge><span className={`text-[10px] font-black uppercase tracking-wider ${item.verificationStatus === "verified" ? "text-[#5d8c55]" : "text-[#b17b43]"}`}>{item.verificationStatus === "verified" ? "Verified source" : item.verificationStatus === "outdated" ? "Outdated" : "Pending verification"}</span></div><h2 className="mt-5 text-xl font-black leading-snug text-[#17352b]">{title}</h2>{mode === "schemes" && <><p className="mt-2 text-sm leading-6 text-[#71847a]">{String(item.summary)}</p><div className="mt-4 rounded-xl bg-[#fff9f1] p-3 text-xs leading-5 text-[#7f6b55]"><span className="font-bold">AI note:</span> Relevant signals may exist for this problem type. Verify eligibility and official details.</div></>}{mode === "solutions" && <><p className="mt-2 text-sm leading-6 text-[#71847a]">{String(item.description)}</p><div className="mt-4 text-xs font-semibold text-[#557261]">Technology: {String(item.technology)}</div><div className="mt-1 text-xs text-[#81988a]">Implemented at: {String(item.implementedAt)}</div></>}{mode === "institutions" && <><div className="mt-2 text-xs font-bold uppercase tracking-wider text-[#81988a]">{String(item.city)}, {String(item.state)}</div><p className="mt-3 text-sm leading-6 text-[#71847a]">{String(item.researchAreas)}</p><div className="mt-4 flex flex-wrap gap-1.5">{String(item.departments ?? "Research departments").split(";").slice(0, 3).map(d => <Badge key={d} variant="outline" className="border-[#d7e2d5] text-[10px] font-medium text-[#71847a]">{d.trim()}</Badge>)}</div></>}{mode === "startups" && <><div className="mt-2 text-xs font-bold uppercase tracking-wider text-[#81988a]">{String(item.city)} • {String(item.sector)}</div><p className="mt-3 text-sm leading-6 text-[#71847a]">{String(item.service)}</p><div className="mt-4 text-xs font-semibold text-[#557261]">Capabilities: {String(item.capabilities)}</div></>}<div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#edf1eb] pt-5"><span className="flex items-center gap-1.5 text-[10px] font-semibold text-[#91a196]"><ShieldCheck className="h-3.5 w-3.5 text-[#5d8c55]" />{sourceName}</span><div className="flex items-center gap-3">{mode === "schemes" && <button onClick={() => toggleBookmark(item.id)} aria-label={saved ? `Remove ${title} bookmark` : `Bookmark ${title}`} className={`inline-flex items-center gap-1 text-xs font-bold transition ${saved ? "text-[#5d8c55]" : "text-[#71847a] hover:text-[#c66a32]"}`}>{saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}{saved ? "Saved" : "Save"}</button>}{sourceUrl !== "#" && <a href={sourceUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs font-bold text-[#c66a32] hover:underline">Source <ExternalLink className="h-3 w-3" /></a>}</div></div></CardContent></Card>; })}</div>}
    {!isLoading && items.length === 0 && <div className="mt-6 rounded-2xl border border-dashed border-[#c7dac5] bg-[#f3f8f0] p-10 text-center"><Sparkles className="mx-auto h-8 w-8 text-[#a6c09f]" /><h3 className="mt-4 font-black text-[#315846]">No {m.singular}s match those filters</h3><p className="mt-2 text-sm text-[#71847a]">Try a broader keyword, another location or clear the filters.</p><Button onClick={clearFilters} variant="outline" className="mt-5 rounded-full border-[#b8ccb9] text-[#315846]">Clear filters</Button></div>}
    <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#123d2f] p-6 text-[#e7f0e2] sm:flex-row sm:items-center"><div className="flex items-start gap-3"><UsersRound className="mt-1 h-5 w-5 shrink-0 text-[#d8ead2]" /><div><div className="font-black">Looking for a match to a specific community challenge?</div><div className="mt-1 text-sm text-[#b9ccb9]">Submit the problem and Samadhan AI will explain potential fit across the ecosystem.</div></div></div><Link href="/report"><Button className="rounded-full bg-[#e0a13b] font-bold text-[#17352b] hover:bg-[#efb85b]">Report a problem</Button></Link></div>
  </div>;
}
