import z from "zod";
import {filesSchema} from "@/utils/zod-utils";

export const addPostSchema = z.object({
    pointId: z.coerce.number(),
    content: z.string()
        .trim().nonempty("Příspěvek nemůže být prázdný, sowwy")
        .max(400, "Příspěvěk může mít maximálně 400 znaků"),
    files: filesSchema()
        .min(1, "Nahrajte alespoň jednu fotku/video")
        .max(10, "Víc jak 10 fotek/videí se mi na server nevejde :/")
})

export const editPostSchema = addPostSchema.extend({
    postId: z.coerce.number()
}).omit({
    files: true
})