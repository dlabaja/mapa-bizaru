PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_wiki` (
	`id` integer PRIMARY KEY,
	`title` text NOT NULL,
	CONSTRAINT `fk_wiki_id_point_id_fk` FOREIGN KEY (`id`) REFERENCES `point`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
INSERT INTO `__new_wiki`(`id`, `title`) SELECT `id`, `title` FROM `wiki`;--> statement-breakpoint
DROP TABLE `wiki`;--> statement-breakpoint
ALTER TABLE `__new_wiki` RENAME TO `wiki`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_point` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`long` real NOT NULL,
	`lat` real NOT NULL,
	`time_added` integer DEFAULT (cast (unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`name` text NOT NULL UNIQUE
);
--> statement-breakpoint
INSERT INTO `__new_point`(`id`, `long`, `lat`, `time_added`, `name`) SELECT `id`, `long`, `lat`, `time_added`, `name` FROM `point`;--> statement-breakpoint
DROP TABLE `point`;--> statement-breakpoint
ALTER TABLE `__new_point` RENAME TO `point`;--> statement-breakpoint
PRAGMA foreign_keys=ON;