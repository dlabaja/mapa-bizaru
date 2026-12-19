import {Route} from "@/enums/route";

export class RouterService {
    public readonly baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    
    public profilePath(username: string) {
        return this.absPath(this.join(Route.PROFILE, username))
    }

    public absPath(relPath: string) {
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