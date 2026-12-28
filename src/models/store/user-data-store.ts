import {UserData} from "@/models/user-data";
import {Point} from "@/models/point";
import {makeAutoObservable} from "mobx";

export class UserDataStore {
    private _userData: UserData|null;
    
    constructor(userData: UserData|null) {
        this._userData = userData;
        makeAutoObservable(this);
    }
    
    public setUserData(userData: UserData|null) {
        this._userData = userData;
    }
    
    public isVisited(point: Point) {
        return !!this._userData?.visitedPoints.find(x => x.id === point.id);
    }

    public isLiked(point: Point) {
        return !!this._userData?.likedPoints.find(x => x.id === point.id);
    }
    
    public like(point: Point) {
        if (!this._userData) {
            return;
        }
        
        this._userData.likedPoints.push(point);
    }
    
    public unlike(pointId: number) {
        if (!this._userData) {
            return;
        }
        
        this._userData.likedPoints =
            this._userData.likedPoints.filter(x => x.id !== pointId)
    }

    public visit(point: Point) {
        if (!this._userData) {
            return;
        }
        
        this._userData.visitedPoints.push(point);
    }

    public unvisit(pointId: number) {
        if (!this._userData) {
            return;
        }
        
        this._userData.visitedPoints =
            this._userData.visitedPoints.filter(x => x.id !== pointId)
    }
}