import { and, asc, desc, eq, isNull, like, or } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { ENV } from "./_core/env";
import {
  InsertUser, User, users, problems, problemAttachments, institutions, startups, schemes, solutions, projects,
  projectMembers, projectMilestones, projectStageUpdates, lifecycleEvents, problemImpactMetrics, projectImpactMetrics,
  auditLogs, notifications, activities, recognitionRewards, recognitionAwards, certificates, fileUploadSessions, fileChunks,
  aiChatSessions, aiChatMessages, departments, departmentContacts, problemAssignments, importBatches, importRecords,
  emailNotifications, verificationReviews, solvedReports, schemeBookmarks, projectCollaborators,
} from "../drizzle/schema";

let _db: ReturnType<typeof drizzle> | null = null;
let seedPromise: Promise<void> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try { _db = drizzle(process.env.DATABASE_URL); } catch (error) { console.warn("[Database] Failed to connect:", error); _db = null; }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) throw new Error("User openId is required for upsert");
  const db = await getDb();
  if (!db) return;
  const values: InsertUser = { openId: user.openId, name: user.name ?? null, email: user.email ?? null, loginMethod: user.loginMethod ?? null, language: user.language ?? "en", lastSignedIn: user.lastSignedIn ?? new Date() };
  const updateSet: Record<string, unknown> = { lastSignedIn: values.lastSignedIn };
  if (user.name !== undefined) updateSet.name = user.name;
  if (user.email !== undefined) updateSet.email = user.email;
  if (user.loginMethod !== undefined) updateSet.loginMethod = user.loginMethod;
  if (user.language !== undefined) updateSet.language = user.language;
  if (user.role !== undefined) { values.role = user.role; updateSet.role = user.role; }
  else if (user.openId === ENV.ownerOpenId) { values.role = "admin"; updateSet.role = "admin"; }
  await db.insert(users).values(values).onDuplicateKeyUpdate({ set: updateSet });
}

export async function getUserByOpenId(openId: string): Promise<User | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result[0];
}

const DEMO_SOURCE = "DEMO DATA — replace with verified official import";
const SCHEME_SOURCE = "https://www.myscheme.gov.in/search/state/Jharkhand";
const DST_SOURCE = "https://dst.gov.in/sites/default/files/ANNEXURE-I%20-List-of-Indian-institutions.pdf";
const DST_DIRECTORY_SOURCE = "https://dst.gov.in/document/reports/directory-rd-institutions-2025";
const NIDHI_SOURCE = "https://nidhi.dst.gov.in/document-category/programme-wise-tbi-lists/";
const STARTUP_SNAPSHOT_SOURCE = "https://www.startupindia.gov.in/content/dam/invest-india/Templates/public/ListofStartups_03112023.pdf";
const STARTUP_SOURCE = "https://www.startupindia.gov.in/content/sih/en/search.html/Jharkhand/Ranchi";

