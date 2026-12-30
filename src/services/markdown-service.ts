import fs from "node:fs";
import path from "node:path";
import {unified} from "unified";
import remarkRehype from "remark-rehype";
import remarkParse from "remark-parse";
import rehypeSanitize from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";

export interface IMarkdown {
    html: string
    raw: string
}

// singleton
// do budoucna možná rozšířím o další markdowny
export class MarkdownService {
    private readonly _markdownDir: string;
    private readonly _markdowns = new Map<number, IMarkdown>();

    constructor() {
        this._markdownDir = path.resolve(process.cwd(), "public", "wiki");
    }

    public async init() {
        const markdowns = await initMarkdownWithCache(this._markdownDir);
        for (const markdown of markdowns) {
            const html = await this.parseMarkdown(markdown.content);
            this._markdowns.set(parseInt(markdown.id), {html, raw: markdown.content});
        }
    }
    
    public async addMarkdown(markdown: string, id: number) {
        await fs.promises.writeFile(path.join(this._markdownDir, `${id}.md`), markdown, {encoding: "utf-8"});
        const parsed = await this.parseMarkdown(markdown);
        this._markdowns.set(id, {html: parsed, raw: markdown});
    }
    
    public async removeMarkdown(id: number) {
        await fs.promises.rm(path.join(this._markdownDir, `${id}.md`));
        this._markdowns.delete(id);

    }
    
    public getMarkdown(pointId: number) {
        return this._markdowns.get(pointId);
    }

    private async parseMarkdown(content: string) {
        const file = await unified() // spojuje remark a rehype, předávání AST
            .use(remarkParse)       // markdown string -> markdown AST
            .use(remarkRehype)      // markdown AST -> HTML AST
            .use(rehypeSanitize)    // sanitizace HTML AST
            .use(rehypeStringify)   // HTML.toString()
            .process(content);
        return file.toString();
    }
}

async function initMarkdownWithCache(markdownDir: string) {
    //"use cache"
    const contents = [];
    const filenames = await fs.promises.readdir(markdownDir, {recursive: true});
    for (const filename of filenames) {
        const full = path.join(markdownDir, filename);
        const id = path.basename(filename, ".md");
        const content = await fs.promises.readFile(full, {encoding: "utf-8"});
        contents.push({id, content});
    }
    return contents
}