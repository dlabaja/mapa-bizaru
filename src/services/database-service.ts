import {createClient} from "@libsql/client";
import {drizzle} from "drizzle-orm/libsql";
import {dataRelations} from "@/db/schema"

export type DbClient = ReturnType<typeof createDb>;

export class DatabaseService {
    public readonly db: DbClient;

    constructor(connectionString: string) {
        this.db = createDb(connectionString);
    }
}

function createDb(connectionString: string) {
    const client = createClient({ url: connectionString });
    return drizzle({ client, relations: dataRelations });
}