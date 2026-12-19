import {RouterService} from "@/services/router-service";

export interface IUser {
    id: string;
    username: string;
    email: string;
    admin: boolean;
    avatarUrl: string;
    backgroundUrl: string;
    createdAt: Date;
    updatedAt: Date;
}

export class User {
    public id: string;
    public username: string;
    public email: string;
    public admin: boolean;
    public avatarUrl: string;
    public backgroundUrl: string;
    public createdAt: Date;
    public updatedAt: Date;

    constructor(data: IUser) {
        this.id = data.id;
        this.username = data.username;
        this.email = data.email;
        this.admin = data.admin;
        this.avatarUrl = data.avatarUrl;
        this.backgroundUrl = data.backgroundUrl;
        this.createdAt = data.createdAt;
        this.updatedAt = data.updatedAt;
    }
    
    public static getDefaultAvatarUrl(routerService: RouterService) {
        return routerService.absPath("media/default/avatar.webp")
    }

    public static getDefaultBackgroundUrl(routerService: RouterService) {
        return routerService.absPath("media/default/background.webp")
    }
}