export async function ensureSeedData() {
  if (seedPromise) return seedPromise;
  seedPromise = (async () => {
    const db = await getDb();
    if (!db) return;
    const inst = await db.select({ id: institutions.id }).from(institutions).limit(1);
    if (inst.length === 0) {
      await db.insert(institutions).values([
        { name: "Birla Institute of Technology, Mesra", type: "University / Research Institution", state: "Jharkhand", city: "Ranchi", website: "https://www.bitmesra.ac.in", researchAreas: "Water engineering, civil infrastructure, IoT, environmental systems, rural technology", departments: "Civil Engineering; Computer Science; Electrical & Electronics", sourceUrl: DST_SOURCE, sourceName: "DST official institution list", verificationStatus: "verified" },
        { name: "National Institute of Technology Jamshedpur", type: "Institute of National Importance", state: "Jharkhand", city: "Jamshedpur", website: "https://www.nitjsr.ac.in", researchAreas: "Water resources, smart infrastructure, materials, energy, data systems", departments: "Civil Engineering; Computer Applications; Electrical Engineering", sourceUrl: DST_SOURCE, sourceName: "DST official institution list", verificationStatus: "verified" },
        { name: "Central University of Jharkhand", type: "Central University", state: "Jharkhand", city: "Ranchi", website: "https://cuj.ac.in", researchAreas: "Tribal studies, public health, environmental science, rural development", departments: "Environmental Science; Life Sciences; Social Sciences", sourceUrl: DST_SOURCE, sourceName: "DST official institution list", verificationStatus: "verified" },
      ]);
    }
    const startupRows = await db.select({ id: startups.id }).from(startups).limit(1);
    if (startupRows.length === 0) {
      await db.insert(startups).values([
        { name: "Jharkhand Innovation Network", sector: "Rural technology", industry: "Community infrastructure", city: "Ranchi", state: "Jharkhand", website: null, description: "Information not publicly available. Pending administrator verification from the Startup India source.", service: "Field prototyping and community deployment support for rural infrastructure challenges.", technology: "Information not publicly available.", expertise: "Information not publicly available.", capabilities: "Prototype; field testing; training; deployment", supportCapabilities: "Information not publicly available.", prototypeCapability: "Pending verification", hardwareCapability: "Information not publicly available.", softwareCapability: "Information not publicly available.", manufacturingCapability: "Information not publicly available.", testingCapability: "Field testing", deploymentCapability: "Pending verification", mentorshipCapability: "Information not publicly available.", fundingSupport: "Information not publicly available.", officialContact: "Information not publicly available.", sourceUrl: STARTUP_SOURCE, sourceName: "Startup India public directory", verificationStatus: "pending" },
        { name: "AquaSense Lab", sector: "Water technology", industry: "IoT and environmental monitoring", city: "Jamshedpur", state: "Jharkhand", website: null, description: "Information not publicly available. Pending administrator verification from the Startup India source.", service: "Low-cost water quality monitoring and sensor pilots.", technology: "Information not publicly available.", expertise: "Information not publicly available.", capabilities: "IoT; hardware; testing; technical mentorship", supportCapabilities: "Information not publicly available.", prototypeCapability: "Pending verification", hardwareCapability: "Pending verification", softwareCapability: "Information not publicly available.", manufacturingCapability: "Information not publicly available.", testingCapability: "Pending verification", deploymentCapability: "Pending verification", mentorshipCapability: "Technical mentorship", fundingSupport: "Information not publicly available.", officialContact: "Information not publicly available.", sourceUrl: STARTUP_SOURCE, sourceName: "Startup India public directory", verificationStatus: "pending" },
      ]);
    }
    const schemeRows = await db.select({ id: schemes.id }).from(schemes).limit(1);
    if (schemeRows.length === 0) {
      await db.insert(schemes).values([
        { name: "Jal Jeevan Mission", category: "Water Management", beneficiary: "Rural households and communities", summary: "National programme focused on improving rural household tap water supply and service delivery.", benefits: "Support for rural water supply infrastructure and service outcomes, subject to official guidelines.", eligibility: "Eligibility and implementation depend on official programme guidelines and local planning.", application: "Contact the relevant state, district or local implementing authority. Verify current procedure on the official source.", sourceUrl: SCHEME_SOURCE, sourceName: "myScheme — Jharkhand", verificationStatus: "verified" },
        { name: "Pradhan Mantri Krishi Sinchayee Yojana", category: "Agriculture", beneficiary: "Farmers and water-user communities", summary: "Programme family supporting irrigation access, water use efficiency and watershed development.", benefits: "May support irrigation and water conservation activities under applicable components.", eligibility: "Varies by component, geography and implementing department. Verify before applying.", application: "Use official state agriculture / rural development channels and current scheme guidance.", sourceUrl: SCHEME_SOURCE, sourceName: "myScheme — Jharkhand", verificationStatus: "verified" },
        { name: "Swachh Bharat Mission (Grameen)", category: "Sanitation", beneficiary: "Rural households, villages and local bodies", summary: "Rural sanitation and solid-liquid waste management programme.", benefits: "Support may include sanitation infrastructure and village-level waste management activities.", eligibility: "Subject to current programme guidelines and local body planning.", application: "Contact Gram Panchayat or district rural development office; confirm official details.", sourceUrl: SCHEME_SOURCE, sourceName: "myScheme — Jharkhand", verificationStatus: "verified" },
      ]);
    }
    const solutionRows = await db.select({ id: solutions.id }).from(solutions).limit(1);
    if (solutionRows.length === 0) {
      await db.insert(solutions).values([
        { name: "Solar-powered community water kiosk", category: "Water Management", problemSolved: "Unreliable access to safe drinking water in remote settlements", description: "A modular kiosk concept combining solar pumping, storage, basic treatment and a community operations plan.", technology: "Solar pump; storage; basic filtration; service log", implementedAt: "DEMO LOCATION — verify before reuse", institution: "DEMO RESEARCH PARTNER", company: "DEMO IMPLEMENTATION PARTNER", impact: "Designed to reduce collection time and improve reliability when locally maintained.", sourceUrl: "https://www.myscheme.gov.in/search/state/Jharkhand", sourceName: DEMO_SOURCE, verificationStatus: "pending" },
        { name: "Village waste segregation pilot", category: "Sanitation", problemSolved: "Unmanaged household waste and blocked drainage", description: "A community-led segregation, collection and composting pilot with local self-help group participation.", technology: "Two-stream collection; composting; route planning", implementedAt: "DEMO LOCATION — verify before reuse", institution: "DEMO RESEARCH PARTNER", company: "DEMO IMPLEMENTATION PARTNER", impact: "Designed to reduce open dumping and improve drain cleanliness.", sourceUrl: "https://www.myscheme.gov.in/search/state/Jharkhand", sourceName: DEMO_SOURCE, verificationStatus: "pending" },
      ]);
    }
    // Source-backed supplemental catalogue rows. Every value is source-preserved or explicitly marked as not stated.
    const supplementalInstitutions = [
      { name: "Indian School of Mines, Dhanbad", type: "Research Institution", state: "Jharkhand", city: "Dhanbad", district: "Dhanbad", researchAreas: "Earth sciences; source text preserved for administrator review", departments: "Not stated in source", sourceUrl: DST_SOURCE, sourceName: "DST Annexure I — List of Indian Institutions", sourceDocument: "ANNEXURE-I - List of Indian institutions", verificationStatus: "pending" as const },
      { name: "National Metallurgical Laboratory, Jamshedpur", type: "Scientific and Industrial Research Organisation", state: "Jharkhand", city: "Jamshedpur", district: "East Singhbhum", researchAreas: "Materials, minerals and metallurgy; source text preserved for administrator review", departments: "Not stated in source", sourceUrl: DST_SOURCE, sourceName: "DST Annexure I — List of Indian Institutions", sourceDocument: "ANNEXURE-I - List of Indian institutions", verificationStatus: "pending" as const },
    ];
    for (const row of supplementalInstitutions) {
      const existing = await db.select({ id: institutions.id }).from(institutions).where(eq(institutions.name, row.name)).limit(1);
      if (!existing[0]) await db.insert(institutions).values(row);
    }
    const supplementalSchemes = [
      { name: "Chikitsa Pratipoorti Yojana", category: "Health", beneficiary: "Eligible Jharkhand government employees and dependants, subject to the official detail page", summary: "Jharkhand medical reimbursement scheme listed on myScheme.", benefits: "See the current official myScheme detail page and department guidance.", eligibility: "Eligibility is source-controlled and must be verified on the official detail page.", application: "Use the official external application or department process shown on myScheme.", sourceUrl: "https://www.myscheme.gov.in/schemes/cpy", sourceName: "myScheme — Jharkhand detail page", verificationStatus: "verified" as const },
      { name: "RTF-DCS Fellowship Programme", category: "Research collaboration", beneficiary: "Scientists and eligible research applicants", summary: "Document-level research opportunity context from DST Annexure I.", benefits: "Consult the official fellowship guidance for current benefits and procedure.", eligibility: "The institution list is suggestive; applicants may approach relevant Indian institutions.", application: "Verify current DST fellowship instructions before applying.", sourceUrl: DST_SOURCE, sourceName: "DST Annexure I — research-area context", verificationStatus: "pending" as const },
    ];
    for (const row of supplementalSchemes) {
      const existing = await db.select({ id: schemes.id }).from(schemes).where(eq(schemes.name, row.name)).limit(1);
      if (!existing[0]) await db.insert(schemes).values(row);
    }
    const supplementalStartups = [
      { name: "DHANBAD LAB INSTRUMENTS INDIA PRIVATE LIMITED", sector: "Not stated in source", industry: "Not stated in source", city: "Not stated in source", state: "Not stated in source", website: null, description: "Entity name listed in the official Startup India public snapshot dated 03/11/2023. State, address, sector and contact are not stated in the source.", service: "Not stated in source", technology: "Not stated in source", expertise: "Not stated in source", capabilities: "Not stated in source", supportCapabilities: "Not stated in source", officialContact: "Not stated in source", sourceUrl: STARTUP_SNAPSHOT_SOURCE, sourceName: "Startup India public startup list — 03/11/2023", verificationStatus: "pending" as const },
      { name: "Ranchi Agro Fresh And Farms Product Private Limited", sector: "Not stated in source", industry: "Not stated in source", city: "Not stated in source", state: "Not stated in source", website: null, description: "Entity name listed in the official Startup India public snapshot dated 03/11/2023. State, address, sector and contact are not stated in the source.", service: "Not stated in source", technology: "Not stated in source", expertise: "Not stated in source", capabilities: "Not stated in source", supportCapabilities: "Not stated in source", officialContact: "Not stated in source", sourceUrl: STARTUP_SNAPSHOT_SOURCE, sourceName: "Startup India public startup list — 03/11/2023", verificationStatus: "pending" as const },
    ];
    for (const row of supplementalStartups) {
      const existing = await db.select({ id: startups.id }).from(startups).where(eq(startups.name, row.name)).limit(1);
      if (!existing[0]) await db.insert(startups).values(row);
    }
    const bit = (await db.select({ id: institutions.id }).from(institutions).where(eq(institutions.name, "Birla Institute of Technology, Mesra")).limit(1))[0];
    const ism = (await db.select({ id: institutions.id }).from(institutions).where(eq(institutions.name, "Indian School of Mines, Dhanbad")).limit(1))[0];
    const departmentSeeds = [
      bit && { institutionId: bit.id, name: "Civil Engineering and Water Systems", description: "Research-area label derived conservatively from the institution record.", researchAreas: "Water engineering; civil infrastructure; rural technology", sourceUrl: DST_SOURCE, verificationStatus: "pending" as const },
      ism && { institutionId: ism.id, name: "Earth Sciences", description: "Department path is not explicitly printed; stored as a source-aligned research-area grouping for review.", researchAreas: "Earth sciences", sourceUrl: DST_SOURCE, sourcePage: "Annexure I", verificationStatus: "pending" as const },
    ].filter(Boolean) as Array<typeof departments.$inferInsert>;
    for (const row of departmentSeeds) {
      const existing = await db.select({ id: departments.id }).from(departments).where(and(eq(departments.institutionId, row.institutionId), eq(departments.name, row.name))).limit(1);
      if (!existing[0]) await db.insert(departments).values(row);
    }
    const batchSeeds = [
      { batchId: "DST-RD-2025", sourceName: "DST Directory of R&D Institutions 2025", sourceUrl: DST_DIRECTORY_SOURCE, status: "completed", recordsFound: 64, recordsAdded: 2, recordsUpdated: 0, duplicates: 0, errors: 0, lastVerifiedAt: new Date() },
      { batchId: "DST-ANNEXURE-I", sourceName: "DST Annexure I — List of Indian Institutions", sourceUrl: DST_SOURCE, status: "completed", recordsFound: 216, recordsAdded: 2, recordsUpdated: 0, duplicates: 0, errors: 0, lastVerifiedAt: new Date() },
      { batchId: "NIDHI-TBI-LISTS", sourceName: "DST NIDHI Programme Wise Incubators Lists", sourceUrl: NIDHI_SOURCE, status: "completed", recordsFound: 1, recordsAdded: 0, recordsUpdated: 0, duplicates: 0, errors: 0, lastVerifiedAt: new Date() },
      { batchId: "STARTUP-INDIA-2023-11-03", sourceName: "Startup India public startup list — 03/11/2023", sourceUrl: STARTUP_SNAPSHOT_SOURCE, status: "needs_review", recordsFound: 114961, recordsAdded: 2, recordsUpdated: 0, duplicates: 0, errors: 0, lastVerifiedAt: new Date() },
    ];
    for (const row of batchSeeds) {
      const existing = await db.select({ id: importBatches.id }).from(importBatches).where(eq(importBatches.batchId, row.batchId)).limit(1);
      if (!existing[0]) await db.insert(importBatches).values(row);
    }

    const activityRows = await db.select({ id: activities.id }).from(activities).limit(1);
    if (activityRows.length === 0) {
      await db.insert(activities).values([
        { type: "platform", title: "JAN-SAMADHAN is ready for community reporting", detail: "Demo data is clearly marked. Replace imported records with verified sources through the admin pipeline.", district: "Ranchi" },
        { type: "research", title: "Research institution directory seeded", detail: "Institution profiles are linked to the DST source and await ongoing verification.", district: "Ranchi" },
        { type: "scheme", title: "Government scheme discovery is live", detail: "AI suggestions are advisory only. Always verify eligibility and current details on the official source.", district: "Jharkhand" },
      ]);
    }
    const rewardRows = await db.select({ id: recognitionRewards.id }).from(recognitionRewards).limit(1);
    if (rewardRows.length === 0) await db.insert(recognitionRewards).values([
      { name: "Participation certificate", rewardType: "certificate", enabled: 1, eligibility: "Eligible participants on an approved project; administrator approval required." },
      { name: "Community Innovation Contributor", rewardType: "badge", enabled: 1, eligibility: "Awarded after a verified milestone contribution; administrator approval required." },
      { name: "Recognition mention", rewardType: "recognition", enabled: 1, eligibility: "Administrator-configured recognition for verified community impact." },
      { name: "Cash prize", rewardType: "cash", enabled: 0, eligibility: "Disabled until a funded and approved programme is configured.", prizeAmount: 0 },
    ]);
  })().catch(error => { console.error("[Seed] Failed:", error); });
  return seedPromise;
}

