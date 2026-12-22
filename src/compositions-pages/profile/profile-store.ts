import {User} from "@/models/user";
import {changeUsernameAction} from "@/actions/public/user-actions";
import {RouterService} from "@/services/router-service/router-service.abstract";
import {NotifyService} from "@/services/notify-service";
import {NotificationType} from "@/enums/notification-type";

export class ProfileStore {
    public user: User
    private _routerService: RouterService;
    private _notifyService: NotifyService;

    constructor(user: User, routerService: RouterService, notifyService: NotifyService) {
        this.user = user;
        this._routerService = routerService;
        this._notifyService = notifyService;
    }

    public async changeUsername(username: string) {
        if (this.user.username === username) {
            return;
        }
        
        if (username.length < 6 || username.length > 20) {
            this._notifyService.notify(NotificationType.ERROR, "Přezdívka musí mít mezi 6 a 20 znaky")
            return;
        }

        try {
            await changeUsernameAction(username)
            this.user.username = username;
            this._routerService.redirect(this._routerService.profilePath(username));
            this._notifyService.notify(NotificationType.SUCCESS, "Přezdívka úspěšně změněna");
        } catch {
            this._notifyService.notify(NotificationType.ERROR, "Něco se pokazilo");
        }
    }
}