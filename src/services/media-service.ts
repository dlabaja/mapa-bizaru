import path from "node:path";
import fs from "node:fs";
import filetype from "magic-bytes.js"
import sharp from "sharp";
import {MediaType} from "@/enums/media-type";
import {MediaFolder} from "@/enums/media-folder";

// singleton
export class MediaService {
    private readonly _mediaFolderName = "media"
    public readonly mediaRelUrl = `/${this._mediaFolderName}`
    private readonly _mediaFolder = path.resolve(process.cwd(), "public", this._mediaFolderName);
    private readonly _imgFormats = ["jpeg", "jpg", "png", "webp", "avif", "gif", "bmp"];
    private readonly _videoFormats = ["mp4", "webm", "mov", "mkv", "avi", "m4v"];

    public async init(subfolders: string[]) {
        for (const subfolder of subfolders) {
            console.log(path.join(this._mediaFolder, subfolder))
            await fs.promises.mkdir(path.join(this._mediaFolder, subfolder), {recursive: true})
        }
    }

    public async saveMedia(relPathWithoutExt: string, mediaType: MediaType, bytes: Uint8Array<ArrayBuffer>) {
        const filename = `${relPathWithoutExt}.${getExt(mediaType)}`;
        const absPath = path.resolve(this._mediaFolder, filename);
        await fs.promises.mkdir(path.dirname(absPath), {recursive: true}) // vytvoří pro jistotu složky
        await fs.promises.writeFile(absPath, bytes)

        return {
            relUrl: path.join(this.mediaRelUrl, filename),
            path: absPath
        }
    }

    public async removePostDir(postId: number) {
        await fs.promises.rm(path.resolve(this._mediaFolder, MediaFolder.POST, postId.toString()), {recursive: true});
    }

    public async convertImage(bytes: Uint8Array<ArrayBuffer>, width?: number, height?: number, circle?: boolean): Promise<Buffer<ArrayBuffer>> {
        if (!filetype(bytes).find(x => x.extension && this._imgFormats.includes(x.extension))) {
            throw new Error("Filetype not supported");
        }

        const image = new sharp(bytes)
            .webp()
            .resize(width, height, {fit: "cover", position: "center"});

        if (width && circle) {
            const r = width / 2;
            const circleShape = Buffer.from(`<svg><circle cx="${r}" cy="${r}" r="${r}" /></svg>`);
            image.composite([{
                input: circleShape,
                blend: 'dest-in'
            }])
        }

        return await image.toBuffer();
    }

    public async fetchMedia(url: string) {
        const response = await fetch(url);
        if (!response.ok) {
            return null;
        }

        return await response.bytes();
    }
}

function getExt(type: MediaType) {
    switch (type) {
        case MediaType.IMAGE:
            return "webp";
        case MediaType.VIDEO:
            return "webm"
    }
}