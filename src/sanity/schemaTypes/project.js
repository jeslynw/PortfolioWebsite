import { defineField, defineType } from "sanity";
import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list";
import SkillTagsInput from "../components/SkillTagsInput";

export default defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "month_year", title: "Dates", type: "string", description: "e.g. January - March 2026" }),
    defineField({ name: "category", title: "Category", type: "string", description: "e.g. Coursework: Generative AI, Hackathon" }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 5,
      description: "A paragraph. Ignored if you add bullets below.",
    }),
    defineField({
      name: "bullets",
      title: "Description bullets (optional)",
      type: "array",
      of: [{ type: "text", rows: 3 }],
      description: "If filled, the popup shows these as bullets and the card shows them joined.",
    }),
    defineField({
      name: "pics",
      title: "Images",
      type: "array",
      description: "Drag several files in at once, or click Upload and select many. Drag the handles to reorder. Use Name to label each image.",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [defineField({ name: "caption", title: "Name", type: "string", description: "Shown as the image's alt text." })],
          preview: {
            select: { caption: "caption", filename: "asset.originalFilename", media: "asset" },
            prepare: ({ caption, filename, media }) => ({ title: caption || filename || "Untitled image", subtitle: caption ? filename : "No name yet", media }),
          },
        },
      ],
    }),
    defineField({
      name: "skills",
      title: "Skills",
      type: "array",
      of: [{ type: "string" }],
      components: { input: SkillTagsInput },
      description: "Type a skill and press Enter. Suggestions come from skills you have used before.",
    }),
    defineField({ name: "achievement", title: "Achievement", type: "string", description: "Shown as a pink chip, e.g. Ranked 1st in Class" }),
    defineField({ name: "link", title: "Code / report link", type: "url" }),
    defineField({ name: "mediumLink", title: "Medium article link", type: "url" }),
    defineField(orderRankField({ type: "project", newItemPosition: "before" })),
  ],
  orderings: [orderRankOrdering],
  preview: { select: { title: "title", subtitle: "month_year", media: "pics.0" } },
});
