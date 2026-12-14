import path from "node:path";

export function absPath(relPath: string) {
    return path.resolve(process.cwd(), relPath);
}