export async function listProblems(filters?: { district?: string; category?: string; status?: string; query?: string; userId?: number }) {
  const db = await getDb(); if (!db) return [];
  const conditions = [];
  if (filters?.district && filters.district !== "all") conditions.push(eq(problems.district, filters.district));
  if (filters?.category && filters.category !== "all") conditions.push(eq(problems.category, filters.category));
  if (filters?.status && filters.status !== "all") conditions.push(eq(problems.status, filters.status as any));
  if (filters?.userId) conditions.push(eq(problems.userId, filters.userId));
  if (filters?.query) conditions.push(or(like(problems.title, `%${filters.query}%`), like(problems.description, `%${filters.query}%`), like(problems.problemCode, `%${filters.query}%`)));
  return db.select().from(problems).where(conditions.length ? and(...conditions) : undefined).orderBy(desc(problems.createdAt)).limit(100);
}

export async function getExploreData() {
  await ensureSeedData(); const db = await getDb(); if (!db) return { institutions: [], startups: [], schemes: [], solutions: [] };
  const [institutionRows, startupRows, schemeRows, solutionRows] = await Promise.all([
    db.select().from(institutions).orderBy(asc(institutions.name)), db.select().from(startups).orderBy(asc(startups.name)), db.select().from(schemes).orderBy(asc(schemes.name)), db.select().from(solutions).orderBy(desc(solutions.createdAt)),
  ]);
  return { institutions: institutionRows, startups: startupRows, schemes: schemeRows, solutions: solutionRows };
}

