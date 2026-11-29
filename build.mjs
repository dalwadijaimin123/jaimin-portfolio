import { cp, mkdir, readFile, rm } from "node:fs/promises";
import path from "node:path";
import { build } from "esbuild";

const output = "dist";
const registeredEntry = path.resolve("src/shaders/landing-pages/LandingPages.tsx");

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await Promise.all(["index.html", "experience.html", "styles.css", "script.js", "assets"].map(
  (file) => cp(file, path.join(output, file), { recursive: true }),
));
await cp("public", output, { recursive: true });

await build({
  entryPoints: ["src/experience.tsx"],
  outdir: output,
  bundle: true,
  minify: true,
  jsx: "automatic",
  loader: { ".woff2": "file" },
  plugins: [{
    name: "registered-kage-source",
    setup(builder) {
      builder.onResolve({ filter: /^@designcodeio\/threeui$/ }, () => ({
        path: registeredEntry,
        namespace: "registered-kage",
      }));
      builder.onResolve({ filter: /^@designcodeio\/threeui\/style\.css$/ }, () => ({
        path: path.resolve("src/shaders/threeui.css"),
      }));
      builder.onLoad({ filter: /.*/, namespace: "registered-kage" }, async () => {
        // The registry entry also imports many unrelated ThreeUI experiences.
        // Compile the Kage export verbatim, using its original dependencies.
        const source = await readFile(registeredEntry, "utf8");
        const component = source.match(/^export function KageLandingPage\([\s\S]*?^}/m)?.[0];
        if (!component) throw new Error("The registered Kage export is missing.");
        return {
          contents: [
            'import { splitTypographyProps, usePageTypography, type PageTypographyProps } from "./pageTypography";',
            'import { LandingPageFrame, type LandingPageProps } from "./LandingPageFrame";',
            'import { KAGE_TYPOGRAPHY } from "./pageRecipes";',
            component,
          ].join("\n"),
          loader: "tsx",
          resolveDir: path.dirname(registeredEntry),
        };
      });
    },
  }],
});
