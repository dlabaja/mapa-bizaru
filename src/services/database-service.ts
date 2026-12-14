import {createClient} from "@libsql/client";
import {drizzle} from "drizzle-orm/libsql";
import {dataRelations} from "@/db/schema"

export class DatabaseService {
    public db;

    constructor(connectionString: string) {
        const client = createClient({url: connectionString});
        this.db = drizzle({client, relations: dataRelations});
    }
}