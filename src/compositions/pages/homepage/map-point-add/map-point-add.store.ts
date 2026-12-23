import { makeAutoObservable, runInAction } from "mobx";

export class MapPointAddStore {
    private _long: string | null = null; // šířka
    private _lat: string | null = null; // výška
    private _name: string | null = null;
    private _description: string | null = null;
    private _isChecked = false;

    constructor() {
        makeAutoObservable(this);
    }

    get long(): string | null {
        return this._long;
    }

    setLong(value: string | null) {
        runInAction(() => {
            this._long = value;
        });
    }

    get lat(): string | null {
        return this._lat;
    }

    setLat(value: string | null) {
        runInAction(() => {
            this._lat = value;
        });
    }

    get name(): string | null {
        return this._name;
    }

    setName(value: string | null) {
        runInAction(() => {
            this._name = value;
        });
    }

    get description(): string | null {
        return this._description;
    }

    setDescription(value: string | null) {
        runInAction(() => {
            this._description = value;
        });
    }

    get isChecked() {
        return this._isChecked;
    }

    setIsChecked(value: boolean) {
        runInAction(() => {
            this._isChecked = value;
        });
    }
    
    public submit() {
        // todo validace a odeslání
    }
}