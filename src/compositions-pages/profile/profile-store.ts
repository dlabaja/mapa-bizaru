import {User} from "@/models/user";
import {changeUsernameAction} from "@/actions/public/user-actions";
import {RouterService} from "@/services/router-service/router-service.abstract";
import {NotifyService} from "@/services/notify-service";
import {NotificationType} from "@/enums/notification-type";
import {makeAutoObservable, runInAction} from "mobx";
import {FileService} from "@/services/file-service";
import {stripQueryParams, withRandomQueryParam} from "@/utils/url-utils";

export class ProfileStore {
    public user: User
    private _routerService: RouterService;
    private _notifyService: NotifyService;

    constructor(user: User, routerService: RouterService, notifyService: NotifyService) {
        this.user = user;
        this._routerService = routerService;
        this._notifyService = notifyService;
        makeAutoObservable(this)
    }
    
    public canEdit(session: User) {
        return session.admin || session.id == this.user.id
    } 

    public async changeUsername(session: User, username: string) {
        if (session.username === username) {
            return;
        }
        
        if (username.length < 6 || username.length > 20) {
            this._notifyService.notify(NotificationType.ERROR, {message: "Přezdívka musí mít mezi 6 a 20 znaky", data: null})
            return;
        }

        try {
            await changeUsernameAction(username, session.id)
            this.user.username = username;
            this._routerService.redirect(this._routerService.profilePath(username));
            this._notifyService.notify(NotificationType.SUCCESS, {message: "Přezdívka úspěšně změněna", data: null});
        } catch {
            this._notifyService.notify(NotificationType.ERROR, {message: "Něco se pokazilo", data: null});
        }
    }
    
    public async changeAvatar(session: User, file: File, fileService: FileService) {
        try {
            await fileService.uploadData({
                file: file
            }, "/api/media/change-avatar")
            
            runInAction(() => {
                this.user.avatarUrl = withRandomQueryParam(stripQueryParams(session.avatarUrl));
            })
            
            this._notifyService.notify(NotificationType.SUCCESS, {message: "Avatar změněn", data: null})
        }
        catch {
            this._notifyService.notify(NotificationType.ERROR, {message: "Nejde změnit avatar", data: null})
        }
    }
    
    public async changeBackground(session: User, file: File, fileService: FileService) {
        try {
            await fileService.uploadData({
                file: file
            }, "/api/media/change-background")

            runInAction(() => {
                this.user.backgroundUrl = withRandomQueryParam(stripQueryParams(session.backgroundUrl));
            })
            
            this._notifyService.notify(NotificationType.SUCCESS, {message: "Pozadí změněno", data: null})
        }
        catch {
            this._notifyService.notify(NotificationType.ERROR, {message: "Nejde změnit pozadí", data: null})
        }
    }
}