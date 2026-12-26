import {badRequest, fileTooBig} from "@/utils/response-utils";

export async function getFileFromRequest(request: Request) {
    const maxBytes = 500 * 1024 * 1024; // 500 MB
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
        return {
            data: null,
            response: badRequest("Missing file")
        };
    }

    if (file.size > maxBytes) {
        return {
            data: null,
            response: fileTooBig()
        };
    }

    return {
        data: await file.bytes(),
        response: null
    };
}