import { Media } from "@/models/media";

export interface IPoint {
    id: number
    long: number // šířka
    lat: number // výška
    timeAdded: Date
    createdBy: string
    name: string
    previewImg: Media | null
    infoImg: Media | null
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

    constructor(data: IPoint) {
        this.id = data.id;
        this.long = data.long;
        this.lat = data.lat;
        this.timeAdded = data.timeAdded;
        this.createdBy = data.createdBy;
        this.name = data.name;
        this.previewImg = data.previewImg;
        this.infoImg = data.infoImg;
    }
}