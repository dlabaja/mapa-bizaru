import {Point} from "@/models/point";
import {Post} from "@/models/post";
import {makeAutoObservable, runInAction} from "mobx";
import {getMarkdownAction} from "@/actions/point-actions";
import {getPostsByPointIdAction} from "@/actions/post-actions";

export class HomepageMapStore {
    private _requestId: number = 0;
    private _currentPointId: number = -1;
    public point: Point | null = null;
    public markdown: string | null = null;
    public posts: Post[] | null = null;
    
    constructor() {
        // important, všechny fieldy jsou teď observable (i bez dekorátorů)
        makeAutoObservable(this);
    }
    
    public async fetchPointData(pointId: number) {
        if (pointId === this._currentPointId) {
            return;
        }
        
        this._requestId++;
        const requestId = this._requestId;
        
        try {
            this._currentPointId = pointId;
            const [markdown, posts] = await Promise.all([
                getMarkdownAction(pointId),
                getPostsByPointIdAction(pointId)
            ])
            
            // přišel novej request kterej se fetchuje, na tohle srát
            if (requestId !== this._requestId) {
                return;
            }
            
            runInAction(() => {
                this.markdown = markdown || null;
                this.posts = posts || null;
            });
        }
        catch {
            this._currentPointId = -1
        }
    }
}