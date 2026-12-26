import {makeAutoObservable, runInAction} from "mobx";
import {FormValue} from "@/models/form-value";
import {FileService} from "@/services/file-service";
import {addPointSchema, editPointSchema} from "@/schemas/point-schema";

interface IMapPointFormData {
    id: number|null
    long?: string
    lat?: string
    name?: string
    description?: string
    editMode?: boolean
}

export class MapPointFormStore {
    private readonly _id;
    private _long = new FormValue(addPointSchema.shape.long);
    private _lat = new FormValue(addPointSchema.shape.lat);
    private _name = new FormValue(addPointSchema.shape.name);
    private _description = new FormValue(addPointSchema.shape.description);
    private _isChecked = false;
    private _file: File | null = null;
    private _editMode = false;
    private _fileService: FileService;

    constructor(data: IMapPointFormData, fileService: FileService) {
        this._id = data.id || null;
        this._long.value = data.long || "";
        this._lat.value = data.lat || "";
        this._name.value = data.name || "";
        this._description.value = data.description || "";
        this._editMode = !!data.editMode;
        this._fileService = fileService;
        makeAutoObservable(this);
    }

    get long(): FormValue {
        return this._long;
    }

    set long(value: string | null) {
        runInAction(() => {
            this._long.value = value;
        });
    }

    get lat(): FormValue {
        return this._lat;
    }

    set lat(value: string | null) {
        runInAction(() => {
            this._lat.value = value;
        });
    }

    get name(): FormValue {
        return this._name;
    }

    set name(value: string | null) {
        runInAction(() => {
            this._name.value = value;
        });
    }

    get description(): FormValue {
        return this._description;
    }

    set description(value: string | null) {
        runInAction(() => {
            this._description.value = value;
        });
    }

    get isChecked(): boolean {
        return this._isChecked;
    }

    set isChecked(value: boolean) {
        runInAction(() => {
            this._isChecked = value;
        });
    }

    get file(): File | null {
        return this._file;
    }

    set file(value: File) {
        runInAction(() => {
            this._file = value;
        });
    }

    get editMode(): boolean {
        return this._editMode;
    }

    set editMode(value: boolean) {
        this._editMode = value;
    }

    public validateAdd() {
        return this.long.validate()
            && this.lat.validate()
            && this.name.validate()
            && this.description.validate()
            && this.isChecked
            && this.file
    }

    public validateEdit() {
        return this.long.validate()
            && this.lat.validate()
            && this.name.validate()
            && this.description.validate()
    }
    
    public async submitAdd() {
        if (!this.validateAdd()) {
            return;
        }

        const parsed = addPointSchema.safeParse({
            long: this.long.toFloat(),
            lat: this.lat.toFloat(),
            name: this.name.toString(),
            description: this.description.toString(),
            file: this.file ?? null
        });

        if (!parsed.success) {
            return;
        }

        return await this._fileService.uploadData(
            parsed.data,
            "/api/point/add-point"
        );
    }
    
    public async submitEdit() {
        if (!this.validateEdit()) {
            return;
        }

        const parsed = editPointSchema.safeParse({
            id: this._id,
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
            "/api/point/edit-point"
        );
    }
}