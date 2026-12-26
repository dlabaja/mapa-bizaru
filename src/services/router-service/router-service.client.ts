import {RouterService} from "@/services/router-service/router-service.abstract";
import {AppRouterInstance} from "next/dist/shared/lib/app-router-context.shared-runtime";

export class RouterServiceClient extends RouterService {
    private _router: AppRouterInstance;

    constructor(router: AppRouterInstance) {
        super();
        this._router = router;
    }
    
    public async redirect(path: string) {
        this._router.push(path);
    }
    
    public async redirectNoHistory(path: string) {
        this._router.replace(path);
    }

    public refresh() {
        this._router.refresh();
    }

    public reload() {
        window.location.reload();
    }
}