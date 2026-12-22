import {RouterService} from "@/services/router-service/router-service.abstract";
import {redirect, RedirectType} from "next/navigation";

export class RouterServiceServer extends RouterService {
    public redirect(path: string) {
        redirect(path, RedirectType.push);
    }
    
    public redirectNoHistory(path: string) {
        redirect(path, RedirectType.replace);
    }

    public reload() {
        throw new Error("Reload doesn't really exist on server :(");
    }
}