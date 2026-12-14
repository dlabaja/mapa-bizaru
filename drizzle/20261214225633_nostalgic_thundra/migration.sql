PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_comment` (
	`id` integer PRIMARY KEY,
	`author_id` text,
	`post_id` integer,
	`date_published` integer DEFAULT (cast (unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`content` text NOT NULL,
	CONSTRAINT `fk_comment_author_id_user_id_fk` FOREIGN KEY (`author_id`) REFERENCES `user`(`id`) ON DELETE CASCADE,
	CONSTRAINT `fk_comment_post_id_post_id_fk` FOREIGN KEY (`post_id`) REFERENCES `post`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
INSERT INTO `__new_comment`(`id`, `author_id`, `post_id`, `date_published`, `content`) SELECT `id`, `author_id`, `post_id`, `date_published`, `content` FROM `comment`;--> statement-breakpoint
DROP TABLE `comment`;--> statement-breakpoint
ALTER TABLE `__new_comment` RENAME TO `comment`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_media` (
	`id` integer PRIMARY KEY,
	`owner_id` integer NOT NULL,
	`media_owner` integer NOT NULL,
	`src` text NOT NULL,
	`type` integer NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_media`(`id`, `owner_id`, `media_owner`, `src`, `type`) SELECT `id`, `owner_id`, `media_owner`, `src`, `type` FROM `media`;--> statement-breakpoint
DROP TABLE `media`;--> statement-breakpoint
ALTER TABLE `__new_media` RENAME TO `media`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_wiki` (
	`id` integer PRIMARY KEY,
	`title` text NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_wiki`(`id`, `title`) SELECT `id`, `title` FROM `wiki`;--> statement-breakpoint
DROP TABLE `wiki`;--> statement-breakpoint
ALTER TABLE `__new_wiki` RENAME TO `wiki`;--> statement-breakpoint
PRAGMA foreign_keys=ON;