import z from "zod";
import {fileSchema} from "@/utils/zod-utils";

export const addPointSchema = z.object({
    // coerce přetypuje vstup na typ co chci
    long: z.coerce
        .number({ error: "Hodnota musí být číslo" })
        .min(-180, "Číslo musí být větší než -180")
        .max(180, "Číslo musí být větší než 180"),
    lat: z.coerce
        .number({ error: "Hodnota musí být číslo" })
        .min(-90, "Číslo musí být větší než -90")
        .max(90, "Číslo musí být větší než 90"),
    name: z.string().trim()
        .min(6, "Název musí mít alespoň 6 znaků")
        .max(60, "60 znaků na název by ti mělo stačit"),
    description: z.string().trim().max(10000, "10000 znaků na description je až až"),
    file: fileSchema()
});

export const editPointSchema = addPointSchema.extend({
    id: z.coerce.number("Hodnota musí bát číslo").min(1, "Číslo musí být > 0"),
    file: fileSchema().nullable()
});