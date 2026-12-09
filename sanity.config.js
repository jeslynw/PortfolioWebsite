import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";
import { dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";

export default defineConfig({
  name: "portfolio",
  title: "Portfolio",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [
    structureTool({
      // Each section is a drag-to-reorder list; the order you set is the order on the site.
      structure: (S, context) =>
        S.list()
          .title("Content")
          .items([
            orderableDocumentListDeskItem({ type: "experience", title: "Experience", S, context }),
            orderableDocumentListDeskItem({ type: "education", title: "Education", S, context }),
            orderableDocumentListDeskItem({ type: "project", title: "Projects", S, context }),
          ]),
    }),
  ],
  schema: { types: schemaTypes },
});
