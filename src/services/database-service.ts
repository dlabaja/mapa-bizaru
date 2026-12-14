import {createClient} from "@libsql/client";
import {drizzle} from "drizzle-orm/libsql";

export class DatabaseService {
    public db: ReturnType<typeof drizzle>;

    constructor(connectionString: string) {
        const client = createClient({url: connectionString});
        this.db = drizzle({client});
    }
}