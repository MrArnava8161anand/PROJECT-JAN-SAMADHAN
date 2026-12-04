CREATE TABLE `departmentContacts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`departmentId` int NOT NULL,
	`name` varchar(220) NOT NULL,
	`designation` varchar(160),
	`email` varchar(320),
	`phone` varchar(80),
	`source` varchar(500) NOT NULL,
	`verificationStatus` enum('verified','pending','outdated','archived') NOT NULL DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `departmentContacts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `departments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`institutionId` int NOT NULL,
	`name` varchar(220) NOT NULL,
	`description` text,
	`researchAreas` text,
	`normalizedResearchKeywords` json,
	`sourceUrl` varchar(500) NOT NULL,
	`sourceDocument` varchar(500),
	`sourcePage` varchar(40),
	`verificationStatus` enum('verified','pending','outdated','archived') NOT NULL DEFAULT 'pending',
	`lastVerifiedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `departments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `emailNotifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`problemId` int,
	`projectId` int,
	`recipientEmail` varchar(320) NOT NULL,
	`subject` varchar(300) NOT NULL,
	`bodyText` text NOT NULL,
	`status` varchar(60) NOT NULL DEFAULT 'queued',
	`attempts` int NOT NULL DEFAULT 0,
	`lastError` text,
	`queuedAt` timestamp NOT NULL DEFAULT (now()),
	`processedAt` timestamp,
	CONSTRAINT `emailNotifications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `importBatches` (
	`id` int AUTO_INCREMENT NOT NULL,
	`batchId` varchar(100) NOT NULL,
	`sourceName` varchar(220) NOT NULL,
	`sourceUrl` varchar(500) NOT NULL,
	`sourceHash` varchar(128),
	`status` varchar(60) NOT NULL DEFAULT 'completed',
	`recordsFound` int NOT NULL DEFAULT 0,
	`recordsAdded` int NOT NULL DEFAULT 0,
	`recordsUpdated` int NOT NULL DEFAULT 0,
	`duplicates` int NOT NULL DEFAULT 0,
	`errors` int NOT NULL DEFAULT 0,
	`errorDetails` json,
	`importedAt` timestamp NOT NULL DEFAULT (now()),
	`lastVerifiedAt` timestamp,
	`createdBy` int,
	CONSTRAINT `importBatches_id` PRIMARY KEY(`id`),
	CONSTRAINT `importBatches_batchId_unique` UNIQUE(`batchId`)
);
--> statement-breakpoint
CREATE TABLE `importRecords` (
	`id` int AUTO_INCREMENT NOT NULL,
	`batchId` varchar(100) NOT NULL,
	`entityType` varchar(80) NOT NULL,
	`entityId` int,
	`recordHash` varchar(128) NOT NULL,
	`sourceRecordReference` varchar(240),
	`sourceDocument` varchar(500),
	`sourcePage` varchar(40),
	`rawData` json,
	`changeStatus` varchar(60) NOT NULL DEFAULT 'added',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `importRecords_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `problemAssignments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`problemId` int NOT NULL,
	`institutionId` int NOT NULL,
	`departmentId` int,
	`status` varchar(60) NOT NULL DEFAULT 'pending',
	`matchScore` int,
	`matchingReason` text,
	`acceptedByUserId` int,
	`acceptedByName` varchar(220),
	`acceptedByEmail` varchar(320),
	`designation` varchar(160),
	`acceptedAt` timestamp,
	`remarks` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `problemAssignments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `solvedReports` (
	`id` int AUTO_INCREMENT NOT NULL,
	`problemId` int NOT NULL,
	`projectId` int,
	`reportJson` json NOT NULL,
	`publishedAt` timestamp NOT NULL DEFAULT (now()),
	`publishedBy` int,
	CONSTRAINT `solvedReports_id` PRIMARY KEY(`id`),
	CONSTRAINT `solvedReports_problemId_unique` UNIQUE(`problemId`)
);
--> statement-breakpoint
CREATE TABLE `verificationReviews` (
	`id` int AUTO_INCREMENT NOT NULL,
	`problemId` int NOT NULL,
	`projectId` int,
	`requestedBy` int NOT NULL,
	`status` varchar(60) NOT NULL DEFAULT 'requested',
	`verifiedBy` int,
	`verificationRole` varchar(120),
	`notes` text,
	`evidence` json,
	`requestedAt` timestamp NOT NULL DEFAULT (now()),
	`reviewedAt` timestamp,
	CONSTRAINT `verificationReviews_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `institutions` ADD `district` varchar(120);--> statement-breakpoint
ALTER TABLE `institutions` ADD `pin` varchar(20);--> statement-breakpoint
ALTER TABLE `institutions` ADD `contactPerson` varchar(220);--> statement-breakpoint
ALTER TABLE `institutions` ADD `contactDesignation` varchar(160);--> statement-breakpoint
ALTER TABLE `institutions` ADD `sourceDocument` varchar(500);--> statement-breakpoint
ALTER TABLE `institutions` ADD `sourcePage` varchar(40);--> statement-breakpoint
ALTER TABLE `institutions` ADD `sourceRecordReference` varchar(240);--> statement-breakpoint
ALTER TABLE `institutions` ADD `importBatchId` varchar(100);--> statement-breakpoint
ALTER TABLE `notifications` ADD `relatedProjectId` int;--> statement-breakpoint
ALTER TABLE `problems` ADD `submitterEmail` varchar(320);--> statement-breakpoint
ALTER TABLE `problems` ADD `emailVerified` int DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `problems` ADD `emailVerifiedAt` timestamp;--> statement-breakpoint
ALTER TABLE `projects` ADD `projectCode` varchar(40);--> statement-breakpoint
ALTER TABLE `projects` ADD `institutionId` int;--> statement-breakpoint
ALTER TABLE `projects` ADD `departmentId` int;--> statement-breakpoint
ALTER TABLE `projects` ADD `leadUserId` int;--> statement-breakpoint
ALTER TABLE `projects` ADD `facultyTeam` text;--> statement-breakpoint
ALTER TABLE `projects` ADD `studentTeam` text;--> statement-breakpoint
ALTER TABLE `projects` ADD `industryPartner` varchar(220);--> statement-breakpoint
ALTER TABLE `projects` ADD `verifiedBy` int;--> statement-breakpoint
ALTER TABLE `projects` ADD `verifiedAt` timestamp;--> statement-breakpoint
ALTER TABLE `projects` ADD `verificationRole` varchar(120);--> statement-breakpoint
ALTER TABLE `projects` ADD `verificationNotes` text;--> statement-breakpoint
ALTER TABLE `projects` ADD CONSTRAINT `projects_projectCode_unique` UNIQUE(`projectCode`);