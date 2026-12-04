CREATE TABLE `activities` (
	`id` int AUTO_INCREMENT NOT NULL,
	`type` varchar(80) NOT NULL,
	`title` varchar(240) NOT NULL,
	`detail` text NOT NULL,
	`district` varchar(80),
	`problemId` int,
	`projectId` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `activities_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `institutions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(220) NOT NULL,
	`type` varchar(120) NOT NULL,
	`state` varchar(80) NOT NULL,
	`city` varchar(120) NOT NULL,
	`website` varchar(500),
	`researchAreas` text NOT NULL,
	`departments` text,
	`sourceUrl` varchar(500) NOT NULL,
	`sourceName` varchar(160) NOT NULL,
	`verificationStatus` enum('verified','pending','outdated','archived') NOT NULL DEFAULT 'verified',
	`lastVerifiedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `institutions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `notifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`title` varchar(220) NOT NULL,
	`message` text NOT NULL,
	`kind` varchar(80) NOT NULL,
	`isRead` int NOT NULL DEFAULT 0,
	`relatedProblemId` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `notifications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `problemAttachments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`problemId` int NOT NULL,
	`userId` int NOT NULL,
	`filename` varchar(220) NOT NULL,
	`mimeType` varchar(120) NOT NULL,
	`sizeBytes` int NOT NULL,
	`storageKey` varchar(500) NOT NULL,
	`storageUrl` varchar(500) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `problemAttachments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `problems` (
	`id` int AUTO_INCREMENT NOT NULL,
	`problemCode` varchar(32) NOT NULL,
	`userId` int NOT NULL,
	`title` varchar(220) NOT NULL,
	`description` text NOT NULL,
	`category` varchar(80) NOT NULL,
	`subcategory` varchar(120) NOT NULL,
	`district` varchar(80) NOT NULL,
	`block` varchar(100),
	`panchayat` varchar(120),
	`village` varchar(160),
	`latitude` double,
	`longitude` double,
	`locationAccuracy` double,
	`status` enum('submitted','under_review','validated','research_matched','project_started','prototype','field_testing','implemented','impact_measurement','solved','rejected','duplicate','needs_info','on_hold') NOT NULL DEFAULT 'submitted',
	`priority` enum('low','medium','high','critical') NOT NULL DEFAULT 'medium',
	`severity` int NOT NULL DEFAULT 3,
	`aiSummary` text,
	`aiAnalysis` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `problems_id` PRIMARY KEY(`id`),
	CONSTRAINT `problems_problemCode_unique` UNIQUE(`problemCode`)
);
--> statement-breakpoint
CREATE TABLE `projectMembers` (
	`id` int AUTO_INCREMENT NOT NULL,
	`projectId` int NOT NULL,
	`userId` int NOT NULL,
	`memberRole` varchar(100) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `projectMembers_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `projectMilestones` (
	`id` int AUTO_INCREMENT NOT NULL,
	`projectId` int NOT NULL,
	`name` varchar(220) NOT NULL,
	`status` varchar(60) NOT NULL DEFAULT 'planned',
	`dueDate` timestamp,
	`completedAt` timestamp,
	CONSTRAINT `projectMilestones_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `projects` (
	`id` int AUTO_INCREMENT NOT NULL,
	`problemId` int NOT NULL,
	`name` varchar(220) NOT NULL,
	`institutionName` varchar(220),
	`startupName` varchar(220),
	`objective` text NOT NULL,
	`status` varchar(80) NOT NULL DEFAULT 'project_started',
	`progress` int NOT NULL DEFAULT 10,
	`nextMilestone` varchar(240),
	`createdBy` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `projects_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `schemes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(240) NOT NULL,
	`category` varchar(100) NOT NULL,
	`beneficiary` varchar(160) NOT NULL,
	`summary` text NOT NULL,
	`benefits` text NOT NULL,
	`eligibility` text NOT NULL,
	`application` text NOT NULL,
	`sourceUrl` varchar(500) NOT NULL,
	`sourceName` varchar(160) NOT NULL,
	`verificationStatus` enum('verified','pending','outdated','archived') NOT NULL DEFAULT 'verified',
	`lastVerifiedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `schemes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `solutions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(240) NOT NULL,
	`category` varchar(100) NOT NULL,
	`problemSolved` text NOT NULL,
	`description` text NOT NULL,
	`technology` text NOT NULL,
	`implementedAt` varchar(180) NOT NULL,
	`institution` varchar(220),
	`company` varchar(220),
	`impact` text NOT NULL,
	`sourceUrl` varchar(500) NOT NULL,
	`sourceName` varchar(160) NOT NULL,
	`verificationStatus` enum('verified','pending','outdated','archived') NOT NULL DEFAULT 'pending',
	`lastVerifiedAt` timestamp NOT NULL DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `solutions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `startups` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(220) NOT NULL,
	`sector` varchar(120) NOT NULL,
	`city` varchar(120) NOT NULL,
	`website` varchar(500),
	`service` text NOT NULL,
	`capabilities` text NOT NULL,
	`sourceUrl` varchar(500) NOT NULL,
	`sourceName` varchar(160) NOT NULL,
	`verificationStatus` enum('verified','pending','outdated','archived') NOT NULL DEFAULT 'verified',
	`lastVerifiedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `startups_id` PRIMARY KEY(`id`)
);
