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
    private _session: User|null;
    private _routerService: RouterService;
    private _notifyService: NotifyService;

    constructor(user: User, session: User|null, routerService: RouterService, notifyService: NotifyService) {
        this.user = user;
        this._session = session;
        this._routerService = routerService;
        this._notifyService = notifyService;
        makeAutoObservable(this)
    }
    
    public set session(value: User|null) {
        this._session = value;
    }
    
    public get canEdit() {
        return this._session 
            && (this._session.admin || this._session.id == this.user.id)
    } 

    public async changeUsername(username: string) {
        if (this.user.username === username) {
            return;
        }
        
        if (username.length < 6 || username.length > 20) {
            this._notifyService.notify(NotificationType.ERROR, {message: "Přezdívka musí mít mezi 6 a 20 znaky", data: null})
            return;
        }

        try {
            await changeUsernameAction(username)
            this.user.username = username;
            this._routerService.redirect(this._routerService.profilePath(username));
            this._notifyService.notify(NotificationType.SUCCESS, {message: "Přezdívka úspěšně změněna", data: null});
        } catch {
            this._notifyService.notify(NotificationType.ERROR, {message: "Něco se pokazilo", data: null});
        }
    }
    
    public async changeAvatar(file: File, fileService: FileService) {
        try {
            await fileService.uploadData(file, "/api/media/change-avatar")
            
            runInAction(() => {
                this.user.avatarUrl = withRandomQueryParam(stripQueryParams(this.user.avatarUrl));
            })
            
            this._notifyService.notify(NotificationType.SUCCESS, {message: "Avatar změněn", data: null})
        }
        catch {
            this._notifyService.notify(NotificationType.ERROR, {message: "Nejde změnit avatar", data: null})
        }
    }
    
    public async changeBackground(file: File, fileService: FileService) {
        try {
            await fileService.uploadData(file, "/api/media/change-background")

            runInAction(() => {
                this.user.backgroundUrl = withRandomQueryParam(stripQueryParams(this.user.backgroundUrl));
            })
            
            this._notifyService.notify(NotificationType.SUCCESS, {message: "Pozadí změněno", data: null})
        }
        catch {
            this._notifyService.notify(NotificationType.ERROR, {message: "Nejde změnit pozadí", data: null})
        }
    }
}