export async function getActivities() { await ensureSeedData(); const db = await getDb(); return db ? db.select().from(activities).orderBy(desc(activities.createdAt)).limit(12) : []; }
export async function getProblemById(id: number) { const db = await getDb(); if (!db) return undefined; const result = await db.select().from(problems).where(eq(problems.id, id)).limit(1); return result[0]; }
export async function getProblemByCode(code: string) { const db = await getDb(); if (!db) return undefined; const result = await db.select().from(problems).where(eq(problems.problemCode, code.toUpperCase())).limit(1); return result[0]; }
export async function getAttachments(problemId: number) { const db = await getDb(); return db ? db.select().from(problemAttachments).where(eq(problemAttachments.problemId, problemId)).orderBy(desc(problemAttachments.createdAt)) : []; }
export async function getNotifications(userId: number) { const db = await getDb(); return db ? db.select().from(notifications).where(eq(notifications.userId, userId)).orderBy(desc(notifications.createdAt)).limit(30) : []; }
export async function getProjects(userId?: number) { const db = await getDb(); if (!db) return []; if (!userId) return db.select().from(projects).orderBy(desc(projects.updatedAt)).limit(50); return db.select().from(projects).where(eq(projects.createdBy, userId)).orderBy(desc(projects.updatedAt)); }
export async function getUserDashboard(userId: number) {
  const db = await getDb();
  if (!db) return { problems: [], projects: [], bookmarkedSchemes: [] };
  const [userProblems, userProjects, bookmarkedSchemes] = await Promise.all([
    db.select().from(problems).where(eq(problems.userId, userId)).orderBy(desc(problems.updatedAt)).limit(100),
    db.select().from(projects).where(eq(projects.createdBy, userId)).orderBy(desc(projects.updatedAt)).limit(50),
    db.select({ bookmark: schemeBookmarks, scheme: schemes }).from(schemeBookmarks).innerJoin(schemes, eq(schemeBookmarks.schemeId, schemes.id)).where(eq(schemeBookmarks.userId, userId)).orderBy(desc(schemeBookmarks.createdAt)).limit(100),
  ]);
  return { problems: userProblems, projects: userProjects, bookmarkedSchemes };
}
export async function getSchemeBookmarks(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select({ bookmark: schemeBookmarks, scheme: schemes }).from(schemeBookmarks).innerJoin(schemes, eq(schemeBookmarks.schemeId, schemes.id)).where(eq(schemeBookmarks.userId, userId)).orderBy(desc(schemeBookmarks.createdAt)).limit(100);
}
export async function getProjectById(id: number) { const db = await getDb(); if (!db) return undefined; const result = await db.select().from(projects).where(eq(projects.id, id)).limit(1); return result[0]; }
export async function getProjectMembers(projectId: number) { const db = await getDb(); return db ? db.select().from(projectMembers).where(eq(projectMembers.projectId, projectId)) : []; }
export async function getProjectMilestones(projectId: number) { const db = await getDb(); return db ? db.select().from(projectMilestones).where(eq(projectMilestones.projectId, projectId)).orderBy(asc(projectMilestones.id)) : []; }
export async function getProjectStageUpdates(projectId: number) { const db = await getDb(); return db ? db.select().from(projectStageUpdates).where(eq(projectStageUpdates.projectId, projectId)).orderBy(desc(projectStageUpdates.createdAt)) : []; }
export async function getProblemTimeline(problemId: number) { const db = await getDb(); return db ? db.select().from(lifecycleEvents).where(eq(lifecycleEvents.problemId, problemId)).orderBy(asc(lifecycleEvents.createdAt)) : []; }
export async function getProjectLifecycle(projectId: number) { const db = await getDb(); if (!db) return { events: [], updates: [], milestones: [], members: [], impact: [] }; const [events, updates, milestones, members, impact] = await Promise.all([getLifecycleEvents({ projectId }), getProjectStageUpdates(projectId), getProjectMilestones(projectId), getProjectMembers(projectId), getProjectImpact(projectId)]); return { events, updates, milestones, members, impact }; }
export async function getActiveProjects() { const db = await getDb(); if (!db) return []; const activeStatuses = ["validated", "research_matched", "project_started", "prototype", "field_testing", "implemented", "impact_measurement", "on_hold"]; const rows = await db.select({ project: projects, problem: problems, institution: institutions, department: departments }).from(projects).innerJoin(problems, eq(projects.problemId, problems.id)).leftJoin(institutions, eq(projects.institutionId, institutions.id)).leftJoin(departments, eq(projects.departmentId, departments.id)).where(or(...activeStatuses.map(status => eq(problems.status, status as any)))).orderBy(desc(projects.updatedAt)).limit(100); if (!rows.length) return rows.map(row => ({ ...row, collaborators: [] })); const collaborations = await db.select({ collaboration: projectCollaborators, institution: institutions, department: departments, startup: startups }).from(projectCollaborators).leftJoin(institutions, eq(projectCollaborators.institutionId, institutions.id)).leftJoin(departments, eq(projectCollaborators.departmentId, departments.id)).leftJoin(startups, eq(projectCollaborators.startupId, startups.id)).where(isNull(projectCollaborators.removedAt)); return rows.map(row => ({ ...row, collaborators: collaborations.filter(item => item.collaboration.projectId === row.project.id) })); }
export async function searchInstitutions(input: { query?: string; limit: number; offset: number }) { const db = await getDb(); if (!db) return { items: [], hasMore: false }; const query = input.query?.trim(); const condition = query ? or(like(institutions.name, `%${query}%`), like(institutions.city, `%${query}%`), like(institutions.state, `%${query}%`), like(institutions.district, `%${query}%`), like(institutions.type, `%${query}%`), like(institutions.researchAreas, `%${query}%`), like(institutions.expertise, `%${query}%`), like(institutions.departments, `%${query}%`)) : undefined; const items = await db.select().from(institutions).where(condition).orderBy(asc(institutions.name)).limit(input.limit + 1).offset(input.offset); return { items: items.slice(0, input.limit), hasMore: items.length > input.limit }; }
export async function searchStartups(input: { query?: string; limit: number; offset: number }) { const db = await getDb(); if (!db) return { items: [], hasMore: false }; const query = input.query?.trim(); const condition = query ? or(like(startups.name, `%${query}%`), like(startups.city, `%${query}%`), like(startups.state, `%${query}%`), like(startups.sector, `%${query}%`), like(startups.industry, `%${query}%`), like(startups.service, `%${query}%`), like(startups.technology, `%${query}%`), like(startups.capabilities, `%${query}%`)) : undefined; const items = await db.select().from(startups).where(condition).orderBy(asc(startups.name)).limit(input.limit + 1).offset(input.offset); return { items: items.slice(0, input.limit), hasMore: items.length > input.limit }; }
export async function getProjectCollaborations(projectId: number) { const db = await getDb(); if (!db) return []; return db.select({ collaboration: projectCollaborators, institution: institutions, department: departments, startup: startups }).from(projectCollaborators).leftJoin(institutions, eq(projectCollaborators.institutionId, institutions.id)).leftJoin(departments, eq(projectCollaborators.departmentId, departments.id)).leftJoin(startups, eq(projectCollaborators.startupId, startups.id)).where(eq(projectCollaborators.projectId, projectId)).orderBy(desc(projectCollaborators.assignedAt)); }
export async function getCompleteProjectReport(projectId: number) { const project = await getProjectById(projectId); if (!project) return undefined; const db = await getDb(); if (!db) return undefined; const problem = await getProblemById(project.problemId); if (!problem) return undefined; const [collaboration, lifecycle, impact, milestones, updates, audit] = await Promise.all([getProjectCollaborations(projectId), getLifecycleEvents({ projectId, problemId: problem.id }), getProjectImpact(projectId), getProjectMilestones(projectId), getProjectStageUpdates(projectId), getAuditLogs("project", projectId)]); return { project, problem, collaboration, activeCollaboration: collaboration.filter(item => !item.collaboration.removedAt), collaborationHistory: collaboration, lifecycle, impact, milestones, updates, audit, finalOutcome: project.finalSummary ?? null }; }
export async function getDepartments(institutionId?: number) { const db = await getDb(); if (!db) return []; return db.select().from(departments).where(institutionId ? eq(departments.institutionId, institutionId) : undefined).orderBy(asc(departments.name)); }
export async function getDepartmentContacts(departmentId: number) { const db = await getDb(); return db ? db.select().from(departmentContacts).where(eq(departmentContacts.departmentId, departmentId)).orderBy(asc(departmentContacts.name)) : []; }
export async function getProblemAssignments(problemId: number) { const db = await getDb(); return db ? db.select({ assignment: problemAssignments, institution: institutions, department: departments }).from(problemAssignments).leftJoin(institutions, eq(problemAssignments.institutionId, institutions.id)).leftJoin(departments, eq(problemAssignments.departmentId, departments.id)).where(eq(problemAssignments.problemId, problemId)).orderBy(desc(problemAssignments.matchScore)) : []; }
export async function getImportBatches() { const db = await getDb(); return db ? db.select().from(importBatches).orderBy(desc(importBatches.importedAt)).limit(50) : []; }
export async function getQueuedEmails() { const db = await getDb(); return db ? db.select().from(emailNotifications).orderBy(desc(emailNotifications.queuedAt)).limit(100) : []; }
export async function getSolvedReport(problemId: number) { const db = await getDb(); if (!db) return undefined; const result = await db.select().from(solvedReports).where(eq(solvedReports.problemId, problemId)).limit(1); return result[0]; }
export async function getLifecycleEvents(filter: { problemId?: number; projectId?: number }) { const db = await getDb(); if (!db) return []; const conditions = []; if (filter.problemId) conditions.push(eq(lifecycleEvents.problemId, filter.problemId)); if (filter.projectId) conditions.push(eq(lifecycleEvents.projectId, filter.projectId)); return db.select().from(lifecycleEvents).where(conditions.length ? and(...conditions) : undefined).orderBy(asc(lifecycleEvents.createdAt)); }
export async function getProblemImpact(problemId: number) { const db = await getDb(); return db ? db.select().from(problemImpactMetrics).where(eq(problemImpactMetrics.problemId, problemId)).orderBy(desc(problemImpactMetrics.measuredAt)) : []; }
export async function getProjectImpact(projectId: number) { const db = await getDb(); return db ? db.select().from(projectImpactMetrics).where(eq(projectImpactMetrics.projectId, projectId)).orderBy(desc(projectImpactMetrics.measuredAt)) : []; }
export async function getAuditLogs(entityType: string, entityId: number) { const db = await getDb(); return db ? db.select().from(auditLogs).where(and(eq(auditLogs.entityType, entityType), eq(auditLogs.entityId, entityId))).orderBy(desc(auditLogs.createdAt)).limit(100) : []; }
export async function getRecognitionRewards() { await ensureSeedData(); const db = await getDb(); return db ? db.select().from(recognitionRewards).orderBy(asc(recognitionRewards.id)) : []; }
export async function getRecognitionAwards(userId: number) { const db = await getDb(); return db ? db.select().from(recognitionAwards).where(eq(recognitionAwards.userId, userId)).orderBy(desc(recognitionAwards.createdAt)) : []; }
export async function getCertificates(userId?: number) { const db = await getDb(); if (!db) return []; return userId ? db.select().from(certificates).where(eq(certificates.userId, userId)).orderBy(desc(certificates.createdAt)) : db.select().from(certificates).orderBy(desc(certificates.createdAt)).limit(100); }
export async function getCertificateByCode(code: string) { const db = await getDb(); if (!db) return undefined; const result = await db.select().from(certificates).where(or(eq(certificates.certificateId, code), eq(certificates.verificationCode, code))).limit(1); return result[0]; }
export async function getChatHistory(sessionId: number, userId?: number) { const db = await getDb(); if (!db) return []; const session = await db.select().from(aiChatSessions).where(eq(aiChatSessions.id, sessionId)).limit(1); if (!session[0] || (session[0].userId && session[0].userId !== userId)) return []; return db.select().from(aiChatMessages).where(eq(aiChatMessages.sessionId, sessionId)).orderBy(asc(aiChatMessages.createdAt)); }
export async function getUploadSession(sessionCode: string) { const db = await getDb(); if (!db) return undefined; const result = await db.select().from(fileUploadSessions).where(eq(fileUploadSessions.sessionCode, sessionCode)).limit(1); return result[0]; }
export async function getUploadChunks(sessionId: number) { const db = await getDb(); return db ? db.select().from(fileChunks).where(eq(fileChunks.sessionId, sessionId)).orderBy(asc(fileChunks.chunkIndex)) : []; }

