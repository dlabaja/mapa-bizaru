PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_point` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`created_by` text DEFAULT '0' NOT NULL,
	`long` real NOT NULL,
	`lat` real NOT NULL,
	`time_added` integer DEFAULT (cast (unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`name` text NOT NULL UNIQUE,
	CONSTRAINT `fk_point_created_by_user_id_fk` FOREIGN KEY (`created_by`) REFERENCES `user`(`id`)
);
--> statement-breakpoint
INSERT INTO `__new_point`(`id`, `created_by`, `long`, `lat`, `time_added`, `name`) SELECT `id`, `created_by`, `long`, `lat`, `time_added`, `name` FROM `point`;--> statement-breakpoint
DROP TABLE `point`;--> statement-breakpoint
ALTER TABLE `__new_point` RENAME TO `point`;--> statement-breakpoint
PRAGMA foreign_keys=ON;