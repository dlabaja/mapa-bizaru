import {Point} from "@/models/point";
import {Post} from "@/models/post";
import {makeAutoObservable, runInAction} from "mobx";
import {getMarkdownAction} from "@/actions/public/point-actions";
import {getPostsByPointIdAction} from "@/actions/public/post-actions";
import {MapPointAddStore} from "@/compositions/pages/homepage/map-point-add/map-point-add.store";
import {FileService} from "@/services/file-service";

export class HomepageMapStore {
    private _requestId = 0;
    private _currentPointId = -1;
    public mapPointAddStore;
    public drawerOpen = false;
    public point: Point | null = null;
    public markdown: string | null = null;
    public posts: Post[] | null = null;
    
    constructor(fileService: FileService) {
        this.mapPointAddStore = new MapPointAddStore(fileService);
        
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