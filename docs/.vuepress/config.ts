import { defineUserConfig } from "vuepress";
import { viteBundler } from "@vuepress/bundler-vite";
import { hopeTheme } from "vuepress-theme-hope";

const readmes = {
  "简体中文": "https://github.com/javapub/ontology#readme",
  English: "https://github.com/javapub/ontology/blob/main/README.en.md",
  "日本語": "https://github.com/javapub/ontology/blob/main/README.ja.md",
  "繁體中文": "https://github.com/javapub/ontology/blob/main/README.zh-TW.md",
  "Русский": "https://github.com/javapub/ontology/blob/main/README.ru.md",
  "Français": "https://github.com/javapub/ontology/blob/main/README.fr.md",
  "Español": "https://github.com/javapub/ontology/blob/main/README.es.md",
  "Português": "https://github.com/javapub/ontology/blob/main/README.pt.md",
};

export default defineUserConfig({
  lang: "zh-CN",
  title: "Ontology",
  description: "Ontology knowledge base, research notes, and AI practice laboratory.",
  bundler: viteBundler(),
  theme: hopeTheme({
    repo: "javapub/ontology",
    docsDir: "docs",
    plugins: {
      icon: {
        assets: "iconify",
      },
    },
    darkmode: "toggle",
    fullscreen: true,
    print: true,
    navbar: [
      { text: "首页", link: "/" },
      { text: "研究方向", link: "/research/" },
      { text: "使用说明", link: "/about/" },
      {
        text: "语言",
        icon: "language",
        children: Object.entries(readmes).map(([text, link]) => ({ text, link })),
      },
    ],
    sidebar: {
      "/": [
        { text: "开始", icon: "house", link: "/" },
        { text: "研究方向", icon: "flask", link: "/research/" },
        { text: "使用说明", icon: "circle-info", link: "/about/" },
      ],
    },
    footer: "Apache-2.0 Licensed | Copyright © Ontology Contributors",
    displayFooter: true,
  }),
});
