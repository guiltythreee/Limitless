export function createMarkdown(options: {
  texToHtml: (source: string, display?: boolean) => string;
  basePath?: string | (() => string);
}): { mdInline: (source: string) => string; mdToHtml: (source: string) => string };
