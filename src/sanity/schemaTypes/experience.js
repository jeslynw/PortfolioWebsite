import { defineField, defineType } from "sanity";
import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list";
import SkillTagsInput from "../components/SkillTagsInput";

export default defineType({
  name: "experience",
  title: "Experience",
  type: "document",
  // Fieldsets put related fields side by side instead of one long column.
  fieldsets: [
    { name: "job", title: "Job", options: { columns: 2 } },
    { name: "when", title: "When & where", options: { columns: 2 } },
    { name: "logoRow", title: "Company logo", options: { columns: 2 } },
  ],
  fields: [
    defineField({ name: "role", title: "Role", type: "string", fieldset: "job", validation: (r) => r.required() }),
    defineField({ name: "company", title: "Company", type: "string", fieldset: "job", validation: (r) => r.required() }),
    defineField({ name: "when", title: "Dates", type: "string", fieldset: "when", description: "e.g. May 2026 - Present" }),
    defineField({ name: "location", title: "Location", type: "string", fieldset: "when" }),
    defineField({
      name: "current",
      title: "Current role",
      type: "boolean",
      fieldset: "when",
      initialValue: false,
      options: { layout: "checkbox" },
    }),
    defineField({ name: "logo", title: "Logo", type: "image", fieldset: "logoRow" }),
    defineField({
      name: "logoBackground",
      title: "Logo background colour",
      type: "string",
      fieldset: "logoRow",
      description: "Hex colour behind the logo, e.g. #3657DA. Leave empty for a white tile.",
    }),
    defineField({ name: "description", title: "Short description", type: "text", rows: 3 }),
    defineField({
      name: "bullets",
      title: "Highlights",
      type: "array",
      of: [
        {
          type: "object",
          name: "highlight",
          fields: [
            defineField({ name: "lead", title: "Title", type: "string" }),
            defineField({ name: "text", title: "Details", type: "text", rows: 4 }),
          ],
          preview: { select: { title: "lead", subtitle: "text" } },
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
    defineField(orderRankField({ type: "experience", newItemPosition: "before" })),
  ],
  orderings: [orderRankOrdering],
  preview: { select: { title: "role", subtitle: "company", media: "logo" } },
});
