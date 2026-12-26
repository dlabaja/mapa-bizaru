// singleton
export class FileService {
    public readonly imageAcceptString = "image/*";
    public readonly videoAcceptString = "video/*";
    public readonly mediaAcceptString = `${this.imageAcceptString},${this.videoAcceptString}`
    public static readonly maxBytes = 500 * 1000 * 1000;

    public async uploadData<T extends Record<string, any>>(data: T, route: string) {
        const formData = new FormData();

        for (const [key, value] of Object.entries(data)) {
            if (value === null || value === undefined) {
                continue;
            }

            if (value instanceof Blob) {
                formData.append(key, value);
            } else if (typeof value === "object") {
                // bez tohodle [object Object]
                formData.append(key, JSON.stringify(value));
            } else {
                formData.append(key, String(value));
            }
        }

        const res = await fetch(route, {
            method: "POST",
            body: formData,
        });

        if (!res.ok) {
            const message = await res.text();
            throw new Error(message);
        }

        return res.json();
    }
}