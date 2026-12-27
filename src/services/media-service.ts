import path from "node:path";
import fs from "node:fs";
import {fileTypeFromBlob} from "file-type";
import filetype from "magic-bytes.js"
import sharp from "sharp";
import ffmpegPath from "ffmpeg-static";
import {spawn} from "node:child_process";
import {MediaType} from "@/enums/media-type";
import {MediaFolder} from "@/enums/media-folder";

// singleton
export class MediaService {
    public readonly mediaRelUrl = "media"
    private readonly _mediaFolder = path.resolve(process.cwd(), "public", this.mediaRelUrl);
    private readonly _imgFormats = ["jpeg", "jpg", "png", "webp", "avif", "gif", "bmp"];
    private readonly _videoFormats = ["mp4", "webm", "mov", "mkv", "avi", "m4v"];

    public async init(subfolders: string[]) {
        for (const subfolder of subfolders) {
            await fs.promises.mkdir(path.join(this._mediaFolder, subfolder), {recursive: true})
        }
    }

    public async saveMedia(relPathWithoutExt: string, mediaType: MediaType, bytes: Uint8Array<ArrayBuffer>) {
        const filename = `${relPathWithoutExt}.${getExt(mediaType)}`;
        const absPath = path.resolve(this._mediaFolder, filename);
        await fs.promises.writeFile(absPath, bytes)
        
        return {
            relUrl: path.join(this.mediaRelUrl, filename),
            path: absPath
        }
    }
    
    public async removePostDir(postId: number) {
        await fs.promises.rm(path.resolve(this._mediaFolder, MediaFolder.POST, postId.toString()), {recursive: true});
    }

    public async convertMedia(blob: Blob) {
        const mime = await fileTypeFromBlob(blob);
        if (!mime) {
            return null;
        }

        if (this._imgFormats.includes(mime.ext)) {
            return {
                data: await this.convertImage(await blob.bytes()),
                type: MediaType.IMAGE
            }
        } else if (this._videoFormats.includes(mime.ext)) {
            return {
                data: await this.convertVideo(await blob.bytes()),
                type: MediaType.VIDEO
            }
        }
        return null;
    }

    public async convertImage(bytes: Uint8Array<ArrayBuffer>, width?: number, height?: number, circle?: boolean): Promise<Buffer<ArrayBuffer>> {
        return new Promise(async (resolve, reject) => {
            if (!filetype(bytes).find(x => x.extension && this._imgFormats.includes(x.extension))) {
                return reject("Filetype not supported");
            }

            const image = new sharp(bytes)
                .webp()
                .resize(width, height, { fit: "cover", position: "center" });
            
            if (width && circle) {
                const r = width / 2;
                const circleShape = Buffer.from(`<svg><circle cx="${r}" cy="${r}" r="${r}" /></svg>`);
                image.composite([{
                    input: circleShape,
                    blend: 'dest-in'
                }])
            }
            
            return resolve(await image.toBuffer());
        })
    }

    // ffmpeg knihovna neumí pracovat se streamem dat :(
    public async convertVideo(bytes: Uint8Array<ArrayBuffer>): Promise<Buffer<ArrayBuffer>> {
        // resolve = hodnota pokud nebyla chyba
        // reject = chyba, vyhodí vyjímku
        // await počká dokud něco z toho nenastane
        return new Promise((resolve, reject) => {
            if (!filetype(bytes).find(x => x.extension && this._imgFormats.includes(x.extension))) {
                return reject("Filetype not supported");
            }

            if (!ffmpegPath) {
                return reject("ffmpeg path not found");
            }

            const ffmpeg = spawn(ffmpegPath, [
                "-hide_banner", // skryje ffmpeg garbage print
                "-loglevel", "error", // do stderr píše jenom chyby

                "-i", "pipe:0", // stdin

                "-c:v", "libvpx-vp9", // vp9 webm kodek
                "-crf", "32", // komprese (0-63), 0 = lepší ale větší
                "-b:v", "0", // nějaká sračka
                "-f", "webm", // output formát

                "-c:a", "libopus", // audio kodek (opus)
                "-b:a", "128k", // audio bitrate

                "pipe:1" // stdout
            ])

            const outChunks: Uint8Array[] = [];
            const errChunks: Uint8Array[] = [];

            ffmpeg.stdout.on("data", (chunk) => outChunks.push(chunk));
            ffmpeg.stderr.on("data", (chunk) => errChunks.push(chunk));
            ffmpeg.on("error", () => reject())
            ffmpeg.on("close", (code) => {
                if (code !== 0) {
                    return reject(Buffer.concat(errChunks));
                }
                return resolve(Buffer.concat(outChunks));
            });

            ffmpeg.stdin.end(Buffer.from(bytes));
        })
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