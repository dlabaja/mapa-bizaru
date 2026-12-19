ALTER TABLE `user` RENAME COLUMN `avatar_src` TO `avatar_url`;--> statement-breakpoint
ALTER TABLE `user` RENAME COLUMN `background_src` TO `background_url`;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_user` (
	`id` text PRIMARY KEY,
	`username` text NOT NULL,
	`email` text NOT NULL UNIQUE,
	`email_verified` integer DEFAULT false NOT NULL,
	`admin` integer DEFAULT false NOT NULL,
	`avatar_url` text,
	`background_url` text,
	`created_at` integer DEFAULT (cast (unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast (unixepoch('subsecond') * 1000 as integer)) NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_user`(`id`, `username`, `email`, `admin`, `avatar_url`, `background_url`, `created_at`, `updated_at`) SELECT `id`, `username`, `email`, `admin`, `avatar_url`, `background_url`, `created_at`, `updated_at` FROM `user`;--> statement-breakpoint
DROP TABLE `user`;--> statement-breakpoint
ALTER TABLE `__new_user` RENAME TO `user`;--> statement-breakpoint
PRAGMA foreign_keys=ON;