import { build } from "vite";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const outputDirectory = resolve("dist");
const serverDirectory = resolve("node_modules/.cache/portfolio-prerender");
await build({
  build: {
    ssr: "src/entry-server.tsx",
    outDir: serverDirectory,
    emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: "entry-server.mjs" } },
  },
});
const { render, routes, buildLlmsText } = await import(pathToFileURL(resolve(serverDirectory, "entry-server.mjs")).href);
const template = await readFile(resolve(outputDirectory, "index.html"), "utf8");
for (const path of [...routes, "/404"]) {
  const { markup, head } = render(path);
  const html = template.replace("<!--page-head-->", () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`);
  const filename = path === "/" ? "index.html" : `${path.slice(1)}.html`;
  await writeFile(resolve(outputDirectory, filename), html);
}
await writeFile(resolve(outputDirectory, "llms.txt"), buildLlmsText());
console.log(`Pre-rendered ${routes.length} portfolio pages and a 404 page with route-specific metadata.`);
