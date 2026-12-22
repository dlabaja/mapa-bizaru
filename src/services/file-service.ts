// singleton
export class FileService {
    public readonly imageAcceptString = "image/*";
    public readonly videoAcceptString = "video/*";
    public readonly mediaAcceptString = `${this.imageAcceptString},${this.videoAcceptString}`
    
    public async uploadFile(file: File, route: string) {
        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch(route, {
            method: "POST",
            body: formData,
        });

        if (!res.ok) {
            throw new Error(`Upload selhal`);
        }

        return res.json();
    }
}