export async function getDashboardData() {
  await ensureSeedData(); const db = await getDb();
  if (!db) return { total: 0, validated: 0, active: 0, prototypes: 0, fieldTests: 0, implemented: 0, solved: 0, beneficiaries: 0, students: 0, institutions: 0, startups: 0, districtsCovered: 0, byDistrict: [], byCategory: [], byStatus: [] };
  const all = await db.select().from(problems); const projectRows = await db.select().from(projects); const usersRows = await db.select().from(users); const instRows = await db.select({ id: institutions.id }).from(institutions); const startupRows = await db.select({ id: startups.id }).from(startups);
  const countBy = (key: keyof typeof all[number]) => Object.entries(all.reduce<Record<string, number>>((acc, row) => { const value = String(row[key] ?? "Unknown"); acc[value] = (acc[value] ?? 0) + 1; return acc; }, {})).map(([label, value]) => ({ label, value }));
  const impactRows = await db.select().from(projectImpactMetrics); const beneficiaryMetric = impactRows.filter(m => /benefit|people|citizen/i.test(m.metricName)).reduce((sum, m) => sum + Number(m.afterValue ?? 0), 0);
  return { total: all.length, validated: all.filter(p => ["validated", "research_matched", "project_started", "prototype", "field_testing", "implemented", "impact_measurement", "solved"].includes(p.status)).length, active: projectRows.filter(p => !["solved", "implemented"].includes(p.status)).length, prototypes: all.filter(p => p.status === "prototype").length, fieldTests: all.filter(p => p.status === "field_testing").length, implemented: all.filter(p => p.status === "implemented").length, solved: all.filter(p => p.status === "solved" || projectRows.some(project => project.problemId === p.id && project.status === "solved")).length, beneficiaries: beneficiaryMetric, students: usersRows.filter(u => u.role === "student").length, institutions: instRows.length, startups: startupRows.length, districtsCovered: new Set(all.map(p => p.district)).size, byDistrict: countBy("district"), byCategory: countBy("category"), byStatus: countBy("status") };
}

