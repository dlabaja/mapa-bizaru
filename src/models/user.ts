import {RouterService} from "@/services/router-service/router-service.abstract";
import {Post} from "@/models/post";

export interface IUser {
    id: string
    username: string
    admin: boolean
    avatarUrl: string
    backgroundUrl: string
    createdAt: Date
    updatedAt: Date
    posts?: Post[] 
}

export class User {
    public id: string;
    public username: string;
    public admin: boolean;
    public avatarUrl: string;
    public backgroundUrl: string;
    public createdAt: Date;
    public updatedAt: Date;
    public posts?: Post[];

    constructor(data: IUser) {
        this.id = data.id;
        this.username = data.username;
        this.admin = data.admin;
        this.avatarUrl = data.avatarUrl;
        this.backgroundUrl = data.backgroundUrl;
        this.createdAt = data.createdAt;
        this.updatedAt = data.updatedAt;
        this.posts = data.posts;
    }
    
    public static getDefaultAvatarUrl(routerService: RouterService) {
        return routerService.absUrl("media/default/avatar.webp")
    }

    public static getDefaultBackgroundUrl(routerService: RouterService) {
        return routerService.absUrl("media/default/background.webp")
    }
}