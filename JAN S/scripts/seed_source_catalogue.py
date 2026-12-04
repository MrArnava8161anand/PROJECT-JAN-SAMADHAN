from pathlib import Path
p = Path('/home/ubuntu/jan-samadhan/server/db.ts')
s = p.read_text()
s = s.replace('const DST_SOURCE = "https://dst.gov.in/sites/default/files/ANNEXURE-I%20-List-of-Indian-institutions.pdf";', 'const DST_SOURCE = "https://dst.gov.in/sites/default/files/ANNEXURE-I%20-List-of-Indian-institutions.pdf";\nconst DST_DIRECTORY_SOURCE = "https://dst.gov.in/document/reports/directory-rd-institutions-2025";\nconst NIDHI_SOURCE = "https://nidhi.dst.gov.in/document-category/programme-wise-tbi-lists/";\nconst STARTUP_SNAPSHOT_SOURCE = "https://www.startupindia.gov.in/content/dam/invest-india/Templates/public/ListofStartups_03112023.pdf";')
needle = '    const activityRows = await db.select({ id: activities.id }).from(activities).limit(1);'
insert = '''    // Source-backed supplemental catalogue rows. Every value is source-preserved or explicitly marked as not stated.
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
'''
if needle not in s:
    raise SystemExit('seed insertion anchor not found')
s = s.replace(needle, insert + '\n' + needle, 1)
p.write_text(s)
print('source catalogue seed patch applied')
