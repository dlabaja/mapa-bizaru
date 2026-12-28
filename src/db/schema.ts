import {index, integer, primaryKey, real, snakeCase, text} from "drizzle-orm/sqlite-core";
import {defineRelations, sql} from "drizzle-orm";
import {MediaType} from "@/enums/media-type";
import {MediaOwner} from "@/enums/media-owner";

export const user = snakeCase.table("user",
    {
        id: text().primaryKey(),
        username: text().notNull(),
        email: text().notNull().unique(),
        emailVerified: boolean().default(false).notNull(),
        admin: boolean().default(false).notNull(),
        avatarUrl: text(),
        backgroundUrl: text(),
        createdAt: date().notNull(),
        updatedAt: date().notNull()
            .$onUpdate(() => /* @__PURE__ */ new Date()),
    }, (table) => [index("user_username_idx").on(table.username)]
);

export const post = snakeCase.table("post", {
    id: integer().primaryKey(),
    authorId: text().notNull()
        .references(() => user.id, {onDelete: "cascade"}),
    pointId: integer()
        .references(() => point.id, {onDelete: "cascade"}),
    datePublished: date().notNull(),
    content: text().notNull()
});

// autoIncrement -> nikdy se nepoužije pk, který už v databázi někdy byl (můžou být díry)
export const point = snakeCase.table("point", {
    id: integer().primaryKey({autoIncrement: true}),
    createdBy: text().notNull(),
    // při smazání uživatele chci point nechat
    //.references(() => user.id),
    long: real().notNull(),
    lat: real().notNull(),
    timeAdded: date().notNull(),
    name: text().unique().notNull(),
});

export const media = snakeCase.table("media", {
    id: integer().primaryKey(),
    ownerId: integer().notNull(),
    mediaOwner: integer().$type<MediaOwner>().notNull(),
    src: text().notNull(),
    type: integer().$type<MediaType>().notNull()
});

export const pointLikes = snakeCase.table("point-likes",
    {
        pointId: integer().notNull()
            .references(() => point.id),
        userId: text().notNull()
            .references(() => user.id, {onDelete: "cascade"})
    }, 
    (table) => [primaryKey({ columns: [table.pointId, table.userId] })]
);

export const pointVisited = snakeCase.table("point-visited",
    {
        pointId: integer().notNull()
            .references(() => point.id),
        userId: text().notNull()
            .references(() => user.id, {onDelete: "cascade"})
    },
    (table) => [primaryKey({ columns: [table.pointId, table.userId] })]
);

export const session = snakeCase.table("session",
    {
        id: text().primaryKey(),
        expiresAt: date(false).notNull(),
        token: text().notNull().unique(),
        createdAt: date().notNull(),
        updatedAt: date(false).notNull()
            .$onUpdate(() => /* @__PURE__ */ new Date()),
        ipAddress: text(),
        userAgent: text(),
        userId: text().notNull()
            .references(() => user.id, {onDelete: "cascade"}),
    },
    (table) => [index("session_userId_idx").on(table.userId)],
);

export const account = snakeCase.table("account",
    {
        id: text().primaryKey(),
        accountId: text().notNull(),
        providerId: text().notNull(),
        userId: text().notNull()
            .references(() => user.id, {onDelete: "cascade"}),
        accessToken: text(),
        refreshToken: text(),
        idToken: text(),
        accessTokenExpiresAt: date(false),
        refreshTokenExpiresAt: date(false),
        scope: text(),
        password: text(),
        createdAt: date().notNull(),
        updatedAt: date(false).notNull()
            .$onUpdate(() => /* @__PURE__ */ new Date()),
    },
    (table) => [index("account_userId_idx").on(table.userId)],
);

export const verification = snakeCase.table("verification",
    {
        id: text().primaryKey(),
        identifier: text().notNull(),
        value: text().notNull(),
        expiresAt: date(false).notNull(),
        createdAt: date().notNull(),
        updatedAt: date().notNull()
            .$onUpdate(() => /* @__PURE__ */ new Date()),
    },
    (table) => [index("verification_identifier_idx").on(table.identifier)],
);

export const dataRelations = defineRelations(
    {user, post, point, media, session, account, verification, pointLikes, pointVisited},
    (r => ({
        user: {
            posts: r.many.post({
                from: r.user.id,
                to: r.post.authorId
            }),
            pointLikes: r.many.pointLikes({
                from: r.user.id,
                to: r.pointLikes.userId
            }),
            pointVisited: r.many.pointVisited({
                from: r.user.id,
                to: r.pointVisited.userId
            }),
            sessions: r.many.session({
                from: r.user.id,
                to: r.session.userId
            }),
            accounts: r.many.account({
                from: r.user.id,
                to: r.account.userId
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
            previewImg: r.one.media({
                from: r.point.id,
                to: r.media.ownerId,
                where: {
                    mediaOwner: MediaOwner.POINT
                }
            }),
            infoImg: r.one.media({
                from: r.point.id,
                to: r.media.ownerId,
                where: {
                    mediaOwner: MediaOwner.POINT_INFO
                }
            }),
            pointLikes: r.many.pointLikes({
                from: r.point.id,
                to: r.pointLikes.pointId
            }),
            pointVisited: r.many.pointVisited({
                from: r.point.id,
                to: r.pointVisited.pointId
            })
        },
        pointLikes: {
            point: r.one.point({
                from: r.pointLikes.pointId,
                to: r.point.id
            }),
            user: r.one.user({
                from: r.pointLikes.userId,
                to: r.user.id
            })
        },
        pointVisited: {
            point: r.one.point({
                from: r.pointVisited.pointId,
                to: r.point.id
            }),
            user: r.one.user({
                from: r.pointVisited.userId,
                to: r.user.id
            })
        },
        session: {
            user: r.one.user({
                from: r.session.userId,
                to: r.user.id
            })
        },
        account: {
            user: r.one.user({
                from: r.account.userId,
                to: r.user.id
            })
        }
    }))
)

function date(includeDefault: boolean = true) {
    const i = integer({mode: "timestamp_ms"});
    if (includeDefault) {
        i.default(sql`(cast (unixepoch('subsecond') * 1000 as integer))`)
    }
    return i;
}

function boolean() {
    return integer({mode: "boolean"});
}