export async function getProblemMatchData(problem: typeof problems.$inferSelect) {
  const data = await getExploreData(); const text = `${problem.title} ${problem.description} ${problem.category} ${problem.subcategory}`.toLowerCase(); const token = (value: string) => value.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean); const score = (value: string) => Math.min(98, 48 + token(value).filter(t => text.includes(t)).length * 9);
  return { schemes: data.schemes.filter(s => text.includes(s.category.toLowerCase().split(" ")[0]) || text.includes(s.name.toLowerCase().split(" ")[0])).slice(0, 3).map(s => ({ ...s, match: score(`${s.name} ${s.category} ${s.summary}`), reason: `Overlap with ${problem.category.toLowerCase()} and the reported challenge context. Verify eligibility on the official source.` })), solutions: data.solutions.filter(s => text.includes(s.category.toLowerCase().split(" ")[0]) || text.split(" ").some(t => t.length > 4 && s.description.toLowerCase().includes(t))).slice(0, 3).map(s => ({ ...s, match: score(`${s.name} ${s.problemSolved} ${s.technology}`), reason: `Similar challenge pattern and delivery technology; treat this as a research lead, not proof of fit.` })), institutions: data.institutions.map(i => ({ ...i, match: score(`${i.researchAreas} ${i.departments} ${problem.category}`), reason: `Research overlap in ${i.researchAreas.split(",").slice(0, 2).join(" and ")}. Geographic proximity can be assessed during project scoping.` })).sort((a, b) => b.match - a.match).slice(0, 3), startups: data.startups.map(s => ({ ...s, match: score(`${s.sector} ${s.service} ${s.capabilities}`), reason: `Capability overlap in ${s.sector.toLowerCase()} with a potential field deployment role.` })).sort((a, b) => b.match - a.match).slice(0, 3) };
}

