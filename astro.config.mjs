import path from "node:path";

import { unified } from "@astrojs/markdown-remark";
import preact from "@astrojs/preact";
import { defineConfig, fontProviders, envField } from "astro/config";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeExternalLinks from "rehype-external-links";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

import { rehypeTableScroll } from "./src/lib/rehype-table-scroll";

export default defineConfig({
  site: "https://blog.daku10.dev",
  outDir: "./out",
  trailingSlash: "never",
  build: {
    format: "file",
  },
  env: {
    schema: {
      PUBLIC_GA_ID: envField.string({
        context: "client",
        access: "public",
        optional: false,
      }),
      PUBLIC_APP_ENV: envField.enum({
        context: "client",
        access: "public",
        optional: false,
        values: ["local", "preview", "production"],
      }),
      PUBLIC_SITE_URL: envField.string({
        context: "client",
        access: "public",
        optional: false,
        default: "https://blog.daku10.dev",
      }),
    },
  },
  integrations: [preact()],
  markdown: {
    // Astro's own Shiki would highlight code blocks before the rehype plugins
    // run, and rehype-pretty-code would then leave them untouched.
    syntaxHighlight: false,
    processor: unified({
      remarkPlugins: [remarkGfm],
      rehypePlugins: [
        [rehypeExternalLinks, { rel: ["noopener"], target: "_blank" }],
        rehypeSlug,
        [
          rehypeAutolinkHeadings,
          {
            behavior: "append",
          },
        ],
        [
          rehypePrettyCode,
          {
            theme: "dark-plus",
          },
        ],
        // Astro parses HTML written in a post only after these plugins. Parse
        // it here, so that rehypeTableScroll also wraps a <table> written in
        // HTML. Not earlier: rehype-raw drops the code fence options (`title`,
        // `{6-11}`) that rehype-pretty-code reads.
        rehypeRaw,
        rehypeTableScroll,
      ],
    }),
  },
  fonts: [
    {
      name: "Open Sans",
      cssVariable: "--font-brand",
      provider: fontProviders.google(),
      weights: [600, 700],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["Avenir Next", "Helvetica Neue", "Arial", "sans-serif"],
      display: "fallback",
      options: {
        experimental: {
          glyphs: ["blog.daku10ev"],
        },
      },
    },
  ],
  vite: {
    resolve: {
      alias: {
        "@": path.resolve("./src"),
      },
    },
  },
});
