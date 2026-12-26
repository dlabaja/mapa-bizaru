import {Route} from "@/enums/route";

export abstract class RouterService {
    public readonly baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

    public abstract redirect(path: string): void;
    public abstract redirectNoHistory(path: string): void;
    public abstract refresh(): void;
    public abstract reload(): void;

    public profilePath(username: string) {
        return this.absUrl(this.join(Route.PROFILE, username))
    }

    public absUrl(relPath: string) {
        if (!this.baseUrl) {
            throw new Error("BaseUrl not set")
        }

        return this.join(this.baseUrl, relPath)
    }

    public join(...paths: string[]) {
        return paths
            .map(path => {
                path = path.trim();
                if (path.startsWith("/")) {
                    path = path.slice(1);
                }

                if (path.endsWith("/")) {
                    path = path.slice(0, path.length - 1);
                }
                return path;
            })
            .join("/");
    }
}