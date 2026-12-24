import {makeAutoObservable, runInAction} from "mobx";
import {FormValue} from "@/models/form-value";
import {FileService} from "@/services/file-service";
import {uploadPostSchema} from "@/schemas/upload-post-schema";

export class MapPointAddStore {
    private _long = new FormValue(uploadPostSchema.shape.long);
    private _lat = new FormValue(uploadPostSchema.shape.lat);
    private _name = new FormValue(uploadPostSchema.shape.name);
    private _description = new FormValue(uploadPostSchema.shape.description);
    private _isChecked = false;
    private _file: File | null = null;
    private _fileService: FileService;

    constructor(fileService: FileService) {
        this._fileService = fileService;
        makeAutoObservable(this);
    }

    get long() {
        return this._long;
    }

    setLong(value: string | null) {
        runInAction(() => {
            this._long.value = value;
        });
    }

    get lat() {
        return this._lat;
    }

    setLat(value: string | null) {
        runInAction(() => {
            this._lat.value = value;
        });
    }

    get name() {
        return this._name;
    }

    setName(value: string | null) {
        runInAction(() => {
            this._name.value = value;
        });
    }

    get description() {
        return this._description;
    }

    setDescription(value: string | null) {
        runInAction(() => {
            this._description.value = value;
        });
    }

    get isChecked(): boolean {
        return this._isChecked;
    }

    setIsChecked(value: boolean) {
        runInAction(() => {
            this._isChecked = value;
        });
    }

    get file() {
        return this._file;
    }

    setFile(value: File) {
        runInAction(() => {
            this._file = value;
        });
    }

    public validate() {
        return this.long.validate()
            && this.lat.validate()
            && this.name.validate()
            && this.description.validate()
            && this.isChecked
            && this.file
    }

    public async submit() {
        if (!this.validate()) {
            return;
        }

        const parsed = uploadPostSchema.safeParse({
            long: this.long.toFloat(),
            lat: this.lat.toFloat(),
            name: this.name.toString(),
            description: this.description.toString(),
            file: this.file ?? null,
        });

        if (!parsed.success) {
            return;
        }

        return await this._fileService.uploadData(
            parsed.data,
            "/api/post/upload-post"
        );
    }
}