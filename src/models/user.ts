import {RouterService} from "@/services/router-service/router-service.abstract";
import {Post} from "@/models/post";
import {PointLikes} from "@/models/point-likes";
import {PointVisited} from "@/models/point-visited";

export interface IUser {
    id: string
    username: string
    admin: boolean
    avatarUrl: string
    backgroundUrl: string
    createdAt: Date
    updatedAt: Date
    posts?: Post[]
    pointLikes?: PointLikes[]
    pointVisited?: PointVisited[]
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
    public pointLikes?: PointLikes[];
    public pointVisited?: PointVisited[];

    constructor(data: IUser) {
        this.id = data.id;
        this.username = data.username;
        this.admin = data.admin;
        this.avatarUrl = data.avatarUrl;
        this.backgroundUrl = data.backgroundUrl;
        this.createdAt = data.createdAt;
        this.updatedAt = data.updatedAt;
        this.posts = data.posts;
        this.pointLikes = data.pointLikes;
        this.pointVisited = data.pointVisited;
    }
    
    public static getDefaultAvatarUrl(routerService: RouterService) {
        return routerService.absUrl("media/default/avatar.webp")
    }

    public static getDefaultBackgroundUrl(routerService: RouterService) {
        return routerService.absUrl("media/default/background.webp")
    }
}