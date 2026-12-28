import {getDb, getSession} from "@/containers/server-container";
import {ok} from "@/utils/response-utils";

export async function GET(request: Request) {
    const user = await getSession();
    if (!user) {
        return ok(null);
    }

    const db = await getDb()
    const result = await db.query.user.findFirst({
        where: {
            id: user.id
        },
        with: {
            pointVisited: {
                with: {
                    point: true,
                },
            },
            pointLikes: {
                with: {
                    point: true,
                },
            },
        },
    });

    if (!result) {
        return ok(null);
    }

    return ok({
        // typesafe filter, nejdřív map a potom flat
        // https://stackoverflow.com/questions/43118692/typescript-filter-out-nulls-from-an-array
        likedPoints: result.pointLikes.flatMap(x => x.point ? [x.point] : []),
        visitedPoints: result.pointVisited.flatMap(x => x.point ? [x.point] : [])
    })
}