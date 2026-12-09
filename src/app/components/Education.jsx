"use client";

import { useState } from "react";
import { Chip, Label, Reveal, SectionHead } from "./ui";

const PREVIEW = 2;

function SchoolCard({ edu, delay, open, onToggle }) {
  const hidden = edu.coursework.length - PREVIEW;
  const shown = open ? edu.coursework : edu.coursework.slice(0, PREVIEW);
  const id = `edu-${edu.short}`;

  return (
    <Reveal
      delay={delay}
      className="relative overflow-hidden rounded-[8px] border border-line bg-card px-4 pb-3.5 pt-4 transition-[border-color,box-shadow] duration-200 hover:border-sage-200 hover:shadow-soft max-[600px]:px-3.5 max-[600px]:pt-3.5"
    >
      {/* Big faded monogram so you read "SMU" / "UOW" before anything else */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 -right-1 select-none font-hand text-[4.25rem] font-semibold leading-none text-sage-100 opacity-70 max-[600px]:text-[3.25rem]"
      >
        {edu.short}
      </span>

      {edu.current && (
        <span className="absolute right-0 top-0 z-10 rounded-bl-[8px] bg-sakura-100 px-2.5 py-1 text-[0.75rem] font-medium text-sakura-ink">
          Current
        </span>
      )}

      <div className="relative flex items-center gap-2.5">
        <span
          className={`grid h-[54px] w-[118px] shrink-0 place-items-center rounded-[6px] border bg-white px-1.5 py-1 max-[600px]:h-[48px] max-[600px]:w-[100px] border-line`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={edu.logo} alt={`${edu.school} logo`} className="max-h-full max-w-full object-contain" />
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[0.75rem] text-muted tnum">{edu.when}</span>
          </div>
          <h3 className="font-hand text-[0.9375rem] font-semibold leading-[1.3] text-ink">
            {edu.school}
          </h3>
        </div>
      </div>

      <p className="relative mb-2.5 mt-2 text-[0.875rem] leading-[1.45] text-sage-ink">
        <strong className="font-semibold">{edu.degree.split(" - ")[0]}</strong>
        {edu.degree.includes(" - ") && (
          <span className="text-muted"> &middot; {edu.degree.split(" - ")[1]}</span>
        )}
      </p>

      <div id={id} className="flex flex-wrap gap-1.5 max-[600px]:gap-1">
        {shown.map((c) => (
          <Chip key={c} tone="grey">
            {c}
          </Chip>
        ))}
        {!open && hidden > 0 && <Chip tone="grey">+{hidden} more</Chip>}
      </div>

      {open && (edu.club || edu.hackathon) && (
        <div className="mt-3 border-t border-line-soft pt-2.5">
          <Label className="mb-1.5">Activities</Label>
          {edu.club && (
            <p className="font-sans text-[0.875rem] text-muted">
              <strong className="font-semibold text-ink">{edu.club.lead}</strong>
              {edu.club.text ? ` - ${edu.club.text}` : ""}
            </p>
          )}
          {edu.hackathon && (
            <div className="mt-2 font-sans text-[0.875rem] text-muted">
              <strong className="font-semibold text-ink">{edu.hackathon.lead}</strong>
              <ul className="mt-1 list-disc space-y-0.5 pl-5">
                {edu.hackathon.text.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={id}
        className="mt-3 inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 text-[0.8125rem] text-muted underline decoration-[var(--line)] underline-offset-[3px] transition-colors hover:text-sage-ink hover:decoration-[var(--sage-ink)]"
      >
        {open ? "Hide details" : "Details"}
        <span aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>
    </Reveal>
  );
}

export default function Education({ items = [] }) {
  // Which cards are open. While none is open the two cards share one height;
  // once one opens, each card keeps its own height so the other does not stretch.
  const [openIds, setOpenIds] = useState([]);
  const toggle = (id) => setOpenIds((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  return (
    <section id="education" className="scroll-mt-14 pt-[42px] max-[600px]:pt-5">
      <SectionHead title="Education" note="Where it started and where it's going." />

      <div className={`relative grid grid-cols-2 gap-3.5 ${openIds.length ? "items-start" : "items-stretch"} max-[600px]:grid-cols-1 max-[600px]:gap-2.5`}>
        {items.map((edu, i) => (
          <SchoolCard
            key={edu.school}
            edu={edu}
            delay={0.08 + i * 0.05}
            open={openIds.includes(edu.short)}
            onToggle={() => toggle(edu.short)}
          />
        ))}
      </div>
    </section>
  );
}
