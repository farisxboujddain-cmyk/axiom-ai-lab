import { readdirSync, readFileSync, existsSync } from "node:fs";
import { extname, join, resolve, sep } from "node:path";

const sourceRoot = resolve("src");
const sourceExtensions = new Set([".ts", ".tsx", ".js", ".jsx"]);
const routeExtensions = [".tsx", ".ts", ".jsx", ".js"];
const routeReferences = /\bhref\s*(?:=|:)\s*["'](\/[^"'#?]*)["']|\b(?:push|replace)\(\s*["'](\/[^"'#?]*)["']/g;

function collectFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) return collectFiles(fullPath);
    return sourceExtensions.has(extname(entry.name)) ? [fullPath] : [];
  });
}

function routeExists(route) {
  const segments = route.split("/").filter(Boolean);
  const routeDirectory = join(sourceRoot, "app", ...segments);
  return routeExtensions.some((extension) =>
    existsSync(join(routeDirectory, \`page\${extension}\`)),
  );
}

const failures = [];
for (const file of collectFiles(sourceRoot)) {
  const content = readFileSync(file, "utf8");
  for (const match of content.matchAll(routeReferences)) {
    const route = (match[1] ?? match[2]).replace(/\/$/, "") || "/";
    if (!routeExists(route)) {
      failures.push(\`\${file.slice(sourceRoot.length + 1).split(sep).join("/")}: \${route}\`);
    }
  }
}

if (!existsSync(join(sourceRoot, "app", "not-found.tsx"))) {
  failures.push("src/app/not-found.tsx: missing branded not-found page");
}

if (failures.length > 0) {
  console.error("Route integrity check failed:");
  for (const failure of failures) console.error(\` - \${failure}\`);
  process.exitCode = 1;
} else {
  console.log("Route integrity check passed: all static internal links resolve to App Router pages.");
}
