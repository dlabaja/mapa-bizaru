import {Route} from "@/enums/route";

export class RouterService {
    public profilePath(username: string) {
        return this.join(Route.PROFILE, username)
    }

    private join(...paths: string[]) {
        return paths.join("/");
    }
}