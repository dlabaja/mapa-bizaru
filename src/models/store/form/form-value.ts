import {makeAutoObservable} from "mobx";
import z from "zod";

export class FormValue {
    private _value: string | null = null;
    private _isValid = true;
    private _errorMsg = "";
    private readonly _validatorSchema?: z.ZodType;

    constructor(validator?: z.ZodType) {
        this._validatorSchema = validator;
        makeAutoObservable(this);
    }

    public toFloat() {
        if (!this._value) {
            return 0;
        }

        return parseFloat(this._value)
    }

    public toNumber() {
        if (!this._value) {
            return 0;
        }

        return parseInt(this._value)
    }

    public toString() {
        if (!this._value) {
            return "";
        }

        return this._value || ""
    }

    get value(): string | null {
        return this._value;
    }

    public set value(value: string | null) {
        this._value = value;
    }

    get isValid(): boolean {
        return this._isValid;
    }

    set isValid(value: boolean) {
        this._isValid = value;
    }

    get errorMsg(): string {
        return this._errorMsg;
    }

    set errorMsg(value: string) {
        this._errorMsg = value;
    }

    public validate() {
        this._isValid = true;
        this._errorMsg = "";
        const value = this._value?.trim();

        if (!value) {
            this._isValid = false;
            this._errorMsg = "Hodnota je povinná"
            return false;
        }

        if (this._validatorSchema) {
            const {result, errorMsg} = this.zodValidator(this._validatorSchema, value);
            if (!result) {
                this._isValid = false;
                this._errorMsg = errorMsg ?? "Neplatná hodnota";
                return false;
            }
        }

        return true;
    }

    private zodValidator(schema: z.ZodType, value: string) {
        const res = schema.safeParse(value);
        return res.success
            ? {result: true, errorMsg: ""}
            : {result: false, errorMsg: res.error.issues[0]?.message ?? "Neplatná hodnota"};
    }
}