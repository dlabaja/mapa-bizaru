import {integer, real, snakeCase, text} from "drizzle-orm/sqlite-core";
import {defineRelations, sql} from "drizzle-orm";
import {user} from "@/auth/auth-schema";
import {MediaType} from "@/enums/media-type";
import {MediaOwner} from "@/enums/media-owner";

// autoIncrement -> nikdy se nepoužije pk, který už v databázi někdy byl (můžou být díry)

export const userProfile =  snakeCase.table("user-profile", {
    // user.id == userProfile.id
    id: text().primaryKey()
        // při smazání fk se smaže i tenhle záznam
        .references(() => user.id, {onDelete: "cascade"}),
    backgroundSrc: text().notNull(),
});

export const post = snakeCase.table("post", {
    id: integer().primaryKey(),
    authorId: text().notNull()
        .references(() => user.id, {onDelete: "cascade"}),
    pointId: integer()
        .references(() => point.id, {onDelete: "cascade"}),
    datePublished: date().notNull(),
    content: text().notNull()
});

export const point = snakeCase.table("point", {
    id: integer().primaryKey({autoIncrement: true}),
    long: real().notNull(),
    lat: real().notNull(),
    timeAdded: date().notNull(),
    name: text().unique().notNull(),
});

export const wiki = snakeCase.table("wiki", {
    id: integer().primaryKey()
        .references(() => point.id, {onDelete: "cascade"}),
    title: text().notNull()
})

export const media = snakeCase.table("media", {
    id: integer().primaryKey(),
    ownerId: integer().notNull(),
    mediaOwner: integer().$type<MediaOwner>().notNull(),
    src: text().notNull(),
    type: integer().$type<MediaType>().notNull()
});

export const dataRelations = defineRelations(
    {userProfile, user, post, point, media, wiki},
    (r => ({
        userProfile: {
            user: r.one.user({
                from: r.userProfile.id,
                to: r.user.id
            })
        },
        post: {
            author: r.one.user({
                from: r.post.authorId,
                to: r.user.id
            }),
            point: r.one.point({
                from: r.post.pointId,
                to: r.point.id
            }),
            media: r.many.media({
                from: r.post.id,
                to: r.media.ownerId,
                where: {
                    mediaOwner: MediaOwner.POST
                }
            })
        },
        point: {
            img: r.one.media({
                from: r.point.id,
                to: r.media.ownerId,
                where: {
                    mediaOwner: MediaOwner.POINT
                }
            })
        },
        wiki: {
            media: r.many.media({
                from: r.wiki.id,
                to: r.media.ownerId,
                where: {
                    mediaOwner: MediaOwner.WIKI
                }
            })
        }
    }))
)

function date() {
    return integer({mode: "timestamp_ms"})
        .default(sql`(cast (unixepoch('subsecond') * 1000 as integer))`)
}

export * from "../auth/auth-schema";