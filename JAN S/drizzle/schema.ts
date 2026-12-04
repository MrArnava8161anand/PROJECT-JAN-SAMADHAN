import { double, int, json, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin", "institution", "faculty", "student", "startup"]).default("user").notNull(),
  language: mysqlEnum("language", ["en", "hi"]).default("en").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export const problems = mysqlTable("problems", {
  id: int("id").autoincrement().primaryKey(),
  problemCode: varchar("problemCode", { length: 32 }).notNull().unique(),
  userId: int("userId").notNull(),
  submitterEmail: varchar("submitterEmail", { length: 320 }),
  emailVerified: int("emailVerified").default(0).notNull(),
  emailVerifiedAt: timestamp("emailVerifiedAt"),
  title: varchar("title", { length: 220 }).notNull(),
  description: text("description").notNull(),
  language: mysqlEnum("language", ["en", "hi", "mixed"]).default("en").notNull(),
  category: varchar("category", { length: 80 }).notNull(),
  customCategory: varchar("customCategory", { length: 160 }),
  subcategory: varchar("subcategory", { length: 120 }).notNull(),
  customSubcategory: varchar("customSubcategory", { length: 160 }),
  district: varchar("district", { length: 80 }).notNull(),
  block: varchar("block", { length: 100 }),
  panchayat: varchar("panchayat", { length: 120 }),
  village: varchar("village", { length: 160 }),
  latitude: double("latitude"),
  longitude: double("longitude"),
  locationAccuracy: double("locationAccuracy"),
  affectedPopulation: int("affectedPopulation"),
  affectedPopulationUnknown: int("affectedPopulationUnknown").default(0).notNull(),
  affectedPopulationRange: varchar("affectedPopulationRange", { length: 40 }),
  status: mysqlEnum("status", ["submitted", "under_review", "validated", "research_matched", "project_started", "prototype", "field_testing", "implemented", "impact_measurement", "solved", "rejected", "duplicate", "needs_info", "on_hold"]).default("submitted").notNull(),
  priority: mysqlEnum("priority", ["low", "medium", "high", "critical"]).default("medium").notNull(),
  severity: int("severity").default(3).notNull(),
  aiSummary: text("aiSummary"),
  aiReason: text("aiReason"),
  aiAnalysis: json("aiAnalysis"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const problemAttachments = mysqlTable("problemAttachments", {
  id: int("id").autoincrement().primaryKey(),
  problemId: int("problemId").notNull(),
  userId: int("userId").notNull(),
  filename: varchar("filename", { length: 220 }).notNull(),
  mimeType: varchar("mimeType", { length: 120 }).notNull(),
  sizeBytes: int("sizeBytes").notNull(),
  storageKey: varchar("storageKey", { length: 500 }).notNull(),
  storageUrl: varchar("storageUrl", { length: 500 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const institutions = mysqlTable("institutions", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 220 }).notNull(),
  type: varchar("type", { length: 120 }).notNull(),
  state: varchar("state", { length: 80 }).notNull(),
  city: varchar("city", { length: 120 }).notNull(),
  address: text("address"),
  district: varchar("district", { length: 120 }),
  pin: varchar("pin", { length: 20 }),
  website: varchar("website", { length: 500 }),
  researchAreas: text("researchAreas").notNull(),
  departments: text("departments"),
  laboratories: text("laboratories"),
  researchCentres: text("researchCentres"),
  innovationCentres: text("innovationCentres"),
  incubationCentres: text("incubationCentres"),
  technologies: text("technologies"),
  expertise: text("expertise"),
  officialEmail: varchar("officialEmail", { length: 320 }),
  departmentEmail: varchar("departmentEmail", { length: 320 }),
  officialPhone: varchar("officialPhone", { length: 80 }),
  contactPerson: varchar("contactPerson", { length: 220 }),
  contactDesignation: varchar("contactDesignation", { length: 160 }),
  sourceDocument: varchar("sourceDocument", { length: 500 }),
  sourcePage: varchar("sourcePage", { length: 40 }),
  sourceRecordReference: varchar("sourceRecordReference", { length: 240 }),
  importBatchId: varchar("importBatchId", { length: 100 }),
  sourceUrl: varchar("sourceUrl", { length: 500 }).notNull(),
  sourceName: varchar("sourceName", { length: 160 }).notNull(),
  verificationStatus: mysqlEnum("verificationStatus", ["verified", "pending", "outdated", "archived"]).default("verified").notNull(),
  lastVerifiedAt: timestamp("lastVerifiedAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const startups = mysqlTable("startups", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 220 }).notNull(),
  sector: varchar("sector", { length: 120 }).notNull(),
  industry: varchar("industry", { length: 160 }),
  state: varchar("state", { length: 80 }).default("Jharkhand").notNull(),
  city: varchar("city", { length: 120 }).notNull(),
  website: varchar("website", { length: 500 }),
  description: text("description"),
  service: text("service").notNull(),
  technology: text("technology"),
  expertise: text("expertise"),
  capabilities: text("capabilities").notNull(),
  supportCapabilities: text("supportCapabilities"),
  prototypeCapability: varchar("prototypeCapability", { length: 220 }),
  hardwareCapability: varchar("hardwareCapability", { length: 220 }),
  softwareCapability: varchar("softwareCapability", { length: 220 }),
  manufacturingCapability: varchar("manufacturingCapability", { length: 220 }),
  testingCapability: varchar("testingCapability", { length: 220 }),
  deploymentCapability: varchar("deploymentCapability", { length: 220 }),
  mentorshipCapability: varchar("mentorshipCapability", { length: 220 }),
  fundingSupport: text("fundingSupport"),
  officialContact: varchar("officialContact", { length: 500 }),
  sourceUrl: varchar("sourceUrl", { length: 500 }).notNull(),
  sourceName: varchar("sourceName", { length: 160 }).notNull(),
  verificationStatus: mysqlEnum("verificationStatus", ["verified", "pending", "outdated", "archived"]).default("verified").notNull(),
  lastVerifiedAt: timestamp("lastVerifiedAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const schemes = mysqlTable("schemes", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 240 }).notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  beneficiary: varchar("beneficiary", { length: 160 }).notNull(),
  summary: text("summary").notNull(),
  benefits: text("benefits").notNull(),
  eligibility: text("eligibility").notNull(),
  application: text("application").notNull(),
  sourceUrl: varchar("sourceUrl", { length: 500 }).notNull(),
  sourceName: varchar("sourceName", { length: 160 }).notNull(),
  verificationStatus: mysqlEnum("verificationStatus", ["verified", "pending", "outdated", "archived"]).default("verified").notNull(),
  lastVerifiedAt: timestamp("lastVerifiedAt").defaultNow().notNull(),
});

export const schemeBookmarks = mysqlTable("schemeBookmarks", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  schemeId: int("schemeId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SchemeBookmark = typeof schemeBookmarks.$inferSelect;
export type InsertSchemeBookmark = typeof schemeBookmarks.$inferInsert;

export const solutions = mysqlTable("solutions", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 240 }).notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  problemSolved: text("problemSolved").notNull(),
  description: text("description").notNull(),
  technology: text("technology").notNull(),
  implementedAt: varchar("implementedAt", { length: 180 }).notNull(),
  institution: varchar("institution", { length: 220 }),
  company: varchar("company", { length: 220 }),
  impact: text("impact").notNull(),
  sourceUrl: varchar("sourceUrl", { length: 500 }).notNull(),
  sourceName: varchar("sourceName", { length: 160 }).notNull(),
  verificationStatus: mysqlEnum("verificationStatus", ["verified", "pending", "outdated", "archived"]).default("pending").notNull(),
  lastVerifiedAt: timestamp("lastVerifiedAt").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const projects = mysqlTable("projects", {
  id: int("id").autoincrement().primaryKey(),
  projectCode: varchar("projectCode", { length: 40 }).unique(),
  problemId: int("problemId").notNull(),
  name: varchar("name", { length: 220 }).notNull(),
  institutionName: varchar("institutionName", { length: 220 }),
  institutionId: int("institutionId"),
  departmentId: int("departmentId"),
  leadUserId: int("leadUserId"),
  startupName: varchar("startupName", { length: 220 }),
  facultyTeam: text("facultyTeam"),
  studentTeam: text("studentTeam"),
  industryPartner: varchar("industryPartner", { length: 220 }),
  objective: text("objective").notNull(),
  status: varchar("status", { length: 80 }).default("project_started").notNull(),
  progress: int("progress").default(10).notNull(),
  nextMilestone: varchar("nextMilestone", { length: 240 }),
  finalSummary: json("finalSummary"),
  createdBy: int("createdBy").notNull(),
  startedAt: timestamp("startedAt").defaultNow().notNull(),
  completedAt: timestamp("completedAt"),
  verifiedBy: int("verifiedBy"),
  verifiedAt: timestamp("verifiedAt"),
  verificationRole: varchar("verificationRole", { length: 120 }),
  verificationNotes: text("verificationNotes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

/**
 * Authoritative project partner assignments. Rows are soft-removed so the
 * collaboration history remains available for audit, timeline and reporting.
 */
export const projectCollaborators = mysqlTable("projectCollaborators", {
  id: int("id").autoincrement().primaryKey(),
  projectId: int("projectId").notNull().references(() => projects.id),
  partnerType: varchar("partnerType", { length: 40 }).notNull(),
  institutionId: int("institutionId").references(() => institutions.id),
  departmentId: int("departmentId").references(() => departments.id),
  startupId: int("startupId").references(() => startups.id),
  role: varchar("role", { length: 160 }).notNull(),
  assignedBy: int("assignedBy").notNull().references(() => users.id),
  assignedAt: timestamp("assignedAt").defaultNow().notNull(),
  removedAt: timestamp("removedAt"),
  removedReason: varchar("removedReason", { length: 500 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const projectMembers = mysqlTable("projectMembers", {
  id: int("id").autoincrement().primaryKey(),
  projectId: int("projectId").notNull(),
  userId: int("userId").notNull(),
  memberRole: varchar("memberRole", { length: 100 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const projectMilestones = mysqlTable("projectMilestones", {
  id: int("id").autoincrement().primaryKey(),
  projectId: int("projectId").notNull(),
  name: varchar("name", { length: 220 }).notNull(),
  status: varchar("status", { length: 60 }).default("planned").notNull(),
  dueDate: timestamp("dueDate"),
  completedAt: timestamp("completedAt"),
});

export const projectStageUpdates = mysqlTable("projectStageUpdates", {
  id: int("id").autoincrement().primaryKey(),
  projectId: int("projectId").notNull(),
  stage: varchar("stage", { length: 80 }).notNull(),
  title: varchar("title", { length: 220 }).notNull(),
  notes: text("notes").notNull(),
  status: varchar("status", { length: 60 }).default("submitted").notNull(),
  actorId: int("actorId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const lifecycleEvents = mysqlTable("lifecycleEvents", {
  id: int("id").autoincrement().primaryKey(),
  problemId: int("problemId"),
  projectId: int("projectId"),
  stage: varchar("stage", { length: 80 }).notNull(),
  action: varchar("action", { length: 120 }).notNull(),
  actorId: int("actorId"),
  actorRole: varchar("actorRole", { length: 80 }),
  notes: text("notes"),
  previousStatus: varchar("previousStatus", { length: 80 }),
  newStatus: varchar("newStatus", { length: 80 }),
  metadata: json("metadata"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const problemImpactMetrics = mysqlTable("problemImpactMetrics", {
  id: int("id").autoincrement().primaryKey(),
  problemId: int("problemId").notNull(),
  metricName: varchar("metricName", { length: 160 }).notNull(),
  beforeValue: double("beforeValue"),
  afterValue: double("afterValue"),
  unit: varchar("unit", { length: 60 }),
  observation: text("observation"),
  measuredAt: timestamp("measuredAt").defaultNow().notNull(),
  source: varchar("source", { length: 300 }),
  createdBy: int("createdBy").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const projectImpactMetrics = mysqlTable("projectImpactMetrics", {
  id: int("id").autoincrement().primaryKey(),
  projectId: int("projectId").notNull(),
  metricName: varchar("metricName", { length: 160 }).notNull(),
  beforeValue: double("beforeValue"),
  afterValue: double("afterValue"),
  unit: varchar("unit", { length: 60 }),
  observation: text("observation"),
  measuredAt: timestamp("measuredAt").defaultNow().notNull(),
  source: varchar("source", { length: 300 }),
  createdBy: int("createdBy").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const auditLogs = mysqlTable("auditLogs", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  userRole: varchar("userRole", { length: 80 }),
  action: varchar("action", { length: 160 }).notNull(),
  entityType: varchar("entityType", { length: 80 }).notNull(),
  entityId: int("entityId"),
  previousValue: json("previousValue"),
  newValue: json("newValue"),
  timezone: varchar("timezone", { length: 80 }).default("Asia/Kolkata").notNull(),
  deviceMetadata: text("deviceMetadata"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const notifications = mysqlTable("notifications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  title: varchar("title", { length: 220 }).notNull(),
  message: text("message").notNull(),
  kind: varchar("kind", { length: 80 }).notNull(),
  isRead: int("isRead").default(0).notNull(),
  relatedProblemId: int("relatedProblemId"),
  relatedProjectId: int("relatedProjectId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const activities = mysqlTable("activities", {
  id: int("id").autoincrement().primaryKey(),
  type: varchar("type", { length: 80 }).notNull(),
  title: varchar("title", { length: 240 }).notNull(),
  detail: text("detail").notNull(),
  district: varchar("district", { length: 80 }),
  problemId: int("problemId"),
  projectId: int("projectId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const recognitionRewards = mysqlTable("recognitionRewards", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 180 }).notNull(),
  rewardType: varchar("rewardType", { length: 80 }).notNull(),
  enabled: int("enabled").default(1).notNull(),
  eligibility: text("eligibility").notNull(),
  prizeAmount: double("prizeAmount"),
  updatedBy: int("updatedBy"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const recognitionAwards = mysqlTable("recognitionAwards", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  projectId: int("projectId"),
  rewardId: int("rewardId"),
  title: varchar("title", { length: 220 }).notNull(),
  description: text("description").notNull(),
  status: varchar("status", { length: 60 }).default("pending").notNull(),
  awardedAt: timestamp("awardedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const certificates = mysqlTable("certificates", {
  id: int("id").autoincrement().primaryKey(),
  certificateId: varchar("certificateId", { length: 80 }).notNull().unique(),
  verificationCode: varchar("verificationCode", { length: 100 }).notNull().unique(),
  userId: int("userId").notNull(),
  projectId: int("projectId"),
  problemId: int("problemId"),
  participantName: varchar("participantName", { length: 220 }).notNull(),
  role: varchar("role", { length: 120 }).notNull(),
  projectName: varchar("projectName", { length: 220 }).notNull(),
  institution: varchar("institution", { length: 220 }),
  contribution: text("contribution").notNull(),
  status: varchar("status", { length: 60 }).default("pending").notNull(),
  issueDate: timestamp("issueDate"),
  authorizedSignature: varchar("authorizedSignature", { length: 220 }),
  createdBy: int("createdBy"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  revokedAt: timestamp("revokedAt"),
});

export const fileUploadSessions = mysqlTable("fileUploadSessions", {
  id: int("id").autoincrement().primaryKey(),
  sessionCode: varchar("sessionCode", { length: 80 }).notNull().unique(),
  problemId: int("problemId").notNull(),
  userId: int("userId").notNull(),
  filename: varchar("filename", { length: 220 }).notNull(),
  mimeType: varchar("mimeType", { length: 120 }).notNull(),
  totalBytes: int("totalBytes").notNull(),
  chunkSize: int("chunkSize").notNull(),
  totalChunks: int("totalChunks").notNull(),
  uploadedChunks: int("uploadedChunks").default(0).notNull(),
  status: varchar("status", { length: 60 }).default("created").notNull(),
  manifestKey: varchar("manifestKey", { length: 500 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const fileChunks = mysqlTable("fileChunks", {
  id: int("id").autoincrement().primaryKey(),
  sessionId: int("sessionId").notNull(),
  chunkIndex: int("chunkIndex").notNull(),
  sizeBytes: int("sizeBytes").notNull(),
  storageKey: varchar("storageKey", { length: 500 }).notNull(),
  storageUrl: varchar("storageUrl", { length: 500 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const aiChatSessions = mysqlTable("aiChatSessions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  language: varchar("language", { length: 20 }).default("en").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const aiChatMessages = mysqlTable("aiChatMessages", {
  id: int("id").autoincrement().primaryKey(),
  sessionId: int("sessionId").notNull(),
  role: varchar("role", { length: 20 }).notNull(),
  content: text("content").notNull(),
  sourceRefs: json("sourceRefs"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const departments = mysqlTable("departments", {
  id: int("id").autoincrement().primaryKey(),
  institutionId: int("institutionId").notNull(),
  name: varchar("name", { length: 220 }).notNull(),
  description: text("description"),
  researchAreas: text("researchAreas"),
  normalizedResearchKeywords: json("normalizedResearchKeywords"),
  sourceUrl: varchar("sourceUrl", { length: 500 }).notNull(),
  sourceDocument: varchar("sourceDocument", { length: 500 }),
  sourcePage: varchar("sourcePage", { length: 40 }),
  verificationStatus: mysqlEnum("verificationStatus", ["verified", "pending", "outdated", "archived"]).default("pending").notNull(),
  lastVerifiedAt: timestamp("lastVerifiedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const departmentContacts = mysqlTable("departmentContacts", {
  id: int("id").autoincrement().primaryKey(),
  departmentId: int("departmentId").notNull(),
  name: varchar("name", { length: 220 }).notNull(),
  designation: varchar("designation", { length: 160 }),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 80 }),
  source: varchar("source", { length: 500 }).notNull(),
  verificationStatus: mysqlEnum("verificationStatus", ["verified", "pending", "outdated", "archived"]).default("pending").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const problemAssignments = mysqlTable("problemAssignments", {
  id: int("id").autoincrement().primaryKey(),
  problemId: int("problemId").notNull(),
  institutionId: int("institutionId").notNull(),
  departmentId: int("departmentId"),
  status: varchar("status", { length: 60 }).default("pending").notNull(),
  matchScore: int("matchScore"),
  matchingReason: text("matchingReason"),
  acceptedByUserId: int("acceptedByUserId"),
  acceptedByName: varchar("acceptedByName", { length: 220 }),
  acceptedByEmail: varchar("acceptedByEmail", { length: 320 }),
  designation: varchar("designation", { length: 160 }),
  acceptedAt: timestamp("acceptedAt"),
  remarks: text("remarks"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const importBatches = mysqlTable("importBatches", {
  id: int("id").autoincrement().primaryKey(),
  batchId: varchar("batchId", { length: 100 }).notNull().unique(),
  sourceName: varchar("sourceName", { length: 220 }).notNull(),
  sourceUrl: varchar("sourceUrl", { length: 500 }).notNull(),
  sourceHash: varchar("sourceHash", { length: 128 }),
  status: varchar("status", { length: 60 }).default("completed").notNull(),
  recordsFound: int("recordsFound").default(0).notNull(),
  recordsAdded: int("recordsAdded").default(0).notNull(),
  recordsUpdated: int("recordsUpdated").default(0).notNull(),
  duplicates: int("duplicates").default(0).notNull(),
  errors: int("errors").default(0).notNull(),
  errorDetails: json("errorDetails"),
  importedAt: timestamp("importedAt").defaultNow().notNull(),
  lastVerifiedAt: timestamp("lastVerifiedAt"),
  createdBy: int("createdBy"),
});

export const importRecords = mysqlTable("importRecords", {
  id: int("id").autoincrement().primaryKey(),
  batchId: varchar("batchId", { length: 100 }).notNull(),
  entityType: varchar("entityType", { length: 80 }).notNull(),
  entityId: int("entityId"),
  recordHash: varchar("recordHash", { length: 128 }).notNull(),
  sourceRecordReference: varchar("sourceRecordReference", { length: 240 }),
  sourceDocument: varchar("sourceDocument", { length: 500 }),
  sourcePage: varchar("sourcePage", { length: 40 }),
  rawData: json("rawData"),
  changeStatus: varchar("changeStatus", { length: 60 }).default("added").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const emailNotifications = mysqlTable("emailNotifications", {
  id: int("id").autoincrement().primaryKey(),
  problemId: int("problemId"),
  projectId: int("projectId"),
  recipientEmail: varchar("recipientEmail", { length: 320 }).notNull(),
  subject: varchar("subject", { length: 300 }).notNull(),
  bodyText: text("bodyText").notNull(),
  status: varchar("status", { length: 60 }).default("queued").notNull(),
  attempts: int("attempts").default(0).notNull(),
  lastError: text("lastError"),
  queuedAt: timestamp("queuedAt").defaultNow().notNull(),
  processedAt: timestamp("processedAt"),
});

export const verificationReviews = mysqlTable("verificationReviews", {
  id: int("id").autoincrement().primaryKey(),
  problemId: int("problemId").notNull(),
  projectId: int("projectId"),
  requestedBy: int("requestedBy").notNull(),
  status: varchar("status", { length: 60 }).default("requested").notNull(),
  verifiedBy: int("verifiedBy"),
  verificationRole: varchar("verificationRole", { length: 120 }),
  notes: text("notes"),
  evidence: json("evidence"),
  requestedAt: timestamp("requestedAt").defaultNow().notNull(),
  reviewedAt: timestamp("reviewedAt"),
});

export const solvedReports = mysqlTable("solvedReports", {
  id: int("id").autoincrement().primaryKey(),
  problemId: int("problemId").notNull().unique(),
  projectId: int("projectId"),
  reportJson: json("reportJson").notNull(),
  publishedAt: timestamp("publishedAt").defaultNow().notNull(),
  publishedBy: int("publishedBy"),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type Problem = typeof problems.$inferSelect;
export type Institution = typeof institutions.$inferSelect;
export type Startup = typeof startups.$inferSelect;
export type Scheme = typeof schemes.$inferSelect;
export type Solution = typeof solutions.$inferSelect;
export type Project = typeof projects.$inferSelect;
export type ProjectCollaborator = typeof projectCollaborators.$inferSelect;
export type LifecycleEvent = typeof lifecycleEvents.$inferSelect;
export type ProjectImpactMetric = typeof projectImpactMetrics.$inferSelect;
export type Certificate = typeof certificates.$inferSelect;
export type Department = typeof departments.$inferSelect;
export type DepartmentContact = typeof departmentContacts.$inferSelect;
export type ProblemAssignment = typeof problemAssignments.$inferSelect;
export type ImportBatch = typeof importBatches.$inferSelect;
export type EmailNotification = typeof emailNotifications.$inferSelect;