export async function createNotification(userId: number, title: string, message: string, kind: string, relatedProblemId?: number, relatedProjectId?: number) { const db = await getDb(); if (!db) return; await db.insert(notifications).values({ userId, title, message, kind, relatedProblemId, relatedProjectId }); }
export async function createActivity(type: string, title: string, detail: string, district?: string, problemId?: number, projectId?: number) { const db = await getDb(); if (!db) return; await db.insert(activities).values({ type, title, detail, district, problemId, projectId }); }
export async function addAttachment(row: typeof problemAttachments.$inferInsert) { const db = await getDb(); if (!db) throw new Error("Database unavailable"); await db.insert(problemAttachments).values(row); }
export async function addProjectMember(row: typeof projectMembers.$inferInsert) { const db = await getDb(); if (!db) throw new Error("Database unavailable"); await db.insert(projectMembers).values(row); }
export async function addMilestones(projectId: number) { const db = await getDb(); if (!db) return; await db.insert(projectMilestones).values([{ projectId, name: "Community validation and baseline", status: "in_progress" }, { projectId, name: "Prototype design", status: "planned" }, { projectId, name: "Field testing", status: "planned" }, { projectId, name: "Impact measurement", status: "planned" }]); }
export async function createAuditLog(row: typeof auditLogs.$inferInsert) { const db = await getDb(); if (!db) return; await db.insert(auditLogs).values(row); }
export async function createLifecycleEvent(row: typeof lifecycleEvents.$inferInsert) { const db = await getDb(); if (!db) return; await db.insert(lifecycleEvents).values(row); }
export async function addProjectImpactMetric(row: typeof projectImpactMetrics.$inferInsert) { const db = await getDb(); if (!db) throw new Error("Database unavailable"); await db.insert(projectImpactMetrics).values(row); }
export async function addProblemImpactMetric(row: typeof problemImpactMetrics.$inferInsert) { const db = await getDb(); if (!db) throw new Error("Database unavailable"); await db.insert(problemImpactMetrics).values(row); }
export async function addProjectStageUpdate(row: typeof projectStageUpdates.$inferInsert) { const db = await getDb(); if (!db) throw new Error("Database unavailable"); await db.insert(projectStageUpdates).values(row); }

export { activities, problemAttachments, problems, institutions, startups, schemes, solutions, projects, notifications, lifecycleEvents, projectImpactMetrics, problemImpactMetrics, auditLogs, recognitionRewards, recognitionAwards, certificates, fileUploadSessions, fileChunks, aiChatSessions, aiChatMessages, projectStageUpdates, departments, departmentContacts, problemAssignments, importBatches, importRecords, emailNotifications, verificationReviews, solvedReports };
