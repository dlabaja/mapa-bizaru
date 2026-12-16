PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_post` (
	`id` integer PRIMARY KEY,
	`author_id` text NOT NULL,
	`point_id` integer,
	`date_published` integer DEFAULT (cast (unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`content` text NOT NULL,
	CONSTRAINT `fk_post_author_id_user_id_fk` FOREIGN KEY (`author_id`) REFERENCES `user`(`id`) ON DELETE CASCADE,
	CONSTRAINT `fk_post_point_id_point_id_fk` FOREIGN KEY (`point_id`) REFERENCES `point`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
INSERT INTO `__new_post`(`id`, `author_id`, `point_id`, `date_published`, `content`) SELECT `id`, `author_id`, `point_id`, `date_published`, `content` FROM `post`;--> statement-breakpoint
DROP TABLE `post`;--> statement-breakpoint
ALTER TABLE `__new_post` RENAME TO `post`;--> statement-breakpoint
PRAGMA foreign_keys=ON;