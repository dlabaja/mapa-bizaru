CREATE TABLE `comment` (
	`id` integer PRIMARY KEY,
	`author_id` text,
	`post_id` integer,
	`date_published` integer DEFAULT (cast (unixepoch('subsecond') * 1000 as integer)),
	`content` text,
	CONSTRAINT `fk_comment_author_id_user_id_fk` FOREIGN KEY (`author_id`) REFERENCES `user`(`id`) ON DELETE CASCADE,
	CONSTRAINT `fk_comment_post_id_post_id_fk` FOREIGN KEY (`post_id`) REFERENCES `post`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `like` (
	`liked_id` integer,
	`user_id` text,
	`liked_type` integer NOT NULL,
	CONSTRAINT `like_pk` PRIMARY KEY(`liked_id`, `user_id`, `liked_type`),
	CONSTRAINT `fk_like_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `media` (
	`id` integer PRIMARY KEY,
	`owner_id` integer,
	`media_owner` integer NOT NULL,
	`src` text NOT NULL,
	`type` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `point` (
	`id` integer PRIMARY KEY,
	`long` real NOT NULL,
	`lat` real NOT NULL,
	`time_added` integer DEFAULT (cast (unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`name` text NOT NULL UNIQUE
);
--> statement-breakpoint
CREATE TABLE `post` (
	`id` integer PRIMARY KEY,
	`author_id` text,
	`point_id` integer,
	`date_published` integer DEFAULT (cast (unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`content` text NOT NULL,
	CONSTRAINT `fk_post_author_id_user_id_fk` FOREIGN KEY (`author_id`) REFERENCES `user`(`id`) ON DELETE CASCADE,
	CONSTRAINT `fk_post_point_id_point_id_fk` FOREIGN KEY (`point_id`) REFERENCES `point`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `user-profile` (
	`id` text PRIMARY KEY,
	`avatar_src` text NOT NULL,
	`background_src` text NOT NULL,
	`bio` text,
	`instagram` text,
	`facebook` text,
	CONSTRAINT `fk_user-profile_id_user_id_fk` FOREIGN KEY (`id`) REFERENCES `user`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `wiki` (
	`id` integer PRIMARY KEY,
	`title` text
);
--> statement-breakpoint
CREATE TABLE `account` (
	`id` text PRIMARY KEY,
	`account_id` text NOT NULL,
	`provider_id` text NOT NULL,
	`user_id` text NOT NULL,
	`access_token` text,
	`refresh_token` text,
	`id_token` text,
	`access_token_expires_at` integer,
	`refresh_token_expires_at` integer,
	`scope` text,
	`password` text,
	`created_at` integer DEFAULT (cast (unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`updated_at` integer NOT NULL,
	CONSTRAINT `fk_account_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `session` (
	`id` text PRIMARY KEY,
	`expires_at` integer NOT NULL,
	`token` text NOT NULL UNIQUE,
	`created_at` integer DEFAULT (cast (unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`updated_at` integer NOT NULL,
	`ip_address` text,
	`user_agent` text,
	`user_id` text NOT NULL,
	CONSTRAINT `fk_session_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `user` (
	`id` text PRIMARY KEY,
	`name` text NOT NULL,
	`email` text NOT NULL UNIQUE,
	`email_verified` integer DEFAULT false NOT NULL,
	`image` text,
	`created_at` integer DEFAULT (cast (unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast (unixepoch('subsecond') * 1000 as integer)) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `verification` (
	`id` text PRIMARY KEY,
	`identifier` text NOT NULL,
	`value` text NOT NULL,
	`expires_at` integer NOT NULL,
	`created_at` integer DEFAULT (cast (unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast (unixepoch('subsecond') * 1000 as integer)) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `account_userId_idx` ON `account` (`user_id`);--> statement-breakpoint
CREATE INDEX `session_userId_idx` ON `session` (`user_id`);--> statement-breakpoint
CREATE INDEX `verification_identifier_idx` ON `verification` (`identifier`);