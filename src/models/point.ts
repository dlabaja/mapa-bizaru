import { Media } from "@/models/media";
import {PointLikes} from "@/models/point-likes";
import {PointVisited} from "@/models/point-visited";

export interface IPoint {
    id: number
    long: number // šířka
    lat: number // výška
    timeAdded: Date
    createdBy: string
    name: string
    previewImg: Media | null
    infoImg: Media | null
    pointLikes?: PointLikes[]
    pointVisited?: PointVisited[]
}

export class Point {
    public id: number;
    public long: number;
    public lat: number;
    public timeAdded: Date;
    public createdBy: string
    public name: string;
    public previewImg: Media | null;
    public infoImg: Media | null;
    public pointLikes?: PointLikes[];
    public pointVisited?: PointVisited[];

    constructor(data: IPoint) {
        this.id = data.id;
        this.long = data.long;
        this.lat = data.lat;
        this.timeAdded = data.timeAdded;
        this.createdBy = data.createdBy;
        this.name = data.name;
        this.previewImg = data.previewImg;
        this.infoImg = data.infoImg;
        this.pointLikes = data.pointLikes;
        this.pointVisited = data.pointVisited;
    }
}