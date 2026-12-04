CREATE TABLE `aiChatMessages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sessionId` int NOT NULL,
	`role` varchar(20) NOT NULL,
	`content` text NOT NULL,
	`sourceRefs` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `aiChatMessages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `aiChatSessions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`language` varchar(20) NOT NULL DEFAULT 'en',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `aiChatSessions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `auditLogs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`userRole` varchar(80),
	`action` varchar(160) NOT NULL,
	`entityType` varchar(80) NOT NULL,
	`entityId` int,
	`previousValue` json,
	`newValue` json,
	`timezone` varchar(80) NOT NULL DEFAULT 'Asia/Kolkata',
	`deviceMetadata` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `auditLogs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `certificates` (
	`id` int AUTO_INCREMENT NOT NULL,
	`certificateId` varchar(80) NOT NULL,
	`verificationCode` varchar(100) NOT NULL,
	`userId` int NOT NULL,
	`projectId` int,
	`problemId` int,
	`participantName` varchar(220) NOT NULL,
	`role` varchar(120) NOT NULL,
	`projectName` varchar(220) NOT NULL,
	`institution` varchar(220),
	`contribution` text NOT NULL,
	`status` varchar(60) NOT NULL DEFAULT 'pending',
	`issueDate` timestamp,
	`authorizedSignature` varchar(220),
	`createdBy` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`revokedAt` timestamp,
	CONSTRAINT `certificates_id` PRIMARY KEY(`id`),
	CONSTRAINT `certificates_certificateId_unique` UNIQUE(`certificateId`),
	CONSTRAINT `certificates_verificationCode_unique` UNIQUE(`verificationCode`)
);
--> statement-breakpoint
CREATE TABLE `fileChunks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sessionId` int NOT NULL,
	`chunkIndex` int NOT NULL,
	`sizeBytes` int NOT NULL,
	`storageKey` varchar(500) NOT NULL,
	`storageUrl` varchar(500) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `fileChunks_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `fileUploadSessions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sessionCode` varchar(80) NOT NULL,
	`problemId` int NOT NULL,
	`userId` int NOT NULL,
	`filename` varchar(220) NOT NULL,
	`mimeType` varchar(120) NOT NULL,
	`totalBytes` int NOT NULL,
	`chunkSize` int NOT NULL,
	`totalChunks` int NOT NULL,
	`uploadedChunks` int NOT NULL DEFAULT 0,
	`status` varchar(60) NOT NULL DEFAULT 'created',
	`manifestKey` varchar(500),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `fileUploadSessions_id` PRIMARY KEY(`id`),
	CONSTRAINT `fileUploadSessions_sessionCode_unique` UNIQUE(`sessionCode`)
);
--> statement-breakpoint
CREATE TABLE `lifecycleEvents` (
	`id` int AUTO_INCREMENT NOT NULL,
	`problemId` int,
	`projectId` int,
	`stage` varchar(80) NOT NULL,
	`action` varchar(120) NOT NULL,
	`actorId` int,
	`actorRole` varchar(80),
	`notes` text,
	`previousStatus` varchar(80),
	`newStatus` varchar(80),
	`metadata` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `lifecycleEvents_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `problemImpactMetrics` (
	`id` int AUTO_INCREMENT NOT NULL,
	`problemId` int NOT NULL,
	`metricName` varchar(160) NOT NULL,
	`beforeValue` double,
	`afterValue` double,
	`unit` varchar(60),
	`observation` text,
	`measuredAt` timestamp NOT NULL DEFAULT (now()),
	`source` varchar(300),
	`createdBy` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `problemImpactMetrics_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `projectImpactMetrics` (
	`id` int AUTO_INCREMENT NOT NULL,
	`projectId` int NOT NULL,
	`metricName` varchar(160) NOT NULL,
	`beforeValue` double,
	`afterValue` double,
	`unit` varchar(60),
	`observation` text,
	`measuredAt` timestamp NOT NULL DEFAULT (now()),
	`source` varchar(300),
	`createdBy` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `projectImpactMetrics_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `projectStageUpdates` (
	`id` int AUTO_INCREMENT NOT NULL,
	`projectId` int NOT NULL,
	`stage` varchar(80) NOT NULL,
	`title` varchar(220) NOT NULL,
	`notes` text NOT NULL,
	`status` varchar(60) NOT NULL DEFAULT 'submitted',
	`actorId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `projectStageUpdates_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `recognitionAwards` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`projectId` int,
	`rewardId` int,
	`title` varchar(220) NOT NULL,
	`description` text NOT NULL,
	`status` varchar(60) NOT NULL DEFAULT 'pending',
	`awardedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `recognitionAwards_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `recognitionRewards` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(180) NOT NULL,
	`rewardType` varchar(80) NOT NULL,
	`enabled` int NOT NULL DEFAULT 1,
	`eligibility` text NOT NULL,
	`prizeAmount` double,
	`updatedBy` int,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `recognitionRewards_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `role` enum('user','admin','institution','faculty','student','startup') NOT NULL DEFAULT 'user';--> statement-breakpoint
ALTER TABLE `institutions` ADD `address` text;--> statement-breakpoint
ALTER TABLE `institutions` ADD `laboratories` text;--> statement-breakpoint
ALTER TABLE `institutions` ADD `researchCentres` text;--> statement-breakpoint
ALTER TABLE `institutions` ADD `innovationCentres` text;--> statement-breakpoint
ALTER TABLE `institutions` ADD `incubationCentres` text;--> statement-breakpoint
ALTER TABLE `institutions` ADD `technologies` text;--> statement-breakpoint
ALTER TABLE `institutions` ADD `expertise` text;--> statement-breakpoint
ALTER TABLE `institutions` ADD `officialEmail` varchar(320);--> statement-breakpoint
ALTER TABLE `institutions` ADD `departmentEmail` varchar(320);--> statement-breakpoint
ALTER TABLE `institutions` ADD `officialPhone` varchar(80);--> statement-breakpoint
ALTER TABLE `institutions` ADD `updatedAt` timestamp DEFAULT (now()) NOT NULL ON UPDATE CURRENT_TIMESTAMP;--> statement-breakpoint
ALTER TABLE `problems` ADD `language` enum('en','hi','mixed') DEFAULT 'en' NOT NULL;--> statement-breakpoint
ALTER TABLE `problems` ADD `customCategory` varchar(160);--> statement-breakpoint
ALTER TABLE `problems` ADD `customSubcategory` varchar(160);--> statement-breakpoint
ALTER TABLE `problems` ADD `affectedPopulation` int;--> statement-breakpoint
ALTER TABLE `problems` ADD `affectedPopulationUnknown` int DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `problems` ADD `affectedPopulationRange` varchar(40);--> statement-breakpoint
ALTER TABLE `problems` ADD `aiReason` text;--> statement-breakpoint
ALTER TABLE `projects` ADD `finalSummary` json;--> statement-breakpoint
ALTER TABLE `projects` ADD `startedAt` timestamp DEFAULT (now()) NOT NULL;--> statement-breakpoint
ALTER TABLE `projects` ADD `completedAt` timestamp;--> statement-breakpoint
ALTER TABLE `startups` ADD `industry` varchar(160);--> statement-breakpoint
ALTER TABLE `startups` ADD `state` varchar(80) DEFAULT 'Jharkhand' NOT NULL;--> statement-breakpoint
ALTER TABLE `startups` ADD `description` text;--> statement-breakpoint
ALTER TABLE `startups` ADD `technology` text;--> statement-breakpoint
ALTER TABLE `startups` ADD `expertise` text;--> statement-breakpoint
ALTER TABLE `startups` ADD `supportCapabilities` text;--> statement-breakpoint
ALTER TABLE `startups` ADD `prototypeCapability` varchar(220);--> statement-breakpoint
ALTER TABLE `startups` ADD `hardwareCapability` varchar(220);--> statement-breakpoint
ALTER TABLE `startups` ADD `softwareCapability` varchar(220);--> statement-breakpoint
ALTER TABLE `startups` ADD `manufacturingCapability` varchar(220);--> statement-breakpoint
ALTER TABLE `startups` ADD `testingCapability` varchar(220);--> statement-breakpoint
ALTER TABLE `startups` ADD `deploymentCapability` varchar(220);--> statement-breakpoint
ALTER TABLE `startups` ADD `mentorshipCapability` varchar(220);--> statement-breakpoint
ALTER TABLE `startups` ADD `fundingSupport` text;--> statement-breakpoint
ALTER TABLE `startups` ADD `officialContact` varchar(500);--> statement-breakpoint
ALTER TABLE `startups` ADD `updatedAt` timestamp DEFAULT (now()) NOT NULL ON UPDATE CURRENT_TIMESTAMP;--> statement-breakpoint
ALTER TABLE `users` ADD `language` enum('en','hi') DEFAULT 'en' NOT NULL;