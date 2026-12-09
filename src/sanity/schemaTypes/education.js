import { defineField, defineType } from "sanity";
import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list";

export default defineType({
  name: "education",
  title: "Education",
  type: "document",
  fieldsets: [
    { name: "school", title: "School", options: { columns: 2 } },
    { name: "study", title: "Study", options: { columns: 2 } },
  ],
  fields: [
    defineField({ name: "school", title: "School", type: "string", fieldset: "school", validation: (r) => r.required() }),
    defineField({
      name: "short",
      title: "Short name",
      type: "string",
      fieldset: "school",
      description: "e.g. SMU. Must be unique.",
      validation: (r) => r.required(),
    }),
    defineField({ name: "logo", title: "School logo", type: "image" }),
    defineField({ name: "degree", title: "Degree", type: "string", fieldset: "study", description: "Use ' - ' to split degree and track, e.g. Master of IT in Business - Artificial Intelligence Track" }),
    defineField({ name: "when", title: "Dates", type: "string", fieldset: "study" }),
    defineField({ name: "current", title: "Currently studying", type: "boolean", fieldset: "study", initialValue: false, options: { layout: "checkbox" } }),
    defineField({ name: "coursework", title: "Coursework", type: "array", of: [{ type: "string" }], options: { layout: "tags" } }),
    defineField({
      name: "club",
      title: "Club / activity",
      type: "object",
      fields: [
        defineField({ name: "lead", title: "Title", type: "string" }),
        defineField({ name: "text", title: "Details", type: "text", rows: 3 }),
      ],
    }),
    defineField({
      name: "hackathon",
      title: "Hackathons",
      type: "object",
      fields: [
        defineField({ name: "lead", title: "Title", type: "string", initialValue: "Hackathon" }),
        defineField({ name: "text", title: "Entries", type: "array", of: [{ type: "string" }] }),
      ],
    }),
    defineField(orderRankField({ type: "education", newItemPosition: "before" })),
  ],
  orderings: [orderRankOrdering],
  preview: { select: { title: "school", subtitle: "degree", media: "logo" } },
});
