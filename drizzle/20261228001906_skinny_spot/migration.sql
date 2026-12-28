CREATE TABLE `point-likes` (
	`point_id` integer NOT NULL,
	`user_id` text NOT NULL,
	CONSTRAINT `point-likes_pk` PRIMARY KEY(`point_id`, `user_id`),
	CONSTRAINT `fk_point-likes_point_id_point_id_fk` FOREIGN KEY (`point_id`) REFERENCES `point`(`id`),
	CONSTRAINT `fk_point-likes_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `point-visited` (
	`point_id` integer NOT NULL,
	`user_id` text NOT NULL,
	CONSTRAINT `point-visited_pk` PRIMARY KEY(`point_id`, `user_id`),
	CONSTRAINT `fk_point-visited_point_id_point_id_fk` FOREIGN KEY (`point_id`) REFERENCES `point`(`id`),
	CONSTRAINT `fk_point-visited_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE CASCADE
);
