// contentlayer.config.ts
import { defineDocumentType, makeSource } from "contentlayer/source-files";
import remarkGfm from "remark-gfm";
var Blog = defineDocumentType(() => ({
  name: "Blog",
  filePathPattern: `blog/**/*.mdx`,
  contentType: "mdx",
  fields: {
    title: { type: "string", required: true },
    headline: { type: "string", required: true },
    description: { type: "string", required: true },
    category: {
      type: "enum",
      options: ["Web & Digital Design", "SEO & Digital Marketing", "Brand Strategy", "Product Development"],
      required: true
    },
    date: { type: "date", required: true },
    coverImage: { type: "string", required: true }
  },
  computedFields: {
    slug: {
      type: "string",
      resolve: (doc) => doc._raw.flattenedPath.replace(/^blog\//, "").trim()
    },
    id: {
      type: "string",
      resolve: (doc) => doc._raw.flattenedPath.split("/").pop()
    }
  }
}));
var Legal = defineDocumentType(() => ({
  name: "Legal",
  filePathPattern: `legal/**/*.mdx`,
  contentType: "mdx",
  fields: {
    title: { type: "string", required: true },
    order: { type: "number", required: true }
  },
  computedFields: {
    slug: {
      type: "string",
      resolve: (doc) => doc._raw.flattenedPath.replace(/^legal\//, "").trim()
    },
    id: {
      type: "string",
      resolve: (doc) => doc._raw.flattenedPath.split("/").pop()
    }
  }
}));
var contentlayer_config_default = makeSource({
  contentDirPath: "content",
  documentTypes: [Blog, Legal],
  mdx: {
    remarkPlugins: [remarkGfm]
  }
});
export {
  Blog,
  Legal,
  contentlayer_config_default as default
};
//# sourceMappingURL=compiled-contentlayer-config-4IOJMJCH.mjs.map
