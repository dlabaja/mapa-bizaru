import * as fs from "node:fs";
import path from "node:path";
import {unified} from "unified";
import remarkRehype from "remark-rehype";
import remarkParse from "remark-parse";
import rehypeSanitize from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";

// singleton
// do budoucna možná rozšířím o další markdowny
export class MarkdownService {
    private readonly _markdownDir: string;

    constructor(markdownDir: string) {
        this._markdownDir = markdownDir;
    }

    public async init() {
        const contents = await initMarkdownWithCache(this._markdownDir);
        for (const content of contents) {
            await this.parseMarkdown(content)
        }
    }

    private async parseMarkdown(content: string) {
        return await unified() // spojuje remark a rehype, předávání AST
            .use(remarkParse)       // markdown string -> markdown AST
            .use(remarkRehype)      // markdown AST -> HTML AST
            .use(rehypeSanitize)    // sanitizace HTML AST
            .use(rehypeStringify)   // HTML.toString()
            .process(content);
    }
}

async function initMarkdownWithCache(markdownDir: string) {
    "use cache"
    const contents = [];
    const filenames = await fs.promises.readdir(markdownDir, {recursive: true});
    for (const filename of filenames) {
        const full = path.join(markdownDir, filename);
        const content = await fs.promises.readFile(full, {encoding: "utf-8"});
        contents.push(content);
    }
    return contents
}