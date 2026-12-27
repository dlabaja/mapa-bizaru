import z from "zod";
import {FileService} from "@/services/file-service";

export function fileSchema() {
    return z.instanceof(File)
        .refine(file => file.size > 0, {error: "Soubor musí být větší než 0B"})
        .refine(file => file.size < FileService.maxBytes, {error: `Soubor musí být menší než ${FileService.maxBytes}B`})
}

export function filesSchema() {
    return z.array(fileSchema());
}