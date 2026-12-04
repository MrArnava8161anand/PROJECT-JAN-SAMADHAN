import { useEffect, useMemo, useState } from "react";
import { Building2, CheckCircle2, Factory, Mail, Plus, RefreshCw, UsersRound, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";

type PartnerType = "institution" | "department" | "startup";
type PartnerDraft = { partnerType: PartnerType; institutionId?: number; departmentId?: number; startupId?: number; role: string };

type CollaborationEditorProps = { projectId: number };

function partnerLabel(item: { collaboration: { partnerType: string; institutionId?: number | null; departmentId?: number | null; startupId?: number | null; removedAt?: Date | null }; institution?: { name?: string } | null; department?: { name?: string } | null; startup?: { name?: string } | null }) {
  return item.institution?.name || item.department?.name || item.startup?.name || `${item.collaboration.partnerType} partner`;
}

export default function CollaborationEditor({ projectId }: CollaborationEditorProps) {
  const details = trpc.collaboration.details.useQuery({ projectId });
  const save = trpc.collaboration.save.useMutation();
  const [partnerType, setPartnerType] = useState<PartnerType>("institution");
  const [institutionQuery, setInstitutionQuery] = useState("");
  const [startupQuery, setStartupQuery] = useState("");
  const [institutionId, setInstitutionId] = useState<number>();
  const [departmentId, setDepartmentId] = useState<number>();
  const [startupId, setStartupId] = useState<number>();
  const [role, setRole] = useState("");
  const [reason, setReason] = useState("");
  const [partners, setPartners] = useState<PartnerDraft[]>([]);

  const institutions = trpc.catalog.institutions.useQuery({ query: institutionQuery || undefined, limit: 40, offset: 0 }, { enabled: partnerType !== "startup" });
  const departments = trpc.catalog.departments.useQuery({ institutionId: institutionId ?? 0 }, { enabled: partnerType === "department" && Boolean(institutionId) });
  const contacts = trpc.catalog.departmentContacts.useQuery({ departmentId: departmentId ?? 0 }, { enabled: Boolean(departmentId) });
  const startups = trpc.catalog.startups.useQuery({ query: startupQuery || undefined, limit: 40, offset: 0 }, { enabled: partnerType === "startup" });

  useEffect(() => {
    const active = details.data?.collaborations.filter(item => !item.collaboration.removedAt).map(item => ({
      partnerType: item.collaboration.partnerType as PartnerType,
      institutionId: item.collaboration.institutionId ?? undefined,
      departmentId: item.collaboration.departmentId ?? undefined,
      startupId: item.collaboration.startupId ?? undefined,
      role: item.collaboration.role,
    })) ?? [];
    setPartners(active);
  }, [projectId, details.data?.collaborations]);

  const selectedInstitution = useMemo(() => institutions.data?.items.find(item => item.id === institutionId), [institutions.data?.items, institutionId]);
  const selectedStartup = useMemo(() => startups.data?.items.find(item => item.id === startupId), [startups.data?.items, startupId]);
  const selectedDepartment = useMemo(() => departments.data?.find(item => item.id === departmentId), [departments.data, departmentId]);

  const addPartner = () => {
    const draft: PartnerDraft = partnerType === "institution"
      ? { partnerType, institutionId, role: role.trim() }
      : partnerType === "department"
        ? { partnerType, institutionId, departmentId, role: role.trim() }
        : { partnerType, startupId, role: role.trim() };
    const valid = Boolean(draft.role) && (partnerType === "institution" ? Boolean(draft.institutionId) : partnerType === "department" ? Boolean(draft.institutionId && draft.departmentId) : Boolean(draft.startupId));
    if (!valid) return;
    const key = `${draft.partnerType}:${draft.institutionId ?? 0}:${draft.departmentId ?? 0}:${draft.startupId ?? 0}`;
    if (partners.some(item => `${item.partnerType}:${item.institutionId ?? 0}:${item.departmentId ?? 0}:${item.startupId ?? 0}` === key)) return;
    setPartners(current => [...current, draft]);
    setRole("");
    setInstitutionId(undefined);
    setDepartmentId(undefined);
    setStartupId(undefined);
  };

  const savePartners = async () => {
    if (!partners.length) return;
    await save.mutateAsync({ projectId, collaborators: partners, reason: reason.trim() || undefined });
    setReason("");
    await details.refetch();
  };

  return <Card className="mt-6 border-[#dfe7dc] bg-[#f7faf5]">
    <CardHeader>
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <CardTitle className="flex items-center gap-2 text-xl text-[#315846]"><UsersRound className="h-5 w-5 text-[#5d8c55]" />Collaborative delivery team</CardTitle>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-[#71847a]">Choose live records from the repository. Every save is permission-checked and written to the project timeline, audit trail and notification centre.</p>
        </div>
        <Badge variant="outline" className="w-fit border-[#c7dac5] bg-white text-[#557261]">{partners.length} selected</Badge>
      </div>
    </CardHeader>
    <CardContent>
      <div className="grid gap-3 rounded-2xl border border-[#dfe7dc] bg-white p-4 lg:grid-cols-[auto_1fr_1fr_auto] lg:items-end">
        <div>
          <label className="mb-2 block text-xs font-black uppercase tracking-wider text-[#81988a]">Partner type</label>
          <div className="flex gap-1 rounded-xl bg-[#edf4e9] p-1">
            {(["institution", "department", "startup"] as PartnerType[]).map(item => <button key={item} type="button" onClick={() => { setPartnerType(item); setInstitutionId(undefined); setDepartmentId(undefined); setStartupId(undefined); }} className={`rounded-lg px-3 py-2 text-xs font-bold capitalize transition-colors ${partnerType === item ? "bg-[#123d2f] text-white" : "text-[#557261] hover:bg-white"}`}>{item}</button>)}
          </div>
        </div>
        <div>
          <label className="mb-2 block text-xs font-black uppercase tracking-wider text-[#81988a]">{partnerType === "startup" ? "Search startup or sector" : "Search institution"}</label>
          <Input value={partnerType === "startup" ? startupQuery : institutionQuery} onChange={event => partnerType === "startup" ? setStartupQuery(event.target.value) : setInstitutionQuery(event.target.value)} placeholder="Type a name, city, sector…" className="border-[#d4e0d3] bg-[#fbfcfa]" />
          {partnerType !== "startup" ? <select value={institutionId ?? ""} onChange={event => { setInstitutionId(event.target.value ? Number(event.target.value) : undefined); setDepartmentId(undefined); }} className="mt-2 h-10 w-full rounded-lg border border-[#d4e0d3] bg-[#fbfcfa] px-3 text-sm text-[#315846] outline-none"><option value="">Select institution</option>{institutions.data?.items.map(item => <option key={item.id} value={item.id}>{item.name} · {item.city}</option>)}</select> : <select value={startupId ?? ""} onChange={event => setStartupId(event.target.value ? Number(event.target.value) : undefined)} className="mt-2 h-10 w-full rounded-lg border border-[#d4e0d3] bg-[#fbfcfa] px-3 text-sm text-[#315846] outline-none"><option value="">Select startup / industry partner</option>{startups.data?.items.map(item => <option key={item.id} value={item.id}>{item.name} · {item.city}</option>)}</select>}
        </div>
        <div>
          <label className="mb-2 block text-xs font-black uppercase tracking-wider text-[#81988a]">Role in delivery</label>
          {partnerType === "department" ? <select value={departmentId ?? ""} onChange={event => setDepartmentId(event.target.value ? Number(event.target.value) : undefined)} disabled={!institutionId} className="h-10 w-full rounded-lg border border-[#d4e0d3] bg-[#fbfcfa] px-3 text-sm text-[#315846] outline-none"><option value="">Select department</option>{departments.data?.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select> : <Input value={role} onChange={event => setRole(event.target.value)} placeholder={partnerType === "startup" ? "e.g. Field implementation partner" : "e.g. Research lead"} className="border-[#d4e0d3] bg-[#fbfcfa]" />}
          {partnerType === "department" && <Input value={role} onChange={event => setRole(event.target.value)} placeholder="e.g. Technical validation" className="mt-2 border-[#d4e0d3] bg-[#fbfcfa]" />}
        </div>
        <Button type="button" onClick={addPartner} className="rounded-full bg-[#526b86] text-white hover:bg-[#405875]"><Plus className="mr-2 h-4 w-4" />Add</Button>
      </div>

      {(selectedInstitution || selectedStartup || selectedDepartment) && <div className="mt-3 rounded-xl border border-[#e4d4b7] bg-[#fff9f1] p-4 text-xs leading-5 text-[#7f6b55]">{selectedInstitution && <><strong>{selectedInstitution.name}</strong> · {selectedInstitution.city}, {selectedInstitution.state}. Source: {selectedInstitution.sourceName}. Verification: {selectedInstitution.verificationStatus}.</>}{selectedStartup && <><strong>{selectedStartup.name}</strong> · {selectedStartup.sector}, {selectedStartup.city}. Source: {selectedStartup.sourceName}. Verification: {selectedStartup.verificationStatus}.</>}{selectedDepartment && <><strong>{selectedDepartment.name}</strong> · {selectedDepartment.researchAreas || "Research area not stated."}.{contacts.data?.length ? <span className="mt-2 block">Contacts: {contacts.data.map(contact => `${contact.name}${contact.email ? ` (${contact.email})` : ""}`).join("; ")}</span> : <span className="mt-2 block">No verified public department contact is recorded.</span>}</>}</div>}

      <div className="mt-4 space-y-2">{partners.map(item => <div key={`${item.partnerType}:${item.institutionId ?? 0}:${item.departmentId ?? 0}:${item.startupId ?? 0}`} className="flex items-center justify-between gap-3 rounded-xl bg-white p-3"><div className="flex min-w-0 items-center gap-3"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf4e9] text-[#5d8c55]">{item.partnerType === "startup" ? <Factory className="h-4 w-4" /> : item.partnerType === "department" ? <UsersRound className="h-4 w-4" /> : <Building2 className="h-4 w-4" />}</div><div className="min-w-0"><div className="truncate text-sm font-black text-[#315846]">{details.data?.collaborations.find(row => row.collaboration.institutionId === item.institutionId && row.collaboration.departmentId === item.departmentId && row.collaboration.startupId === item.startupId && !row.collaboration.removedAt) ? partnerLabel(details.data.collaborations.find(row => row.collaboration.institutionId === item.institutionId && row.collaboration.departmentId === item.departmentId && row.collaboration.startupId === item.startupId && !row.collaboration.removedAt)!) : item.partnerType === "startup" ? startups.data?.items.find(row => row.id === item.startupId)?.name : item.partnerType === "department" ? departments.data?.find(row => row.id === item.departmentId)?.name : institutions.data?.items.find(row => row.id === item.institutionId)?.name || "Selected partner"}</div><div className="text-xs text-[#81988a]">{item.partnerType} · {item.role}</div></div></div><button type="button" onClick={() => setPartners(current => current.filter(candidate => candidate !== item))} className="rounded-full p-2 text-[#91a196] hover:bg-[#fff0ed] hover:text-[#b54b3a]" aria-label="Remove selected partner"><X className="h-4 w-4" /></button></div>)}</div>
      <Textarea value={reason} onChange={event => setReason(event.target.value)} placeholder="Optional change note for the audit trail, e.g. partner confirmed after review" className="mt-4 min-h-20 border-[#d4e0d3] bg-white" />
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center"><Button type="button" disabled={save.isPending || !partners.length} onClick={() => void savePartners()} className="rounded-full bg-[#123d2f] text-white hover:bg-[#1d5b43]"><CheckCircle2 className="mr-2 h-4 w-4" />{save.isPending ? "Saving collaboration…" : "Save collaboration"}</Button>{details.isFetching && <span className="flex items-center gap-2 text-xs text-[#81988a]"><RefreshCw className="h-3.5 w-3.5 animate-spin" />Refreshing live records</span>}{save.isSuccess && <span className="text-xs font-bold text-[#5d8c55]">Saved to timeline, audit and notifications.</span>}{save.error && <span className="text-xs font-semibold text-[#b54b3a]">{save.error.message}</span>}</div>
      {details.data?.collaborations.some(item => item.collaboration.removedAt) && <div className="mt-5 border-t border-[#e5ebe3] pt-4 text-xs text-[#81988a]"><div className="font-black uppercase tracking-wider text-[#91a196]">Collaboration history</div>{details.data.collaborations.filter(item => item.collaboration.removedAt).slice(0, 4).map(item => <div key={item.collaboration.id} className="mt-2 flex items-center gap-2"><Mail className="h-3.5 w-3.5" />Removed: {partnerLabel(item)} · {item.collaboration.removedReason || "Reassigned"}</div>)}</div>}
    </CardContent>
  </Card>;
}
