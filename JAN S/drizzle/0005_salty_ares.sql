CREATE TABLE `projectCollaborators` (
	`id` int AUTO_INCREMENT NOT NULL,
	`projectId` int NOT NULL,
	`partnerType` varchar(40) NOT NULL,
	`institutionId` int,
	`departmentId` int,
	`startupId` int,
	`role` varchar(160) NOT NULL,
	`assignedBy` int NOT NULL,
	`assignedAt` timestamp NOT NULL DEFAULT (now()),
	`removedAt` timestamp,
	`removedReason` varchar(500),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `projectCollaborators_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `projectCollaborators` ADD CONSTRAINT `projectCollaborators_projectId_projects_id_fk` FOREIGN KEY (`projectId`) REFERENCES `projects`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `projectCollaborators` ADD CONSTRAINT `projectCollaborators_institutionId_institutions_id_fk` FOREIGN KEY (`institutionId`) REFERENCES `institutions`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `projectCollaborators` ADD CONSTRAINT `projectCollaborators_departmentId_departments_id_fk` FOREIGN KEY (`departmentId`) REFERENCES `departments`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `projectCollaborators` ADD CONSTRAINT `projectCollaborators_startupId_startups_id_fk` FOREIGN KEY (`startupId`) REFERENCES `startups`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `projectCollaborators` ADD CONSTRAINT `projectCollaborators_assignedBy_users_id_fk` FOREIGN KEY (`assignedBy`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;